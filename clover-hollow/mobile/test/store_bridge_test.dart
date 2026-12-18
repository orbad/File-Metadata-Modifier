import 'dart:async';
import 'dart:convert';

import 'package:clover_hollow/store_bridge.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:in_app_purchase/in_app_purchase.dart';

/// Stands in for Google Play / the App Store.
class FakeStore implements PurchaseApi {
  final _updates = StreamController<List<PurchaseDetails>>.broadcast();
  bool available = true;
  bool quiet = true;
  bool confirmOk = true;
  Set<String>? queried;
  final bought = <String>[];
  final confirmed = <String>[];
  final dismissed = <String>[];
  int restores = 0;
  List<PurchaseDetails> onRestore = [];

  void emit(List<PurchaseDetails> list) => _updates.add(list);

  @override
  Stream<List<PurchaseDetails>> get updates => _updates.stream;
  @override
  Future<bool> isAvailable() async => available;
  @override
  Future<ProductDetailsResponse> query(Set<String> ids) async {
    queried = ids;
    final known = {'seeds_25': '€1,09', 'farmers_pass': '€4,99'};
    return ProductDetailsResponse(
      productDetails: [
        for (final e in known.entries)
          if (ids.contains(e.key))
            ProductDetails(id: e.key, title: e.key, description: '', price: e.value, rawPrice: 1, currencyCode: 'EUR'),
      ],
      notFoundIDs: ids.where((i) => !known.containsKey(i)).toList(),
    );
  }

  @override
  Future<bool> buy(ProductDetails product, {required bool consumable}) async {
    bought.add('${product.id}:$consumable');
    return true;
  }

  @override
  Future<bool> confirm(PurchaseDetails purchase, {required bool consumable}) async {
    await Future<void>.delayed(const Duration(milliseconds: 5));
    confirmed.add('${purchase.productID}:$consumable');
    return confirmOk;
  }

  @override
  Future<void> dismiss(PurchaseDetails purchase) async => dismissed.add(purchase.productID);
  @override
  Future<void> restore() async {
    restores++;
    if (onRestore.isNotEmpty) emit(onRestore);
  }

  @override
  bool get quietRestore => quiet;
  @override
  String tokenOf(PurchaseDetails purchase) => purchase.purchaseID ?? '';
  @override
  bool isPaid(PurchaseDetails purchase) => purchase.verificationData.source != 'unpaid';
}

PurchaseDetails purchase(String id, String token, PurchaseStatus status, {String source = 'test'}) =>
    PurchaseDetails(
      purchaseID: token,
      productID: id,
      verificationData: PurchaseVerificationData(localVerificationData: '', serverVerificationData: token, source: source),
      transactionDate: '0',
      status: status,
    );

/// The page's side: what it was sent, decoded.
class Page {
  final calls = <String>[];
  Future<void> run(String js) async => calls.add(js);

  List<(String, Object?)> get messages => [
    for (final js in calls)
      if (RegExp(r'^window\.cloverStore&&window\.cloverStore\.fromNative\((".*?"),(".*")\)$').firstMatch(js)
          case final m?)
        (jsonDecode(m.group(1)!) as String, jsonDecode(jsonDecode(m.group(2)!) as String)),
  ];

  List<Object?> of(String type) => [for (final (t, d) in messages) if (t == type) d];
}

const products = '[{"id":"seeds_25","consumable":true},{"id":"farmers_pass","consumable":false},{"id":"outfit_royal","consumable":false}]';

String msg(String m, [List<Object?> a = const []]) => jsonEncode({'m': m, 'a': a});

Future<void> settle() async {
  for (var i = 0; i < 30; i++) {
    await Future<void>.delayed(const Duration(milliseconds: 1));
  }
}

