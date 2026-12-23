import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));

// APK-only bottom navigation; enabled by the Android workflow.
if ((window as any).__APK_BUILD__ === true) {
 document.body.classList.add('apk-build');
 const style=document.createElement('style');style.textContent=`body.apk-build{padding-bottom:calc(76px + env(safe-area-inset-bottom))!important}body.apk-build app-navbar,body.apk-build .navbar,body.apk-build #google-signin-button{display:none!important}body.apk-build .apk-bottom-nav{position:fixed;z-index:9999;left:0;right:0;bottom:0;display:flex;justify-content:space-around;align-items:center;min-height:64px;padding:8px 6px calc(8px + env(safe-area-inset-bottom));background:rgba(15,23,42,.96);border-top:1px solid rgba(255,255,255,.15);backdrop-filter:blur(16px);font:600 11px system-ui,sans-serif}body.apk-build .apk-bottom-nav a{color:#e2e8f0;text-decoration:none;display:flex;flex-direction:column;align-items:center;gap:5px;min-width:54px}body.apk-build .apk-bottom-nav a:active{color:#38bdf8}`;document.head.appendChild(style);
 const bar=document.createElement('nav');bar.className='apk-bottom-nav';bar.setAttribute('aria-label','Navegación principal');
 for(const [label,href] of [["Inicio", "/"], ["Equipo", "/equipo"], ["Historia", "/historia"], ["Panel", "/dashboard/general"]] as [string,string][]) {const a=document.createElement('a');a.href=href;a.innerHTML=`<span aria-hidden="true">◇</span><span>${label}</span>`;bar.appendChild(a)}document.body.appendChild(bar);
}

if ((window as any).__APK_BUILD__ !== true) {
 const style=document.createElement('style');style.textContent='.apk-site-download{position:fixed;z-index:9998;right:16px;bottom:16px;padding:12px 16px;border-radius:999px;background:#0f172a;color:#fff;text-decoration:none;font:700 13px system-ui,sans-serif;box-shadow:0 8px 24px #0003}';document.head.appendChild(style);
 const link=document.createElement('a');link.className='apk-site-download';link.href='https://github.com/agstudio98/EcoDev-Feria/releases/download/v1.0.1/ecodev-v1.0.1.apk';link.textContent='↓ Descargar APK 1.0.1';link.setAttribute('aria-label','Descargar aplicación Android versión 1.0.1');document.body.appendChild(link);
}
