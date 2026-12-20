const V='rusyaz-3.1.0'
const root='./sdk/firebase-'
const files=['scenery/scene.js','scenery/scene.css','scenery/rain.webp','scenery/snow.webp','./','index.html','account.js','merge.mjs','firebase-config.js','lessons.txt','manifest.webmanifest','favicon.png','icon-192.png','icon-512.png','maskable-512.png','apple-touch-icon.png',...['app','auth','firestore'].map(k=>root+k+'.js')]
const urls=new Set(files.map(x=>new URL(x,self.registration.scope).href))
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(files.map(x=>new Request(x,{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==V&&/^(ruyaz-v|rusyaz-)/.test(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
  const r=e.request
  if(r.method!=='GET'||!urls.has(r.url))return
  e.respondWith(caches.open(V).then(c=>c.match(r)).then(res=>res||fetch(r)))
})