void main() {
  late Page page;
  late FakeStore store;
  late StoreBridge bridge;

  setUp(() {
    page = Page();
    store = FakeStore();
    bridge = StoreBridge(runJs: page.run, purchases: store, demo: false, restoreWait: const Duration(milliseconds: 20));
  });
  tearDown(() => bridge.dispose());

  test('messages wait for the page, then the state says the store is ready', () async {
    bridge.start(ads: false);
    await settle();
    expect(page.calls, isEmpty, reason: 'nothing reaches a page that is not ready');
    bridge.onMessage(msg('ready', [products]));
    await settle();
    final states = page.of('state').cast<Map>();
    expect(states.last, {'ads': false, 'billing': true, 'privacy': false, 'demo': false, 'store': 'Google Play'});
  });

  test('prices for the page\'s products; unknown ones are left out', () async {
    bridge.start(ads: false);
    bridge.onMessage(msg('ready', [products]));
    await settle();
    expect(store.queried, {'seeds_25', 'farmers_pass', 'outfit_royal'});
    final sent = page.of('products').last as List;
    expect(sent, containsAll([{'id': 'seeds_25', 'price': '€1,09'}, {'id': 'farmers_pass', 'price': '€4,99'}]));
    expect(sent.length, 2);
  });

  test('buying passes the pack or once-item kind to the store', () async {
    bridge.start(ads: false);
    bridge.onMessage(msg('ready', [products]));
    await settle();
    bridge.onMessage(msg('buy', ['seeds_25']));
    bridge.onMessage(msg('buy', ['farmers_pass']));
    bridge.onMessage(msg('buy', ['outfit_royal']));
    await settle();
    expect(store.bought, ['seeds_25:true', 'farmers_pass:false']);
    expect(page.of('failed').last, {'id': 'outfit_royal', 'reason': 'unavailable'}, reason: 'no price, no purchase');
  });

  test('a paid purchase goes to the page and is confirmed once, after the page says so', () async {
    bridge.start(ads: false);
    bridge.onMessage(msg('ready', [products]));
    await settle();
    store.emit([purchase('seeds_25', 'tok-1', PurchaseStatus.purchased)]);
    await settle();
    expect(page.of('purchase').last, {'id': 'seeds_25', 'token': 'tok-1', 'restored': false, 'qty': 1});
    expect(store.confirmed, isEmpty, reason: 'not before the page saved the reward');
    bridge.onMessage(msg('finish', ['tok-1', true]));
    bridge.onMessage(msg('finish', ['tok-1', true]));
    await settle();
    expect(store.confirmed, ['seeds_25:true'], reason: 'a double finish confirms once');
    bridge.onMessage(msg('finish', ['tok-1', true]));
    await settle();
    expect(store.confirmed.length, 1, reason: 'already confirmed');
  });

  test('a failed confirm is tried again when the page finishes again', () async {
    bridge.start(ads: false);
    bridge.onMessage(msg('ready', [products]));
    await settle();
    store.confirmOk = false;
    store.emit([purchase('farmers_pass', 'tok-2', PurchaseStatus.purchased)]);
    await settle();
    bridge.onMessage(msg('finish', ['tok-2', false]));
    await settle();
    store.confirmOk = true;
    bridge.onMessage(msg('finish', ['tok-2', false]));
    await settle();
    expect(store.confirmed, ['farmers_pass:false', 'farmers_pass:false']);
  });

  test('purchases that arrive before the page is ready are kept for it', () async {
    bridge.start(ads: false);
    await settle();
    store.emit([purchase('seeds_25', 'early', PurchaseStatus.purchased)]);
    await settle();
    expect(page.of('purchase'), isEmpty);
    bridge.onMessage(msg('ready', [products]));
    await settle();
    expect(page.of('purchase').single, {'id': 'seeds_25', 'token': 'early', 'restored': false, 'qty': 1});
  });

  test('pending, canceled and failed purchases; unpaid and foreign ones are ignored', () async {
    bridge.start(ads: false);
    bridge.onMessage(msg('ready', [products]));
    await settle();
    store.emit([
      purchase('seeds_25', 'p', PurchaseStatus.pending),
      purchase('seeds_25', 'c', PurchaseStatus.canceled),
      purchase('farmers_pass', 'e', PurchaseStatus.error),
      purchase('seeds_25', 'u', PurchaseStatus.restored, source: 'unpaid'),
      purchase('some_other_app_item', 'x', PurchaseStatus.purchased),
    ]);
    await settle();
    expect(page.of('pending').length, 1);
    expect(page.of('failed'), [{'id': 'seeds_25', 'reason': 'canceled'}, {'id': 'farmers_pass', 'reason': 'error'}]);
    expect(store.dismissed, ['seeds_25', 'farmers_pass']);
    expect(page.of('purchase'), isEmpty);
  });

  test('restore counts what came back', () async {
    store.quiet = false;
    bridge.start(ads: false);
    bridge.onMessage(msg('ready', [products]));
    await settle();
    store.onRestore = [
      purchase('farmers_pass', 'r1', PurchaseStatus.restored),
      purchase('outfit_royal', 'r2', PurchaseStatus.restored),
    ];
    bridge.onMessage(msg('restore'));
    await Future<void>.delayed(const Duration(milliseconds: 80));
    expect(page.of('restored').single, {'count': 2});
    expect((page.of('purchase').first as Map)['restored'], true);
  });

  test('Android looks up owned purchases quietly on ready and on resume; iOS does not', () async {
    bridge.start(ads: false);
    bridge.onMessage(msg('ready', [products]));
    await settle();
    expect(store.restores, 1);
    bridge.onResume();
    await settle();
    expect(store.restores, 2);

    final page2 = Page();
    final ios = FakeStore()..quiet = false;
    final b2 = StoreBridge(runJs: page2.run, purchases: ios, demo: false)..start(ads: false);
    b2.onMessage(msg('ready', [products]));
    await settle();
    b2.onResume();
    await settle();
    expect(ios.restores, 0);
    b2.dispose();
  });

  test('without the store, restore reports an error and buying fails kindly', () async {
    store.available = false;
    bridge.start(ads: false);
    bridge.onMessage(msg('ready', [products]));
    await settle();
    expect((page.of('state').last as Map)['billing'], false);
    bridge.onMessage(msg('restore'));
    bridge.onMessage(msg('buy', ['seeds_25']));
    await settle();
    expect(page.of('restored').single, {'count': 0, 'error': true});
    expect(page.of('failed').single, {'id': 'seeds_25', 'reason': 'unavailable'});
  });

  test('demo build: says so, and has no store', () async {
    final p = Page();
    final demo = StoreBridge(runJs: p.run, demo: true)..start(ads: false);
    demo.onMessage(msg('ready', [products]));
    await settle();
    expect((p.of('state').last as Map)['demo'], true);
    expect((p.of('state').last as Map)['billing'], false);
    demo.dispose();
  });

  test('a video asked for before videos are ready answers "unavailable" at once', () async {
    bridge.start(ads: false);
    bridge.onMessage(msg('ready', [products]));
    await settle();
    bridge.onMessage(msg('showAd', ['booster']));
    await settle();
    expect(page.of('ad').single, {'spot': 'booster', 'earned': false, 'reason': 'unavailable'});
  });

  test('a reloaded page gets the state and prices again', () async {
    bridge.start(ads: false);
    bridge.onMessage(msg('ready', [products]));
    await settle();
    bridge.pageLoading();
    page.calls.clear();
    bridge.onMessage(msg('ready', [products]));
    await settle();
    expect(page.of('state'), isNotEmpty);
    expect(page.of('products'), isNotEmpty);
  });

  test('odd messages are ignored, and text reaches the page intact', () {
    bridge.onMessage('not json');
    bridge.onMessage('[1,2]');
    bridge.onMessage(msg('nonsense'));
    final js = StoreBridge.messageJs('purchase', {'id': 'a"b\'c</script>\n\u2028'});
    final m = RegExp(r'fromNative\((".*?"),(".*")\)$').firstMatch(js)!;
    expect(jsonDecode(jsonDecode(m.group(2)!) as String), {'id': 'a"b\'c</script>\n\u2028'});
    expect(js.contains('\n'), false);
  });
}
