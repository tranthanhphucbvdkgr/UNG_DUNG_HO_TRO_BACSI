package vn.ttytgiongrieng.doctorssupport;

import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;

/** Doctors Support: mở ứng dụng Khoa Mắt (assets/www) trong WebView. Chạy offline; tab Điều dưỡng, đối chiếu FDA và nút hỏi AI cần mạng. */
public class MainActivity extends Activity {
    private static final int REQ_SAVE = 41, REQ_FILE = 42;
    private WebView web, printView;
    private byte[] pending;
    private ValueCallback<Uri[]> fileCb;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        web.setBackgroundColor(0xFFF2F6FB);
        setContentView(web);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(true);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        s.setTextZoom(100);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_COMPATIBILITY_MODE);
        web.addJavascriptInterface(new Bridge(), "AndroidApp");
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (fileCb != null) fileCb.onReceiveValue(null);
                fileCb = cb;
                Intent i = new Intent(Intent.ACTION_GET_CONTENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("*/*");
                if (p != null && p.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE) i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                try { startActivityForResult(Intent.createChooser(i, "Chọn tệp"), REQ_FILE); }
                catch (Exception e) { fileCb = null; return false; }
                return true;
            }
        });
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, String url) { return external(url); }
        });
        if (state != null) web.restoreState(state);
        else web.loadUrl("file:///android_asset/www/index.html");
    }

    /** Link ngoài (Nursing Support, ChatGPT, Claude, DailyMed…) mở bằng trình duyệt hoặc ứng dụng tương ứng. */
    private boolean external(String url) {
        if (url.startsWith("file:///android_asset/")) return false;
        openUrl(url);
        return true;
    }

    private void openUrl(String url) {
        try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); }
        catch (Exception e) { Toast.makeText(this, "Không mở được liên kết", Toast.LENGTH_SHORT).show(); }
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    public void onBackPressed() {
        if (web.canGoBack()) web.goBack(); else super.onBackPressed();
    }

    private void js(final String msg) {
        runOnUiThread(new Runnable() { public void run() {
            web.evaluateJavascript("window.__appStatus&&window.__appStatus(" + quote(msg) + ")", null);
        }});
    }

    private static String quote(String s) {
        StringBuilder b = new StringBuilder("\"");
        for (char c : s.toCharArray()) {
            if (c == '"' || c == '\\') b.append('\\');
            if (c == '\n') { b.append("\\n"); continue; }
            b.append(c);
        }
        return b.append('"').toString();
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        if (req == REQ_FILE) {
            Uri[] out = null;
            if (res == RESULT_OK && data != null) {
                ClipData cd = data.getClipData();
                if (cd != null) { out = new Uri[cd.getItemCount()]; for (int k = 0; k < out.length; k++) out[k] = cd.getItemAt(k).getUri(); }
                else if (data.getData() != null) out = new Uri[] { data.getData() };
            }
            if (fileCb != null) fileCb.onReceiveValue(out);
            fileCb = null;
            return;
        }
        if (req != REQ_SAVE) return;
        if (res != RESULT_OK || data == null || data.getData() == null || pending == null) { js("Đã hủy lưu file."); pending = null; return; }
        try {
            OutputStream os = getContentResolver().openOutputStream(data.getData());
            os.write(pending); os.close();
            js("Đã lưu file thành công.");
            Toast.makeText(this, "Đã lưu file", Toast.LENGTH_SHORT).show();
        } catch (Exception e) {
            js("Không lưu được file: " + e.getMessage());
        }
        pending = null;
    }

    private class Bridge {
        @JavascriptInterface
        public void saveFile(final String name, String b64, final String mime) {
            pending = Base64.decode(b64, Base64.DEFAULT);
            runOnUiThread(new Runnable() { public void run() {
                try {
                    Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT);
                    i.addCategory(Intent.CATEGORY_OPENABLE);
                    i.setType(mime == null || mime.isEmpty() ? "application/octet-stream" : mime);
                    i.putExtra(Intent.EXTRA_TITLE, name);
                    startActivityForResult(i, REQ_SAVE);
                } catch (Exception e) {
                    shareBytes(name, pending, mime); pending = null;
                }
            }});
        }

        @JavascriptInterface
        public void shareFile(final String name, String b64, final String mime) {
            final byte[] data = Base64.decode(b64, Base64.DEFAULT);
            runOnUiThread(new Runnable() { public void run() { shareBytes(name, data, mime); }});
        }

        @JavascriptInterface
        public void openUrl(final String url) {
            runOnUiThread(new Runnable() { public void run() { MainActivity.this.openUrl(url); }});
        }

        @JavascriptInterface
        public void copy(final String text) {
            runOnUiThread(new Runnable() { public void run() {
                ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
                if (cm != null) cm.setPrimaryClip(ClipData.newPlainText("Doctors Support", text));
            }});
        }

        @JavascriptInterface
        public void printHtml(final String html) {
            runOnUiThread(new Runnable() { public void run() { printPage(html); }});
        }
    }

    /** In phiếu: dựng trang HTML trong WebView ẩn rồi gửi tới dịch vụ in của Android (in giấy hoặc lưu PDF). */
    private void printPage(String html) {
        printView = new WebView(this);
        printView.getSettings().setJavaScriptEnabled(false);
        printView.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageFinished(WebView v, String url) {
                PrintManager pm = (PrintManager) getSystemService(Context.PRINT_SERVICE);
                if (pm != null) pm.print("Doctors Support", v.createPrintDocumentAdapter("Phieu"), new PrintAttributes.Builder().build());
            }
        });
        printView.loadDataWithBaseURL("file:///android_asset/www/", html, "text/html", "utf-8", null);
    }

    private void shareBytes(String name, byte[] data, String mime) {
        try {
            File dir = new File(getCacheDir(), "share");
            dir.mkdirs();
            File[] old = dir.listFiles();
            if (old != null) for (File f : old) f.delete();
            File f = new File(dir, name.replaceAll("[\\\\/:*?\"<>|]", "_"));
            FileOutputStream fo = new FileOutputStream(f); fo.write(data); fo.close();
            Uri uri = Uri.parse("content://" + ShareProvider.AUTH + "/" + Uri.encode(f.getName()));
            Intent i = new Intent(Intent.ACTION_SEND);
            i.setType(mime);
            i.putExtra(Intent.EXTRA_STREAM, uri);
            i.putExtra(Intent.EXTRA_SUBJECT, f.getName());
            i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            startActivity(Intent.createChooser(i, "Lưu hoặc gửi tệp"));
        } catch (Exception e) {
            js("Không chia sẻ được file: " + e.getMessage());
        }
    }
}
