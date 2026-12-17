package com.cloverhollow.game;

import android.app.Activity;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import android.util.Base64;
import android.util.Log;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

import com.android.billingclient.api.AcknowledgePurchaseParams;
import com.android.billingclient.api.BillingClient;
import com.android.billingclient.api.BillingClientStateListener;
import com.android.billingclient.api.BillingFlowParams;
import com.android.billingclient.api.BillingResult;
import com.android.billingclient.api.ConsumeParams;
import com.android.billingclient.api.PendingPurchasesParams;
import com.android.billingclient.api.ProductDetails;
import com.android.billingclient.api.Purchase;
import com.android.billingclient.api.PurchasesUpdatedListener;
import com.android.billingclient.api.QueryProductDetailsParams;
import com.android.billingclient.api.QueryPurchasesParams;
import com.google.android.gms.ads.AdError;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.FullScreenContentCallback;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.RequestConfiguration;
import com.google.android.gms.ads.rewarded.RewardedAd;
import com.google.android.gms.ads.rewarded.RewardedAdLoadCallback;
import com.google.android.ump.ConsentInformation;
import com.google.android.ump.ConsentRequestParameters;
import com.google.android.ump.UserMessagingPlatform;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.nio.charset.StandardCharsets;
import java.security.KeyFactory;
import java.security.PublicKey;
import java.security.Signature;
import java.security.spec.X509EncodedKeySpec;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * Rewarded videos (AdMob, after the Google consent form where the law asks for one) and
 * in-app purchases (Google Play Billing) for the game page.
 *
 * <p>The page calls in through window.CloverNative (the {@link Js} methods below). Answers go back
 * through window.cloverStore.fromNative(type, json). Messages wait in a queue until the page has
 * said it is ready, and a page reloaded after a renderer crash simply says ready again.
 *
 * <p>A purchase is only confirmed to Google Play (consumed or acknowledged) when the page asks,
 * which it does after saving the reward. Anything not confirmed is reported again on the next
 * start or resume, and the page ignores what it has already given, so nothing is lost or doubled.
 *
 * <p>Everything here runs on the main thread: the page's calls arrive on a WebView thread and are
 * posted over, and library callbacks are posted too.
 */
final class StoreBridge implements PurchasesUpdatedListener {
    private static final String TAG = "CloverStore";
    /** How long a tap on a video button waits for a video that is still loading. */
    private static final long AD_WAIT_MS = 8000;
    /** Rewarded ads expire an hour after loading. */
    private static final long AD_MAX_AGE_MS = 55 * 60 * 1000;

    private final Activity activity;
    private final Handler main = new Handler(Looper.getMainLooper());

    private WebView web;
    private boolean pageReady;
    private final List<String> queue = new ArrayList<>();

    // ---- videos ----
    private ConsentInformation consent;
    private boolean adsStarted;
    private boolean adsReady;
    private RewardedAd rewarded;
    private long rewardedAt;
    private boolean adLoading;
    private int adFailures;
    private String waitingSpot;
    private String showingSpot;
    private boolean earned;
    private final Runnable adRetry = this::loadAd;
    private final Runnable adGiveUp = () -> {
        String spot = waitingSpot;
        waitingSpot = null;
        if (spot != null) sendAd(spot, false, "unavailable");
    };

    // ---- purchases ----
    private BillingClient billing;
    private boolean billingReady;
    private int billingFailures;
    private final Map<String, Boolean> consumable = new HashMap<>();
    private final Map<String, ProductDetails> details = new HashMap<>();
    private final Map<String, Purchase> unconfirmed = new HashMap<>();
    private final Set<String> confirming = new HashSet<>();
    private boolean productsSent;
    private final Runnable billingRetry = this::connectBilling;
    private final Runnable productsRetry = this::queryProducts;

    StoreBridge(Activity activity) {
        this.activity = activity;
        startConsent();
        if (!BuildConfig.DEMO_SHOP) {
            billing = BillingClient.newBuilder(activity)
                    .setListener(this)
                    .enablePendingPurchases(PendingPurchasesParams.newBuilder().enableOneTimeProducts().build())
                    .build();
            connectBilling();
        }
    }

