package com.bananaclicker.neon;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.os.VibratorManager;
import android.provider.Settings;
import android.util.Base64;
import android.util.DisplayMetrics;
import android.util.Log;
import android.view.DisplayCutout;
import android.view.Gravity;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.ConsoleMessage;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.ScrollView;
import android.widget.TextView;

import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.KeyFactory;
import java.security.MessageDigest;
import java.security.PublicKey;
import java.security.Signature;
import java.security.spec.X509EncodedKeySpec;
import java.text.SimpleDateFormat;
import java.util.Arrays;
import java.util.Date;
import java.util.HashSet;
import java.util.Locale;
import java.util.Set;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class MainActivity extends Activity {

    private static final String TAG = "NeonClicker";
    private static final String PREFS_NAME = "neon_banana_prefs";
    private static final String KEY_SAVE = "game_save_v1";
    private static final String KEY_LAST_CRASH = "last_crash_log";
    private static final String KEY_OTA_ACTIVE_VER = "ota_active_web_ver";
    private static final String KEY_OTA_BAD_VER = "ota_bad_web_ver";
    private static final String KEY_OTA_LAST_CHECK_DAY = "ota_last_check_day";

    private static final String BUNDLED_URL = "file:///android_asset/index.html";
    private static final String ALLOWED_ASSET_PREFIX = "file:///android_asset/";

    // OTA configuration (strict HTTPS single origin + ECDSA P-256 signature verification)
    private static final String OTA_ORIGIN = "https://clicker.aiurat.vip/";
    private static final String OTA_MANIFEST_URL = OTA_ORIGIN + "manifest.json";
    private static final String OTA_PUBKEY_SPKI_B64 =
            "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE7Fc5SpH5jbK+hB8yADXFOliYy00pJHlt0f1F5bjT5e5vzTbV8x1tH7OOqZv4j7stM67NugoRcB9DflFljylZvg==";
    private static final Set<String> OTA_ALLOWED_FILES = new HashSet<>(Arrays.asList(
            "index.html", "style.css", "heroes.js", "app.js"
    ));
    private static final int MAX_SAVE_CHARS = 262_144;
    private static final int MAX_SHARE_CHARS = 65_536;
    private static final int MAX_MANIFEST_BYTES = 32_768;
    private static final int MAX_WEB_FILE_BYTES = 1_048_576; // 1 MB per asset file
    private static final int MAX_APK_BYTES = 15_728_640; // 15 MB
    private static final long OTA_HEALTH_TIMEOUT_MS = 6_000L;
    private static final String BUNDLED_WEB_VERSION = "2.1.1";

    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private final ExecutorService otaExecutor = Executors.newSingleThreadExecutor();

    private WebView webView;
    private FrameLayout root;
    private int insetTopPx = 0;
    private int insetBottomPx = 0;
    private int insetLeftPx = 0;
    private int insetRightPx = 0;
    private boolean pageLoaded = false;

    private String otaAllowedPrefix = "";
    private boolean loadingOtaBundle = false;
    private boolean otaHealthyConfirmed = false;
    private volatile String pendingWebVersion = null;
    private volatile String pendingApkVersion = null;
    private volatile String otaStatusText = "Установлена встроенная версия";

    private final Runnable otaWatchdog = () -> {
        if (loadingOtaBundle && !otaHealthyConfirmed) {
            Log.w(TAG, "OTA bundle failed health check, rolling back to bundled assets");
            rollbackOta();
        }
    };

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        final Thread.UncaughtExceptionHandler defaultHandler =
                Thread.getDefaultUncaughtExceptionHandler();
        Thread.setDefaultUncaughtExceptionHandler((thread, throwable) -> {
            try {
                String log = Log.getStackTraceString(throwable);
                getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
                        .edit()
                        .putString(KEY_LAST_CRASH, log)
                        .commit();
            } catch (Throwable ignored) {
            }
            if (defaultHandler != null) defaultHandler.uncaughtException(thread, throwable);
        });

        try {
            File activeDir = getOtaActiveDir();
            otaAllowedPrefix = Uri.fromFile(activeDir).toString() + "/";

            root = new FrameLayout(this);
            root.setBackgroundColor(Color.parseColor("#16122C"));
            setContentView(root);

            // Edge-to-edge AFTER setContentView so DecorView is ready (fixes CMF Phone 1 / Nothing OS)
            root.post(this::configureEdgeToEdgeSafe);

            webView = createWebView();
            root.addView(webView, new FrameLayout.LayoutParams(
                    FrameLayout.LayoutParams.MATCH_PARENT,
                    FrameLayout.LayoutParams.MATCH_PARENT
            ));

            root.setOnApplyWindowInsetsListener((v, insets) -> {
                try {
                    updateInsets(insets);
                    pushInsetsToWebView();
                } catch (Throwable t) {
                    Log.w(TAG, "insets error", t);
                }
                return insets;
            });

            root.post(() -> {
                try { root.requestApplyInsets(); } catch (Throwable ignored) {}
            });

            loadCurrentGameBundle();

            // Silent background OTA check (throttled)
            checkForUpdatesInternal(false);
        } catch (Throwable t) {
            Log.e(TAG, "Fatal onCreate error", t);
            showFallbackError(t);
        }
    }

    private File getOtaBaseDir() {
        return new File(getFilesDir(), "web_ota");
    }

    private File getOtaActiveDir() {
        return new File(getOtaBaseDir(), "active");
    }

    private File getOtaStagingDir() {
        return new File(getOtaBaseDir(), "staging");
    }

    private void loadCurrentGameBundle() {
        SharedPreferences prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        String activeVer = prefs.getString(KEY_OTA_ACTIVE_VER, "");
        String badVer = prefs.getString(KEY_OTA_BAD_VER, "");
        File indexFile = new File(getOtaActiveDir(), "index.html");

        otaHealthyConfirmed = false;
        mainHandler.removeCallbacks(otaWatchdog);

        if (!activeVer.isEmpty() && !activeVer.equals(badVer)
                && compareVersions(activeVer, BUNDLED_WEB_VERSION) >= 0
                && indexFile.isFile() && allOtaFilesPresent(getOtaActiveDir())) {
            loadingOtaBundle = true;
            otaStatusText = "Активна OTA v" + activeVer;
            mainHandler.postDelayed(otaWatchdog, OTA_HEALTH_TIMEOUT_MS);
            webView.loadUrl(Uri.fromFile(indexFile).toString());
        } else {
            loadingOtaBundle = false;
            otaStatusText = "Встроенная v" + BUNDLED_WEB_VERSION;
            webView.loadUrl(BUNDLED_URL);
        }
    }

    private boolean allOtaFilesPresent(File dir) {
        for (String name : OTA_ALLOWED_FILES) {
            File f = new File(dir, name);
            if (!f.isFile() || f.length() <= 0) return false;
        }
        return true;
    }

    private void rollbackOta() {
        SharedPreferences prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        String bad = prefs.getString(KEY_OTA_ACTIVE_VER, "");
        prefs.edit()
                .putString(KEY_OTA_BAD_VER, bad)
                .remove(KEY_OTA_ACTIVE_VER)
                .apply();
        loadingOtaBundle = false;
        otaStatusText = "Откат к встроенной v" + BUNDLED_WEB_VERSION;
        if (webView != null && !isDestroyed()) {
            webView.loadUrl(BUNDLED_URL);
        }
    }

    private boolean isAllowedWebViewUrl(String url) {
        if (url == null) return false;
        if (url.startsWith(ALLOWED_ASSET_PREFIX)) return true;
        return !otaAllowedPrefix.isEmpty() && url.startsWith(otaAllowedPrefix);
    }

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    private WebView createWebView() {
        WebView wv = new WebView(this);
        wv.setBackgroundColor(Color.parseColor("#16122C"));
        wv.setOverScrollMode(View.OVER_SCROLL_NEVER);
        wv.setVerticalScrollBarEnabled(false);
        wv.setHorizontalScrollBarEnabled(false);
        wv.setHapticFeedbackEnabled(true);
        // NOTE: Do NOT force View.LAYER_TYPE_HARDWARE — causes crashes on MediaTek/Mali (CMF Phone 1)
        wv.setOnLongClickListener(v -> true);
        wv.setLongClickable(false);

        WebSettings settings = wv.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);
        settings.setTextZoom(100);
        settings.setDefaultTextEncodingName("UTF-8");
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setAllowContentAccess(false);
        settings.setAllowFileAccess(true); // needed strictly for internal getFilesDir()/web_ota/active/
        settings.setAllowFileAccessFromFileURLs(false);
        settings.setAllowUniversalAccessFromFileURLs(false);
        settings.setGeolocationEnabled(false);
        settings.setSaveFormData(false);

        wv.addJavascriptInterface(new BananaBridge(this), "BananaNative");

        wv.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                if (request == null || request.getUrl() == null) return true;
                return !isAllowedWebViewUrl(request.getUrl().toString());
            }

            @SuppressWarnings("deprecation")
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                return !isAllowedWebViewUrl(url);
            }

            @Override
            public android.webkit.WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                if (request == null || request.getUrl() == null) return null;
                String url = request.getUrl().toString();
                if (url.startsWith(ALLOWED_ASSET_PREFIX) || isAllowedWebViewUrl(url)) {
                    return super.shouldInterceptRequest(view, request);
                }
                return new android.webkit.WebResourceResponse(
                        "text/plain",
                        "UTF-8",
                        403,
                        "Forbidden",
                        null,
                        new java.io.ByteArrayInputStream(new byte[0])
                );
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                pageLoaded = true;
                pushInsetsToWebView();
                if (pendingApkVersion != null) {
                    notifyJsOta("apk", pendingApkVersion, "Готова новая версия APK v" + pendingApkVersion);
                } else if (pendingWebVersion != null) {
                    notifyJsOta("web", pendingWebVersion, "Скачано обновление v" + pendingWebVersion + "!");
                }
            }

            @Override
            public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                Log.w(TAG, "WebView render process gone, recovering...");
                try {
                    if (loadingOtaBundle) rollbackOta();
                    if (root != null && view != null) {
                        root.removeView(view);
                        view.destroy();
                    }
                    pageLoaded = false;
                    webView = createWebView();
                    if (root != null) {
                        root.addView(webView, new FrameLayout.LayoutParams(
                                FrameLayout.LayoutParams.MATCH_PARENT,
                                FrameLayout.LayoutParams.MATCH_PARENT
                        ));
                        loadCurrentGameBundle();
                    }
                    return true;
                } catch (Throwable t) {
                    Log.e(TAG, "Failed to recover WebView", t);
                    return false;
                }
            }
        });

        wv.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onConsoleMessage(ConsoleMessage consoleMessage) {
                return super.onConsoleMessage(consoleMessage);
            }
        });

        return wv;
    }

    // ===================== SECURE OTA ENGINE =====================
    private String todayKey() {
        return new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date());
    }

    private void checkForUpdatesInternal(boolean manual) {
        SharedPreferences prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        String today = todayKey();
        if (!manual && today.equals(prefs.getString(KEY_OTA_LAST_CHECK_DAY, ""))) {
            return;
        }
        prefs.edit().putString(KEY_OTA_LAST_CHECK_DAY, today).apply();

        otaExecutor.execute(() -> {
            try {
                byte[] rawManifest = httpGetBytes(OTA_MANIFEST_URL, MAX_MANIFEST_BYTES);
                JSONObject envelope = new JSONObject(new String(rawManifest, StandardCharsets.UTF_8));
                String payloadB64 = envelope.getString("payload");
                String sigB64 = envelope.getString("signature");

                byte[] payloadBytes = Base64.decode(payloadB64, Base64.DEFAULT);
                byte[] sigBytes = Base64.decode(sigB64, Base64.DEFAULT);
                if (!verifyEcdsaSignature(payloadBytes, sigBytes)) {
                    throw new SecurityException("Invalid OTA manifest signature");
                }

                JSONObject manifest = new JSONObject(new String(payloadBytes, StandardCharsets.UTF_8));
                int currentApkCode = getCurrentVersionCode();
                int minApkCode = manifest.optInt("minApkVersionCode", 1);

                // 1) Check optional APK update first
                int remoteApkCode = manifest.optInt("apkVersionCode", 0);
                String remoteApkVer = manifest.optString("apkVersionName", "");
                String remoteApkUrl = manifest.optString("apkUrl", "");
                String remoteApkSha = manifest.optString("apkSha256", "");
                if (remoteApkCode > currentApkCode && isSafeOtaUrl(remoteApkUrl) && isValidSha256Hex(remoteApkSha)) {
                    downloadAndVerifyApk(remoteApkUrl, remoteApkSha, remoteApkVer);
                    otaStatusText = "Готова APK v" + remoteApkVer;
                    notifyJsOta("apk", remoteApkVer, "Готова новая версия APK v" + remoteApkVer);
                    return;
                }

                // 2) Check Web-bundle OTA update
                String remoteWebVer = manifest.optString("webVersion", "");
                if (remoteWebVer.isEmpty() || minApkCode > currentApkCode) {
                    otaStatusText = "Установлена актуальная версия";
                    if (manual) postJsStatus("Установлена последняя версия");
                    return;
                }

                String activeWebVer = prefs.getString(KEY_OTA_ACTIVE_VER, BUNDLED_WEB_VERSION);
                if (compareVersions(activeWebVer, BUNDLED_WEB_VERSION) < 0) {
                    activeWebVer = BUNDLED_WEB_VERSION;
                }
                String badVer = prefs.getString(KEY_OTA_BAD_VER, "");

                if (compareVersions(remoteWebVer, activeWebVer) <= 0 || remoteWebVer.equals(badVer)) {
                    otaStatusText = "Актуально (v" + activeWebVer + ")";
                    if (manual) postJsStatus("Обновлений нет (v" + activeWebVer + ")");
                    return;
                }

                JSONObject files = manifest.getJSONObject("files");
                File staging = getOtaStagingDir();
                deleteDirRecursive(staging);
                if (!staging.mkdirs()) throw new IllegalStateException("Cannot create OTA staging dir");

                for (String name : OTA_ALLOWED_FILES) {
                    JSONObject meta = files.getJSONObject(name);
                    String relUrl = meta.getString("url");
                    String expectedSha = meta.getString("sha256");
                    if (!isSafeOtaUrl(relUrl) || !isValidSha256Hex(expectedSha)) {
                        throw new SecurityException("Invalid file descriptor: " + name);
                    }
                    byte[] data = httpGetBytes(relUrl, MAX_WEB_FILE_BYTES);
                    String actualSha = sha256Hex(data);
                    if (!expectedSha.equalsIgnoreCase(actualSha)) {
                        throw new SecurityException("SHA-256 mismatch for " + name);
                    }
                    File out = new File(staging, name);
                    try (FileOutputStream fos = new FileOutputStream(out)) {
                        fos.write(data);
                    }
                }

                // Atomic swap staging -> active
                File active = getOtaActiveDir();
                File backup = new File(getOtaBaseDir(), "prev");
                deleteDirRecursive(backup);
                if (active.exists() && !active.renameTo(backup)) {
                    deleteDirRecursive(active);
                }
                if (!staging.renameTo(active)) {
                    if (backup.exists()) backup.renameTo(active);
                    throw new IllegalStateException("Failed to activate OTA bundle");
                }
                deleteDirRecursive(backup);

                prefs.edit()
                        .putString(KEY_OTA_ACTIVE_VER, remoteWebVer)
                        .remove(KEY_OTA_BAD_VER)
                        .apply();
                pendingWebVersion = remoteWebVer;
                otaStatusText = "Скачано v" + remoteWebVer + " — перезапусти";
                notifyJsOta("web", remoteWebVer, "Скачано обновление v" + remoteWebVer + "!");
            } catch (Throwable t) {
                Log.w(TAG, "OTA check skipped/failed: " + t.getMessage());
                deleteDirRecursive(getOtaStagingDir());
                if (manual) postJsStatus("Не удалось проверить обновления");
            }
        });
    }

    private void downloadAndVerifyApk(String url, String expectedSha, String versionName) throws Exception {
        byte[] apkBytes = httpGetBytes(url, MAX_APK_BYTES);
        String actualSha = sha256Hex(apkBytes);
        if (!expectedSha.equalsIgnoreCase(actualSha)) {
            throw new SecurityException("APK SHA-256 mismatch");
        }
        File dir = new File(getCacheDir(), ApkProvider.REL_DIR);
        if (!dir.exists() && !dir.mkdirs()) throw new IllegalStateException("Cannot create apk cache dir");
        File out = new File(dir, ApkProvider.APK_NAME);
        try (FileOutputStream fos = new FileOutputStream(out)) {
            fos.write(apkBytes);
        }
        pendingApkVersion = versionName;
    }

    private void triggerInstallPendingApk() {
        try {
            File apk = new File(new File(getCacheDir(), ApkProvider.REL_DIR), ApkProvider.APK_NAME);
            if (!apk.isFile()) {
                postJsStatus("APK не найден, проверь обновления заново");
                return;
            }
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                    && !getPackageManager().canRequestPackageInstalls()) {
                Intent perm = new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                        Uri.parse("package:" + getPackageName()));
                perm.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(perm);
                postJsStatus("Разреши установку обновлений и нажми снова");
                return;
            }
            Intent install = new Intent(Intent.ACTION_VIEW);
            install.setDataAndType(ApkProvider.getApkUri(), "application/vnd.android.package-archive");
            install.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(install);
        } catch (Throwable t) {
            Log.w(TAG, "APK install launch failed", t);
            postJsStatus("Не удалось открыть установщик");
        }
    }

    private boolean verifyEcdsaSignature(byte[] data, byte[] sigBytes) {
        try {
            byte[] keyBytes = Base64.decode(OTA_PUBKEY_SPKI_B64, Base64.DEFAULT);
            PublicKey pub = KeyFactory.getInstance("EC").generatePublic(new X509EncodedKeySpec(keyBytes));
            Signature sig = Signature.getInstance("SHA256withECDSA");
            sig.initVerify(pub);
            sig.update(data);
            return sig.verify(sigBytes);
        } catch (Throwable t) {
            Log.e(TAG, "ECDSA verification error", t);
            return false;
        }
    }

    private byte[] httpGetBytes(String urlStr, int maxBytes) throws Exception {
        if (!isSafeOtaUrl(urlStr)) throw new SecurityException("Blocked URL");
        HttpURLConnection conn = (HttpURLConnection) new URL(urlStr).openConnection();
        conn.setInstanceFollowRedirects(false);
        conn.setConnectTimeout(5000);
        conn.setReadTimeout(12000);
        conn.setRequestMethod("GET");
        conn.setRequestProperty("Cache-Control", "no-cache");
        conn.setRequestProperty("User-Agent", "CaP-C/" + getCurrentVersionName());
        try {
            int code = conn.getResponseCode();
            if (code != 200) throw new IllegalStateException("HTTP " + code);
            int contentLen = conn.getContentLength();
            if (contentLen > maxBytes) throw new SecurityException("Payload too large");
            try (InputStream in = conn.getInputStream();
                 ByteArrayOutputStream out = new ByteArrayOutputStream()) {
                byte[] buf = new byte[8192];
                int n;
                int total = 0;
                while ((n = in.read(buf)) != -1) {
                    total += n;
                    if (total > maxBytes) throw new SecurityException("Payload exceeded limit");
                    out.write(buf, 0, n);
                }
                return out.toByteArray();
            }
        } finally {
            conn.disconnect();
        }
    }

    private static boolean isSafeOtaUrl(String url) {
        return url != null && url.startsWith(OTA_ORIGIN) && !url.contains("..");
    }

    private static boolean isValidSha256Hex(String s) {
        return s != null && s.length() == 64 && s.matches("^[0-9a-fA-F]{64}$");
    }

    private static String sha256Hex(byte[] data) throws Exception {
        MessageDigest md = MessageDigest.getInstance("SHA-256");
        byte[] digest = md.digest(data);
        StringBuilder sb = new StringBuilder(64);
        for (byte b : digest) sb.append(String.format("%02x", b));
        return sb.toString();
    }

    private static int compareVersions(String a, String b) {
        String[] pa = a.split("\\.");
        String[] pb = b.split("\\.");
        int len = Math.max(pa.length, pb.length);
        for (int i = 0; i < len; i++) {
            int va = 0;
            int vb = 0;
            try { if (i < pa.length) va = Integer.parseInt(pa[i].replaceAll("[^0-9]", "")); } catch (Throwable ignored) {}
            try { if (i < pb.length) vb = Integer.parseInt(pb[i].replaceAll("[^0-9]", "")); } catch (Throwable ignored) {}
            if (va != vb) return Integer.compare(va, vb);
        }
        return 0;
    }

    private static void deleteDirRecursive(File f) {
        if (f == null || !f.exists()) return;
        File[] children = f.listFiles();
        if (children != null) {
            for (File c : children) deleteDirRecursive(c);
        }
        //noinspection ResultOfMethodCallIgnored
        f.delete();
    }

    private int getCurrentVersionCode() {
        try {
            PackageInfo pi = getPackageManager().getPackageInfo(getPackageName(), 0);
            return Build.VERSION.SDK_INT >= Build.VERSION_CODES.P
                    ? (int) pi.getLongVersionCode()
                    : pi.versionCode;
        } catch (Throwable ignored) {
            return 1;
        }
    }

    private String getCurrentVersionName() {
        try {
            PackageInfo pi = getPackageManager().getPackageInfo(getPackageName(), 0);
            return pi.versionName != null ? pi.versionName : BUNDLED_WEB_VERSION;
        } catch (Throwable ignored) {
            return BUNDLED_WEB_VERSION;
        }
    }

    private void notifyJsOta(String kind, String version, String message) {
        mainHandler.post(() -> {
            if (webView == null || isDestroyed() || !pageLoaded) return;
            String js = "window.__otaNotify && window.__otaNotify("
                    + JSONObject.quote(kind) + ","
                    + JSONObject.quote(version) + ","
                    + JSONObject.quote(message) + ");";
            webView.evaluateJavascript(js, null);
        });
    }

    private void postJsStatus(String message) {
        mainHandler.post(() -> {
            if (webView == null || isDestroyed() || !pageLoaded) return;
            String js = "window.__otaStatus && window.__otaStatus(" + JSONObject.quote(message) + ");";
            webView.evaluateJavascript(js, null);
        });
    }

    // ===================== UI & LIFECYCLE =====================
    private void showFallbackError(Throwable t) {
        try {
            ScrollView sv = new ScrollView(this);
            sv.setBackgroundColor(Color.parseColor("#16122C"));
            TextView tv = new TextView(this);
            tv.setTextColor(Color.parseColor("#F8F6FF"));
            tv.setTextSize(13f);
            tv.setPadding(48, 96, 48, 96);
            tv.setGravity(Gravity.START);
            tv.setText("CaP-C не смог запуститься.\n\n"
                    + "Устройство: " + Build.MANUFACTURER + " " + Build.MODEL
                    + " (Android " + Build.VERSION.RELEASE + ")\n\n"
                    + "Ошибка:\n" + Log.getStackTraceString(t));
            sv.addView(tv);
            setContentView(sv);
        } catch (Throwable ignored) {
        }
    }

    private void configureEdgeToEdgeSafe() {
        try {
            Window window = getWindow();
            if (window == null) return;
            window.setStatusBarColor(Color.TRANSPARENT);
            window.setNavigationBarColor(Color.TRANSPARENT);

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                WindowManager.LayoutParams lp = window.getAttributes();
                if (lp != null) {
                    lp.layoutInDisplayCutoutMode =
                            WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
                    window.setAttributes(lp);
                }
            }
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                window.setDecorFitsSystemWindows(false);
                WindowInsetsController controller = window.getInsetsController();
                if (controller != null) {
                    int barsMask = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS
                            | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
                    controller.setSystemBarsAppearance(0, barsMask);
                }
            } else {
                View decor = window.getDecorView();
                if (decor != null) {
                    decor.setSystemUiVisibility(
                            View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                                    | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                                    | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                    );
                }
            }
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                window.setNavigationBarContrastEnforced(false);
                window.setStatusBarContrastEnforced(false);
            }
        } catch (Throwable t) {
            Log.w(TAG, "Edge-to-edge config skipped", t);
        }
    }

    private void updateInsets(WindowInsets insets) {
        if (insets == null) return;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            android.graphics.Insets sys = insets.getInsets(
                    WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout()
            );
            insetTopPx = sys.top;
            insetBottomPx = sys.bottom;
            insetLeftPx = sys.left;
            insetRightPx = sys.right;
        } else {
            insetTopPx = insets.getSystemWindowInsetTop();
            insetBottomPx = insets.getSystemWindowInsetBottom();
            insetLeftPx = insets.getSystemWindowInsetLeft();
            insetRightPx = insets.getSystemWindowInsetRight();
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                DisplayCutout cutout = insets.getDisplayCutout();
                if (cutout != null) {
                    insetTopPx = Math.max(insetTopPx, cutout.getSafeInsetTop());
                    insetBottomPx = Math.max(insetBottomPx, cutout.getSafeInsetBottom());
                    insetLeftPx = Math.max(insetLeftPx, cutout.getSafeInsetLeft());
                    insetRightPx = Math.max(insetRightPx, cutout.getSafeInsetRight());
                }
            }
        }
    }

    private void pushInsetsToWebView() {
        if (webView == null || !pageLoaded || isDestroyed()) return;
        float density = getResources().getDisplayMetrics().density;
        if (density <= 0f) density = 1f;
        final int topDp = Math.round(insetTopPx / density);
        final int bottomDp = Math.round(insetBottomPx / density);
        final int leftDp = Math.round(insetLeftPx / density);
        final int rightDp = Math.round(insetRightPx / density);

        final String js = "window.__setSafeInsets && window.__setSafeInsets("
                + topDp + "," + bottomDp + "," + leftDp + "," + rightDp + ");";
        webView.post(() -> {
            try {
                if (webView != null && !isDestroyed()) webView.evaluateJavascript(js, null);
            } catch (Throwable ignored) {}
        });
    }

    @Override
    protected void onPause() {
        super.onPause();
        try {
            if (webView != null) {
                webView.evaluateJavascript("window.__bananaPause && window.__bananaPause();", null);
                webView.onPause();
                webView.pauseTimers();
            }
        } catch (Throwable ignored) {}
    }

    @Override
    protected void onResume() {
        super.onResume();
        try {
            if (webView != null) {
                webView.resumeTimers();
                webView.onResume();
                webView.evaluateJavascript("window.__bananaResume && window.__bananaResume();", null);
            }
            checkForUpdatesInternal(false);
        } catch (Throwable ignored) {}
    }

    @Override
    public void onBackPressed() {
        if (webView != null && !isDestroyed()) {
            try {
                webView.evaluateJavascript(
                        "(function(){ return window.__bananaBack ? window.__bananaBack() : false; })()",
                        value -> {
                            try {
                                if (!"true".equals(value) && !isFinishing()) moveTaskToBack(true);
                            } catch (Throwable ignored) {}
                        }
                );
                return;
            } catch (Throwable ignored) {}
        }
        try { super.onBackPressed(); } catch (Throwable ignored) {}
    }

    @Override
    protected void onDestroy() {
        mainHandler.removeCallbacks(otaWatchdog);
        otaExecutor.shutdownNow();
        try {
            if (webView != null) {
                if (root != null) root.removeView(webView);
                webView.destroy();
                webView = null;
            }
        } catch (Throwable ignored) {}
        super.onDestroy();
    }

    private class BananaBridge {
        private final Context context;
        private final SharedPreferences prefs;

        BananaBridge(Context ctx) {
            this.context = ctx.getApplicationContext();
            this.prefs = this.context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        }

        @JavascriptInterface
        public void vibrate(int ms) {
            try {
                Vibrator v;
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                    VibratorManager vm = (VibratorManager) context.getSystemService(Context.VIBRATOR_MANAGER_SERVICE);
                    v = vm != null ? vm.getDefaultVibrator() : null;
                } else {
                    v = (Vibrator) context.getSystemService(Context.VIBRATOR_SERVICE);
                }
                if (v == null || !v.hasVibrator()) return;
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q && ms <= 15) {
                    v.vibrate(VibrationEffect.createPredefined(VibrationEffect.EFFECT_TICK));
                } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q && ms <= 30) {
                    v.vibrate(VibrationEffect.createPredefined(VibrationEffect.EFFECT_CLICK));
                } else {
                    long dur = Math.max(8, Math.min(ms, 200));
                    v.vibrate(VibrationEffect.createOneShot(dur, VibrationEffect.DEFAULT_AMPLITUDE));
                }
            } catch (Throwable ignored) {}
        }

        @JavascriptInterface
        public void saveData(String json) {
            try {
                if (json == null || json.length() > MAX_SAVE_CHARS) return;
                prefs.edit().putString(KEY_SAVE, json).apply();
            } catch (Throwable ignored) {}
        }

        @JavascriptInterface
        public String loadData() {
            try { return prefs.getString(KEY_SAVE, ""); }
            catch (Throwable ignored) { return ""; }
        }

        @JavascriptInterface
        public void clearData() {
            try { prefs.edit().remove(KEY_SAVE).apply(); }
            catch (Throwable ignored) {}
        }

        @JavascriptInterface
        public String getDeviceInfo() {
            try {
                DisplayMetrics dm = context.getResources().getDisplayMetrics();
                return Build.MANUFACTURER + " " + Build.MODEL
                        + " | Android " + Build.VERSION.RELEASE
                        + " (API " + Build.VERSION.SDK_INT + ")"
                        + " | " + dm.widthPixels + "x" + dm.heightPixels
                        + " @" + dm.density;
            } catch (Throwable ignored) {
                return Build.MANUFACTURER + " " + Build.MODEL;
            }
        }

        @JavascriptInterface
        public String getAppVersion() {
            return getCurrentVersionName() + " (" + getCurrentVersionCode() + ")";
        }

        @JavascriptInterface
        public String getOtaStatus() {
            return otaStatusText;
        }

        @JavascriptInterface
        public void checkForUpdates(boolean manual) {
            checkForUpdatesInternal(manual);
        }

        @JavascriptInterface
        public void markOtaHealthy(String webVersion) {
            otaHealthyConfirmed = true;
            mainHandler.removeCallbacks(otaWatchdog);
            if (loadingOtaBundle && webVersion != null && !webVersion.isEmpty()) {
                otaStatusText = "Активна OTA v" + webVersion;
            }
        }

        @JavascriptInterface
        public void applyPendingWebUpdate() {
            mainHandler.post(() -> {
                if (pendingWebVersion != null) {
                    pendingWebVersion = null;
                    loadCurrentGameBundle();
                }
            });
        }

        @JavascriptInterface
        public void installPendingApk() {
            mainHandler.post(() -> triggerInstallPendingApk());
        }

        @JavascriptInterface
        public void setLightSystemBars(final boolean light) {
            mainHandler.post(() -> {
                try {
                    Window window = getWindow();
                    if (window == null) return;
                    int bg = Color.parseColor(light ? "#FFF7D6" : "#16122C");
                    if (webView != null) webView.setBackgroundColor(bg);
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                        WindowInsetsController controller = window.getInsetsController();
                        if (controller != null) {
                            int mask = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS
                                    | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
                            controller.setSystemBarsAppearance(light ? mask : 0, mask);
                        }
                    } else {
                        View decor = window.getDecorView();
                        if (decor != null) {
                            int flags = View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                                    | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                                    | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION;
                            if (light) flags |= View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
                            decor.setSystemUiVisibility(flags);
                        }
                    }
                } catch (Throwable ignored) {}
            });
        }

        @JavascriptInterface
        public void shareText(String text) {
            try {
                if (text == null || text.isEmpty() || text.length() > MAX_SHARE_CHARS) return;
                Intent intent = new Intent(Intent.ACTION_SEND);
                intent.setType("text/plain");
                intent.putExtra(Intent.EXTRA_TEXT, text);
                Intent chooser = Intent.createChooser(intent, "Поделиться сейвом CaP-C");
                chooser.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                context.startActivity(chooser);
            } catch (Throwable ignored) {}
        }
    }
}
