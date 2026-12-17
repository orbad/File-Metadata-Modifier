package com.cloverhollow.game;

import android.annotation.SuppressLint;
import android.annotation.TargetApi;
import android.app.Activity;
import android.content.pm.ApplicationInfo;
import android.graphics.Insets;
import android.media.AudioManager;
import android.os.Build;
import android.os.Bundle;
import android.view.DisplayCutout;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.window.OnBackInvokedDispatcher;
import android.widget.FrameLayout;

/**
 * Clover Hollow runs as a full-screen WebView over the game's bundled HTML and JavaScript.
 * The game itself loads only from the APK's assets and never goes online: the WebView blocks
 * network loads. The page exposes window.cloverApp (pause, resume, back), which the activity calls.
 * Optional rewarded videos and the shop go through {@link StoreBridge} (window.CloverNative).
 */
public class MainActivity extends Activity {
    private static final String ASSET_ROOT = "file:///android_asset/";
    private static final String START_URL = ASSET_ROOT + "index.html";

    private FrameLayout root;
    private WebView web;
    private StoreBridge store;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setVolumeControlStream(AudioManager.STREAM_MUSIC);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        WebView.setWebContentsDebuggingEnabled((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0);

        root = new FrameLayout(this);
        root.setBackgroundColor(getColor(R.color.sky));
        root.setOnApplyWindowInsetsListener(this::applyInsets);
        setContentView(root);
        hideSystemBars();
        if (Build.VERSION.SDK_INT >= 33) Api33.onBack(this, this::handleBack);

        store = new StoreBridge(this);
        attachWebView();
    }

    @SuppressLint("SetJavaScriptEnabled")
    private void attachWebView() {
        web = new WebView(this);
        web.setBackgroundColor(getColor(R.color.sky));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        web.setHapticFeedbackEnabled(false);
        web.setLongClickable(false);
        web.setOnLongClickListener(v -> true);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setBlockNetworkLoads(true);
        s.setGeolocationEnabled(false);
        s.setSupportMultipleWindows(false);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        // The HUD is laid out in fixed sizes; system font scaling would break it.
        s.setTextZoom(100);

        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                // Stay on the bundled game; ignore any other navigation.
                return !request.getUrl().toString().startsWith(ASSET_ROOT);
            }

            @Override
            public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                // The page's renderer crashed or was reclaimed for memory: start a fresh one.
                // The farm is saved every few seconds, so little or nothing is lost.
                if (view == web) {
                    root.removeView(web);
                    web.destroy();
                    web = null;
                    attachWebView();
                }
                return true;
            }
        });

        root.addView(web, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        store.attach(web);
        web.loadUrl(START_URL);
    }

    private void callGame(String method) {
        if (web != null) web.evaluateJavascript("window.cloverApp&&window.cloverApp." + method + "()", null);
    }

    /** Back closes an open window in the game; otherwise the game goes to the background, still saved. */
    private void handleBack() {
        if (web == null) {
            moveTaskToBack(true);
            return;
        }
        web.evaluateJavascript("(window.cloverApp&&window.cloverApp.back())===true", used -> {
            if (!"true".equals(used)) moveTaskToBack(true);
        });
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        // Only reached before Android 13; newer versions use the callback registered in onCreate.
        handleBack();
    }

    @Override
    protected void onResume() {
        super.onResume();
        hideSystemBars();
        if (web != null) web.onResume();
        callGame("resume");
        store.onResume();
    }

    @Override
    protected void onPause() {
        callGame("pause");
        if (web != null) web.onPause();
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        store.onDestroy();
        if (web != null) {
            root.removeView(web);
            web.destroy();
            web = null;
        }
        super.onDestroy();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideSystemBars();
    }

    /** Immersive full screen: system bars stay hidden until swiped in. */
    @SuppressWarnings("deprecation")
    private void hideSystemBars() {
        Window w = getWindow();
        if (Build.VERSION.SDK_INT >= 30) {
            w.setDecorFitsSystemWindows(false);
            WindowInsetsController c = w.getInsetsController();
            if (c != null) {
                c.hide(WindowInsets.Type.systemBars());
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            w.getDecorView().setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                            | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                            | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_FULLSCREEN);
        }
    }

    /**
     * Keeps the game clear of camera cutouts (and of system bars, if a window mode keeps them shown),
     * then consumes the insets so the page does not pad for them a second time.
     */
    @SuppressWarnings("deprecation")
    private WindowInsets applyInsets(View v, WindowInsets insets) {
        if (Build.VERSION.SDK_INT >= 30) {
            Insets i = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
            v.setPadding(i.left, i.top, i.right, i.bottom);
            return WindowInsets.CONSUMED;
        }
        if (Build.VERSION.SDK_INT >= 28) {
            DisplayCutout cut = insets.getDisplayCutout();
            if (cut != null) {
                v.setPadding(cut.getSafeInsetLeft(), cut.getSafeInsetTop(), cut.getSafeInsetRight(), cut.getSafeInsetBottom());
            } else {
                v.setPadding(0, 0, 0, 0);
            }
            return insets.consumeSystemWindowInsets().consumeDisplayCutout();
        }
        return insets.consumeSystemWindowInsets();
    }

    @TargetApi(33)
    private static final class Api33 {
        static void onBack(Activity activity, Runnable action) {
            activity.getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    OnBackInvokedDispatcher.PRIORITY_DEFAULT, action::run);
        }
    }
}