    /** Gives a new page the bridge. Call before the page loads. */
    void attach(WebView view) {
        web = view;
        pageReady = false;
        queue.clear();
        view.addJavascriptInterface(new Js(view), "CloverNative");
    }

    void onResume() {
        // Purchases can finish while the game is in the background (pending payments, promo codes).
        if (pageReady && billingReady) queryPurchases(false);
    }

    void onDestroy() {
        main.removeCallbacksAndMessages(null);
        if (billing != null) billing.endConnection();
        web = null;
    }

    // ------------------------------------------------------------------ page messages

    private void send(String type, Object data) {
        String js = "window.cloverStore&&window.cloverStore.fromNative(" + JSONObject.quote(type) + ","
                + JSONObject.quote(String.valueOf(data)) + ")";
        if (pageReady && web != null) web.evaluateJavascript(js, null);
        else if (queue.size() < 100) queue.add(js);
    }

    private static JSONObject json(Object... kv) {
        JSONObject o = new JSONObject();
        try {
            for (int i = 0; i + 1 < kv.length; i += 2) o.put((String) kv[i], kv[i + 1]);
        } catch (JSONException ignored) {
            // keys are constants
        }
        return o;
    }

    private void sendState() {
        boolean privacy = consent != null && consent.getPrivacyOptionsRequirementStatus()
                == ConsentInformation.PrivacyOptionsRequirementStatus.REQUIRED;
        send("state", json("ads", adsReady, "billing", billingReady, "privacy", privacy, "demo", BuildConfig.DEMO_SHOP));
    }

    private void onPageReady(String productsJson) {
        consumable.clear();
        try {
            JSONArray list = new JSONArray(productsJson);
            for (int i = 0; i < list.length(); i++) {
                JSONObject p = list.getJSONObject(i);
                consumable.put(p.getString("id"), p.optBoolean("consumable"));
            }
        } catch (JSONException e) {
            Log.w(TAG, "Bad product list from the page", e);
        }
        pageReady = true;
        for (String js : queue) web.evaluateJavascript(js, null);
        queue.clear();
        sendState();
        if (billingReady) {
            if (productsSent) sendProducts();
            else queryProducts();
            queryPurchases(false);
        }
    }

    /** What the page may call. Each call hops to the main thread; calls from an old page are dropped. */
    private final class Js {
        private final WebView view;

        Js(WebView view) {
            this.view = view;
        }

        private void run(Runnable r) {
            main.post(() -> {
                if (view == web) r.run();
            });
        }

        @JavascriptInterface
        public void ready(String productsJson) {
            run(() -> onPageReady(productsJson));
        }

        @JavascriptInterface
        public void buy(String id) {
            run(() -> launchPurchase(id));
        }

        @JavascriptInterface
        public void finish(String token, boolean ignored) {
            run(() -> confirm(token));
        }

        @JavascriptInterface
        public void restore() {
            run(() -> {
                if (billingReady) queryPurchases(true);
                else send("restored", json("count", 0, "error", true));
            });
        }

        @JavascriptInterface
        public void showAd(String spot) {
            run(() -> playAd(spot));
        }

        @JavascriptInterface
        public void privacyOptions() {
            run(StoreBridge.this::showPrivacyOptions);
        }
    }

    // ------------------------------------------------------------------ consent and videos

    private void startConsent() {
        consent = UserMessagingPlatform.getConsentInformation(activity);
        ConsentRequestParameters params = new ConsentRequestParameters.Builder().build();
        consent.requestConsentInfoUpdate(activity, params,
                () -> main.post(() -> UserMessagingPlatform.loadAndShowConsentFormIfRequired(activity,
                        error -> main.post(this::afterConsent))),
                error -> main.post(this::afterConsent));
        // A choice made on an earlier start counts right away.
        if (consent.canRequestAds()) startAds();
    }

