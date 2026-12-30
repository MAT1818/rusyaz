import {units,extra,missions} from './units.js'
export function matches(text,pattern){
 const clean=text.toLowerCase().replace(/[^а-яё0-9-]+/g,' ').trim()
 return !/(^| )не( |$)/.test(clean)&&new RegExp('(?:^| )(?:'+pattern+')(?: |$)','u').test(clean)
}
function install(units,missions,matches){
 const key='miraProgress62',get=()=>JSON.parse(parent.lessonStore.getItem(key)||'{}')
 const day=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
 function record(kind,id,score=1){
  if(kind==='best'||kind==='quests')P66.earn(kind==='best'?'quiz':'quest',id)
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
  return '<div class="g62 panel"><h2>'+t('lab')+'</h2><div class="twos">'+PD.cases.map((c,i)=>'<button data-pd="open" data-c="'+c.n+'">'+units[i][0]+'<small>'+units[i][1]+'</small></button>').join('')+'</div>'+btn('lab',t('study'))+'</div>'
 }
 function library(){
  return '<div class="twos">'+btn('move','⇄ '+t('move'))+btn('aspect','НСВ · СВ')+'</div>'+Shelf64.order.filter(i=>typeof i==='number').map(i=>{const u=units[i];return btn('unit:'+i,'<b>'+u[0]+'</b><small>'+u[1]+(get().best?.['unit'+i]?' · '+get().best['unit'+i]+'/5':'')+'</small>','item')}).join('')
 }
 function route(i){
  if(i<300)return ''
  const n=i-300
  return '<div class="route66" aria-hidden="true" style="--x:'+n%4*100/3+'%;--y:'+Math.floor(n/4)*100/3+'%"><div dir="ltr"><i></i>→</div><div dir="ltr"><i></i>↔</div></div>'
 }
 const person=['я','ты','он / она','мы','вы','они','он','она','они']
 function verb(i){
  const [a,b,obj,en,fa,l,r,ex]=G62.rows[i]
  return '<p>'+tr(fa,en,a+' · '+b)+'</p>'+route(i)+(i>=300?'<p>'+tr('یک مسیر مشخص در حال انجام را با فعل اول بگو. برای عادت، توانایی یا رفت‌وبرگشت، فعل دوم را انتخاب کن. هر دو ناقص‌اند.','Choose the first verb for one trip in progress and the second for a habit, ability or round trip. Both are imperfective.','Первый глагол — одно направление, второй — привычка, умение или путь туда и обратно. Оба НСВ.')+'</p>':formula(9))+'<div class="twos" dir="ltr">'+[a,b].map((x,j)=>btn('say:'+j,'<small>'+(obj?['НСВ','СВ'][j]:['→ Сейчас','↔ Обычно / туда и обратно'][j])+'</small><b>'+x+' ▷</b>'+ex[j],'ex')).join('')+'</div><details open><summary>Спряжение</summary><table dir="ltr"><thead><tr><th></th><th>'+a+'</th><th>'+b+'</th></tr></thead>'+l.map((x,j)=>i>=230&&i<235&&[0,1,3,4].includes(j)?'':(j===6?'<tr><th colspan="3">Прошедшее время</th></tr>':'')+'<tr><th>'+person[j]+'</th><td>'+x+'</td><td>'+r[j]+'</td></tr>').join('')+'</table></details>'+btn('quiz',t('study')+' · 5','primary')+addWords([a,b])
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
 let trail=[],misses87=0
 let box,view,topic,index,q,marked,score,items,chosen,job
 function quiz(){
  misses87=0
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
  const coach=C87.hearts(misses87)+(marked&&marked!==a?C87.simple(line,a,marked,topic==='unit'?tr(units[index][2],units[index][3],units[index][4]):'',topic==='verb'?index:null):'')
  if(misses87>=3)return coach+C87.out()+btn('quiz',C87.restart(),'primary')
  if(!marked)chosen=Math.random()<.5?[a,b]:[b,a]
  return coach+'<div class="panel"><progress value="'+(q+Number(!!marked))+'" max="5"></progress> '+(q+1)+'/5<h2 dir="ltr">'+line+'</h2><div class="twos">'+chosen.map((s,i)=>btn('pick:'+i,s,marked?s===a?'right':'miss':'')).join('')+'</div>'+(marked?'<p dir="ltr">'+(marked===a?'✓ ':'↻ ')+line.replace('___',a)+(line.includes('___')?'':' · '+a)+'</p>'+(marked===a?'':'<p>'+(topic==='unit'?tr(units[index][2],units[index][3],units[index][4]):G62.rows[index].slice(0,2).join(' · '))+'</p>')+btn('next',t('next'),'primary'):'')+'</div>'
 }
 function formula(i){
  const lessons=[
   ['Род + число + падеж','нов- + ый / ая / ое / ые','дом → новый дом → в новом доме','дом → новая дом','صفت را همراه اسم تغییر بده. جای خالی را اول با سؤال какой یا какая بسنج، سپس نقش اسم را در جمله تعیین کن.','Choose the noun’s gender, number and case before the adjective ending.','Сначала определите род, число и падеж существительного.'],
   ['Последние цифры → падеж','1 + И.п. | 2–4 + Р.п. ед. | 5–9, 0 + Р.п. мн.','21 билет → 22 билета → 25 билетов','12 билета','برای شمارش ساده، اول ۱۱ تا ۱۴ را جدا کن. این چهار عدد همیشه اینجا اضافی جمع می‌گیرند. بعد فقط رقم آخر را بررسی کن.','Check 11–14 first, then the units digit for nominative counting.','В именительном сначала исключите 11–14, затем проверьте последнюю цифру.'],
   ['Глагол → вопрос → местоимение','ты → тебя / тебе / тобой','вижу тебя → помогаю тебе → горжусь тобой','помогаю тебя','اول ضمیر را با یک اسم عوض کن. اگر می‌گویی помогаю другу، ضمیر هم باید داتیو باشد.','Replace the pronoun with a noun to find the required case.','Подставьте существительное и определите нужный падеж.'],
   ['Процесс ↔ результат','НСВ + сколько времени? | СВ + за сколько?','решал задачу час → решил задачу за час','буду решить','برای آینده، ناقص را با буду و کامل را با صرف خود فعل بساز. اگر نتیجه مهم است بگو решу.','Use буду with an imperfective infinitive. For a future result use решу.','Буду требует инфинитива НСВ. Результат в будущем — решу.'],
   ['Глагол + (предлог) + падеж','зависеть + от + Р.п.','погода → от погоды → Всё зависит от погоды.','зависит от погода','حرف اضافه را همراه فعل یاد بگیر. بعد از от حتی در جمع اضافی لازم است.','Learn the preposition with the verb. От takes the genitive even in the plural.','Запоминайте предлог с глаголом. От требует родительного падежа.'],
   ['Главное + союз + придаточное','хотя + факт | но + неожиданный итог','Хотя идёт дождь, мы гуляем. → Идёт дождь, но мы гуляем.','Хотя идёт дождь мы гуляем.','دو فعل صرف‌شده را پیدا کن. مرز دو بند به ویرگول نیاز دارد. хотя خلاف انتظار را نشان می‌دهد.','Find both finite verbs. Separate clauses with a comma. Хотя marks concession.','Найдите две основы, разделите их запятой. Хотя вводит уступку.'],
   ['Основа + окончание','согласный → м. | -а/-я → ж. | -о/-е → ср.','стол → мой стол → мои столы','моя словарь','ابتدا حالت مفرد فاعلی را بازیابی کن. از روی پایان کلمهٔ جمع نمی‌توان جنس آن را مطمئن حدس زد.','Recover the singular nominative before identifying gender.','Восстановите именительный единственного числа до определения рода.'],
   ['Основа настоящего + окончание','I: -ешь, -ет, -ем, -ете | II: -ишь, -ит, -им, -ите','работать → работаю → ты работаешь','ты работаишь','مصدر را به شکل я و ты تبدیل کن و الگو را پیدا کن. سپس شناسه را متناسب با شخص بگذار.','Learn я and ты, identify the pattern and choose the ending for your subject.','Сопоставьте я и ты, затем выберите личное окончание.'],
   ['Основа + л + род / число','чита- + л / ла / ло / ли','читать → читала → Анна читала дома.','Анна читал','در افعال منظم -ть را حذف کن. اگر فاعل جمع است بدون توجه به جنسیت از ли استفاده کن.','Remove -ть in regular forms. Plural takes ли regardless of gender.','В регулярной модели уберите -ть. Во множественном числе добавьте -ли.'],
   ['Будущее время','буду / будешь / будет / будем / будете / будут + НСВ','учить → буду учить | выучить → выучу','я буду выучу','نوع فعل را پیش از صرف انتخاب کن. به‌جای دو فعل صرف‌شده، یک فعل کمکی و یک مصدر یا یک فعل کامل صرف‌شده بیاور.','Only one finite verb. Use a helper and infinitive or a single perfective future.','Только один личный глагол. Выберите простую или составную форму.'],
   ['Ни- + не + глагол','никто + не + 3-е лицо ед. ч.','Все знают → Никто не знает.','Никто знает.','فاعل никто مفرد است. در گذشته هم بگو Никто не пришёл.','Никто takes singular agreement. In the past use Никто не пришёл.','Никто требует единственного числа. В прошлом — Никто не пришёл.'],
   ['Основа + й / и / ь + (те)','читают → читай | пишут → пиши | встанут → встань','читай → читайте → Читайте вслух, пожалуйста.','читайете','در الگوی معمول از سوم شخص جمع شروع کن. بعد از مصوت й و بعد از صامت بسته به تکیه و ساخت فعل и یا ь می‌آید.','Start with the third plural stem. A vowel usually takes й. After a consonant check stress and stem for и or ь.','Возьмите основу третьего лица множественного числа. После гласной обычно й, после согласной проверьте ударение и основу.']
  ]
  const v=lessons[i-6]
  if(!v)return ''
  return '<section class="formula66"><small>'+tr('فرمول ساخت','Build it','Формула')+'</small><h3 dir="ltr">'+v[0]+'</h3><div dir="ltr">'+v[1].split(' | ').map(x=>'<b>'+x+'</b>').join('')+'</div><p>'+tr(...v.slice(4))+'</p><div dir="ltr">'+v[2].split(' → ').map(x=>'<span>'+x+'</span>').join(' → ')+'</div><details><summary dir="ltr">✗　'+v[3]+'</summary><p dir="ltr">✓　'+['новый дом','12 билетов','помогаю тебе','решу','зависит от погоды','Хотя идёт дождь, мы гуляем.','мой словарь','ты работаешь','Анна читала','я выучу','Никто не знает.','читайте'][i-6]+'</p></details></section>'
 }
 function fold(b,a,i){
  const open=document.querySelector('.fold66')
  const same=open?.previousElementSibling===b
  if(open){open.previousElementSibling?.setAttribute('aria-expanded','false');open.remove()}
  if(same)return
  b.setAttribute('aria-expanded','true')
  topic=a;index=i
  const wrap=document.createElement('div')
  wrap.className='fold66 g62';wrap.setAttribute('translate','no')
  const last=view;view=a;wrap.innerHTML=page();view=last
  b.after(wrap)
  b.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
 }

 function guide(n){
  const cards={
   6:[
    ['Какой? Какая? Какое? Какие?','новый дом · новая карта · новое окно · новые дома','اول اسم را پیدا کن. در مفرد جنسیت و در جمع فقط شمار را با صفت هماهنگ کن.','Match gender in the singular. Plural endings ignore gender.','В единственном числе учитываем род, во множественном род не различаем.'],
    ['-ый / -ий / -ой','синий шарф → синяя сумка → синее море','صفت نرم با яя و ее می‌آید. در большой تکیه روی ой است. بعد از к، г، х به جای ы حرف и بنویس.','Soft stems take -яя and -ее. Stressed -ой occurs in большой. Write и after к, г, х.','Мягкая основа даёт -яя, -ее. Под ударением бывает -ой. После к, г, х пишем и.'],
    ['Вижу кого? Что?','вижу новый стол ↔ вижу нового студента','در مفعولی مذکر مفرد، جاندار شکل اضافی و بی‌جان شکل فاعلی دارد. در جمع هم همین تفاوت هست.','Masculine singular and plural accusative follow the genitive for animate objects, nominative for inanimate ones.','В винительном падеже мужского рода и множественного числа важна одушевлённость.']],
   7:[
    ['1 · 21 · 31','один билет · одна книга · одно место','عدد یک با جنس اسم هماهنگ است. رقم آخر را نگاه کن مگر عدد به ۱۱ تا ۱۴ ختم شود.','One agrees with gender. Check the last digit except for endings 11–14.','Один согласуется в роде. Сначала проверьте, нет ли на конце 11–14.'],
    ['2–4','два окна · две книги · 23 рубля','در حالت فاعلی پس از دو تا چهار، اسم را اضافی مفرد کن. برای مؤنث две بگو.','In the nominative, use genitive singular after 2–4. Feminine takes две.','После 2–4 в именительном нужен родительный единственного числа. С женским родом — две.'],
    ['5–20 · 11–14','5 рублей · 12 рублей · 114 рублей','برای این پایان‌ها اضافی جمع می‌خواهیم. با حرف اضافه حالت می‌تواند عوض شود. با دو دوست می‌شود с двумя друзьями.','Use genitive plural here. Other cases change the numeral too, as in с двумя друзьями.','Нужен родительный множественного числа. В косвенных падежах меняется и число, например с двумя друзьями.']],
   8:[
    ['Я → меня → мне','Она видит меня. Она пишет мне.','نقش را از فعل بپرس. چه کسی را می‌بیند؟ به چه کسی می‌نویسد؟','The verb decides. See whom? Write to whom?','Видеть кого? Писать кому? Падеж зависит от глагола.'],
    ['Он → его → него','Я знаю его. Я был у него.','در سوم شخص بعد از بسیاری از حروف اضافه н ظاهر می‌شود. در ملکیِ его در عبارت у его брата این اتفاق نمی‌افتد.','Many prepositions add н to third-person forms. Possessive его stays unchanged in у его брата.','После многих предлогов появляется н. Сравните с притяжательным у его брата.'],
    ['Свой ↔ его','Антон взял свою книгу. Антон взял его книгу.','در اولی کتاب خود آنتون است و در دومی مال شخص دیگری. свой با چیزی که مالک آن هستیم هماهنگ می‌شود.','Свой points back to the subject and agrees with the item owned. Его here means another man’s.','Свой указывает на подлежащее и согласуется с предметом. Его здесь означает чужую книгу.']],
   9:[
    ['Как долго? ↔ За сколько?','Я читал час. Я прочитал рассказ за час.','در اولی مدت فعالیت مهم است و پایان معلوم نیست. در دومی داستان در یک ساعت تمام شده.','Duration leaves completion open. За час measures time to the result.','В первом случае важен процесс. Во втором за час достигнут результат.'],
    ['Обычно ↔ Один результат','Я часто писал ей. Вчера я написал письмо.','برای عادت از ناقص استفاده کن. یک اتفاق هم اگر تمرکز روی روند باشد می‌تواند ناقص باشد.','Use imperfective for habit. A single event can also be imperfective when the focus is on process.','Для привычки нужен НСВ. Один процесс тоже можно описать НСВ.'],
    ['Факт ↔ Результат','Ты смотрел фильм? Ты досмотрел фильм?','سؤال اول درباره تجربه است. دومی می‌پرسد تا آخر دیدی؟ پیشوند گاهی معنای تازه‌ای می‌آورد.','First ask about experience, then about reaching the end. Prefixes can add meaning.','Первый вопрос о факте, второй о конце просмотра. Приставка добавляет значение.']],
   10:[
    ['Помогать кому?','помогать другу · звонить маме','فعل را با سؤالش حفظ کن. هر دو فعل داتیو می‌خواهند و حرف اضافه ندارند.','Learn verbs with questions. Both take dative without a preposition.','Оба глагола требуют дательного падежа без предлога.'],
    ['Интересоваться чем?','интересоваться музыкой · заниматься спортом','برای موضوع علاقه و فعالیت در این ساخت‌ها از ابزاری استفاده کن.','These verbs take instrumental for the interest or activity.','Эти глаголы управляют творительным падежом.'],
    ['Думать о чём?','думать об экзамене ↔ готовиться к экзамену','یک اسم با دو فعل متفاوت دو حالت دارد. پیش از صدای مصوت، о در این مثال به об تبدیل می‌شود.','One noun changes case. Use об before the vowel sound here, but к plus dative for preparation.','Сравните предложный с об и дательный с к. Форма зависит от управления.']],
   11:[
    ['Почему?','Я дома, потому что заболел.','علت بعد از چون می‌آید. نتیجه را با поэтому بساز و ترتیب را عوض کن. Я заболел, поэтому я дома.','Give a reason with потому что. Reverse the order for the consequence with поэтому.','Потому что вводит причину, поэтому — следствие.'],
    ['Зачем?','Я пришёл, чтобы учиться.','وقتی انجام‌دهنده یکی است بعد از чтобы مصدر می‌آید. برای دو فاعل بگو Я хочу, чтобы ты пришёл.','Use an infinitive for a shared subject. With two subjects use a past form, as in чтобы ты пришёл.','При общем субъекте возможен инфинитив. С другим субъектом — чтобы ты пришёл.'],
    ['Если ↔ Когда','Если успею, позвоню. Когда приеду, напишу.','اگر برای شرط نامطمئن و وقتی برای زمان است. دو بخش جمله را با ویرگول جدا کن.','Если marks a condition and когда a time. Separate the clauses with a comma.','Если вводит условие, когда — время. Разделите части запятой.']],
   12:[
    ['-а / -я · -о / -е','моя неделя · моё море · мой папа','پایان اسم سرنخ است. اسم‌هایی مثل پدر با وجود а مذکرند.','Endings are clues. Папа is masculine despite -а.','Окончание даёт подсказку, но папа — мужского рода.'],
    ['-ь','мой словарь ↔ моя тетрадь','علامت نرم به تنهایی جنس را مشخص نمی‌کند. این کلمات را همراه мой یا моя یاد بگیر.','A soft sign alone does not determine gender. Memorise it with мой or моя.','Мягкий знак не определяет род. Учите слово вместе с мой или моя.'],
    ['Один → много предметов','книга → книги · окно → окна · город → города́','جمع فاعلی ممکن است ы، и، а یا я بگیرد. تکیه را هم یاد بگیر چون گاهی جابه‌جا می‌شود.','Nominative plural can take ы, и, а or я. Learn the stress too.','Запоминайте окончание множественного числа и место ударения.']],
   13:[
    ['I спряжение','читаю · читаешь · читает · читаем · читаете · читают','ریشهٔ حال را از شکل اول شخص پیدا کن. در گروه اول به е و در سوم جمع به ут یا ют توجه کن.','Look for е in the personal endings and -ут or -ют in the third plural.','Признаки первого спряжения — е и окончания -ут, -ют.'],
    ['II спряжение','говорю · говоришь · говорит · говорим · говорите · говорят','در گروه دوم نشانه и است. فقط از روی مصدر حدس نزن. видеть هم گروه دوم است.','Look for и and -ат or -ят. Видеть belongs here despite the infinitive.','Признаки — и и окончания -ат, -ят. Видеть тоже относится сюда.'],
    ['Чередование','писать → пишу → пишешь · любить → люблю → любишь','گاهی صامت عوض می‌شود یا л اضافه می‌شود. دو شکل я و ты را کنار مصدر حفظ کن.','Learn я and ты with the infinitive to catch stem alternations.','Чтобы заметить чередование, учите формы я и ты вместе с инфинитивом.']],
   14:[
    ['Он · она · оно · они','читал · читала · читало · читали','در گذشته شناسهٔ شخص نداریم. گوینده بسته به جنس خود می‌گوید я читал یا я читала.','Past forms track gender and number, not person. Choose я читал or я читала.','Прошедшее время меняется по родам и числам, но не по лицам.'],
    ['Без -л','он нёс · она несла · они несли','در بعضی افعال لام در مذکر حذف می‌شود. идти هم شکل ویژه دارد. шёл، шла، шли.','Some masculine forms drop л. Compare шёл, шла, шли.','В мужском роде иногда нет л. Сравните шёл, шла, шли.'],
    ['-ся / -сь','учился · училась · учились','پس از صامت ся و پس از مصوت در این شکل‌ها сь می‌آید. اول گذشته را بساز و بعد پسوند را اضافه کن.','Form the past first, then add ся after a consonant or сь after a vowel here.','Сначала образуйте прошедшее время, затем добавьте -ся или -сь.']],
   15:[
    ['Буду + НСВ','буду читать · будешь читать · будут читать','برای روند آینده فقط быть را صرف کن و فعل دوم را مصدر نگه دار.','For a future process conjugate only быть and keep the infinitive.','Для процесса изменяйте только быть, оставьте инфинитив.'],
    ['СВ','прочитаю · прочитаешь · прочитают','کامل در این ساخت معنی آینده دارد. буду را به آن اضافه نکن.','A perfective personal form already points forward. Do not add буду.','Личная форма СВ уже выражает будущее. Буду не нужно.'],
    ['План ↔ Цель','Вечером буду писать. К утру напишу отчёт.','در جمله اول فعالیت شب و در دومی هدف تا صبح مهم است. کلمهٔ فردا به تنهایی نوع فعل را تعیین نمی‌کند.','Contrast an evening activity with a deadline. Tomorrow alone does not decide aspect.','Сравните занятие вечером с результатом к утру. Слово завтра не определяет вид.']],
   16:[
    ['Не + глагол','Я не знаю. Я не был дома.','برای منفی کردن فعل معمولاً не جدا نوشته می‌شود. برای تأکید روی بخش دیگری آن را جابه‌جا کن. Не я звонил.','Write не separately with most verbs. Move it for contrast, as in Не я звонил.','С глаголами не обычно пишется отдельно. Не я звонил отрицает подлежащее.'],
    ['Нет + родительный','Есть время → нет времени → не было времени','در نبودن چیزی اسم اضافی می‌شود. برای آینده بگو не будет времени.','Absence takes the genitive. In the future use не будет времени.','Отсутствие требует родительного. В будущем — не будет времени.'],
    ['Никто · никогда','Никто ничего не сказал.','در روسی این واژه‌ها همراه فعل منفی می‌آیند. با حرف اضافه بنویس ни с кем.','Negative pronouns keep the negative verb. A preposition splits ни с кем.','После никто и ничего сохраняем не при глаголе. С предлогом пишем ни с кем.']],
   17:[
    ['Ты → Вы','читай → читайте · пиши → пишите · встань → встаньте','برای جمع یا احترام به شکل مفرد те اضافه کن. به پایان‌های й، и و ь دقت کن.','Add те for polite or plural commands. Notice й, и and ь.','Для вежливой просьбы или множества адресатов добавьте -те.'],
    ['Просьба ↔ процесс','Откройте окно, пожалуйста. Читайте дальше.','برای نتیجه مشخص معمولاً کامل و برای ادامهٔ کار ناقص به کار می‌رود.','A result favours perfective. Continuing an activity favours imperfective.','Для результата часто выбирают СВ, для продолжения — НСВ.'],
    ['Запрет ↔ предупреждение','Не открывай дверь! Не забудь ключи!','منع عمل معمولاً با ناقص است. برای هشدار دربارهٔ یک نتیجهٔ ناخواسته اغلب کامل می‌آید.','Use imperfective for a prohibition and often perfective to warn against an unwanted outcome.','Запрет обычно выражается НСВ, предупреждение о нежелательном результате — СВ.']]
  }
  return '<div class="guide65">'+(cards[n]||[]).map(([h,x,...a],j)=>'<details '+(!j?'open':'')+'><summary>0'+(j+1)+'　'+h+'</summary><b>'+x+'</b><p>'+tr(...a)+'</p></details>').join('')+'</div>'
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
  return '<article class="panel lesson64">'+(window.miraRU?'':'<small>'+Shelf64.ui(Shelf64.topic[index])+'</small>')+'<h2 dir="ltr">'+u[0]+'</h2><b dir="ltr">'+u[1]+'</b><p>'+tr(u[2],u[3],u[4])+'</p>'+formula(index)+guide(index)+'<section>'+examples+'</section></article>'+btn('quiz',t('study')+' · 5','primary')+(index<6?btn('case',u[0]+' ↗'):'')
 }
 function drawBox(reset=true){
  if(!box?.open)return
  const label=view==='unit'?'lab':view==='verb'?index<300?'aspect':'move':view==='quiz'?'study':view
  box.dir=window.miraRU?'ltr':document.documentElement.dir
  box.innerHTML='<div class="bar">'+btn('up','‹')+'<b>'+t(label)+'</b>'+btn('close','×')+'</div>'+page()
  if(reset){box.scrollTop=0;if(box.matches('.read65'))scrollTo(0,0)}
 }
 function show(name){
  view=name
  if(!box?.open||!box.isConnected){
   const ref=document.getElementById('rf-box')
   if(ref&&!['report','quests'].includes(name)){
    trail=[]
    const origin=scrollY,el=box=document.createElement('section')
    el.className='g62 read65';el.id='growth62';el.open=true;el.setAttribute('open','');el.setAttribute('translate','no')
    document.querySelector('.fold66')?.previousElementSibling?.click();ref.after(el)
    el.close=()=>{el.open=false;el.remove();trail=[];scrollTo(0,origin)}
   }else{
   box=document.createElement('dialog');box.className='g62';box.id='growth62';box.setAttribute('translate','no')
   document.body.append(box);box.showModal()
   const el=box
   el.onclose=()=>{el.remove();if(el===box&&document.querySelector('.journey'))draw()}
   }
   const el=box
   el.oninput=e=>{if(e.target.id==='find62'){el.querySelector('.fold66')?.previousElementSibling?.click();const s=e.target.value.trim().toLowerCase().replace(/ё/g,'е');el.querySelectorAll('.verbs').forEach(b=>b.hidden=!b.textContent.toLowerCase().replace(/ё/g,'е').includes(s))}}
  }
  drawBox()
 }
 function up(){
  const inline=document.querySelector('.fold66')
  if(inline){
   if(inline.querySelector('.quiz66')){inline.querySelector('.quiz66').remove();inline.querySelector('[data-grow=quiz]').hidden=false;return}
   inline.previousElementSibling?.click();return
  }
  if(box?.matches('.read65')){
   const prev=trail.pop()
   if(!prev)return box.close()
   ;({view,topic,index,q,marked,score,items,chosen}=prev)
   box.innerHTML=prev.html
   const field=box.querySelector('#find62')
   if(field)field.value=prev.search
   scrollTo(0,prev.y)
   return
  }
  const target={unit:'lab',verb:index>=300?'move':'aspect',move:'lab',aspect:'lab',quiz:topic,quests:'report'}[view]
  if(target==='lab'&&document.querySelector('#rf-box'))box.close();else if(target)show(target);else box.close()
 }
 document.addEventListener('mira-ui',()=>{drawBox(false);for(const n of document.querySelectorAll('.g62.shortcuts,.g62.summary'))n.outerHTML=n.classList.contains('summary')?summary():nav()})
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-grow]');if(!b)return
  const [a,num]=b.dataset.grow.split(':'),i=+num
  if((a==='unit'||a==='verb')&&document.querySelector('#rf-box')&&(b.closest('#rf-box')||b.closest('.read65')))return fold(b,a,i)
  const folded=b.closest('.fold66')
  if(folded&&['quiz','pick','next','up'].includes(a)){
   if(a==='up')return up()
   let part=folded.querySelector('.quiz66')
   if(a==='quiz'){
    quiz()
    if(!part){part=document.createElement('section');part.className='quiz66';b.after(part);b.hidden=true}
   }
   if(a==='pick'&&!marked){marked=chosen[i];if(marked===items[q][1])score++;else misses87++}
   if(a==='next'&&marked){q++;marked=false;if(q===5){record('best',topic+index,score);if(score>=4)M63.win(score,5,t('study'),0)}}
   part.innerHTML=btn('up','×')+task()
   if(a!=='pick')part.scrollIntoView({block:'center'})
   return
  }
  if(a==='up')return up()
  if(a==='close')return box.close()
  if(a==='mission'){job={n:i,step:0};box?.close();if(window.FLOW?.active()){FLOW.act('finish');FLOW.close(false)}navGo(9);return}
  if(a==='case'){box.close();navGo(8);PD.go({v:'c',c:index});return}
  if(a==='save'){const v=G62.rows[index];lbAdd(v[i],tr(v[4],v[3],v[3]));b.textContent='✓ '+v[i];return}
  if(a==='say'){const v=G62.rows[index];say(v[7][i]);return}
  if(box?.isConnected&&box.matches('.read65')&&['unit','verb','quiz','move','aspect'].includes(a)&&a!==view)
   trail.push({view,topic,index,q,marked,score,items,chosen,html:box.innerHTML,y:scrollY,search:box.querySelector('#find62')?.value})
  if(a==='unit'||a==='verb'){topic=a;index=i}
  if(a==='quiz')quiz()
  if(a==='pick'){
   if(marked)return
   marked=chosen[i];if(marked===items[q][1])score++;else misses87++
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
 patch('function lbGrade(id,g){const w=LB.w[id];if(!w)return;', "function lbGrade(id,g){const w=LB.w[id];if(!w)return;P66.earn('review',id);G62.record('reviews',G62.day(new Date())) ;")
 patch('o.all.forEach(x=>{if(x.lastOpened)days.add(ymd(x.lastOpened))});',`o.all.forEach(x=>{if(x.completedAt>1e11&&!x.placed)days.add(ymd(x.completedAt))});Object.keys(G62.get().activity||{}).forEach(k=>days.add(k));o.days62=[...days];`)
 patch("(m.words.length&&m.done?", "(m.done?G62.celebrate(SS.lid):'')+(m.words.length&&m.done?")
 patch('const P={},ORD=[];const verbs=', 'const P={},ORD=[];const verbs=G62.rows=')
 patch('if(!days.has(ymd(now)))i=1;let n=0;while(days.has(ymd(now-i*864e5))&&n<999){n++;i++}', 'const ago62=n=>{const d=new Date(now);d.setDate(d.getDate()-n);return ymd(+d)};if(!days.has(ymd(now)))i=1;let n=0;while(days.has(ago62(i))&&n<999){n++;i++}')
 patch('o.dots.push(days.has(ymd(now-k*864e5)))','o.dots.push(days.has(ago62(k)))')
 return html
}
