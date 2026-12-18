import 'dart:async';
import 'dart:io' show Platform;

import 'package:flutter/foundation.dart' show kDebugMode;
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';
import 'package:webview_flutter/webview_flutter.dart';
import 'package:webview_flutter_android/webview_flutter_android.dart';
import 'package:webview_flutter_wkwebview/webview_flutter_wkwebview.dart';

import 'config.dart';
import 'store_bridge.dart';

/// Matches the game's sky, so start-up and the title screen blend together.
const _sky = Color(0xFFBFE8FF);

/// The whole game in one file (game, 3D engine and font), written by `npm run build`.
const _gameAsset = 'assets/game/index.html';

/// On iOS the page gets this made-up address as its home, so its saved farm has a fixed place
/// to live. Nothing is ever loaded from it: names ending in .invalid never resolve.
const _iosHome = 'https://cloverhollow.invalid/';

/// Android only: sends the app to the background instead of closing it (see MainActivity.kt).
const _appChannel = MethodChannel('clover/app');

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  unawaited(SystemChrome.setPreferredOrientations([DeviceOrientation.portraitUp]));
  unawaited(SystemChrome.setEnabledSystemUIMode(SystemUiMode.immersiveSticky));
  runApp(const CloverHollowApp());
}

class CloverHollowApp extends StatelessWidget {
  const CloverHollowApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(
      title: 'Clover Hollow',
      color: _sky,
      debugShowCheckedModeBanner: false,
      home: GameScreen(),
    );
  }
}

/// Clover Hollow is a web game (JavaScript and Three.js). This screen runs it full screen in a
/// web view from the app's own files, so it plays offline; only the optional videos and the
/// shop go online. The page exposes window.cloverApp (pause, resume, back), which the app calls.
class GameScreen extends StatefulWidget {
  const GameScreen({super.key});

  @override
  State<GameScreen> createState() => _GameScreenState();
}

class _GameScreenState extends State<GameScreen> with WidgetsBindingObserver {
  late final WebViewController _web;
  late final StoreBridge _store;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
    _web = _createWebView();
    _store = StoreBridge(
      runJs: _web.runJavaScript,
      purchases: StoreConfig.demoShop ? null : StorePurchases(),
    );
    _store.start();
    unawaited(_load());
  }

  @override
  void dispose() {
    WidgetsBinding.instance.removeObserver(this);
    _store.dispose();
    super.dispose();
  }

  WebViewController _createWebView() {
    final PlatformWebViewControllerCreationParams params = WebViewPlatform.instance is WebKitWebViewPlatform
        ? WebKitWebViewControllerCreationParams(
            allowsInlineMediaPlayback: true,
            mediaTypesRequiringUserAction: const <PlaybackMediaTypes>{},
          )
        : const PlatformWebViewControllerCreationParams();
    final web = WebViewController.fromPlatformCreationParams(params);
    unawaited(web.setJavaScriptMode(JavaScriptMode.unrestricted));
    unawaited(web.setBackgroundColor(_sky));
    unawaited(web.enableZoom(false));
    unawaited(web.addJavaScriptChannel('CloverChannel', onMessageReceived: (m) => _store.onMessage(m.message)));
    unawaited(web.setNavigationDelegate(NavigationDelegate(
      // Stay on the bundled game; ignore any other navigation.
      onNavigationRequest: (r) => _isGame(r.url) ? NavigationDecision.navigate : NavigationDecision.prevent,
      onPageStarted: (_) => _store.pageLoading(),
      onWebResourceError: (e) {
        // The page's renderer stopped (iOS reclaims it under memory pressure): start it again.
        // The farm is saved every few seconds, so little or nothing is lost.
        if (e.errorType == WebResourceErrorType.webContentProcessTerminated) unawaited(_load());
      },
    )));

    final platform = web.platform;
    if (platform is AndroidWebViewController) {
      unawaited(AndroidWebViewController.enableDebugging(kDebugMode));
      unawaited(platform.setMediaPlaybackRequiresUserGesture(false));
      // The HUD is laid out in fixed sizes; system font scaling would break it.
      unawaited(platform.setTextZoom(100));
      unawaited(platform.setOverScrollMode(WebViewOverScrollMode.never));
      unawaited(platform.setVerticalScrollBarEnabled(false));
      unawaited(platform.setHorizontalScrollBarEnabled(false));
      unawaited(platform.setAllowContentAccess(false));
      unawaited(platform.setGeolocationEnabled(false));
    } else if (platform is WebKitWebViewController) {
      unawaited(platform.setInspectable(kDebugMode));
      unawaited(platform.setAllowsBackForwardNavigationGestures(false));
    }
    return web;
  }

  static bool _isGame(String url) =>
      url.startsWith('file:///android_asset/') || url.startsWith(_iosHome) || url.startsWith('about:');

  Future<void> _load() async {
    if (Platform.isIOS) {
      await _web.loadHtmlString(await rootBundle.loadString(_gameAsset), baseUrl: _iosHome);
    } else {
      // Same file:// home as the earlier Android app, so farms saved there carry over.
      await _web.loadFlutterAsset(_gameAsset);
    }
  }

  void _callGame(String method) {
    unawaited(_web
        .runJavaScript('window.cloverApp&&window.cloverApp.$method()')
        .catchError((Object _) {}));
  }

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (state == AppLifecycleState.paused) {
      _callGame('pause');
    } else if (state == AppLifecycleState.resumed) {
      unawaited(SystemChrome.setEnabledSystemUIMode(SystemUiMode.immersiveSticky));
      _callGame('resume');
      _store.onResume();
    }
  }

  /// Back closes an open window in the game; otherwise the game goes to the background, still saved.
  Future<void> _back() async {
    Object? used;
    try {
      used = await _web.runJavaScriptReturningResult('(window.cloverApp&&window.cloverApp.back())===true');
    } catch (_) {}
    if (used == true || used == 'true') return;
    try {
      await _appChannel.invokeMethod<void>('background');
    } catch (_) {
      await SystemNavigator.pop();
    }
  }

  @override
  Widget build(BuildContext context) {
    return PopScope(
      canPop: false,
      onPopInvokedWithResult: (didPop, _) {
        if (!didPop) unawaited(_back());
      },
      child: ColoredBox(
        color: _sky,
        // Keeps the game clear of camera cutouts, rounded corners and the home indicator.
        child: SafeArea(child: WebViewWidget(controller: _web)),
      ),
    );
  }
}
