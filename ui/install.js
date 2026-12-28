let prompt
const installed=()=>navigator.standalone||['standalone','fullscreen','minimal-ui'].some(m=>matchMedia('(display-mode: '+m+')').matches)
const t=(fa,en,ru)=>document.documentElement.lang==='fa'?fa:document.documentElement.lang==='ru'?ru:(window.miraText?.(en)??en)
const banner=document.createElement('aside')
banner.id='install68'
banner.style.cssText='position:fixed;inset:auto 10px calc(88px + env(safe-area-inset-bottom)) 10px;z-index:2147483645;margin:auto;max-width:435px;padding:13px 15px;border-radius:22px;border:1px solid #e8fbff77;color:white;background:linear-gradient(130deg,#163963ed,#0c2042e8);backdrop-filter:blur(20px);box-shadow:0 12px 42px #0005;font-size:14px;line-height:1.7'
function show(){
 if(installed()||!navigator.onLine||sessionStorage.getItem('dismissInstall68'))return
 banner.innerHTML='<button style="float:inline-end;border:0;color:white;background:none;font-size:20px;padding:4px 10px" aria-label="Close">×</button><b>'+t('میرا را رایگان نصب کن','Install Mira for free','Установить Миру бесплатно')+'</b><p style="font-size:13px;margin:6px 0">'+t('بعد از اولین ورود و ذخیرهٔ منابع، کتابخانه آفلاین هم باز می‌شود. بقیهٔ بخش‌ها اینترنت لازم دارند.','After sign-in and caching, only the library is available offline.','После входа и загрузки без сети доступна только библиотека.')+'</p><button style="background:#ffd287;color:#102747;padding:8px 18px;font:inherit;border:0;border-radius:18px">'+t('نصب میرا','Install Mira','Установить')+'</button>'
 document.body.append(banner)
 banner.firstChild.onclick=()=>{sessionStorage.setItem('dismissInstall68','1');banner.remove()}
 banner.lastChild.onclick=async()=>{
  if(prompt){const e=prompt;prompt=null;await e.prompt();if((await e.userChoice).outcome==='accepted')banner.remove();return}
  banner.querySelector('p').textContent=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1?
    t('در Safari روی اشتراک‌گذاری، سپس Add to Home Screen و Add بزن.','Safari → Share → Add to Home Screen → Add','Safari → Поделиться → На экран «Домой»'):
    t('در منوی Chrome یا Edge گزینهٔ Install app یا افزودن به صفحهٔ اصلی را انتخاب کن. در مک از Safari → File → Add to Dock استفاده کن.','Chrome or Edge → Menu → Install app. Safari on Mac → File → Add to Dock.','Chrome или Edge → Меню → Установить приложение. Safari → Файл → Добавить в Dock.')
 }
}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e;show()})
addEventListener('appinstalled',()=>banner.remove())
addEventListener('offline',()=>banner.remove())
setTimeout(show,2400)
