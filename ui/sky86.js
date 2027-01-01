export function phase86(h){
 return h<5?'night':h<8?'dawn':h<12?'morning':h<16?'noon':h<20?'evening':'night'
}
export function sky86(html){
 return html
 .replace('setTimeout(finish,rm?1600:4800)','setTimeout(finish,rm?3600:6800)')
 .replace(/(<div class=['"]mz-cred['"][^>]*>)[\s\S]*?<\/div>/,'$1<small>С благодарностью университету МАДИ</small></div>')
 .replace(/(<div class=['"]mz-cr['"]>)[\s\S]*?<\/b>/,'$1<b>Амин Тавакколи</b><strong id="ver86" translate="no"></strong><script>document.getElementById("ver86").textContent="МИРА · "+(parent.document.querySelector("meta[name=app-version]")||document.querySelector("meta[name=app-version]")).content</script>')
 .replace('<script id="app-changelog">',()=>'<link rel="stylesheet" href="ui/sky86.css"><script>('+install86+')('+phase86+')</script><script id="app-changelog">')
 .replace("sheet=`<div class=\"fl-fin\">","sheet=(m.done?window.summary86(SS):'')+`<div class=\"fl-fin\">")
}
function install86(phase){
 const el=id=>document.getElementById(id)
 const clock=()=>{document.documentElement.dataset.phase=phase(new Date(Date.now()+10800000).getUTCHours())}
 clock();setInterval(clock,60000);document.addEventListener('visibilitychange',clock)
 const tr=(fa,en,ru)=>window.miraRU?ru:lang==='fa'?fa:window.miraText?.(en,en)??en
 const title=i=>[tr('واژه‌ها','Words','Слова'),tr('گرامر','Grammar','Грамматика'),tr('دیالوگ‌ها','Dialogues','Диалоги')][i]
 const paths=['M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14','M4 20 11 4l7 16M7 14h8M17 7l2 2 4-5','M3 4h18v13H10l-6 4v-4H3zM7 9h10M7 13h6']
 const icon=i=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[i]+'"/></svg>'
 window.pins86=()=>'<aside class="pins86">'+paths.map((_,i)=>'<button data-memo86="'+i+'" title="'+title(i)+'" aria-label="'+title(i)+'">'+icon(i)+'</button>').join('')+'<button data-home90 aria-label="'+tr('مرحلهٔ فعلی','Current lesson','Текущий урок')+'"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="8"/><circle fill="currentColor" cx="12" cy="12" r="2"/><path d="M12 0v6m0 12v6M0 12h6m12 0h6"/></svg></button></aside>'
 const split=s=>typeof s==='string'?HMX.S(s):''
 function collect(rows){
  const groups=[new Map(),new Map(),new Map()]
  const add=(i,ru,m)=>{
   if(!ru||!m)return
   const key=ru.trim().toLowerCase().replace(/́/g,'').replace(/ё/g,'е')
   if(!groups[i].has(key))groups[i].set(key,[ru.trim(),m])
  }
  for(const x of rows){
   const spec=PACK.spec(x.id)
   for(const w of x.words||[])add(0,w.ru,w.m)
   if(['T','use','form','num','prep'].includes(x.sub)){
    const rule=split(spec?.card?.rule)
    add(1,x.title.ru,[x.title.gl,rule,...(spec?.card?.ex||[]).map(e=>e.ru)].filter(Boolean).join('\n'))
   }
   for(const ex of [...(spec?.card?.ex||[]),...(spec?.sents||[])])if(ex.ru?.includes(' '))add(2,ex.ru,split(ex.tr))
   if(/^(book64|read63|scene68|voice63|base63)-/.test(x.id)){
    const extra=window.extras86(x.id)
    for(const w of extra.words)add(0,...w)
    for(const line of extra.lines)add(2,...line)
   }
  }
  return groups
 }
 const learned=x=>x.completed&&!x.placed
 function openMemo(i){
  document.querySelectorAll('dialog.memo86:not([open])').forEach(node=>node.remove())
  const rows=LPC.all().filter(learned)
  const levels=new Map(LPC.tree().levels.flatMap(l=>l.seasons.map(s=>[s.id,l.def.cefr])))
  let data=[...collect(rows)[i].values()]
  const d=document.createElement('dialog');d.className='memo86';d.translate=false
  d.innerHTML='<div class="top86"><button>×</button><b>'+title(i)+' · '+data.length+'</b></div><input type="search"><section></section>'
  const input=d.querySelector('input'),section=d.querySelector('section')
  const bar=document.createElement('nav');bar.className='level90';bar.dir='ltr';input.before(bar)
  for(const name of ['',...new Set(levels.values())]){
   const b=document.createElement('button');b.dataset.level90=name;b.textContent=name||tr('همه','All','Все')
   b.ariaPressed=String(!name);bar.append(b)
   b.onclick=()=>{
    for(const node of bar.children)node.ariaPressed=String(node===b)
    data=[...collect(rows.filter(x=>!name||levels.get(LPC.chapter(x.chapter)?.season)===name))[i].values()]
    d.querySelector('.top86 b').textContent=title(i)+' · '+data.length
    render()
   }
  }
  input.placeholder=tr('جست‌وجو','Search','Поиск')
  d.querySelector('button').onclick=()=>d.close()
  d.onclose=()=>d.remove()
  const norm=s=>s.toLowerCase().replace(/́/g,'').replace(/ё/g,'е').replace(/ي/g,'ی').replace(/ك/g,'ک')
  function render(){
   const f=data.filter(pair=>norm(pair.join(' ')).includes(norm(input.value.trim())))
   section.replaceChildren()
   if(!f.length)section.textContent=data.length?tr('نتیجه‌ای نیست','No matches','Ничего не найдено'):tr('با گذراندن درس‌های مرتبط، این فهرست کامل می‌شود.','Complete a related lesson to see it here.','Здесь появится материал пройденных уроков.')
   let n=0
   function more(){
    for(const [ru,m] of f.slice(n,n+32)){
     const row=document.createElement('article')
     const front=document.createElement('span');front.dir='auto';front.textContent=i===1?ru:m
     const back=document.createElement('button');back.dir='auto'
     const hide=tr('نمایش','Reveal','Показать')
     back.textContent=hide;back.ariaExpanded='false'
     back.onclick=()=>{const show=back.ariaExpanded!=='true';back.ariaExpanded=String(show);back.textContent=show?(i===1?m:ru):hide}
     row.append(front,back)
     if(i!==1){
      const b=document.createElement('button'),done=()=>{b.disabled=true;b.textContent='✓'}
      b.textContent='+ '+tr('لایتنر','Leitner','Карточки')
      if(lbHas(ru))done()
      b.onclick=()=>{if(lbAdd(ru,m))done()}
      row.append(b)
     }
     section.append(row)
    }
    n+=32
    if(n<f.length){
     const b=document.createElement('button');b.textContent=tr('بیشتر','More','Ещё')
     b.onclick=()=>{b.remove();more()};section.append(b)
    }
   }
   more()
  }
  input.oninput=render;render();document.body.append(d);d.showModal()
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-memo86]'),r=e.target.closest('.rail83')
  if(e.target.closest('[data-home90]')){
   const all=LPC.all(),target=M63.first(all)||all.findLast(learned)
   if(!target)return
   window.target68=null;window.__mqOpen=LPC.chapter(target.chapter)?.season
   window.__hmMapSeen=1;draw()
   requestAnimationFrame(()=>{
    const x=document.querySelector('[data-node68="'+CSS.escape(target.id)+'"]')||document.querySelector('.mq-nd.cu')
    x?.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
    x?.classList.add('target63')
   })
  }
  if(b)openMemo(+b.dataset.memo86)
  document.querySelectorAll('.rail83').forEach(x=>x.setAttribute('aria-expanded',String(x===r&&x.getAttribute('aria-expanded')!=='true')))
 })
 let latest={repeat:true}
 function summary(id,s){
  const g=HMG(),x=g.all.find(x=>x.id===id)
  if(!x)return ''
  const lid=LPC.season(LPC.chapter(x.chapter)?.season)?.level
  const level=g.tiers83?.find(l=>l.id===lid)
  const pct=level?.agg.n?Math.round(100*level.agg.done/level.agg.n):g.pct
  const code=level?.def.cefr||g.cefr||'A0'
  const done=g.all.filter(learned)
  const before=collect(done.filter(y=>y.id!==id))
  const counts=collect(done).map(a=>a.size)
  const gained=latest.id===id&&!latest.repeat
  requestAnimationFrame(()=>{
   const root=document.querySelector('.summary86')
   if(!root)return
   const cta=root.parentElement.querySelector('[data-fl="finish"]')
   if(cta)root.after(cta)
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
   const items=[...root.querySelectorAll('[data-count86]')]
   const start=performance.now()
   const frame=now=>{
    if(!root.isConnected)return
    const f=Math.min(1,(now-start)/1050)
    for(const node of items){
     const n=Number(node.dataset.count86),base=Number(node.dataset.base86)
     node.textContent=Math.round(base+(n-base)*(1-(1-f)**3))
    }
    if(f<1)requestAnimationFrame(frame)
   }
   requestAnimationFrame(frame)
  })
  const seconds=Math.round(s?.spent||0)
  const metrics=[[tr('امتیاز','Points','Шаги'),'+'+(id===latest.id?latest.delta:0)],...(s?[[tr('دقت','Accuracy','Точность'),s.sum.acc+'%'],[tr('زمان','Time','Время'),Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')]]:[[tr('مراحل','Stages','Этапы'),g.done],[tr('روز متوالی','Streak','Дней подряд'),g.streak||0]])]
  return '<section class="summary86" translate="no"><div class="robot86"></div><h2>'+tr('درس رو با موفقیت تموم کردی!','Lesson complete!','Урок пройден!')+'</h2><small>ОТЛИЧНАЯ РАБОТА!</small><div class="orbit86" dir="ltr" style="--pct:'+pct+'%"><div>'+P66.awards.art('levels',Math.max(0,['A0','A1','A2','B1','B2','C1','C2'].indexOf(code)*2))+'<b>'+code+' · <span data-count86="'+pct+'" data-base86="0">'+pct+'</span>%</b></div></div><div class="stats86">'+metrics.map(([k,v],i)=>'<div><i>'+['★','◎','◷'][i]+'</i><b dir="ltr">'+v+'</b><small>'+k+'</small></div>').join('')+'</div><p>'+counts.map((n,i)=>'<span>'+icon(i)+' <strong data-count86="'+n+'" data-base86="'+(gained?before[i].size:n)+'">'+n+'</strong> '+title(i)+(gained&&n>before[i].size?' <b dir="ltr">+'+(n-before[i].size)+'</b>':'')+'</span>').join('')+'</p></section>'
 }
 window.summary86=s=>summary(s.lid,s)
 window.result86=(id,delta,repeat)=>{
  latest={id,delta,repeat}
  if(window.FLOW?.active()&&FLOW.session()?.lid===id&&FLOW.session()?.step==='finish')return
  setTimeout(()=>{
   el('passed86')?.remove()
   const d=document.createElement('dialog');d.id='passed86'
   d.innerHTML=summary(id)+'<button>'+tr('ادامه','Continue','Дальше')+'</button>'
   d.querySelector('button').onclick=()=>d.close();d.onclose=()=>d.remove()
   document.body.append(d);d.showModal()
  },100)
 }
}
