export function integrate(html){
  return html
    .replace(/\/\* touch screens: first tap opens[^]*?\},true\);/,'')
    .replace('</head>','<link rel="stylesheet" href="ui/studio.css"></head>')
    .replace('${window.MALL_ICON?window.MALL_ICON():\'\'}','')
    .replace('const NAVI=',()=>`IC.set=IC.gear;IC.admin=IC.chart;IC.mall=ic('<path d="M4 10v10h16V10M2 9l2-5h16l2 5q-2 4-5 1-3 3-5 0-3 3-5 0-3 3-5-1zM9 20v-6h6v6"/>')
const navTitle=k=>k==='mall'?(lang==='fa'?'فروشگاه':'Mall'):k==='admin'?(lang==='fa'?'مدیریت':'Admin'):k==='set'?(lang==='fa'?'تنظیمات':'Settings'):t(k)
const NAVI=`)
    .replace("['chat','nChat'],['me','nMe']","['mall','mall'],['chat','nChat'],['me','nMe'],['set','set'],...(parent.showInsights?[['admin','admin']]:[])")
    .replace("if(tab==130||tab==131||tab==80)return'me'","if(tab==131)return'set';if(tab==130||tab==80)return'me'")
    .replace(/return .<div class="bn-in">[^\n]+/,s=>s.replaceAll('esc(t(l))','esc(navTitle(l))').replace('data-bn="${k}"','data-bn="${k}" ${k==="mall"?\'data-mall="open"\':""}'))
    .replace('bar.innerHTML=barHtml();',`bar.innerHTML=barHtml();document.body.classList.toggle('reading-notes',activeKey()==='notes');`)
    .replace('const GO={home:',"const GO={admin:()=>parent.showInsights?.(),home:")
    .replace('function openMall(){',"function openMall(){parent.miraEvent?.('mall');")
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
}
function bindings(){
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
