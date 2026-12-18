import 'dart:async';
import 'dart:convert';
import 'dart:io' show Platform;
import 'dart:math' show min;

import 'package:flutter/foundation.dart' show debugPrint, visibleForTesting;
import 'package:google_mobile_ads/google_mobile_ads.dart';
import 'package:in_app_purchase/in_app_purchase.dart';
import 'package:in_app_purchase_android/billing_client_wrappers.dart';
import 'package:in_app_purchase_android/in_app_purchase_android.dart';

import 'config.dart';

typedef RunJs = Future<void> Function(String js);

const _tag = '[CloverStore]';

/// Rewarded videos (AdMob, after Google's consent form where the law asks for one) and in-app
/// purchases (Google Play or the App Store) for the game page.
///
/// The page sends JSON messages `{m, a}` through the CloverChannel JavaScript channel and gets
/// answers through `window.cloverStore.fromNative(type, json)`: the same messages as the
/// earlier Java app. Answers wait in a queue until the page says it is ready, and a page that
/// reloads (after the web view's renderer stopped) simply says ready again.
///
/// A purchase is confirmed to the store (consumed, acknowledged or finished) only when the
/// page asks, which it does after saving the reward. Anything not yet confirmed is reported
/// again later, and the page ignores what it already gave, so nothing is lost or paid twice.
class StoreBridge {
  StoreBridge({
    required this._runJs,
    this._purchases,
    bool? demo,
    this._restoreWait = const Duration(seconds: 3),
  }) : _demo = demo ?? StoreConfig.demoShop;

  final RunJs _runJs;
  final PurchaseApi? _purchases;
  final bool _demo;
  final Duration _restoreWait;
  bool _disposed = false;

  bool _pageReady = false;
  final List<String> _queue = [];

  // ---- videos ----
  bool _adsStarted = false;
  bool _adsReady = false;
  bool _privacyRequired = false;
  RewardedAd? _rewarded;
  DateTime? _rewardedAt;
  bool _adLoading = false;
  int _adFailures = 0;
  String? _waitingSpot;
  String? _showingSpot;
  bool _earned = false;
  Timer? _adRetry;
  Timer? _adGiveUp;

  // ---- purchases ----
  StreamSubscription<List<PurchaseDetails>>? _sub;
  bool _billingReady = false;
  int _billingFailures = 0;
  Timer? _billingRetry;
  Timer? _productsRetry;
  final Map<String, bool> _consumable = {};
  final Map<String, ProductDetails> _details = {};
  final Map<String, PurchaseDetails> _unconfirmed = {};
  final Set<String> _confirming = {};
  final List<PurchaseDetails> _early = [];
  bool _productsSent = false;
  int? _restoreCount;

  /// Starts consent, videos and purchases. [ads] is off only in tests.
  void start({bool ads = true}) {
    if (ads) _startConsent();
    final p = _purchases;
    if (!_demo && p != null) {
      _sub = p.updates.listen(_onPurchases, onError: (Object e) => debugPrint('$_tag purchase updates: $e'));
      unawaited(_connectBilling());
    }
  }

  /// A new page is loading; it says ready again once the game is built.
  void pageLoading() {
    _pageReady = false;
    _queue.clear();
  }

  /// Back from the background: purchases may have finished meanwhile (pending payments, promo codes).
  void onResume() {
    if (_pageReady) _quietRestore();
  }

  void dispose() {
    _disposed = true;
    for (final t in [_adRetry, _adGiveUp, _billingRetry, _productsRetry]) {
      t?.cancel();
    }
    unawaited(_sub?.cancel());
    unawaited(_rewarded?.dispose());
    _rewarded = null;
  }

  /// A message from the page.
  void onMessage(String raw) {
    final Object? msg;
    try {
      msg = jsonDecode(raw);
    } catch (_) {
      return;
    }
    if (msg is! Map) return;
    final args = msg['a'] is List ? msg['a'] as List : const [];
    String arg(int i) => i < args.length && args[i] is String ? args[i] as String : '';
    switch (msg['m']) {
      case 'ready':
        _onPageReady(arg(0));
      case 'buy':
        unawaited(_buy(arg(0)));
      case 'finish':
        unawaited(_confirm(arg(0)));
      case 'restore':
        unawaited(_restore());
      case 'showAd':
        _playAd(arg(0));
      case 'privacyOptions':
        _showPrivacyOptions();
    }
  }

  // ------------------------------------------------------------------ page messages

  /// The JavaScript that hands one message to the page.
  @visibleForTesting
  static String messageJs(String type, Object data) {
    final payload = jsonEncode(jsonEncode(data))
        // Line and paragraph separators break a script in older engines.
        .replaceAll('\u2028', r'\u2028')
        .replaceAll('\u2029', r'\u2029');
    return 'window.cloverStore&&window.cloverStore.fromNative(${jsonEncode(type)},$payload)';
  }

