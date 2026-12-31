// Functions below are also serialized into the course iframe.
export function fold84(text){
 return String(text??'').toLowerCase().replace(/ё/g,'е').replace(/й/g,'\ue000')
 .normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f\u0670ـ]/g,'').replace(/\ue000/g,'й')
 .replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/ı/g,'i').replace(/đ/g,'d')
 .replace(/[\u200c\u200d\s]+/g,' ').trim()
}
export function lookup84(rows,query,fold,lemma){
 const q=fold(query)
 if(!q)return []
 const root=fold(lemma(q))
 const bins=[[],[],[],[]]
 for(const r of rows){
  const words=r.terms84??=(r.all84||[r.ru,r.m,r.fa,r.en,r.tr]).filter(Boolean).map(fold)
  const score=words[0]===q||words[0]===root?0:words.includes(q)?1:words.some(x=>x.startsWith(q))?2:words.some(x=>x.includes(q))?3:-1
  if(score>=0)bins[score].push(r)
 }
 return bins.flat()
}
export function bank84(fold,lookup){
 const codes='en fa fr ar vi zh pt es tr'.split(' ')
 const langIndex=()=>Math.max(0,codes.indexOf(lang))
 const ui=s=>s.split('|')[window.miraRU?9:langIndex()]
 const lex=new Map(),alias=new Map()
 let pending,ready=false,failed=false
 const root=q=>alias.get(q)||lbId(q)
 const match=ru=>lex.get(root(lbRaw(ru)))
 const meaning=w=>match(w.ru)?.[2+langIndex()]||lbDictOf(w.ru)||w.m||w.en||'—'
 const intro=()=>ui('Search in any language|جست‌وجو به همهٔ زبان‌ها|Rechercher dans toutes les langues|البحث بكل اللغات|Tìm bằng mọi ngôn ngữ|多语言搜索|Pesquisar em qualquer idioma|Buscar en cualquier idioma|Tüm dillerde ara|Поиск на любом языке')
 async function load(){
  if(ready||pending)return pending
  failed=false
  pending=(async()=>{
   try{
    const chunks=await Promise.all(Array.from({length:10},async(_,i)=>{
     const res=await fetch('ui/lex84-'+(i+1)+'.json')
     if(!res.ok)throw Error(res.status)
     return res.json()
    }))
    const forms=chunks.slice(6).flat(),items=chunks.slice(0,6).flat()
    for(const row of items)lex.set(lbRaw(row[0]),row)
    // Index inflections only as lookup keys. Never create extra cards for them.
    for(let i=0;i<items.length;i++){
     const row=items[i],k=lbRaw(row[0]),[cut,endings]=forms[row[11]]
     const stem=k.slice(0,k.length-cut)
     if(endings)for(const e of endings.split(' '))alias.set(stem+(e==='-'?'':e),k)
     if(i%600===599)await new Promise(r=>setTimeout(r,0))
    }
    ready=true
   }catch(e){failed=true;lex.clear();alias.clear();console.warn('Word bank',e)}
   pending=null;LBALL=null
   if(ready&&document.getElementById('hm-q')?.value)document.dispatchEvent(new Event('mira-ui'))
   const box=document.getElementById('lbbq')
   if(box){
    const focus=document.activeElement===box,pos=box.selectionStart
    if(plView==='bank'&&box.closest('#plin'))lbBankRender()
    else lbRefreshSec()
    const input=document.getElementById('lbbq')
    if(focus&&input){input.focus({preventScroll:true});input.setSelectionRange(pos,pos)}
   }
  })()
  return pending
 }
 function banner(){
  if(!ready&&!failed)load()
  const msg=failed?'<button type="button" data-retry84>↻ '+ui('Retry|تلاش دوباره|Réessayer|إعادة المحاولة|Thử lại|重试|Tentar novamente|Reintentar|Yeniden dene|Повторить')+'</button>':ready?lex.size.toLocaleString(lang)+' · '+ui('Headwords|واژهٔ پایه|Entrées|كلمة أساسية|Từ gốc|词条|Verbetes|Entradas|Madde|Словарных статей'):'…'
  return '<div class="lexbar84" translate="no"><b>'+msg+'</b><a href="ui/lex84.txt" target="_blank" rel="noopener">Wiktionary ↗</a></div>'
 }
 document.addEventListener('click',e=>{if(e.target.closest?.('[data-retry84]'))load()})
 function extend(rows){
  if(!ready)return rows
  const byId=new Map(rows.map(r=>[r.id,r])),out=[]
  for(const [id,a] of lex){
   const [ru,pos,en,fa]=a,old=byId.get(id)
   const cat=old?.cat||(pos==='noun'?'noun84':pos==='verb'?'verbs':'adj')
   const tr=old?.tr||plTr(ru)
   out.push({id,ru,en,fa,m:a[2+langIndex()],cat,tr,all84:[ru,...a.slice(2,11),tr,...(LBDICT[id]||[]),old?.fa,old?.en]})
   byId.delete(id)
  }
  for(const r of byId.values()){
   if(alias.has(r.id)||lex.has(lbId(r.ru)))continue
   r.all84=[r.ru,r.tr,r.fa,r.en,r.m,...(LBDICT[r.id]||[])]
   out.push(r)
  }
  return out
 }
 window.lexShelf84=q=>{
  if(!q.trim())return ''
  if(!ready){if(!failed)load();return ''}
  const hits=lookup(lbBankAll(),q,fold,root).slice(0,4)
  if(!hits.length)return ''
  return '<div class="hits84" translate="no">'+hits.map(r=>'<button type="button" data-word84="'+plE(r.ru)+'"><b dir="ltr">'+plE(r.ru)+'</b><span dir="auto">'+plE(r.m)+'</span></button>').join('')+'</div>'
 }
 document.addEventListener('click',e=>{
  const button=e.target.closest?.('[data-word84]')
  if(button)window.lexOpen84(button.dataset.word84)
 })
 window.lexSearch84=(box,text)=>{
  if(!ready){
   load().then(()=>{
    if(ready&&!box.hidden&&document.getElementById('gq')?.value===text)gsearch(text)
   })
   return
  }
  const hits=lookup(lbBankAll(),text,fold,root).slice(0,4)
  if(!hits.length)return
  if(!box._top.length)box.replaceChildren()
  const top=box._top
  box.insertAdjacentHTML('afterbegin',hits.map(r=>{
   const n=top.push({word84:r.ru})-1
   return '<button class="gr hit84" translate="no" data-k="'+n+'"><b dir="ltr">'+plE(r.ru)+'</b><small dir="auto">'+plE(r.m)+'</small></button>'
  }).join(''))
  box.first84=hits[0].ru
 }
 window.lexOpen84=ru=>{
  LBQ=ru;LBLIM=60;window.LBF='all'
  navGo(90);LBT.sec='bank';lbRefreshSec()
 }
 return {entry90:w=>lex.get(lbRaw(w))||match(w),load,extend,banner,meaning,intro,base:ru=>match(ru)?.[0]||ru,find:(rows,q)=>lookup(rows,q,fold,root)}
}
