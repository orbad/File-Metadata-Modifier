import java.util.Properties

plugins {
    id("com.android.application")
}

// Release signing comes from android/keystore.properties (not in git):
//   storeFile=clover-hollow.jks
//   storePassword=...
//   keyAlias=clover-hollow
//   keyPassword=...
// Without it, release builds are signed with the debug key.
val keystoreProps = Properties().apply {
    val f = rootProject.file("keystore.properties")
    if (f.exists()) f.inputStream().use { load(it) }
}

// Rewarded videos and the shop. Your own IDs go in android/monetization.properties
// (copy monetization.properties.example). Without that file the app is a demo build:
// Google's test videos, and a shop that gives items for free and says so.
// Debug builds always use Google's test videos, so your AdMob account never sees test traffic.
val monetProps = Properties().apply {
    val f = rootProject.file("monetization.properties")
    if (f.exists()) f.inputStream().use { load(it) }
}
val testAdmobApp = "ca-app-pub-3940256099942544~3347511713"
val testRewardedUnit = "ca-app-pub-3940256099942544/5224354917"
val admobApp: String = monetProps.getProperty("admob.appId", "").trim()
val rewardedUnit: String = monetProps.getProperty("admob.rewardedUnitId", "").trim()
val playKey: String = monetProps.getProperty("play.licenseKey", "").trim()
val liveStore = admobApp.isNotEmpty() && rewardedUnit.isNotEmpty()
fun quoted(v: String) = "\"" + v.replace("\\", "\\\\").replace("\"", "\\\"") + "\""

android {
    namespace = "com.cloverhollow.game"
    compileSdk = 36

    defaultConfig {
        applicationId = "com.cloverhollow.game"
        minSdk = 24
        targetSdk = 36
        versionCode = 6
        versionName = "4.1"

        manifestPlaceholders["admobAppId"] = if (liveStore) admobApp else testAdmobApp
        buildConfigField("String", "REWARDED_UNIT", quoted(if (liveStore) rewardedUnit else testRewardedUnit))
        buildConfigField("String", "PLAY_LICENSE_KEY", quoted(playKey))
        buildConfigField("boolean", "DEMO_SHOP", (!liveStore).toString())
    }

    buildFeatures {
        buildConfig = true
    }

    signingConfigs {
        if (keystoreProps.isNotEmpty()) {
            create("release") {
                storeFile = rootProject.file(keystoreProps.getProperty("storeFile"))
                storePassword = keystoreProps.getProperty("storePassword")
                keyAlias = keystoreProps.getProperty("keyAlias")
                keyPassword = keystoreProps.getProperty("keyPassword")
            }
        }
    }

    buildTypes {
        debug {
            manifestPlaceholders["admobAppId"] = testAdmobApp
            buildConfigField("String", "REWARDED_UNIT", quoted(testRewardedUnit))
        }
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
            signingConfig = signingConfigs.findByName("release") ?: signingConfigs.getByName("debug")
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}

dependencies {
    implementation("com.google.android.gms:play-services-ads:25.6.0")
    implementation("com.google.android.ump:user-messaging-platform:4.0.0")
    implementation("com.android.billingclient:billing:9.2.1")
}

// A Play Store bundle must carry your own IDs, never the demo shop.
tasks.matching { it.name == "bundleRelease" }.configureEach {
    doFirst {
        if (!liveStore) throw GradleException(
            "Add your AdMob app ID and rewarded unit ID to android/monetization.properties " +
                "(see monetization.properties.example) before building the Play Store bundle.")
    }
}

tasks.withType<JavaCompile>().configureEach {
    options.compilerArgs.add("-Xlint:deprecation")
}
