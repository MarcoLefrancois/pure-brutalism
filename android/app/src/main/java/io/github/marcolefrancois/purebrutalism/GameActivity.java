package io.github.marcolefrancois.purebrutalism;

import android.app.Activity;
import android.content.ContentValues;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.view.KeyEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import android.window.OnBackInvokedDispatcher;
import androidx.webkit.WebViewAssetLoader;
import androidx.webkit.WebViewCompat;
import androidx.webkit.WebViewFeature;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Set;
import org.json.JSONException;
import org.json.JSONObject;

/** The published game in a window of its own, with no network. Nothing here touches the rules or the display. */
public final class GameActivity extends Activity {
    /** Seasons are kept under this address: changing it would lose them. */
    private static final String SITE = "https://appassets.androidplatform.net";
    private static final int PICK = 1;
    private WebView web;
    private ValueCallback<Uri[]> picked;

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if ((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0) WebView.setWebContentsDebuggingEnabled(true);
        web = new WebView(this);
        web.setBackgroundColor(getColor(R.color.steel));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setTextZoom(100);

        WebViewAssetLoader files = new WebViewAssetLoader.Builder().addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this)).build();
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { return files.shouldInterceptRequest(r.getUrl()); }
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { return !r.getUrl().toString().startsWith(SITE + "/"); }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> then, FileChooserParams p) {
                if (picked != null) picked.onReceiveValue(null);
                picked = then;
                // Some file managers do not know .json: every file is shown, and the game refuses what is not a season.
                startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*"), PICK);
                return true;
            }
        });
        if (WebViewFeature.isFeatureSupported(WebViewFeature.DOCUMENT_START_SCRIPT) && WebViewFeature.isFeatureSupported(WebViewFeature.WEB_MESSAGE_LISTENER)) {
            WebViewCompat.addWebMessageListener(web, "PhoneFiles", Set.of(SITE), (v, m, from, main, reply) -> save(m.getData()));
            WebViewCompat.addDocumentStartJavaScript(web, read("files.js"), Set.of(SITE));
        }
        // QUIT GAME in the page (`way-out.ts`) is only shown when this is there. Back still puts the game aside, with its match.
        if (WebViewFeature.isFeatureSupported(WebViewFeature.WEB_MESSAGE_LISTENER))
            WebViewCompat.addWebMessageListener(web, "PhoneExit", Set.of(SITE), (v, m, from, main, reply) -> finishAndRemoveTask());
        if (Build.VERSION.SDK_INT >= 33) getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::back);
        setContentView(web);
        web.requestFocus();
        // A television has the memory of a phone and no finger: the page cannot tell by itself.
        web.loadUrl(SITE + "/assets/game/index.html" + (getPackageManager().hasSystemFeature(PackageManager.FEATURE_LEANBACK) ? "?tv" : ""));
    }

    private String read(String asset) {
        try (InputStream in = getAssets().open(asset)) { return new String(in.readAllBytes(), StandardCharsets.UTF_8); }
        catch (IOException e) { throw new IllegalStateException(e); }
    }

    /** Into the downloads of the phone, where the game says it goes. Android adds a number to a name already taken. */
    private void save(String message) {
        Uri to = null;
        try {
            JSONObject file = new JSONObject(message);
            ContentValues v = new ContentValues();
            v.put(MediaStore.Downloads.DISPLAY_NAME, file.getString("name"));
            v.put(MediaStore.Downloads.MIME_TYPE, "application/json");
            v.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);
            to = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, v);
            if (to == null) throw new IOException("no place to write");
            try (OutputStream out = getContentResolver().openOutputStream(to)) { out.write(file.getString("text").getBytes(StandardCharsets.UTF_8)); }
        } catch (IOException | JSONException | RuntimeException e) {
            if (to != null) getContentResolver().delete(to, null, null);
            Toast.makeText(this, "The file could not be saved", Toast.LENGTH_LONG).show();
        }
    }

    @Override protected void onActivityResult(int request, int result, Intent data) {
        if (request != PICK || picked == null) return;
        picked.onReceiveValue(result == RESULT_OK && data != null && data.getData() != null ? new Uri[] {data.getData()} : null);
        picked = null;
    }

    @Override public void onWindowFocusChanged(boolean front) {
        super.onWindowFocusChanged(front);
        if (front) hideBars();
    }

    @SuppressWarnings("deprecation")
    private void hideBars() {
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            WindowInsetsController c = getWindow().getInsetsController();
            if (c == null) return;
            c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            c.hide(WindowInsets.Type.systemBars());
        } else {
            getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        }
    }

    /** Android turns a gamepad button nobody wanted into Back: B would leave the game in the middle of a match. */
    @Override public boolean dispatchKeyEvent(KeyEvent e) {
        boolean used = super.dispatchKeyEvent(e);
        return used || KeyEvent.isGamepadButton(e.getKeyCode());
    }

    /** Back is the BACK of the game, one step, as in a browser: the game keeps pages behind it (`way-back.ts`) until it is on its title.
     *  With none left, the game is put aside with all it holds. Closing it would lose the match. */
    private void back() { if (web.canGoBack()) web.goBack(); else moveTaskToBack(true); }

    /** Up to Android 12; `onCreate` says the same to later versions. */
    @SuppressWarnings("deprecation")
    @Override public void onBackPressed() { back(); }

    @Override protected void onPause() { super.onPause(); web.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }
    
    /** Out of the window first: a view destroyed in place takes the app down at the next call for memory. */
    @Override protected void onDestroy() { ((ViewGroup) web.getParent()).removeView(web); web.destroy(); super.onDestroy(); }
}