  void _send(String type, Object data) {
    final js = messageJs(type, data);
    if (_pageReady) {
      _runQuietly(js);
    } else if (_queue.length < 100) {
      _queue.add(js);
    }
  }

  void _runQuietly(String js) {
    unawaited(_runJs(js).catchError((Object e) => debugPrint('$_tag page call failed: $e')));
  }

  void _sendState() => _send('state', {
    'ads': _adsReady,
    'billing': _billingReady,
    'privacy': _privacyRequired,
    'demo': _demo,
    'store': Platform.isIOS ? 'App Store' : 'Google Play',
  });

  void _onPageReady(String productsJson) {
    _consumable.clear();
    try {
      for (final p in jsonDecode(productsJson) as List) {
        final m = p as Map;
        _consumable[m['id'] as String] = m['consumable'] == true;
      }
    } catch (e) {
      debugPrint('$_tag bad product list from the page: $e');
    }
    _pageReady = true;
    final waiting = List.of(_queue);
    _queue.clear();
    waiting.forEach(_runQuietly);
    _sendState();
    if (_early.isNotEmpty) {
      final early = List.of(_early);
      _early.clear();
      _onPurchases(early);
    }
    if (_billingReady) {
      if (_productsSent) {
        _sendProducts();
      } else {
        unawaited(_queryProducts());
      }
      _quietRestore();
    }
  }

  // ------------------------------------------------------------------ consent and videos

  void _startConsent() {
    final info = ConsentInformation.instance;
    info.requestConsentInfoUpdate(
      ConsentRequestParameters(),
      () => ConsentForm.loadAndShowConsentFormIfRequired((_) => unawaited(_afterConsent())),
      (_) => unawaited(_afterConsent()),
    );
    // A choice made on an earlier start counts right away.
    unawaited(info.canRequestAds().then((ok) {
      if (ok) _startAds();
    }));
  }

  Future<void> _afterConsent() async {
    final info = ConsentInformation.instance;
    if (await info.canRequestAds()) _startAds();
    _privacyRequired =
        await info.getPrivacyOptionsRequirementStatus() == PrivacyOptionsRequirementStatus.required;
    _sendState();
  }

  void _showPrivacyOptions() {
    unawaited(ConsentForm.showPrivacyOptionsForm((_) => unawaited(_afterConsent())));
  }

  void _startAds() {
    if (_adsStarted || _disposed) return;
    _adsStarted = true;
    unawaited(() async {
      // A cozy game for everyone: family-safe videos only.
      await MobileAds.instance.updateRequestConfiguration(
        RequestConfiguration(maxAdContentRating: MaxAdContentRating.g),
      );
      await MobileAds.instance.initialize();
      if (_disposed) return;
      _adsReady = true;
      _sendState();
      _loadAd();
    }());
  }

  bool get _adFresh =>
      _rewarded != null &&
      _rewardedAt != null &&
      DateTime.now().difference(_rewardedAt!) < const Duration(minutes: 55); // ads expire after an hour

  void _loadAd() {
    _adRetry?.cancel();
    if (!_adsReady || _adLoading || _disposed || _adFresh) return;
    unawaited(_rewarded?.dispose());
    _rewarded = null;
    _adLoading = true;
    unawaited(RewardedAd.load(
      adUnitId: StoreConfig.rewardedUnit,
      request: const AdRequest(),
      rewardedAdLoadCallback: RewardedAdLoadCallback(
        onAdLoaded: (ad) {
          _adLoading = false;
          _adFailures = 0;
          if (_disposed) {
            unawaited(ad.dispose());
            return;
          }
          _rewarded = ad;
          _rewardedAt = DateTime.now();
          final spot = _waitingSpot;
          if (spot != null) {
            _waitingSpot = null;
            _adGiveUp?.cancel();
            _showLoaded(spot);
          }
        },
        onAdFailedToLoad: (error) {
          _adLoading = false;
          _adFailures++;
          debugPrint('$_tag no video: ${error.message}');
          if (_waitingSpot != null) {
            _adGiveUp?.cancel();
            _giveUpWaiting();
          }
          // Try again later, waiting longer after each miss (1, 2, 4 ... up to 16 minutes).
          _adRetry = Timer(Duration(minutes: 1 << min(4, _adFailures - 1)), _loadAd);
        },
      ),
    ));
  }

  void _playAd(String spot) {
    if (_showingSpot != null || _waitingSpot != null || !_adsReady) {
      _sendAd(spot, false, 'unavailable');
      return;
    }
    if (_adFresh) {
      _showLoaded(spot);
      return;
    }
    // No video yet: wait a few seconds for one.
    _waitingSpot = spot;
    _send('adLoading', {'spot': spot});
    _loadAd();
    if (_waitingSpot != null) _adGiveUp = Timer(const Duration(seconds: 8), _giveUpWaiting);
  }

