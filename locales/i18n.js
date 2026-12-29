import {localized} from './mira72.js'
import {russian} from '../ui/russian.js'
export const languages={fa:'فارسی',en:'English',ar:'العربية',fr:'Français',es:'Español',tr:'Türkçe',pt:'Português',vi:'Tiếng Việt',zh:'中文'}
export const valid=k=>Object.hasOwn(languages,k)
export const direction=k=>k==='ar'||k==='fa'?'rtl':'ltr'
export function initial(){
 const saved=localStorage.rusLang,system=navigator.language.split('-')[0]
 return valid(saved)?saved:localStorage.madiSetV1?.includes('"fa"')?'fa':valid(system)?system:'en'
}
const editorial={
 fr:{'Music & plans':'Musique et sorties','Practice chat':'Conversation d’entraînement','Placement':'Test de niveau'},
 es:{'Music & plans':'Música y planes','Practice chat':'Chat de práctica'},
 pt:{'Music & plans':'Música e planos','Practice chat':'Conversa de prática'},
 vi:{'Music & plans':'Âm nhạc và kế hoạch','Practice chat':'Trò chuyện luyện tập'},
 ar:{'Music & plans':'الموسيقى والخطط','Practice chat':'محادثة تدريبية'},
 tr:{'Music & plans':'Müzik ve planlar','Practice chat':'Sohbet pratiği'},
 zh:{'Music & plans':'音乐与计划','Practice chat':'对话练习'}
}
const packs=new Map()
export function pack(code,area='app'){
 if(!valid(code)||!['app','city'].includes(area))throw Error('Unsupported language')
 const key=area+'-'+code
 if(!packs.has(key))packs.set(key,fetch(new URL('./'+key+'.json',import.meta.url)).then(r=>{
   if(!r.ok)throw Error('Missing language pack')
   return r.json()
 }).catch(e=>{packs.delete(key);throw e}))
 return packs.get(key)
}
export function lookup(data,code){
 const map=new Map(Object.entries({...data,...editorial[code]}))
 const find=s=>localized(code,s,map.get(s)??map.get(s[0]?.toUpperCase()+s.slice(1)))
 const part=s=>{
   const plain=s.trim().replace(/\s+/gu,' ')
   if(!plain)return s
   const value=find(plain)
   if(value)return s.replace(s.trim(),()=>value)
   // Keep counters, punctuation, icons and the Russian prompt outside translated labels.
   const match=plain.match(/^([^\p{L}]*)(.*?)([^\p{L}\p{M}]*$)/u)
   if(match?.[2]){
     const [,a,b,c]=match
     const core=find(b+c)||find(b)
     if(core)return s.replace(s.trim(),()=>a+core+(find(b+c)?'':c))
   }
   return s
 }
 return s=>{
   if(Object.values(languages).includes(s))return s
   if(!s||typeof s!=='string'||s.length>2400||!/([a-zA-Z]|[\u0621-\u06ff])/.test(s))return s
   if(code==='fa'&&/[\u0621-\u06ff]/.test(s)||code==='en'&&!/[\u0621-\u06ff]/.test(s))return s
   const out=part(s)
   return out!==s?out:s.split(/(\s*[·•│|→\n]\s*|\s+\/\s+|[а-яА-ЯёЁ́]+|[0-9۰-۹٠-٩]+)/u).map(part).join('')
 }
}
const originals=new WeakMap()
const skip='script,style,noscript,code,[contenteditable=true],[translate=no],#tour,#language,#lg,[data-v][data-act=lang],[data-v][data-k=lang],.mine,.brand,#emailView,#recipient,.insights strong,[lang=ru]:not(html,input,textarea),#dialogs article>div:first-child'
const attrs=['title','aria-label','placeholder','alt']
export function mount(doc,code,data,city=false){
 const translate=lookup(data,code),root=doc.documentElement
 const dir=direction(code)
 const owner=city&&doc.defaultView.frameElement?.closest('#mall-ov')?doc.defaultView.parent:doc.defaultView
 if(!city){
  doc.defaultView.miraText=(key,fallback=key)=>localized(code,key,fallback)
  doc.defaultView.miraLesson=(fa,en)=>code==='fa'?fa:localized(code,en,translate(en))
 }
 root.lang=code
 if(!city)root.dir=dir
 else for(const e of doc.querySelectorAll('[lang=fa],#location-modal,.title-subtitle,.title-footer,.hud-actions')){
   e.lang=code;e.dir=dir
 }

 function apply(node,key,s,write){
   if(!s)return
   const values=originals.get(node)
   const last=values?.[key]
   if(last?.out===s&&last.code===code&&last.ru===!!owner.miraRU)return
   const source=last?.out===s?last.source:s
   const native=translate(source)
   let t=native
   if(owner.miraRU){
     const el=node.nodeType===3?node.parentElement:node
     if(el&&!el.closest('[translate=no],.ru,.vb,.mine,.lb-mean,.lb-m,.fl-qt,.fl-o,.fl-card:not(button),.nb-article,.fc-word,.message-text')&&
       (city||el.closest('button,select,option,summary,header,nav,h1,h2,h3,[role=button],input,textarea,#bn,.nh,.hm-mp,.v6-tools,.v6-links,.journey,.bs,[class^="nb-"],.fl-top,.study-trail,.fl-fab,#dialogs small,#dialogs .sky,[class^="lb-"],[class^="lbc-"],[class^="pl-"],.fc-top,.fc-foot,.fc-box,#t,#s,#exit61,.fl-fin,.fl-ft,.fl-prz,.mp-top,#a0,#rf-box,.short63,.v6-index,.hm,.mq-hd,.mq-lb,.advanced63,.jr-pair,.st-load,.st-stage,.st-lab h4,.st-lab h3'))){
       let x=source.trim(),counter=x.match(/^([▶📖📚 ]*)(.*?)([ ·()۰-۹0-9]+)$/u),y=russian[x]||russian[native.trim()]
       if(!y&&/^[۰-۹0-9]+ (دقیقه|min|minutes)$/.test(x))y=x.split(' ')[0]+' мин'
       if(!y&&/^(سطح فعلی|Current level):/.test(x))y='Текущий уровень · '+(x.match(/[ABC][0-2]/)?.[0]||'—')
       if(!y)y=russian[x.replace(/^[^\p{L}]+/u,'').trim()]
       if(typeof y==='string'&&y)t=source.replace(x,()=>y)
       else if(counter&&russian[counter[2]])t=counter[1]+russian[counter[2]]+counter[3]
       else if(/^فصل [0-9]/.test(x))t=x.replace('فصل','Глава')
       else if(/^([0-9۰-۹]+) \/ ([0-9۰-۹]+) (min today|دقیقه امروز)$/.test(x))t=x.replace(/min today|دقیقه امروز/,'мин сегодня')
       else if(/^اول «.+» را بگذران/.test(x))t=x.replace(/^اول (.+) را بگذران.*$/,'Сначала пройдите $1')
       else if(/^Pass «.+» first$/.test(x))t='Сначала пройдите '+x.slice(5,-6)
     }
   }
   if(t!==s){
     const record=values||{}
     record[key]={code,source,out:t,ru:!!owner.miraRU};originals.set(node,record)
     write(t)
   }
 }
 // Ancestors were already checked when walking a translated subtree.
 function scan(node,inside=false){
   if(node.nodeType===3){
     if(node.parentElement?.localName==='textarea')return
     if(node.parentElement&&(inside||!node.parentElement.closest(skip)))apply(node,'text',node.data,t=>node.data=t)
     return
   }
   if(node.nodeType!==1||(inside?node.matches(skip):node.closest(skip)))return
   if(node.localName==='dialog'&&node.classList.contains('insights'))node.dir=dir
   for(const a of attrs)if(node.hasAttribute(a))apply(node,a,node.getAttribute(a),t=>node.setAttribute(a,t))
   for(let n=node.firstChild;n;n=n.nextSibling)scan(n,true)
 }
 const watch=new MutationObserver(records=>{
   const added=new Set()
   for(const r of records){
     if(r.type==='childList'){for(const n of r.addedNodes)added.add(n)}
     else added.add(r.target)
   }
   for(const n of added)if(n.isConnected&&!added.has(n.parentNode))scan(n)
 })
 const refresh=()=>scan(doc.body)
 let pending=false
 const redraw=()=>{if(!pending&&owner.miraRU){
  pending=true
  queueMicrotask(()=>{pending=false;if(owner.miraRU)for(const e of doc.querySelectorAll('#bn,#m,.mp-top,#plin'))scan(e)})
 }}
 if(!city)owner.document.addEventListener('mira-redraw',redraw)
 owner.document.addEventListener('mira-ui',refresh)
 if(city)doc.defaultView.addEventListener('pagehide',()=>owner.document.removeEventListener('mira-ui',refresh),{once:true})
 scan(doc.body)
 watch.observe(doc.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:attrs})
 return {translate,stop:()=>{watch.disconnect();owner.document.removeEventListener("mira-redraw",redraw);owner.document.removeEventListener('mira-ui',refresh)}}
}
