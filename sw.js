const V='rusyaz-9.4.2-r1'
const root='./sdk/firebase-'
const files=['ui/drive942.webp','ui/walk942.webp','ui/town941.webp','ui/atlas94.js','ui/atlas94.css','ui/buildArt94.webp','ui/moreArt94.webp','ui/treeArt94.webp','ui/grassArt94.webp','ui/study93.js','ui/study93.css','ui/fa93.js','ui/lens90.js','ui/lens90.css','ui/morph90-0.dat','ui/morph90-1.dat','ui/cast89.js','ui/voice88.js','ui/clips88.js','ui/coach87.js','ui/coach87.css','ui/sun86.webp','ui/sky86.css','ui/sky86.js','ui/art86.webp','ui/day86.webp','ui/victory86.webp','ui/frost85.js','ui/frost85.css','ui/navy85.webp','ui/pearl85.webp','ui/hub85.webp','ui/lex84.js','ui/lex84.txt','ui/kurale84.woff2','ui/nunito84.woff2',...Array.from({length:10},(_,i)=>'ui/lex84-'+(i+1)+'.json'),'ui/aurora83.js','ui/aurora83.css','ui/portraits83.webp','ui/honors83.webp','ui/ranks83.webp','ui/levels83.webp','ui/crown83.mp3','ui/notes81.js','ui/coach81.js','ui/series81.js','ui/mentor.js','ui/labs80.js','ui/grammar77.js','ui/transfer77.js','ui/story77.js','ui/film76.js','ui/practice76.js','ui/translations.js','ui/cinema.js','ui/cinema.css','locales/mira72.js','ui/install.js','ui/edition.js','ui/stories.js','ui/words69.js','ui/edition.css','ui/type69.css','ui/gems2.webp',...Array.from({length:8},(_,i)=>'ui/atlas'+i+'.webp'),'ui/crystal.js','ui/crystal.css','ui/north.webp','ui/south.webp','ui/gems.webp','ui/books.webp','ui/keys.js','ui/pulse.js','ui/field.css','ui/field.js','ui/next.js','ui/next.css','ui/circle.js','ui/aurora.css','ui/pen.js','ui/shelf.js','ui/release.js','ui/foundations.js','ui/learn.css','ui/win0.mp3','ui/win1.mp3','ui/win2.mp3','ui/units.js','ui/growth.js','ui/growth.css','ui/flag.svg','ui/forms.js','ui/deck.js','ui/primer.js','ui/six.css','ui/six.js','ui/russian.js','ui/verbs.js','ui/verb-data.js','ui/path.js','locales/i18n.js','welcome/pin.js','welcome/email.js','welcome/lang.js','welcome/tour.js','welcome/tour.css','welcome/robot.svg','ui/course.js','messenger/check.js','messenger/brain.js','messenger/tools.js','messenger/words.js','messenger/dialog.js','messenger/dialog.css','messenger/people.webp','scenery/mira.js','scenery/mira.css','ui/ru.woff2','ui/en.woff2','ui/fa.woff2','ui/Morabba-Regular.woff2','ui/Morabba-Bold.woff2','ui/square82.js','ui/tiles82.svg','ui/access.css','ui/activity.js','ui/studio.css','ui/integrate.js','scenery/portrait-day.webp','scenery/portrait-night.webp','scenery/scene.js','scenery/scene.css','scenery/rain.webp','scenery/snow.webp','./','index.html','account.js','merge.mjs','firebase-config.js','lessons.txt','manifest.webmanifest','favicon.png','icon-192.png','icon-512.png','maskable-512.png','apple-touch-icon.png',...['app','auth','firestore'].map(k=>root+k+'.js')]
const urls=new Set(files.map(x=>new URL(x,self.registration.scope).href))
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(files.map(x=>new Request(x,{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==V&&/^(ruyaz-v|rusyaz-)/.test(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
const optional=new Set(['ui/photo91.webp','ui/blue91.webp','ui/dawn91.webp','ui/morning91.webp','ui/noon91.webp','ui/evening91.webp','ui/night91.webp','ui/sunrise91.webp','ui/am91.webp','ui/sunset91.webp','ui/post76.webp','ui/posters76.webp','ui/metro75.webp','ui/snow70.json','ui/winter71.json','ui/soundtrack.webp','ui/posters.webp','ui/routes.webp','ui/rise.mp3','ui/ding.mp3','ui/oops.mp3','ui/moscow65.webp','explore/guide.js','explore/guide.css','explore/words.js','explore/facts.js','explore/places.json',...['fa','en','fr','ar','vi','zh','pt','es','tr'].flatMap(k=>['locales/app-'+k+'.json','locales/city-'+k+'.json']),'studio/model.js?cast=1','grand-mall-explorer/assets/atrium.webp','grand-mall-explorer/assets/books.webp','grand-mall-explorer/dist/cast.js?v=1','messenger/runtime/wllama.js','messenger/runtime/wllama.wasm','messenger/ru.bin','studio/studio.js','studio/studio.css','studio/looks.webp','studio/model.js','studio/alex.bin','grand-mall-explorer/vendor/three/build/three.module.js','grand-mall-explorer/vendor/three/build/three.core.js'].map(x=>new URL(x,self.registration.scope).href))
self.addEventListener('fetch',e=>{
  const r=e.request
  if(r.method!=='GET')return
  if(optional.has(r.url)||r.url.startsWith(new URL('ui/ru88/',self.registration.scope).href)){
    e.respondWith(caches.open(V).then(async cache=>{
      const hit=await cache.match(r)
      if(hit)return hit
      const response=await fetch(r)
      if(response.ok)try{await cache.put(r,response.clone())}catch{}
      return response
    }))
    return
  }
  const asset=new URL(r.url)
  if(asset.search==='?m60'||asset.search==='?m52'||asset.search==='?m51'||asset.search==='?m5'||(r.mode==='navigate'&&asset.searchParams.has('v')))asset.search=''
  if(!urls.has(asset.href))return
  e.respondWith(caches.open(V).then(c=>c.match(asset.href)).then(res=>res||fetch(r)))
})
