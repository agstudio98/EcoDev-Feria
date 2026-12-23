import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));

// APK-only bottom navigation; enabled by the Android workflow.
if ((window as any).__APK_BUILD__ === true) {
 document.body.classList.add('apk-build');
 const style=document.createElement('style');style.textContent=`body.apk-build{padding-bottom:calc(76px + env(safe-area-inset-bottom))!important}body.apk-build app-navbar,body.apk-build .navbar,body.apk-build #google-signin-button{display:none!important}body.apk-build .apk-bottom-nav{position:fixed;z-index:9999;left:0;right:0;bottom:0;display:flex;justify-content:space-around;align-items:center;min-height:64px;padding:8px 6px calc(8px + env(safe-area-inset-bottom));background:rgba(15,23,42,.96);border-top:1px solid rgba(255,255,255,.15);backdrop-filter:blur(16px);font:600 11px system-ui,sans-serif}body.apk-build .apk-bottom-nav a{color:#e2e8f0;text-decoration:none;display:flex;flex-direction:column;align-items:center;gap:5px;min-width:54px}body.apk-build .apk-bottom-nav a:active{color:#38bdf8}body.apk-build .apk-bottom-nav svg{width:22px;height:22px;stroke:currentColor;stroke-width:1.8;fill:none;stroke-linecap:round;stroke-linejoin:round}`;document.head.appendChild(style);
 const bar=document.createElement('nav');bar.className='apk-bottom-nav';bar.setAttribute('aria-label','Navegación principal');
 for(const [label,href] of [["Inicio", "/"], ["Equipo", "/equipo"], ["Historia", "/historia"], ["Panel", "/dashboard/general"]] as [string,string][]) {const a=document.createElement('a');a.href=href;const iconPath = href === '/' ? 'M3 10.5 12 3l9 7.5M5 9v11h14V9M9 20v-6h6v6' : href.includes('forum') ? 'M21 11.5a8.5 8.5 0 0 1-12.8 7.3L3 20l1.2-4.4A8.5 8.5 0 1 1 21 11.5Z' : href.includes('dashboard') || href === '/admin' || href === '/user' ? 'M20 21a8 8 0 0 0-16 0M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z' : href.includes('portal') || href.includes('reservas') ? 'M3 7h18v13H3zM7 7V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2' : href.includes('catalog') || href.includes('sucursales') ? 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z' : 'M5 4h14v16H5zM8 8h8M8 12h8M8 16h5'; a.innerHTML=`<svg aria-hidden="true" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="${iconPath}"></path></svg><span>${label}</span>`;bar.appendChild(a)}document.body.appendChild(bar);
}

if ((window as any).__APK_BUILD__ !== true) {
 const style=document.createElement('style');style.textContent='.apk-site-download{position:fixed;z-index:9998;right:16px;bottom:16px;padding:12px 16px;border-radius:999px;background:#0f172a;color:#fff;text-decoration:none;font:700 13px system-ui,sans-serif;box-shadow:0 8px 24px #0003}';document.head.appendChild(style);
 const link=document.createElement('a');link.className='apk-site-download';link.href='https://github.com/agstudio98/EcoDev-Feria/releases/download/v1.0.2/ecodev-v1.0.2.apk';link.textContent='↓ Descargar APK 1.0.2';link.setAttribute('aria-label','Descargar aplicación Android versión 1.0.2');document.body.appendChild(link);
}