    private void afterConsent() {
        if (consent.canRequestAds()) startAds();
        sendState();
    }

    private void showPrivacyOptions() {
        UserMessagingPlatform.showPrivacyOptionsForm(activity, error -> main.post(this::afterConsent));
    }

    private void startAds() {
        if (adsStarted) return;
        adsStarted = true;
        // A cozy game for everyone: family-safe videos only.
        MobileAds.setRequestConfiguration(new RequestConfiguration.Builder()
                .setMaxAdContentRating(RequestConfiguration.MAX_AD_CONTENT_RATING_G)
                .build());
        new Thread(() -> MobileAds.initialize(activity, status -> main.post(() -> {
            adsReady = true;
            sendState();
            loadAd();
        })), "ads-init").start();
    }

    private void loadAd() {
        main.removeCallbacks(adRetry);
        if (!adsReady || adLoading || activity.isFinishing()) return;
        if (rewarded != null && SystemClock.elapsedRealtime() - rewardedAt < AD_MAX_AGE_MS) return;
        rewarded = null;
        adLoading = true;
        RewardedAd.load(activity, BuildConfig.REWARDED_UNIT, new AdRequest.Builder().build(), new RewardedAdLoadCallback() {
            @Override
            public void onAdLoaded(RewardedAd ad) {
                main.post(() -> {
                    adLoading = false;
                    adFailures = 0;
                    rewarded = ad;
                    rewardedAt = SystemClock.elapsedRealtime();
                    String spot = waitingSpot;
                    if (spot != null) {
                        waitingSpot = null;
                        main.removeCallbacks(adGiveUp);
                        showLoaded(spot);
                    }
                });
            }

            @Override
            public void onAdFailedToLoad(LoadAdError error) {
                main.post(() -> {
                    adLoading = false;
                    adFailures++;
                    Log.i(TAG, "No video: " + error.getMessage());
                    if (waitingSpot != null) {
                        main.removeCallbacks(adGiveUp);
                        adGiveUp.run();
                    }
                    // Try again later, waiting longer after each miss (1, 2, 4 ... up to 16 minutes).
                    main.postDelayed(adRetry, 60_000L << Math.min(4, adFailures - 1));
                });
            }
        });
    }

    private void playAd(String spot) {
        if (showingSpot != null || waitingSpot != null || !adsReady) {
            sendAd(spot, false, "unavailable");
            return;
        }
        if (rewarded != null && SystemClock.elapsedRealtime() - rewardedAt < AD_MAX_AGE_MS) {
            showLoaded(spot);
            return;
        }
        // No video yet: wait a few seconds for one.
        waitingSpot = spot;
        send("adLoading", json("spot", spot));
        loadAd();
        if (waitingSpot != null) main.postDelayed(adGiveUp, AD_WAIT_MS);
    }

    private void showLoaded(String spot) {
        RewardedAd ad = rewarded;
        rewarded = null;
        showingSpot = spot;
        earned = false;
        ad.setFullScreenContentCallback(new FullScreenContentCallback() {
            @Override
            public void onAdDismissedFullScreenContent() {
                // The reward callback can trail the close by a moment.
                main.postDelayed(() -> adDone(earned ? null : "closed"), 250);
            }

            @Override
            public void onAdFailedToShowFullScreenContent(AdError error) {
                main.post(() -> adDone("unavailable"));
            }
        });
        ad.setImmersiveMode(true);
        ad.show(activity, item -> main.post(() -> earned = true));
    }

    private void adDone(String reason) {
        String spot = showingSpot;
        showingSpot = null;
        if (spot != null) sendAd(spot, earned && reason == null, reason);
        earned = false;
        loadAd();
    }

    private void sendAd(String spot, boolean gotReward, String reason) {
        send("ad", json("spot", spot, "earned", gotReward, "reason", reason == null ? "" : reason));
    }

    // ------------------------------------------------------------------ purchases

