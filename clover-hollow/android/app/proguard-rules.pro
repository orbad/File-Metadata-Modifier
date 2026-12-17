# The game page calls these through window.CloverNative.
-keepclassmembers class com.cloverhollow.game.StoreBridge$Js {
    @android.webkit.JavascriptInterface <methods>;
}
-keepattributes JavascriptInterface
