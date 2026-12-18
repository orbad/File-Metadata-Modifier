import 'dart:io' show Platform;

import 'package:flutter/foundation.dart' show kDebugMode;

/// Ad and shop settings, from `--dart-define-from-file=monetization.json` at build time
/// (see monetization.example.json). Without your own rewarded unit IDs the app is a demo:
/// Google's test videos, and a shop that gives everything for free and says so.
/// Debug builds always use Google's test videos, so your AdMob account never sees test traffic.
class StoreConfig {
  static const _testRewardedAndroid = 'ca-app-pub-3940256099942544/5224354917';
  static const _testRewardedIos = 'ca-app-pub-3940256099942544/1712485313';
  static const _rewardedAndroid = String.fromEnvironment('ADMOB_REWARDED_ANDROID');
  static const _rewardedIos = String.fromEnvironment('ADMOB_REWARDED_IOS');

  static String get _ownUnit => Platform.isIOS ? _rewardedIos : _rewardedAndroid;

  /// No IDs of your own: free demo shop, test videos.
  static bool get demoShop => _ownUnit.isEmpty;

  static String get rewardedUnit {
    if (kDebugMode || demoShop) return Platform.isIOS ? _testRewardedIos : _testRewardedAndroid;
    return _ownUnit;
  }
}
