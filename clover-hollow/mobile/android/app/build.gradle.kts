import groovy.json.JsonSlurper
import java.util.Base64
import java.util.Properties

plugins {
    id("com.android.application")
    // The Flutter Gradle Plugin must be applied after the Android and Kotlin Gradle plugins.
    id("dev.flutter.flutter-gradle-plugin")
}

// Release signing reuses the key of the earlier Android app (clover-hollow/android/keystore.properties,
// kept out of git), so this app installs over it as an update and keeps the farm.
// Without that file, release builds are signed with the debug key.
val keystoreFile = rootProject.file("../../android/keystore.properties")
val keystoreProps = Properties().apply {
    if (keystoreFile.exists()) keystoreFile.inputStream().use { load(it) }
}

// Your AdMob IDs live in mobile/monetization.json (copy monetization.example.json; kept out of
// git). The same file is passed to Flutter with --dart-define-from-file for the ad unit IDs.
// Without it the app is a demo build: Google's test videos and a free shop that says so.
val monetFile = rootProject.file("../monetization.json")
@Suppress("UNCHECKED_CAST")
val monet: Map<String, Any?> =
    if (monetFile.exists()) JsonSlurper().parse(monetFile) as Map<String, Any?> else emptyMap()
val testAdmobApp = "ca-app-pub-3940256099942544~3347511713"
val admobApp = (monet["ADMOB_APP_ID_ANDROID"] as? String)?.trim().orEmpty()

android {
    namespace = "com.cloverhollow.game"
    compileSdk = flutter.compileSdkVersion
    ndkVersion = flutter.ndkVersion

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    defaultConfig {
        applicationId = "com.cloverhollow.game"
        minSdk = maxOf(24, flutter.minSdkVersion)
        targetSdk = flutter.targetSdkVersion
        // From pubspec.yaml (version: name+code).
        versionCode = flutter.versionCode
        versionName = flutter.versionName
        manifestPlaceholders["admobAppId"] = admobApp.ifEmpty { testAdmobApp }
    }

    signingConfigs {
        if (keystoreProps.isNotEmpty()) {
            create("release") {
                storeFile = File(keystoreFile.parentFile, keystoreProps.getProperty("storeFile"))
                storePassword = keystoreProps.getProperty("storePassword")
                keyAlias = keystoreProps.getProperty("keyAlias")
                keyPassword = keystoreProps.getProperty("keyPassword")
            }
        }
    }

    buildTypes {
        debug {
            // Debug builds always use Google's test videos.
            manifestPlaceholders["admobAppId"] = testAdmobApp
        }
        release {
            signingConfig = signingConfigs.findByName("release") ?: signingConfigs.getByName("debug")
        }
    }
}

kotlin {
    compilerOptions {
        jvmTarget = org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17
    }
}

flutter {
    source = "../.."
}

// A Play Store bundle must carry your own IDs, never the demo shop: both the app ID here and
// the rewarded unit ID that Flutter gets through --dart-define-from-file=monetization.json.
val dartDefines: List<String> = (findProperty("dart-defines") as String?).orEmpty()
    .split(",").filter { it.isNotBlank() }
    .map { String(Base64.getDecoder().decode(it)) }
tasks.matching { it.name == "bundleRelease" }.configureEach {
    doFirst {
        val unit = dartDefines.any { it.startsWith("ADMOB_REWARDED_ANDROID=") && it.length > "ADMOB_REWARDED_ANDROID=".length }
        if (admobApp.isEmpty() || !unit) throw GradleException(
            "Fill in mobile/monetization.json (see monetization.example.json) and build with " +
                "`npm run app:aab` (or --dart-define-from-file=monetization.json) before making the Play Store bundle.")
    }
}