  void _giveUpWaiting() {
    final spot = _waitingSpot;
    _waitingSpot = null;
    if (spot != null) _sendAd(spot, false, 'unavailable');
  }

  void _showLoaded(String spot) {
    final ad = _rewarded!;
    _rewarded = null;
    _showingSpot = spot;
    _earned = false;
    ad.fullScreenContentCallback = FullScreenContentCallback(
      onAdDismissedFullScreenContent: (ad) {
        unawaited(ad.dispose());
        // The reward callback can trail the close by a moment.
        Timer(const Duration(milliseconds: 250), () => _adDone(_earned ? null : 'closed'));
      },
      onAdFailedToShowFullScreenContent: (ad, error) {
        unawaited(ad.dispose());
        _adDone('unavailable');
      },
    );
    unawaited(ad.setImmersiveMode(true));
    unawaited(ad.show(onUserEarnedReward: (_, _) => _earned = true));
  }

  void _adDone(String? reason) {
    final spot = _showingSpot;
    _showingSpot = null;
    if (spot != null) _sendAd(spot, _earned && reason == null, reason);
    _earned = false;
    _loadAd();
  }

  void _sendAd(String spot, bool earned, String? reason) =>
      _send('ad', {'spot': spot, 'earned': earned, 'reason': reason ?? ''});

  // ------------------------------------------------------------------ purchases

  Future<void> _connectBilling() async {
    _billingRetry?.cancel();
    final p = _purchases;
    if (p == null || _disposed) return;
    var ok = false;
    try {
      ok = await p.isAvailable();
    } catch (e) {
      debugPrint('$_tag store unavailable: $e');
    }
    if (_disposed) return;
    _billingReady = ok;
    _sendState();
    if (ok) {
      _billingFailures = 0;
      if (_pageReady) {
        unawaited(_queryProducts());
        _quietRestore();
      }
    } else {
      _billingFailures++;
      _billingRetry = Timer(
        Duration(milliseconds: min(300000, 2000 << min(8, _billingFailures))),
        () => unawaited(_connectBilling()),
      );
    }
  }

  Future<void> _queryProducts() async {
    _productsRetry?.cancel();
    final p = _purchases;
    if (p == null || !_billingReady || _consumable.isEmpty) return;
    try {
      final r = await p.query(_consumable.keys.toSet());
      if (r.error != null) throw r.error!;
      for (final d in r.productDetails) {
        _details[d.id] = d;
      }
      if (r.notFoundIDs.isNotEmpty) {
        // Usually a product ID that is missing or inactive in Play Console or App Store Connect.
        debugPrint('$_tag ${r.notFoundIDs.length} products not found in the store: ${r.notFoundIDs}');
      }
      _productsSent = true;
      _sendProducts();
    } catch (e) {
      debugPrint('$_tag products not loaded: $e');
      _productsRetry = Timer(const Duration(seconds: 30), () => unawaited(_queryProducts()));
    }
  }

  void _sendProducts() =>
      _send('products', [for (final d in _details.values) {'id': d.id, 'price': d.price}]);

  Future<void> _buy(String id) async {
    final p = _purchases;
    final d = _details[id];
    if (p == null || !_billingReady || d == null) {
      _send('failed', {'id': id, 'reason': 'unavailable'});
      return;
    }
    try {
      if (await p.buy(d, consumable: _consumable[id] == true)) return;
    } catch (e) {
      debugPrint('$_tag purchase not started: $e');
    }
    _send('failed', {'id': id, 'reason': 'error'});
    // Often "already owned" after a lost save: owned items come back on their own here.
    _quietRestore();
  }

  void _onPurchases(List<PurchaseDetails> list) {
    final p = _purchases;
    if (p == null) return;
    // Until the page has listed its products we cannot tell packs from once-items: keep these.
    if (_consumable.isEmpty) {
      _early.addAll(list);
      return;
    }
    for (final d in list) {
      switch (d.status) {
        case PurchaseStatus.pending:
          _send('pending', {});
          continue;
        case PurchaseStatus.error:
        case PurchaseStatus.canceled:
          _send('failed', {
            'id': d.productID,
            'reason': d.status == PurchaseStatus.canceled ? 'canceled' : 'error',
          });
          unawaited(p.dismiss(d).catchError((Object e) => debugPrint('$_tag $e')));
          continue;
        case PurchaseStatus.purchased:
        case PurchaseStatus.restored:
          break;
      }
      if (!p.isPaid(d) || !_consumable.containsKey(d.productID)) continue;
      final token = p.tokenOf(d);
      if (token.isEmpty) continue;
      final restored = d.status == PurchaseStatus.restored;
      _unconfirmed[token] = d;
      if (restored && _restoreCount != null) _restoreCount = _restoreCount! + 1;
      _send('purchase', {'id': d.productID, 'token': token, 'restored': restored, 'qty': 1});
    }
  }

