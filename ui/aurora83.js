// Serialized with the course. Mesh coordinates are from the supplied 1344 × 756 atlases.
export function aurora83({get,save,stats,total,t,audio}){
 const levels='A0 A1.1 A1.2 A2.1 A2.2 B1.1 B1.2 B2.1 B2.2 C1.1 C1.2 C2.1 C2.2'.split(' ')
 const names='Новичок Ученик Путник Искатель Чтец Хранитель Воин Мастер Боярин Князь Воевода Жар-птица Богатырь Император Легенда'.split(' ')
 const cuts=[0,20,60,120,200,300,450,700,1100,1600,2400,3600,5400,8200,12500]
 const marks=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]
 const levelXY=[[438,100],[670,99],[905,96],[320,275],[556,275],[789,275],[1024,275],[320,460],[556,460],[789,460],[1024,460],[554,642],[788,642]]
 const portrait=['🦊','🐻','🐳','🐧','🦉','🐼','🐈','🐯']
 function art(kind,i){
  let x,y,s
  if(kind==='levels'){[x,y]=levelXY[i];s=130}
  if(kind==='ranks'){x=[150,410,671,930,1192][i%5];y=[110,338,586][Math.floor(i/5)];s=[152,168,184][Math.floor(i/5)]}
  if(kind==='honors'){x=[140,352,565,777,991,1203][i%6];y=[97,276,454,632][Math.floor(i/6)];s=126}
  if(kind==='portraits'){x=[155,413,672,929,1189][i%5];y=[100,279,459,637][Math.floor(i/5)];s=124}
  return '<i aria-hidden="true" class="art83 '+kind+'83" style="--sprite:url('+new URL('ui/'+kind+'83.webp',document.baseURI).href+');--z:'+134400/s+'%;--x:'+(x-s/2)*100/(1344-s)+'%;--y:'+(y-s/2)*100/(756-s)+'%"></i>'
 }
 function snapshot(s,tree,bands){
  const {p,g,word,n,vis,streak}=s
  const days=Object.entries(p.days||{}),points=days.reduce((a,[,v])=>a+total(v),0)
  const rank=cuts.findLastIndex(c=>points>=c)
  const won=Object.keys(p.wins||{}).filter(k=>p.wins[k])
  const solved=g.all.filter(x=>x.completed&&!x.placed)
  const count=fn=>solved.filter(fn).length
  const grammar=solved.filter(x=>/^[12][AB]-S\d+-(?:\d+|m_\w+)$/.test(x.id))
  const cases=['01','21','31','39','47','54'].filter(k=>grammar.some(x=>x.id.endsWith('-'+k))).length
  const sum=k=>days.reduce((a,[,d])=>a+Object.keys(d[k]||{}).length,0)
  const grade=['A0','A1','A2','B1','B2','C1','C2'].indexOf(g.cefr)
  let level=grade>0?grade*2-1+Number((bands?.[grade-1]?.acc||0)>=.85):0
  for(const [i,id] of ['base63','pk.1A','pk.2A','pk.1B','pk.2B'].entries()){
   const a=tree.find(x=>x.id===id)?.agg
   if(!a?.n)break
   if(i&&a.done>=a.n/2)level=Math.max(level,i*2)
   if(a.done<a.n)break
   level=Math.max(level,Math.min(8,i*2+1))
  }
  const stages=k=>count(x=>x.id.startsWith(k))
  const medals=[
   [t('الفبای روسی','Alphabet','Азбука'),count(x=>/^base63-([0-9]|10)$/.test(x.id)),11],
   [t('اولین قدم','First step','Первые шаги'),n,1],
   ...[100,500,1000,5000].map(v=>[v+' '+t('واژه','words','слов'),word,v]),
   [t('شش پادژ','Six cases','Шесть падежей'),cases,6],
   [t('نگهبان گرامر','Grammar guardian','Грамматика'),grammar.length,10],
   ...[7,30,100].map(v=>[v+' '+t('روز پیوسته','day streak','дней подряд'),streak,v]),
   [t('قلم طلایی','Golden quill','Золотое перо'),stages('lab80-'),5],
   [t('تمرین گفتار','Speech practice','Речь'),stages('voice63-'),5],
   [t('موسیقی','Music','Музыка'),Number(!!(p.song68||p.snow70||p.winter71)),1],
   [t('قهرمان لیگ','League winner','Чемпион лиги'),won.length,1],
   [t('فتح سطح A2','Reach A2','Уровень A2'),Number(level>=3),1],
   [t('روسیه‌گرد','Explorer','Путешественник'),vis,10],
   [t('صد مرحله','100 stages','100 этапов'),n,100],
   [t('پیام روسی','Russian messages','Сообщения'),sum('chat'),20],
   [t('داستان‌خوان','Story reader','Читатель'),stages('scene68-'),10]
  ].map(([label,v,goal],i)=>({label,v,goal,won:v>=goal||!!p.honors83?.[i],art:art('honors',marks[i])}))
  return {points,rank,level,medals,won,sum,grammar:grammar.length}
 }
 const read=s=>snapshot(s,s.g.tiers83||LPC.tree().levels,typeof PLP==='undefined'?null:PLP.v3?.bands)
 const percent=(x,y)=>Math.min(100,Math.round(100*x/Math.max(1,y)))
 const bar=(v,goal)=>'<span class="meter83" dir="ltr"><i style="width:'+percent(v,goal)+'%"></i></span>'
 function identity(){
  const p=JSON.parse(parent.lessonStore.getItem('profile')||'{}')
  const face=/^p(?:[0-9]|1[0-9])$/.test(p.avatar)?+p.avatar.slice(1):p.avatar?Math.max(0,portrait.indexOf(p.avatar)):2
  return art('portraits',face)+'<b translate="no">'+HMX.esc(p.name||'МИРА')+'</b>'
 }
 function home(g){
  schedule()
  const s=stats(g),a=read(s),on=a.medals.filter(m=>m.won)
  const next=cuts[a.rank+1]
  return '<button class="portrait83" data-person83>'+identity()+'<small dir="ltr">'+a.points+' / '+(next||'MAX')+' Шаг</small>'+bar(a.points,next||a.points)+'</button><button class="rail83" aria-expanded="false"><strong>'+t('افتخارات','Honours','Награды')+'</strong>'+art('ranks',a.rank)+'<b>'+names[a.rank]+'</b>'+art('levels',a.level)+'<b>'+levels[a.level]+'</b><span>'+on.slice(-4).map(x=>x.art).join('')+'</span><small>'+on.length+' / 20</small></button><span class="week83" dir="ltr">'+s.step+' Шаг</span>'
 }
 function charts(s,a){
  const vals=s.vals,peak=Math.max(1,...vals.map(x=>x[1]))
  const bars=vals.map(([day,v],i)=>'<div><span style="height:'+v/peak*78+'%;--delay:'+i*65+'ms"><b>'+v+'</b></span><small>'+day+'</small></div>').join('')
  const pts=vals.map(([,v],i)=>[12+i*46,91-v/peak*77])
  const path='M'+pts.map(x=>x.join(' ')).join(' L')
  const plot='<svg viewBox="0 0 300 102" role="img" aria-label="'+vals.map(x=>x.join(' · ')).join(', ')+'"><defs><linearGradient id="a83"><stop stop-color="#b585ff"/><stop offset="1" stop-color="#52ffe5"/></linearGradient></defs><path d="'+path+' V99 H12Z" fill="#67edef17"/><path d="'+path+'" stroke="url(#a83)" stroke-width="3" fill="none"/>'+pts.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="#89fff2" stroke="#146896"/>').join('')+'</svg>'
  const actions=[[t('درس','Lessons','Уроки'),a.sum('lesson')],[t('مرور','Reviews','Повторы'),a.sum('review')],[t('گفت‌وگو','Chat','Чат'),a.sum('chat')],[t('آزمون','Quiz','Тесты'),a.sum('quiz')]]
  const all=actions.reduce((n,x)=>n+x[1],0)
  let at=0
  const colors=['#55effd','#a888ff','#ffb76b','#41ddba']
  const gradient=actions.map(([,v],i)=>colors[i]+' '+at+'% '+(at+=100*v/(all||1))+'%').join(',')
  return '<div class="chart83 pane83"><div class="chartHead83">'+t('فعالیت هفت روز اخیر','Last seven days','Последние 7 дней')+'<b dir="ltr">'+vals.reduce((u,x)=>u+x[1],0)+' Шаг</b></div><div dir="ltr" class="columns83">'+bars+'</div></div><div class="pair83"><div class="pane83">'+t('روند امتیاز','Step trend','Динамика')+plot+'</div><div class="pane83">'+t('نوع فعالیت','Activity mix','Активность')+'<div class="ring83"><i style="background:conic-gradient('+(all?gradient:'#577491 0% 100%')+')"></i><div>'+actions.map(([k,v],i)=>'<small style="--dot:'+colors[i]+'">'+k+' '+percent(v,all)+'%</small>').join('')+'</div></div></div></div>'
 }
 function report(compact,summary){
  const s=stats(),a=read(s),{rank,level,points,medals}=a
  if(summary)return medals.map(m=>[m.label,m.won])
  if(compact)return '<div class="report66"><div class="headline66"><strong>'+s.step+' Шаг</strong></div><div class="ranks66">'+medals.map(m=>'<section title="'+m.label+'" class="'+(m.won?'yes83':'')+'">'+m.art+'<b>'+m.v+'</b></section>').join('')+'</div></div>'
  const at=t('رتبه','Rank','Ранг'),lv=t('سطح زبان','Level','Уровень'),next=cuts[rank+1]
  const top='<div class="user83"><button data-journey="profile">'+identity()+'</button><button data-bn="set">'+t('تنظیمات','Settings','Настройки')+'</button></div><div class="total83"><strong dir="ltr">'+s.step+' Шаг</strong>'+t('تلاش این هفته','This week','За неделю')+'</div>'
  const metrics=[[art('levels',level),levels[level],lv],[art('honors',21),s.n,t('مرحله','Stages','Этапы')],[art('honors',3),s.word,t('واژهٔ مسلط','Mastered','Усвоено')],[art('honors',22),a.won.length,t('صدر لیگ','League wins','Победы')]]
  const tags=[[t('دوستان','Friends','Друзья'),s.friends],[t('بازدید','Visits','Места'),s.vis],[t('روز پیوسته','Streak','Серия'),s.streak],[t('گرامر','Grammar','Грамматика'),a.grammar],...[t('صدر هفته','Weekly wins','Недели'),t('صدر ماه','Monthly wins','Месяцы'),t('صدر سال','Yearly wins','Годы')].map((k,i)=>[k,a.won.filter(x=>x[0]==='wmy'[i]).length])]
  const deck=metrics.map(([img,v,k])=>'<div class="pane83">'+img+'<b>'+v+'</b><small>'+k+'</small></div>').join('')
  const collection=(kind,items,n)=>'<details class="pane83"><summary>'+(kind==='ranks'?at:lv)+' · '+items[n]+' · '+(n+1)+' / '+items.length+'</summary><div class="grid83">'+items.map((name,i)=>'<div class="'+(i>n?'off83':'')+'">'+art(kind,i)+'<b>'+name+'</b><small>'+(kind==='ranks'?cuts[i]+' Шаг':'')+'</small></div>').join('')+'</div></details>'
  const rankCard='<div class="pane83 tier83">'+art('ranks',rank)+'<div>'+at+' '+(rank+1)+' · '+names[rank]+'<small dir="ltr">'+points+' / '+(next||'MAX')+' Шаг</small>'+bar(next?points-cuts[rank]:1,next?next-cuts[rank]:1)+'</div></div>'
  const tiles=medals.map(m=>'<div class="pane83 '+(m.won?'yes83':'off83')+'">'+m.art+'<b>'+m.label+'</b><small dir="ltr">'+(m.won?'✓ ': '')+Math.min(m.goal,m.won?m.goal:m.v)+' / '+m.goal+'</small>'+bar(m.won?m.goal:m.v,m.goal)+'</div>')
  return top+charts(s,a)+'<div class="grid83">'+deck+'</div><div class="tags83">'+tags.map(([k,v])=>'<span>'+k+' <b>'+v+'</b></span>').join('')+'</div>'+rankCard+collection('ranks',names,rank)+collection('levels',levels,level)+'<h2>'+t('نشان‌های افتخار','Honours','Награды')+'　'+medals.filter(m=>m.won).length+' / 20</h2><div class="grid83">'+tiles.slice(0,4).join('')+'</div><details class="more83"><summary>'+t('نمایش همه','View all','Все награды')+'</summary><div class="grid83">'+tiles.slice(4).join('')+'</div></details>'+window.board67(s.g,s.p)
 }
 let delay,showing=false
 const queue=[]
 function show(){
  if(!queue.length||showing||document.hidden)return
  showing=true
  const d=document.createElement('dialog')
  d.className='prize83';document.body.append(d)
  const [img,title,msg]=queue.shift()
  d.innerHTML='<div>'+img+'<h2>'+title+'</h2><p>'+msg+'</p><button autofocus>'+t('ادامه','Continue','Дальше')+'</button></div>'
  const sparks=document.createElement('span')
  sparks.className='sparks83'
  for(let i=0;i<24;i++){
   const star=document.createElement('b')
   star.style.cssText='--lag:'+i%5*95+'ms;--angle:'+i*15+'deg'
   sparks.append(star)
  }
  d.firstChild.append(sparks)
  d.showModal()
  audio('crown83')
  const timeout=setTimeout(()=>d.close(),5700)
  d.querySelector('button').onclick=()=>d.close()
  d.onclose=()=>{
   clearTimeout(timeout);showing=false
   const target=document.querySelector('.portrait83 .art83,#bn [data-bn=me]')
   if(target&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    const dest=target.getBoundingClientRect(),ghost=d.querySelector('i').cloneNode()
    ghost.classList.add('fly83');document.body.append(ghost)
    ghost.animate([{transform:'scale(1)'},{transform:'translate('+(dest.left+dest.width/2-innerWidth/2)+'px,'+(dest.top+dest.height/2-innerHeight/2)+'px) scale(.14)',opacity:.3}],{duration:540,easing:'ease-in',fill:'forwards'}).finished.then(()=>ghost.remove())
   }
   d.remove();setTimeout(show,560)
  }
 }
 function check(){
  if(!window.HMG||!window.LPC||!window.PACK||!document.body||!window.frameElement?.isConnected)return
  const s=stats(),a=read(s),p=s.p,first=!p.honors83
  const before=JSON.stringify([p.honors83,p.rank83,p.level83])
  p.honors83??={}
  if(!first){
   if(a.rank>(p.rank83??0))queue.push([art('ranks',a.rank),names[a.rank],t('رتبهٔ جدید','Rank up','Новый ранг')+' · '+(a.rank+1)])
   if(a.level>(p.level83??0))queue.push([art('levels',a.level),levels[a.level],t('سطح جدید','Level up','Новый уровень')])
  }
  a.medals.forEach((m,i)=>{
   if(!m.won||p.honors83[i])return
   if(!first)queue.push([m.art,m.label,t('نشان جدید','Award earned','Новая награда')])
   p.honors83[i]=true
  })
  p.rank83=Math.max(a.rank,p.rank83||0);p.level83=Math.max(a.level,p.level83||0)
  if(before!==JSON.stringify([p.honors83,p.rank83,p.level83]))save(p)
  show()
 }
 function schedule(){clearTimeout(delay);delay=setTimeout(check,450)}
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule()})
 document.addEventListener('click',e=>{if(e.target.closest?.('[data-person83]'))document.querySelector('#bn [data-bn=me]')?.click()})
 function tier(){
  const points=Object.values(get().days||{}).reduce((a,d)=>a+total(d),0)
  return {points,cuts,names,rank:cuts.findLastIndex(c=>points>=c)}
 }
 return {report,home,check,schedule,snapshot,art,tier}
}
