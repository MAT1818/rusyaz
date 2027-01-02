package app.mira.rusyaz;
import android.app.Activity;
import android.os.Bundle;
import android.content.Intent;
import android.net.Uri;
import android.webkit.*;
import android.content.pm.PackageManager;
import android.Manifest;
public class MainActivity extends Activity {
 static final String SITE="https://mat1818.github.io/rusyaz/";
 WebView page;
 PermissionRequest pending;
 boolean trusted(Uri url){return url!=null && "https".equals(url.getScheme()) && "mat1818.github.io".equals(url.getAuthority());}
 protected void onCreate(Bundle b){
  super.onCreate(b);
  page=new WebView(this);
  page.setBackgroundColor(0xff10243d);
  setContentView(page);
  WebSettings s=page.getSettings();
  s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setAllowFileAccess(false);s.setAllowContentAccess(false);
  s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
  page.setWebViewClient(new WebViewClient(){
    public boolean shouldOverrideUrlLoading(WebView w,WebResourceRequest req){
     Uri u=req.getUrl();
     if(trusted(u)&&u.getPath().startsWith("/rusyaz/"))return false;
     if(req.isForMainFrame()&&req.hasGesture()&&"https".equals(u.getScheme())){
      try {startActivity(new Intent(Intent.ACTION_VIEW,u));}catch(Exception ignored){}
     }
     return true;
    }
  });
  page.setWebChromeClient(new WebChromeClient(){
    public void onPermissionRequest(PermissionRequest p){
     if(!trusted(p.getOrigin())||pending!=null||!java.util.Arrays.asList(p.getResources()).contains(PermissionRequest.RESOURCE_AUDIO_CAPTURE)){p.deny();return;}
     if(checkSelfPermission(Manifest.permission.RECORD_AUDIO)==PackageManager.PERMISSION_GRANTED)p.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
     else{pending=p;requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO},1);}
    }
    public void onPermissionRequestCanceled(PermissionRequest p){if(p==pending)pending=null;}
  });
  if(b==null||page.restoreState(b)==null)page.loadUrl(SITE);
 }
 public void onRequestPermissionsResult(int code,String[] permissions,int[] grants){
  super.onRequestPermissionsResult(code,permissions,grants);
  if(code==1&&pending!=null){
   if(grants.length>0&&grants[0]==PackageManager.PERMISSION_GRANTED)pending.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
   else pending.deny();
   pending=null;
  }
 }
 protected void onSaveInstanceState(Bundle b){super.onSaveInstanceState(b);page.saveState(b);}
 public void onBackPressed(){if(page.canGoBack())page.goBack();else super.onBackPressed();}
 protected void onDestroy(){page.destroy();super.onDestroy();}
}