  /// The page saved the reward: now the store may forget the purchase (or mark it delivered).
  Future<void> _confirm(String token) async {
    final p = _purchases;
    final d = _unconfirmed[token];
    if (p == null || d == null || !_billingReady || _confirming.contains(token)) return;
    _confirming.add(token);
    try {
      // On failure it stays unconfirmed, and the store reports it again later.
      if (await p.confirm(d, consumable: _consumable[d.productID] == true)) _unconfirmed.remove(token);
    } catch (e) {
      debugPrint('$_tag could not confirm a purchase yet: $e');
    } finally {
      _confirming.remove(token);
    }
  }

  Future<void> _restore() async {
    final p = _purchases;
    if (p == null || !_billingReady) {
      _send('restored', {'count': 0, 'error': true});
      return;
    }
    _restoreCount = 0;
    try {
      await p.restore();
      // Restored purchases arrive on the update stream; give them a moment.
      await Future<void>.delayed(_restoreWait);
      _send('restored', {'count': _restoreCount ?? 0});
    } catch (e) {
      debugPrint('$_tag restore failed: $e');
      _send('restored', {'count': 0, 'error': true});
    } finally {
      _restoreCount = null;
    }
  }

  /// On Android, looks up owned purchases without asking the player (the App Store would ask
  /// for a password, so iOS only restores when the player taps Restore purchases).
  void _quietRestore() {
    final p = _purchases;
    if (p == null || !_billingReady || !p.quietRestore) return;
    unawaited(p.restore().catchError((Object e) => debugPrint('$_tag $e')));
  }
}

/// What the bridge needs from the app store, so tests can stand in for it.
abstract class PurchaseApi {
  Stream<List<PurchaseDetails>> get updates;
  Future<bool> isAvailable();
  Future<ProductDetailsResponse> query(Set<String> ids);
  Future<bool> buy(ProductDetails product, {required bool consumable});

  /// Consumes a pack or acknowledges a once-item; returns whether the store took it.
  Future<bool> confirm(PurchaseDetails purchase, {required bool consumable});

  /// Clears a failed or canceled purchase from the store's queue where it needs that (iOS).
  Future<void> dismiss(PurchaseDetails purchase);
  Future<void> restore();

  /// Whether [restore] may run without the player asking.
  bool get quietRestore;

  /// A value unique to one purchase, which the page remembers so it never gives a pack twice.
  String tokenOf(PurchaseDetails purchase);

  /// Paid for (a restored entry can still be waiting for payment on Android).
  bool isPaid(PurchaseDetails purchase);
}

/// Google Play and the App Store, through the in_app_purchase plugin.
class StorePurchases implements PurchaseApi {
  final InAppPurchase _iap = InAppPurchase.instance;

  @override
  Stream<List<PurchaseDetails>> get updates => _iap.purchaseStream;

  @override
  Future<bool> isAvailable() => _iap.isAvailable();

  @override
  Future<ProductDetailsResponse> query(Set<String> ids) => _iap.queryProductDetails(ids);

  @override
  Future<bool> buy(ProductDetails product, {required bool consumable}) {
    final param = PurchaseParam(productDetails: product);
    return consumable
        ? _iap.buyConsumable(purchaseParam: param, autoConsume: false)
        : _iap.buyNonConsumable(purchaseParam: param);
  }

  @override
  Future<bool> confirm(PurchaseDetails purchase, {required bool consumable}) async {
    if (Platform.isAndroid && consumable) {
      final r = await _iap.getPlatformAddition<InAppPurchaseAndroidPlatformAddition>().consumePurchase(purchase);
      return r.responseCode == BillingResponse.ok;
    }
    // Android: acknowledges (a no-op when already done). iOS: finishes the transaction,
    // which is also how a consumable is used up there.
    if (Platform.isAndroid || purchase.pendingCompletePurchase) await _iap.completePurchase(purchase);
    return true;
  }

  @override
  Future<void> dismiss(PurchaseDetails purchase) async {
    if (Platform.isIOS && purchase.pendingCompletePurchase) await _iap.completePurchase(purchase);
  }

  @override
  Future<void> restore() => _iap.restorePurchases();

  @override
  bool get quietRestore => Platform.isAndroid;

  @override
  String tokenOf(PurchaseDetails purchase) =>
      Platform.isAndroid ? purchase.verificationData.serverVerificationData : (purchase.purchaseID ?? '');

  @override
  bool isPaid(PurchaseDetails purchase) {
    if (purchase is GooglePlayPurchaseDetails) {
      return purchase.billingClientPurchase.purchaseState == PurchaseStateWrapper.purchased;
    }
    return true;
  }
}
