import {atlas94} from './atlas94.js'
import {study93} from './study93.js'
import {lens90} from './lens90.js'
import {voices88} from './voice88.js'
import {coach87} from './coach87.js'
import {sky86} from './sky86.js'
import {polish} from './frost85.js'
import {release} from './release.js'
import {grow} from './growth.js'
import {deckPatch} from './deck.js'
import {upgrade} from './six.js'
import {withVerbs} from './verbs.js'
import {expandPath} from "./path.js"
import {course} from './course.js'
export function integrate(html){
  const result=withVerbs(expandPath(html))
    .replace('window.BN={go:GO,','window.BN={setLang,go:GO,')
    .replace('lang=e.target.value;draw()', 'lang=e.target.value;parent.miraLocale?.(lang);draw()')
    .replace('lang=t.dataset.v;if($(', 'lang=t.dataset.v;parent.miraLocale?.(lang);if($(')
    .replace('lang=c;draw()}ST.lang','lang=c;parent.miraLocale?.(lang);draw()}ST.lang')
    .replace('ST.lang=c;sv()', 'ST.lang=c;sv();parent.miraLocale?.(c)')
    .replace('o.pct=tr?tr.all.pct:0;', 'o.tiers83=tr?.levels;o.pct=tr?tr.all.pct:0;')
    .replace('function plFinish3(){','function plFinish3(){window.P66?.awards?.schedule();')
    .replace('<div class="nh-bot">',()=>'${P66.awards.home(g)}<div class="nh-bot">')
    .replace('function mePage(){', 'function mePage(){return P66.me()}function oldMePage(){')
    .replace('function plHome(){', 'function plHome(){return journey.page(false)}function oldPlan(){')
    .replace("if(a==='rv'){const p=document.getElementById('nh-pop');nhPop(p&&p.hidden);","if(a==='rv'){window.jrOpen=false;navGo(80);")
    .replace('function cont(){goMap()}',"function cont(){if(HV==='map')goMap();else journey.next()}")
    .replace('<span class="nh-ct"><b>${c1}</b><small>${esc(hn)}</small>',()=>'<span class="nh-ct"><b>${journey.plan().label}</b><small>${esc(hn)}</small>')
    .replace('<script id="app-changelog">',()=>'<script>('+course.toString()+')()</script><script id="app-changelog">')
    .replace('window.bodyPage=()=>modeBar(0)+bp()', 'window.bodyPage=()=>bp()')
    .replace("nChat:'Partner|پارتنر|Partenaire|الشريك|Bạn học|搭档|Parceiro|Compañero|Partner","nChat:'Messages|پیام‌ها|Messages|الرسائل|Tin nhắn|消息|Mensagens|Mensajes|Mesajlar")
    // Preserve placement results without scheduling the retired partner exercises.
    .replace(/const _fs=famSpecs;famSpecs=function\(k,u\)[^\n]*ch-nb[^\n]*\nconst _nv=window.nav;[^\n]*/,'')
    .replace(/function sync\(\)\{if\(!CD.who[^\n]*/,'function sync(){}')
    .replace(/function track\(P,ok,u,er,hinted\)\{[^]*?\/\* ---- placement ->/,'function track(){}\n/* ---- placement ->')
    .replace(/setInterval\(\(\)=>\{try\{if\(CD.pend[^\n]*\nfixPending\(\);setInterval[^\n]*/,'')
    .replace("if(!CD.who){CD.pend=1;save()}","")
    .replace("window.CH={sync,place,check,open:openChat,setup:openSetup","window.CH={sync,place,check,open:()=>navGo(9),setup:()=>navGo(9)")
    .replace("if(b)openChat()","if(b)navGo(9)")
    .replace("${row('chat',IC.chat,t('rChat'),t('rChatS'),'#6366f1')}","")
    .replace(/window.chPage=\(\)=>[^\n]*\nwindow.chInit=[^\n]*/,()=>`window.chPage=()=>'<div id="dialogs">МИРА …</div>'
    window.chInit=()=>{
      const el=document.getElementById('dialogs')
      if(!el)return
      if(!document.getElementById('dialog-css')){
        const css=document.createElement('link')
        css.id='dialog-css';css.rel='stylesheet';css.href='messenger/dialog.css?m5';document.head.append(css)
      }
      import(new URL('messenger/dialog.js',document.baseURI).href).then(m=>{
        if(el.isConnected)m.square(el,{locale:lang,fa:lang==='fa',say,store:parent.lessonStore})
      }).catch(e=>{console.warn(e);el.innerHTML='<button class="btn">↻ МИРА</button>';el.firstChild.onclick=window.chInit})
    }`)
    .replace('function bodyPage(){',()=>`function bodyPage(){
      return '<div id="atelier" aria-busy="true"><div style="padding:30px">МИРА · 3D</div></div>'
    }
    function classicPage(){`)
    .replace('function bodyInit(){',()=>`function bodyInit(){
      const el=document.getElementById('atelier')
      if(!el)return
      const ac=new AbortController()
      const watch=new MutationObserver(()=>{if(!el.isConnected){watch.disconnect();ac.abort()}})
      watch.observe(document.getElementById('m'),{childList:true})
      function retry(){if(el.isConnected)navGo(50)}
      if(!document.getElementById('studio-css')){
        const css=document.createElement('link')
        css.id='studio-css';css.rel='stylesheet';css.href='studio/studio.css'
        document.head.append(css)
      }
      import(new URL('studio/studio.js',document.baseURI).href).then(async mod=>{
        if(!el.isConnected)return
        await mod.studio(el,{BP,GENP,lang,l:IX[lang]??0,GR,GL,defaults:ST0,effect:fxOf,save:lbAdd,has:lbHas,say,retry},ac.signal)
        el.setAttribute('aria-busy','false')
      }).catch(e=>{console.warn('Studio unavailable',e);el.innerHTML='<button class="btn">↻ 3D</button>';el.firstChild.onclick=retry})
    }
    function classicInit(){`)
    .replace(/\/\* touch screens: first tap opens[^]*?\},true\);/,'')
    .replace('</head>','<link rel="stylesheet" href="ui/studio.css?m5"></head>')
    .replace('${window.MALL_ICON?window.MALL_ICON():\'\'}','')
    .replace('const NAVI=',()=>`IC.set=IC.gear;IC.admin=IC.chart;IC.mall=ic('<path d="M2 21h20M4 21V10h4v11m8 0V10h4v11M3 10l3-5 3 5m6 0 3-5 3 5M8 13h8m-8-3 4-8 4 8m-6 11v-4a2 2 0 014 0v4"/>')
const navTitle=k=>k==='mall'?(lang==='fa'?'مسکو':'Moscow'):k==='admin'?(lang==='fa'?'مدیریت':'Admin'):t(k)
const NAVI=`)
    .replace("['chat','nChat'],['me','nMe']","['mall','mall'],['chat','nChat'],['me','nMe'],...(parent.showInsights?[['admin','admin']]:[])")
    .replace(/<button type="button" class="nh-gear"[^\n]*?<\/button>/,()=>'<button class="nh-gear" type="button" data-screen aria-label="'+
      "${lang==='fa'?'گزارش پیشرفت':'Progress'}"+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20V12M11 20V8M18 20V4M3 7l7-4 3 1 6-3"/></svg></button>')
    .replace("if(cur!==k){memSave();","if(cur!==k){memSave();if(k==='me'&&MEM.me?.tab===131)delete MEM.me;")
    .replace(/return .<div class="bn-in">[^\n]+/,s=>s.replaceAll('esc(t(l))','esc(navTitle(l))'))
    .replace('bar.innerHTML=barHtml();',`bar.innerHTML=barHtml();document.body.classList.toggle('reading-notes',['notes','chat'].includes(activeKey())||tab===80||tab===130);`)
    .replace('const GO={home:',"const GO={admin:()=>parent.showInsights?.(),home:")
    .replace(/let ov=null,pushed=false;[^]*?window.MALL=\{open:openMall,close:closeMall\};/,()=> '('+moscow.toString()+')(MALL_SRC,T_);')
    .replace('<script id="app-changelog">',()=>'<script>('+bindings.toString()+')()</script><script id="app-changelog">')
    .replace('const lbSave=','window.linkData(LBK,()=>LB);const lbSave=')
    .replace(/const save=\(\)=>\{try\{(?:D.ver=VER;)?localStorage.setItem\(KEY,JSON.stringify\(D\)\)/g,s=>'window.linkData(KEY,()=>D);'+s)
    .replace('const tpSave=',"window.linkData('madiTypeV1',()=>tprog);const tpSave=")
    .replace('const gsave=',"window.linkData('madiPronV1',()=>G);const gsave=")
    .replace('const thSave=',"window.linkData(THKEY,()=>thDone);const thSave=")
    .replace('const wdSave=',"window.linkData(WDKEY,()=>wdSt);const wdSave=")
    .replace('const plSave=',"window.linkData(PLK,()=>PLP);const plSave=")
    .replace('data-step="${v.step}">${sky}<div class="fl-wrap">${top}',()=>'data-step="${v.step}">${sky}<div class="fl-wrap">${top}${trail(v)}')
    .replace('function topbar(v){',()=>`function trail(v){
      if(v.step==='finish')return ''
      const names=lang==='fa'?['مرور','یادگیری','تمرین']:['Review','Learn','Practice']
      const stage=['recall','teach','practice'].indexOf(v.step)
      return '<div class="study-trail">'+names.map((name,i)=>'<span class="'+(i===stage?'now':i<stage?'past':'')+'"><i>'+(i<stage?'✓':i+1)+'</i>'+name+'</span>').join('')+'</div>'
    }
    function topbar(v){`)
    .replace('class="fl-fab" data-fl="next"', 'class="fl-fab move-on" data-fl="next"')
    .replace('aria-label="${esc(S(T.cont))}">${IC.next}</button></div>','aria-label="${esc(S(T.cont))}"><span>${esc(S(T.cont))}</span>${IC.next}</button></div>')
  return atlas94(study93(lens90(voices88(coach87(sky86(polish(release(grow(deckPatch(upgrade(result)))))))))))
}
function bindings(){
  document.addEventListener('click',e=>{
    if(e.target.closest('[data-screen]'))P66.panel()
  })
  parent.guardRefresh(window)
  const hooks=new Map()
  window.linkData=(k,f)=>hooks.set(k,f)
  let timer
  function patch(out,src){
    if(out===src)return
    if(Array.isArray(out)){out.splice(0,out.length,...src);return}
    for(const k of Object.keys(out))if(!Object.hasOwn(src,k))delete out[k]
    for(const [k,v] of Object.entries(src)){
      if(['__proto__','prototype','constructor'].includes(k))continue
      if(v&&out[k]&&typeof v==='object'&&typeof out[k]==='object'&&Array.isArray(v)===Array.isArray(out[k]))patch(out[k],v)
      else out[k]=v
    }
  }
  window.receiveProgress=(k,value)=>{
    if(!hooks.has(k))return false
    const target=hooks.get(k)(),data=JSON.parse(value)
    if(!target||!data||typeof data!=='object')return false
    if(k==='madiFlowV1')data.ss=target.ss
    if(k==='madiLeitnerV1')window.cleanDeck(data)
    patch(target,data)
    clearTimeout(timer)
    timer=setTimeout(()=>{
      if(document.querySelector('.flx,#mall-ov,#plx')||document.querySelector('input:focus,textarea:focus'))return
      if((tab===90&&!LBX)||document.querySelector('.nh,.hm-mp')){
        const y=scrollY
        draw()
        scrollTo(0,y)
      }
    },350)
    return true
  }
  addEventListener('load',()=>{
    let lesson=false
    const watch=()=>{
      const next=!!document.querySelector('#fl-root')
      if(next&&!lesson)parent.miraEvent?.('lesson')
      lesson=next
    }
    new MutationObserver(watch).observe(document.getElementById('m'),{childList:true})
    watch()
  })
}

// Keep navigation in the host. A nested about:blank frame must never go back
// through the lesson document when the game closes.
function moscow(src,label){
  let current
  function close(fromBack=false){
    if(!current)return
    const {overlay,game,opener,marker}=current
    current=null
    document.documentElement.classList.remove('mall-open')
    overlay.hidden=true
    try{game.contentWindow.stop();game.contentWindow.releaseCity?.()}catch{}
    overlay.remove()
    opener?.focus({preventScroll:true})
    dispatchEvent(new Event('resize'))
    if(!fromBack&&marker&&parent.history.state?.city===marker)parent.history.back()
  }
  function open(){
    if(current)return
    const overlay=document.createElement('div'),game=document.createElement('iframe'),exit=document.createElement('button')
    overlay.id='mall-ov'
    overlay.setAttribute('role','dialog')
    overlay.setAttribute('aria-modal','true')
    overlay.setAttribute('aria-label','مسکو')
    game.title='Москва'
    game.allow='autoplay; fullscreen'
    const gameURL=new URL(src,document.baseURI)
    gameURL.searchParams.set('lang',document.documentElement.lang)
    game.src=gameURL.href
    exit.type='button';exit.className='mo-x';exit.textContent='✕'
    exit.title=label('cl');exit.setAttribute('aria-label',exit.title)
    exit.onclick=()=>close()
    const escape=e=>{if(e.key==='Escape'&&!e.defaultPrevented)close()}
    overlay.onkeydown=escape
    game.onload=()=>{
      if(current?.game!==game)return
      const w=game.contentWindow
      parent.guardRefresh(w)
      w.addEventListener('keydown',e=>{
        if(w.document.querySelector('#location-modal.open,input:focus,textarea:focus'))return
        escape(e)
      },true)
    }
    const marker=Date.now()
    current={overlay,game,opener:document.activeElement,marker}
    try{parent.history.pushState({city:marker},'')}catch{current.marker=null}
    overlay.append(game,exit)
    document.body.append(overlay)
    document.documentElement.classList.add('mall-open')
    exit.focus({preventScroll:true})
    parent.miraEvent?.('mall')
  }
  parent.addEventListener('popstate',()=>close(true))
  document.addEventListener('click',e=>{if(e.target.closest('[data-mall="open"]')){e.preventDefault();open()}})
  window.MALL={open,close:()=>close()}
}
