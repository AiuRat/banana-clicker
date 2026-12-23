package com.bananaclicker.neon;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.os.VibratorManager;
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
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.ScrollView;
import android.widget.TextView;

public class MainActivity extends Activity {

    private static final String TAG = "NeonBanana";
    private static final String PREFS_NAME = "neon_banana_prefs";
    private static final String KEY_SAVE = "game_save_v1";
    private static final String KEY_LAST_CRASH = "last_crash_log";
    private static final String ALLOWED_ASSET_PREFIX = "file:///android_asset/";
    private static final int MAX_SAVE_CHARS = 262_144;
    private static final int MAX_SHARE_CHARS = 65_536;

    private WebView webView;
    private FrameLayout root;
    private int insetTopPx = 0;
    private int insetBottomPx = 0;
    private int insetLeftPx = 0;
    private int insetRightPx = 0;
    private boolean pageLoaded = false;

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // Save uncaught exceptions so we never fail silently on any device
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
            if (defaultHandler != null) {
                defaultHandler.uncaughtException(thread, throwable);
            }
        });

        try {
            root = new FrameLayout(this);
            root.setBackgroundColor(Color.parseColor("#0D0A2A"));
            setContentView(root);

            // Configure edge-to-edge AFTER setContentView so DecorView is ready (fixes CMF Phone 1 / Nothing OS crash)
            root.post(this::configureEdgeToEdgeSafe);

            // Create WebView safely with default hardware-accelerated pipeline (no forced LAYER_TYPE_HARDWARE)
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
                try {
                    root.requestApplyInsets();
                } catch (Throwable ignored) {
                }
            });

            webView.loadUrl("file:///android_asset/index.html");
        } catch (Throwable t) {
            Log.e(TAG, "Fatal onCreate error", t);
            showFallbackError(t);
        }
    }

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    private WebView createWebView() {
        WebView wv = new WebView(this);
        wv.setBackgroundColor(Color.parseColor("#0D0A2A"));
        wv.setOverScrollMode(View.OVER_SCROLL_NEVER);
        wv.setVerticalScrollBarEnabled(false);
        wv.setHorizontalScrollBarEnabled(false);
        wv.setHapticFeedbackEnabled(true);
        // NOTE: Do NOT force View.LAYER_TYPE_HARDWARE on WebView — causes crashes on MediaTek/Mali (CMF Phone 1)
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
        settings.setAllowFileAccessFromFileURLs(false);
        settings.setAllowUniversalAccessFromFileURLs(false);
        settings.setGeolocationEnabled(false);
        settings.setSaveFormData(false);

        wv.addJavascriptInterface(new BananaBridge(this), "BananaNative");

        wv.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, android.webkit.WebResourceRequest request) {
                if (request == null || request.getUrl() == null) return true;
                String url = request.getUrl().toString();
                return !url.startsWith(ALLOWED_ASSET_PREFIX);
            }

            @SuppressWarnings("deprecation")
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                return url == null || !url.startsWith(ALLOWED_ASSET_PREFIX);
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                pageLoaded = true;
                pushInsetsToWebView();
            }

            @Override
            public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                Log.w(TAG, "WebView render process gone, recreating...");
                try {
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
                        webView.loadUrl("file:///android_asset/index.html");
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

    private void showFallbackError(Throwable t) {
        try {
            ScrollView sv = new ScrollView(this);
            sv.setBackgroundColor(Color.parseColor("#0D0A2A"));
            TextView tv = new TextView(this);
            tv.setTextColor(Color.parseColor("#F5F3FF"));
            tv.setTextSize(13f);
            tv.setPadding(48, 96, 48, 96);
            tv.setGravity(Gravity.START);
            tv.setText("Neon Banana не смог запуститься.\n\n"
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
                    controller.setSystemBarsAppearance(0,
                            WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS
                                    | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS);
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
                if (webView != null && !isDestroyed()) {
                    webView.evaluateJavascript(js, null);
                }
            } catch (Throwable ignored) {
            }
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
        } catch (Throwable ignored) {
        }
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
        } catch (Throwable ignored) {
        }
    }

    @Override
    public void onBackPressed() {
        if (webView != null && !isDestroyed()) {
            try {
                webView.evaluateJavascript(
                        "(function(){ return window.__bananaBack ? window.__bananaBack() : false; })()",
                        value -> {
                            try {
                                if (!"true".equals(value) && !isFinishing()) {
                                    moveTaskToBack(true);
                                }
                            } catch (Throwable ignored) {
                            }
                        }
                );
                return;
            } catch (Throwable ignored) {
            }
        }
        try {
            super.onBackPressed();
        } catch (Throwable ignored) {
        }
    }

    @Override
    protected void onDestroy() {
        try {
            if (webView != null) {
                if (root != null) root.removeView(webView);
                webView.destroy();
                webView = null;
            }
        } catch (Throwable ignored) {
        }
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
            } catch (Throwable ignored) {
            }
        }

        @JavascriptInterface
        public void saveData(String json) {
            try {
                if (json == null || json.length() > MAX_SAVE_CHARS) return;
                prefs.edit().putString(KEY_SAVE, json).apply();
            } catch (Throwable ignored) {
            }
        }

        @JavascriptInterface
        public String loadData() {
            try {
                return prefs.getString(KEY_SAVE, "");
            } catch (Throwable ignored) {
                return "";
            }
        }

        @JavascriptInterface
        public void clearData() {
            try {
                prefs.edit().remove(KEY_SAVE).apply();
            } catch (Throwable ignored) {
            }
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
        public void shareText(String text) {
            try {
                if (text == null || text.isEmpty() || text.length() > MAX_SHARE_CHARS) return;
                Intent intent = new Intent(Intent.ACTION_SEND);
                intent.setType("text/plain");
                intent.putExtra(Intent.EXTRA_TEXT, text);
                Intent chooser = Intent.createChooser(intent, "Поделиться сейвом Neon Banana");
                chooser.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                context.startActivity(chooser);
            } catch (Throwable ignored) {
            }
        }
    }
}
