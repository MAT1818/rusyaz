import {units,extra,missions} from './units.js'
export function matches(text,pattern){
 const clean=text.toLowerCase().replace(/[^а-яё0-9-]+/g,' ').trim()
 return !/(^| )не( |$)/.test(clean)&&new RegExp('(?:^| )(?:'+pattern+')(?: |$)','u').test(clean)
}
function install(units,missions,matches){
 const key='miraProgress62',get=()=>JSON.parse(parent.lessonStore.getItem(key)||'{}')
 const day=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
 function record(kind,id,score=1){
  const p=get(),today=day(new Date())
  ;(p[kind]??={})[id]=Math.max(score,p[kind][id]||0)
  ;(p.activity??={})[today]=true
  parent.lessonStore.setItem(key,JSON.stringify(p))
 }
 const tr=(fa,en,ru)=>window.miraRU?ru:lang==='fa'?fa:en
 const words={
  lab:'Grammar|گرامر|Grammaire|القواعد|Ngữ pháp|语法|Gramática|Gramática|Dil bilgisi|Грамматика',
  move:'Motion verbs|افعال حرکتی|Verbes de mouvement|أفعال الحركة|Động từ chuyển động|运动动词|Verbos de movimento|Verbos de movimiento|Hareket fiilleri|Глаголы движения',
  aspect:'Aspect|نمود فعل|Aspect|هيئة الفعل|Thể động từ|动词体|Aspecto|Aspecto|Fiil görünüşü|Вид глагола',
  report:'My progress|پیشرفت من|Mes progrès|تقدمي|Tiến độ|我的进度|Meu progresso|Mi progreso|İlerlemem|Мой прогресс',
  quests:'Missions|مأموریت‌ها|Missions|المهام|Nhiệm vụ|任务|Missões|Misiones|Görevler|Задания',
  again:'Try again|دوباره تمرین کن|Réessayer|حاول مجددًا|Thử lại|重试|Tentar novamente|Reintentar|Tekrar dene|Повторить',
  days:'Active days|روزهای فعال|Jours actifs|الأيام النشطة|Ngày hoạt động|活跃天数|Dias ativos|Días activos|Aktif günler|Активные дни',
  streak:'Streak|زنجیره|Série|التتابع|Chuỗi|连续天数|Sequência|Racha|Seri|Серия',
  lessons:'Lessons completed|درس‌های تکمیل‌شده|Leçons terminées|الدروس المكتملة|Bài đã xong|已完成课程|Lições concluídas|Lecciones completadas|Tamamlanan dersler|Пройдено уроков',
  next:'Next|بعدی|Suivant|التالي|Tiếp|下一步|Seguinte|Siguiente|Sonraki|Дальше',
  study:'Practice|تمرین|Pratique|تدريب|Luyện tập|练习|Praticar|Practicar|Alıştırma|Практика'
 }
 const t=k=>words[k].split('|')[window.miraRU?9:IX[lang]]||words[k].split('|')[0]
 const btn=(act,body,cls='')=>'<button type="button" class="'+cls+'" data-grow="'+act+'">'+body+'</button>'
 const nav=()=>'<div class="g62 shortcuts">'+btn('lab','Аа　'+t('lab'))+btn('move','⇄　'+t('move'))+'</div>'
 const names=['Анна','Максим','София','Тимур','Лиза']
 const count=o=>Object.keys(o||{}).length
 const core=()=>LPC.tree().levels.filter(x=>x.id.startsWith('pk.')).flatMap(x=>x.seasons).map(s=>{
  const lessons=s.chapters.flatMap(c=>c.stages.flatMap(g=>g.lessons)).filter(x=>['T','W'].includes(x.sub))
  return {id:s.id,agg:{n:lessons.length,done:lessons.filter(x=>x.completed).length}}
 })
 function celebrate(id){
  const sections=core(),ch=LPC.state(id)?.chapter
  const i=sections.findIndex(s=>ch?.startsWith(s.id+'.'))
  if(i<0)return ''
  const s=sections[i].agg,m=missions[i],ready=s.n>0&&s.done===s.n
  return '<aside class="g62 recap"><small>'+t('study')+' · '+s.done+' / '+s.n+'</small><b>'+tr('هدف مکالمه','Conversation goal','Цель диалога')+' · '+tr(m[2],m[3],m[1])+'</b><p dir="ltr">'+m[4]+'　→　'+m[5]+'</p>'+(ready&&!get().quests?.[i]?goal(i):'<progress max="'+(s.n||1)+'" value="'+s.done+'"></progress>')+'</aside>'
 }
 const suggestion=()=>{const p=get(),chap=core();const i=chap.findIndex((s,j)=>s.agg.n&&s.agg.done>=s.agg.n&&!p.quests?.[j]);return i<0?Math.max(0,missions.findIndex((x,j)=>!p.quests?.[j])):i}
 function goal(i){
  const m=missions[i],ok=get().quests?.[i]
  return btn('mission:'+i,'<span>'+(ok?'✓ ':'')+tr(m[2],m[3],m[1])+'</span><small>'+names[m[0]]+'　↗</small>','pair')
 }
 function summary(){
  const g=HMG()
  return '<div class="g62 summary">'+btn('report','<b>'+t('report')+'</b><span>🔥 '+g.streak+'　·　'+g.pct+'%　↗</span>','pair')+'</div>'
 }
 function progress(){
  const p=get(),g=HMG(),data={},d=new Date(),visited=new Set(g.days62)
  for(const x of g.all)if(x.completedAt>1e11&&!x.placed&&x.sub!=='B'){const k=day(new Date(x.completedAt));data[k]=(data[k]||0)+1}
  const week=Array.from({length:7},(_,i)=>{const a=new Date(d);a.setDate(d.getDate()-6+i);return day(a)})
  const max=Math.max(1,...week.map(k=>data[k]||0))
  const bars=week.map(k=>'<div class="'+(visited.has(k)?'lit':'')+'"><b>'+(data[k]||0)+'</b><i style="height:'+(4+62*(data[k]||0)/max)+'px"></i><small>'+k.slice(5).replace('-','/')+'</small></div>').join('')
  const stages=LPC.tree().levels.filter(l=>l.id.startsWith('pk.')).map(l=>'<div class="level"><b>'+l.def.cefr+'</b><progress max="'+l.agg.n+'" value="'+l.agg.done+'"></progress><small>'+l.agg.done+' / '+l.agg.n+'</small></div>').join('')
  const medals=[[g.all.some(x=>x.completed&&!x.placed),'01',t('lessons')],[g.streak>=3||[...visited].some(k=>{const x=new Date(k+'T12:00');x.setDate(x.getDate()-1);if(!visited.has(day(x)))return false;x.setDate(x.getDate()-1);return visited.has(day(x))}),'3',t('streak')],[count(p.quests),'01',t('quests')],[Object.values(p.best||{}).includes(5),'5/5',t('study')]]
  return '<div class="metric"><strong>🔥 '+g.streak+' <small>'+t('streak')+'</small></strong><span>'+t('days')+' · '+g.dots.filter(Boolean).length+'/7</span></div><div class="panel"><b>'+t('lessons')+'</b><div class="chart" dir="ltr">'+bars+'</div>'+stages+'</div><div class="medals">'+medals.map(([ok,n,label])=>'<span class="'+(ok?'earned':'')+'"><b>'+(ok?'✓ ':'')+n+'</b>'+label+'</span>').join('')+'</div>'+btn('quests',t('quests')+'　'+count(p.quests)+'/12　↗','primary')+(count(p.quests)<12?goal(suggestion()):'<p>✓ 12 / 12</p>')
 }
 function directory(){
  const p=get(),chap=core()
  return missions.map((m,i)=>'<div class="block"><small dir="ltr">'+String(i+1).padStart(2,'0')+'　·　'+chap[i].agg.done+' / '+chap[i].agg.n+'　'+(p.quests?.[i]?'✓':chap[i].agg.done===chap[i].agg.n?'★':'')+'</small>'+goal(i)+'</div>').join('')
 }
 function cases(){
  return '<div class="g62 panel"><h2>'+t('lab')+'</h2><div class="twos">'+PD.cases.map((c,i)=>'<button data-pd="open" data-c="'+c.n+'">'+units[i][0]+'<small>'+units[i][1]+'</small></button>').join('')+'</div><button data-ex="daily">'+M6.label('review')+'</button> '+btn('lab',t('study'))+'</div>'
 }
 function library(){
  return '<div class="twos">'+btn('move','⇄ '+t('move'))+btn('aspect','НСВ · СВ')+'</div>'+Shelf64.order.filter(i=>typeof i==='number').map(i=>{const u=units[i];return btn('unit:'+i,'<b>'+u[0]+'</b><small>'+u[1]+(get().best?.['unit'+i]?' · '+get().best['unit'+i]+'/5':'')+'</small>','item')}).join('')
 }
 const signs=['🚶','🚗','✈','🏃','🏊','📦','🤝','🚚','🥾','🛷','🐛','🧗','🐑','⚽']
 function route(i){
  if(i<300)return ''
  const town='<svg viewBox="0 0 170 95" preserveAspectRatio="none"><circle cx="142" cy="21" r="13" fill="#ffda91"/><path fill="#d2fbff42" d="M0 75V37h17v24h7V46h14v14h5V33h7l4-16 4 16h6v27h5V47h21v14h18V36h14v23h16V45h26v27z"/><path fill="#10355a" d="M0 95V55l11-12 11 12v18h85V58h7l6-12 6 12h8v15h13V51l10-15 10 15v20h4v24z"/><path stroke="#ffcd75" stroke-width="4" stroke-dasharray="3 4" d="M4 57h16M150 55h15M150 63h15"/><path stroke="#87ffdb" stroke-width="2" d="M10 80h150"/><circle fill="#ffd47b" cx="10" cy="80" r="4"/><circle fill="#ffd47b" cx="160" cy="80" r="4"/></svg>'
  return '<div class="paths62" dir="ltr" aria-hidden="true">'+[0,1].map(j=>'<div>'+town+'<span><b>'+signs[i-300]+'</b></span><i>'+(j?'↔':'→')+'</i></div>').join('')+'</div>'
 }
 const person=['я','ты','он / она','мы','вы','они','он','она','они']
 function verb(i){
  const [a,b,obj,en,fa,l,r,ex]=G62.rows[i]
  return '<p>'+tr(fa,en,a+' · '+b)+'</p>'+route(i)+'<div class="twos" dir="ltr">'+[a,b].map((x,j)=>btn('say:'+j,'<small>'+(obj?['НСВ','СВ'][j]:['→ Сейчас','↔ Обычно / туда и обратно'][j])+'</small><b>'+x+' ▷</b>'+ex[j],'ex')).join('')+'</div><details open><summary>Спряжение</summary><table dir="ltr"><thead><tr><th></th><th>'+a+'</th><th>'+b+'</th></tr></thead>'+l.map((x,j)=>i>=230&&i<235&&[0,1,3,4].includes(j)?'':(j===6?'<tr><th colspan="3">Прошедшее время</th></tr>':'')+'<tr><th>'+person[j]+'</th><td>'+x+'</td><td>'+r[j]+'</td></tr>').join('')+'</table></details>'+btn('quiz',t('study')+' · 5','primary')+addWords([a,b])
 }
 function pairs(motion){
  return (motion?'<p>'+tr('هر دو فعل از نوع НСВ هستند. سمت چپ یک حرکت در یک جهت است. سمت راست برای عادت، رفت‌وبرگشت، حرکت چندجهته یا توانایی به کار می‌رود.','Both verbs are imperfective. Left: one direction. Right: habit, round trip, multiple directions or ability.','Оба глагола несовершенного вида. Слева — одно направление, справа — привычка, путь туда и обратно, разные направления или умение.')+'</p>':'<input id="find62" type="search" placeholder="читать / прочитать" aria-label="НСВ / СВ">')+'<div class="rows '+(motion?'motion64':'')+'">'+G62.rows.map(([a,b,,en,fa],i)=>{
    if(motion!==(i>=300))return ''
    return btn('verb:'+i,(motion?route(i):'')+'<span>'+a+'</span><small>'+(get().best?.['verb'+i]===5?'✓':motion?'⇄':'→')+'</small><span>'+b+'</span>'+(motion?'<small dir="auto">'+tr(fa,en,'Спряжение')+'　↗</small>':''),'pair verbs')
   }).join('')+'</div>'
 }
 function addWords(arr){
  return '<div class="savewords">'+arr.map((x,i)=>btn('save:'+i,(lbHas(x)?'✓':'＋')+' '+x)).join('')+'</div>'
 }
 let box,view,topic,index,q,marked,score,items,chosen,job
 function quiz(){
  const v=G62.rows[index]
  if(topic==='unit')items=units[index].slice(5).map(x=>x.split('|'))
  else{
   const [a,b,obj,en,fa,l,r,ex]=v
   const j=index>=230&&index<235?5:3
   items=ex.map((x,n)=>[x.replace(v[n+5][2],'___'),v[n+5][2],v[6-n][2]])
   items.push([a+' · '+person[j]+' ___',l[j],l[2]],[b+' · вчера они ___',r[8],r[6]],[(obj?'СВ':'↔')+' · '+tr(fa,en,'…'),b,a])
  }
  score=q=0;marked=false
 }
 function task(){
  if(q===5)return '<div class="panel"><h2>'+(score===5?'★ ':'')+score+' / 5</h2>'+btn('quiz',t('again'))+btn('up',t('next'),'primary')+'</div>'
  const [line,a,b]=items[q]
  if(!marked)chosen=Math.random()<.5?[a,b]:[b,a]
  return '<div class="panel"><progress value="'+(q+Number(!!marked))+'" max="5"></progress> '+(q+1)+'/5<h2 dir="ltr">'+line+'</h2><div class="twos">'+chosen.map((s,i)=>btn('pick:'+i,s,marked?s===a?'right':'miss':'')).join('')+'</div>'+(marked?'<p dir="ltr">'+(marked===a?'✓ ':'↻ ')+line.replace('___',a)+(line.includes('___')?'':' · '+a)+'</p>'+(marked===a?'':'<p>'+(topic==='unit'?tr(units[index][2],units[index][3],units[index][4]):G62.rows[index].slice(0,2).join(' · '))+'</p>')+btn('next',t('next'),'primary'):'')+'</div>'
 }
 function page(){
  const u=units[index]
  if(view==='report')return progress()
  if(view==='quests')return directory()
  if(view==='lab')return library()
  if(view==='move'||view==='aspect')return pairs(view==='move')
  if(view==='verb')return verb(index)
  if(view==='quiz')return task()
  const examples=u.slice(5,8).map(x=>{
   const [line,word]=x.split('|')
   return '<div dir="ltr">'+line.replace('___','<mark>'+word+'</mark>')+'</div>'
  }).join('')
  return '<article class="panel lesson64">'+(window.miraRU?'':'<small>'+Shelf64.ui(Shelf64.topic[index])+'</small>')+'<h2 dir="ltr">'+u[0]+'</h2><b dir="ltr">'+u[1]+'</b><p>'+tr(u[2],u[3],u[4])+'</p><section>'+examples+'</section></article>'+btn('quiz',t('study')+' · 5','primary')+(index<6?btn('case',u[0]+' ↗'):'')
 }
 function drawBox(reset=true){
  if(!box?.open)return
  const label=view==='unit'?'lab':view==='verb'?index<300?'aspect':'move':view==='quiz'?'study':view
  box.dir=window.miraRU?'ltr':document.documentElement.dir
  box.innerHTML='<div class="bar">'+btn('up','‹')+'<b>'+t(label)+'</b>'+btn('close','×')+'</div>'+page()
  if(reset)box.scrollTop=0
 }
 function show(name){
  view=name
  if(!box?.open){
   box=document.createElement('dialog');box.className='g62';box.id='growth62';box.setAttribute('translate','no')
   document.body.append(box);box.showModal()
   const el=box
   el.onclose=()=>{el.remove();if(el===box&&document.querySelector('.journey'))draw()}
   el.oninput=e=>{if(e.target.id==='find62'){const s=e.target.value.trim().toLowerCase().replace(/ё/g,'е');el.querySelectorAll('.verbs').forEach(b=>b.hidden=!b.textContent.toLowerCase().replace(/ё/g,'е').includes(s))}}
  }
  drawBox()
 }
 function up(){
  const target={unit:'lab',verb:index>=300?'move':'aspect',move:'lab',aspect:'lab',quiz:topic,quests:'report'}[view]
  if(target==='lab'&&document.querySelector('#rf-box'))box.close();else if(target)show(target);else box.close()
 }
 document.addEventListener('mira-ui',()=>{drawBox(false);for(const n of document.querySelectorAll('.g62.shortcuts,.g62.summary'))n.outerHTML=n.classList.contains('summary')?summary():nav()})
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-grow]');if(!b)return
  const [a,num]=b.dataset.grow.split(':'),i=+num
  if(a==='up')return up()
  if(a==='close')return box.close()
  if(a==='mission'){job={n:i,step:0};box?.close();if(window.FLOW?.active()){FLOW.act('finish');FLOW.close(false)}navGo(9);return}
  if(a==='case'){box.close();navGo(8);PD.go({v:'c',c:index});return}
  if(a==='save'){const v=G62.rows[index];lbAdd(v[i],tr(v[4],v[3],v[3]));b.textContent='✓ '+v[i];return}
  if(a==='say'){const v=G62.rows[index];say(v[7][i]);return}
  if(a==='unit'||a==='verb'){topic=a;index=i}
  if(a==='quiz')quiz()
  if(a==='pick'){
   if(marked)return
   marked=chosen[i];if(marked===items[q][1])score++
   drawBox(false);return
  }
  if(a==='next'){if(!marked)return;q++;marked=false;if(q===5)record('best',topic+index,score);drawBox();if(q===5&&score>=4)M63.win(score,5,tr('تمرین','Practice','Практика'),0);return}
  show(a)
 })
 function begin(){
  if(!job)return null
  const m=missions[job.n]
  return {person:m[0],prompt:m[job.step?7:4]}
 }
 function respond(i,text){
  if(!job)return
  const m=missions[job.n]
  if(m[0]!==i)return
  const pos=job.step?8:5
  if(!matches(text,m[pos+1]))return '↻ '+tr('این الگو رو تشخیص ندادم. یک نمونه','I couldn’t match that pattern. Try','Попробуйте по образцу')+' — '+m[pos]
  if(!job.step++){window.MIRA_EYES?.react?.('correct');return '✓ '+m[7]}
  record('quests',job.n);M63.win(1,1,tr('مأموریت','Mission','Задание'));job=null;window.MIRA_EYES?.react?.('correct')
  return m[10]+' ★ '+tr('هر دو بخش مأموریت رو انجام دادی!','Both goals completed!','Оба задания выполнены!')
 }
 window.G62={units,celebrate,nav,summary,cases,record,route,show,begin,respond,stop:()=>{job=null},up,get,day,goal,suggestion,core}
}
export function grow(html){
 const patch=(mark,value)=>{if(!html.includes(mark))throw Error('Missing 6.2 anchor '+mark.slice(0,50));html=html.replace(mark,()=>value)}
 patch('<script id="app-changelog">','<link rel="stylesheet" href="ui/growth.css"><script>('+install+')('+JSON.stringify([...units,...extra])+','+JSON.stringify(missions)+','+matches+')</script><script id="app-changelog">')
 patch('if(v&&v.v==\'h\')return hubCard()+h;', "if(v&&v.v=='h')return h;")
 patch("function hub(){award();return seg()+(SEG=='r'?report():SEG=='b'?badges():overview())}",'function hub(){award();return G62.cases()}')
 patch(" if(D.cur&&D.cur.id==def.id)D.cur=null;save();emit('change',def.id)", " if(v!==false)G62.record('lessons',def.id);if(D.cur&&D.cur.id==def.id)D.cur=null;save();emit('change',def.id)")
 patch('function lbGrade(id,g){const w=LB.w[id];if(!w)return;', "function lbGrade(id,g){const w=LB.w[id];if(!w)return;G62.record('reviews',G62.day(new Date())) ;")
 patch('o.all.forEach(x=>{if(x.lastOpened)days.add(ymd(x.lastOpened))});',`o.all.forEach(x=>{if(x.completedAt>1e11&&!x.placed)days.add(ymd(x.completedAt))});Object.keys(G62.get().activity||{}).forEach(k=>days.add(k));o.days62=[...days];`)
 patch("(m.words.length&&m.done?", "(m.done?G62.celebrate(SS.lid):'')+(m.words.length&&m.done?")
 patch('const P={},ORD=[];const verbs=', 'const P={},ORD=[];const verbs=G62.rows=')
 patch('if(!days.has(ymd(now)))i=1;let n=0;while(days.has(ymd(now-i*864e5))&&n<999){n++;i++}', 'const ago62=n=>{const d=new Date(now);d.setDate(d.getDate()-n);return ymd(+d)};if(!days.has(ymd(now)))i=1;let n=0;while(days.has(ago62(i))&&n<999){n++;i++}')
 patch('o.dots.push(days.has(ymd(now-k*864e5)))','o.dots.push(days.has(ago62(k)))')
 return html
}
