package com.cloverhollow.game

import android.media.AudioManager
import android.os.Bundle
import android.view.WindowManager
import io.flutter.embedding.android.FlutterActivity
import io.flutter.embedding.engine.FlutterEngine
import io.flutter.plugin.common.MethodChannel

/**
 * The Flutter app that runs Clover Hollow (lib/main.dart). Same package and class name as the
 * earlier Java app, so this installs over it as an update and launcher shortcuts keep working.
 */
class MainActivity : FlutterActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        volumeControlStream = AudioManager.STREAM_MUSIC
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
    }

    override fun configureFlutterEngine(flutterEngine: FlutterEngine) {
        super.configureFlutterEngine(flutterEngine)
        // Back with no game window open: go to the background, still running and saved.
        MethodChannel(flutterEngine.dartExecutor.binaryMessenger, "clover/app").setMethodCallHandler { call, result ->
            when (call.method) {
                "background" -> {
                    moveTaskToBack(true)
                    result.success(null)
                }
                else -> result.notImplemented()
            }
        }
    }
}