    private void connectBilling() {
        if (billing == null || activity.isFinishing()) return;
        billing.startConnection(new BillingClientStateListener() {
            @Override
            public void onBillingSetupFinished(BillingResult result) {
                main.post(() -> {
                    billingReady = result.getResponseCode() == BillingClient.BillingResponseCode.OK;
                    sendState();
                    if (billingReady) {
                        billingFailures = 0;
                        if (pageReady) {
                            queryProducts();
                            queryPurchases(false);
                        }
                    } else {
                        Log.i(TAG, "Google Play Billing unavailable: " + result.getDebugMessage());
                        retryBilling();
                    }
                });
            }

            @Override
            public void onBillingServiceDisconnected() {
                main.post(() -> {
                    billingReady = false;
                    sendState();
                    retryBilling();
                });
            }
        });
    }

    private void retryBilling() {
        billingFailures++;
        main.removeCallbacks(billingRetry);
        main.postDelayed(billingRetry, Math.min(5 * 60_000L, 2_000L << Math.min(8, billingFailures)));
    }

    private void queryProducts() {
        main.removeCallbacks(productsRetry);
        if (!billingReady || consumable.isEmpty()) return;
        List<QueryProductDetailsParams.Product> list = new ArrayList<>();
        for (String id : consumable.keySet()) {
            list.add(QueryProductDetailsParams.Product.newBuilder()
                    .setProductId(id)
                    .setProductType(BillingClient.ProductType.INAPP)
                    .build());
        }
        billing.queryProductDetailsAsync(QueryProductDetailsParams.newBuilder().setProductList(list).build(),
                (result, found) -> main.post(() -> {
                    if (result.getResponseCode() != BillingClient.BillingResponseCode.OK || found == null) {
                        Log.i(TAG, "Products not loaded: " + result.getDebugMessage());
                        main.postDelayed(productsRetry, 30_000);
                        return;
                    }
                    for (ProductDetails d : found.getProductDetailsList()) details.put(d.getProductId(), d);
                    if (!found.getUnfetchedProductList().isEmpty()) {
                        // Usually a product ID that is missing or inactive in Play Console.
                        Log.w(TAG, found.getUnfetchedProductList().size() + " products not found in Play Console: "
                                + found.getUnfetchedProductList());
                    }
                    productsSent = true;
                    sendProducts();
                }));
    }

    private void sendProducts() {
        JSONArray out = new JSONArray();
        for (ProductDetails d : details.values()) {
            ProductDetails.OneTimePurchaseOfferDetails offer = d.getOneTimePurchaseOfferDetails();
            if (offer != null) out.put(json("id", d.getProductId(), "price", offer.getFormattedPrice()));
        }
        send("products", out);
    }

    private void launchPurchase(String id) {
        ProductDetails d = details.get(id);
        if (!billingReady || d == null) {
            send("failed", json("id", id, "reason", "unavailable"));
            return;
        }
        BillingFlowParams.ProductDetailsParams.Builder item =
                BillingFlowParams.ProductDetailsParams.newBuilder().setProductDetails(d);
        ProductDetails.OneTimePurchaseOfferDetails offer = d.getOneTimePurchaseOfferDetails();
        if (offer != null && offer.getOfferToken() != null) item.setOfferToken(offer.getOfferToken());
        BillingResult r = billing.launchBillingFlow(activity, BillingFlowParams.newBuilder()
                .setProductDetailsParamsList(Collections.singletonList(item.build()))
                .build());
        int code = r.getResponseCode();
        if (code == BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED) queryPurchases(false);
        else if (code != BillingClient.BillingResponseCode.OK) send("failed", json("id", id, "reason", "error"));
    }

    @Override
    public void onPurchasesUpdated(BillingResult result, List<Purchase> purchases) {
        main.post(() -> {
            int code = result.getResponseCode();
            if (code == BillingClient.BillingResponseCode.OK && purchases != null) {
                for (Purchase p : purchases) report(p, false);
            } else if (code == BillingClient.BillingResponseCode.USER_CANCELED) {
                send("failed", json("reason", "canceled"));
            } else if (code == BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED) {
                queryPurchases(false);
            } else {
                send("failed", json("reason", "error"));
            }
        });
    }

    private void queryPurchases(boolean asked) {
        if (!billingReady) return;
        billing.queryPurchasesAsync(QueryPurchasesParams.newBuilder().setProductType(BillingClient.ProductType.INAPP).build(),
                (result, purchases) -> main.post(() -> {
                    if (result.getResponseCode() != BillingClient.BillingResponseCode.OK) {
                        if (asked) send("restored", json("count", 0, "error", true));
                        return;
                    }
                    int n = 0;
                    for (Purchase p : purchases) {
                        if (p.getPurchaseState() == Purchase.PurchaseState.PURCHASED && report(p, true)) n++;
                    }
                    if (asked) send("restored", json("count", n));
                }));
    }

    /** Hands a paid purchase to the page. Returns whether it was one of the game's products. */
    private boolean report(Purchase p, boolean restored) {
        if (p.getPurchaseState() == Purchase.PurchaseState.PENDING) {
            if (!restored) send("pending", json());
            return false;
        }
        if (p.getPurchaseState() != Purchase.PurchaseState.PURCHASED) return false;
        if (!signedByPlay(p)) {
            Log.w(TAG, "Ignoring a purchase without a valid Google Play signature");
            return false;
        }
        boolean ours = false;
        for (Purchase.Product item : p.getProductsList()) {
            String id = item.getProductId();
            if (!consumable.containsKey(id)) continue;
            ours = true;
            // A once-item that Google Play already has as acknowledged is still sent, so a new
            // phone or a cleared save gets it back; the page gives it only if it is missing.
            unconfirmed.put(p.getPurchaseToken(), p);
            send("purchase", json("id", id, "token", p.getPurchaseToken(), "restored", restored, "qty", item.getQuantity()));
        }
        return ours;
    }

    /** The page saved the reward: consume a pack so it can be bought again, or acknowledge a once-item. */
    private void confirm(String token) {
        Purchase p = unconfirmed.get(token);
        if (p == null || !billingReady || confirming.contains(token)) return;
        boolean pack = false;
        for (Purchase.Product item : p.getProductsList()) pack |= Boolean.TRUE.equals(consumable.get(item.getProductId()));
        if (!pack && p.isAcknowledged()) {
            unconfirmed.remove(token);
            return;
        }
        confirming.add(token);
        if (pack) {
            billing.consumeAsync(ConsumeParams.newBuilder().setPurchaseToken(token).build(),
                    (result, t) -> main.post(() -> confirmed(token, result)));
        } else {
            billing.acknowledgePurchase(AcknowledgePurchaseParams.newBuilder().setPurchaseToken(token).build(),
                    result -> main.post(() -> confirmed(token, result)));
        }
    }

    private void confirmed(String token, BillingResult result) {
        confirming.remove(token);
        // On failure it stays unconfirmed; the next start or resume reports it again.
        if (result.getResponseCode() == BillingClient.BillingResponseCode.OK) unconfirmed.remove(token);
        else Log.i(TAG, "Could not confirm a purchase yet: " + result.getDebugMessage());
    }

    /**
     * With your app's licence key from Play Console in monetization.properties, purchases must carry
     * Google Play's signature. Without a key the check is skipped (Google Play still took the payment).
     */
    private static boolean signedByPlay(Purchase p) {
        String key = BuildConfig.PLAY_LICENSE_KEY;
        if (key.isEmpty()) return true;
        try {
            PublicKey pub = KeyFactory.getInstance("RSA").generatePublic(
                    new X509EncodedKeySpec(Base64.decode(key, Base64.DEFAULT)));
            Signature sig = Signature.getInstance("SHA1withRSA");
            sig.initVerify(pub);
            sig.update(p.getOriginalJson().getBytes(StandardCharsets.UTF_8));
            return sig.verify(Base64.decode(p.getSignature(), Base64.DEFAULT));
        } catch (Exception e) {
            return false;
        }
    }
}
