import {aurora83} from './aurora83.js'
import {edition} from './edition.js'
import {keys} from './keys.js'
import {scenes,crystal} from './crystal.js'
import {pulse} from './pulse.js'
import {nextUI} from './next.js'
import {gradePen} from './pen.js'
import {shelf,normalizeSearch} from './shelf.js'
import {workshop} from './labs80.js'
import {primer,material} from './primer.js'
// The teaching language stays independent of the interface.
export function nearB1(g){
 if(!g.placed)return false
 if(/^[BC][12]/.test(g.cefr||'')||g.lvl>=3)return true
 const a2=g.all.filter(x=>/^2A-/.test(x.id)&&['W','T'].includes(x.sub))
 return !!a2.length&&a2.filter(x=>x.status==='done').length/a2.length>=.8
}
export function upgrade(html){
 const replace=(s,t)=>{if(!html.includes(s))throw Error('Mira 6 missing '+s.slice(0,40));html=html.replace(s,()=>t)}
 replace('<script id="app-changelog">','<link rel="stylesheet" href="ui/six.css"><link rel="stylesheet" href="ui/aurora.css"><link rel="stylesheet" href="ui/learn.css"><script>('+install+')('+nearB1+');('+primer+')('+material+','+gradePen+','+workshop+');('+shelf+')('+normalizeSearch+');('+nextUI+')();('+crystal+')('+JSON.stringify(scenes)+');('+pulse+')('+aurora83+');('+keys+')();('+edition+')()</script><link rel="stylesheet" href="ui/field.css"><link rel="stylesheet" href="ui/next.css"><link rel="stylesheet" href="ui/crystal.css"><link rel="stylesheet" href="ui/edition.css"><link rel="stylesheet" href="ui/cinema.css"><link rel="stylesheet" href="ui/aurora83.css"><script id="app-changelog">')
 replace("return HV==='ref'?refPage()", "return HV==='moscow'?M65.city():HV==='tools'?M6.tools():HV==='ref'?refPage()")
 replace('if(tab==100){if(document.querySelector(\'.nh\'))', "if(tab==100){if(document.querySelector('.city65'))return 'mall';if(document.querySelector('.v6-tools'))return 'tools';if(document.querySelector('.nh'))")
 html=html.replace(/const NAVI=\[[^\n]+;/,"IC.tools=ic('<path d=\"M4 3h6v7H3V4zM14 14h7v7h-7zM3 18h7m-3.5-3.5v7\"/><circle cx=\"17.5\" cy=\"6.5\" r=\"3.5\"/>');const NAVI=[['home','home'],['notes','notes'],['mall','mall'],['tools','tools'],['chat','chat'],['me','me']];")
 replace('const a=activeKey(),n=lbDue();',"const key=[18,25].includes(tab)?'tools':tab===60?'home':activeKey(),a=key==='path'?'home':key==='lb'?'notes':key,n=lbDue();")
 replace('const GO={admin:',"const GO={mall:()=>homeView('moscow'),tools:()=>homeView('tools'),admin:")
 replace('if(MEM[k]&&k!==\'set\')','if(MEM[k]&&!NAVI.some(([id])=>id===k)&&k!=="set")')
 replace('delete MEM[k];GO[k]();',"delete MEM[k];if(k==='notes')window.RFX?.root();GO[k]();")
 replace('const navTitle=k=>','const navTitle=k=>M6.label(k)||oldTitle(k);const oldTitle=k=>')

 replace('${lv}\n   <button type="button" class="nh-cta"', '${M6.shortcut()}\n   <button type="button" class="nh-cta"')
 replace('class="mq-fc${op?', 'style="--hue:${[182,213,268,345,29,152][(no-1)%6]}" class="mq-fc${op?')
 replace('inner=`<i class="mq-fn">','inner=`<i aria-hidden="true" class="v6-art mq-${["b0","n0","m1","n1","m2","n2","m3","n3","n4","n5"][(no-1)%10]}"></i><i class="mq-fn">')
 replace('${tilesRow(g)}<div class="mq-fold">${beforeHtml}', '${M6.map(g,openSe,seList)}<details class="v6-more"><summary>${M6.label("stats")}</summary>${tilesRow(g)}</details><div class="mq-fold">${beforeHtml}')
 replace('const w=document.querySelector(\'.mq-fold\')',"const w=document.querySelector('.mq-fc.op')")
 replace("if(c&&!window.__hmMapSeen)","if(false)")
 replace("try{bnSync()}catch(e){console.error('bn',e)}","try{bnSync();M6.update()}catch(e){console.error('bn',e)}")
 replace("fold(seList.slice(0,iOpen),null)+","")
 replace("const afterHtml=!seList.length?'':fold(after,zOf(openSe).lv);","const afterHtml='';")
 replace('data-hm="path" aria-label="${esc(S(T.mapO))}" title="${esc(S(T.mapO))}"','data-catalog aria-expanded="false" aria-controls="chapters61" aria-label="${M6.label("chapters")}" title="${M6.label("chapters")}"')
 replace("const w=document.querySelector('.mq-fc.op')","const w=document.querySelector('.mp-top')")
 replace(`data-hm="continue" aria-label="\${esc(c1+' — '+hn)}"`, 'data-hm="continue" aria-label="${esc(journey.plan().label)}"')
 replace('const l1=by(1),l2=by(2),l3=by(3);take(l1,2);',`const l1=by(1),l2=by(2),l3=by(3);
 const types=new Set()
 for(const it of [...l1,...l2,...l3])if(!types.has(it.k||it.t)&&pick.length<Math.min(n,5)){pick.push(it);types.add(it.k||it.t)}
 take(l1,2);`)
 return html
}
function install(near){
 const strings={
 abc:'Alphabet|حروف الفبا|Alphabet|الأبجدية|Bảng chữ cái|字母表|Alfabeto|Alfabeto|Alfabe',
 chapters:'Chapters|فصل‌ها|Chapitres|الفصول|Chương|章节|Capítulos|Capítulos|Bölümler',
 exit:'Press back again to exit|برای خروج دوباره برگشت رو بزن|Encore une fois pour quitter|اضغط مجددًا للخروج|Nhấn lại để thoát|再按一次退出|Toque de novo para sair|Pulsa de nuevo para salir|Çıkmak için tekrar basın',
 policy:'Both ways. Two perfect reviews one week apart retire the card. The weaker answer counts.|هر دو جهت را تمرین کن. دو مرور کامل با فاصلهٔ یک هفته کارت را حذف می‌کند. پاسخ ضعیف‌تر ملاک است.|Deux sens. Deux réussites à une semaine d’intervalle retirent la carte. La réponse la plus faible compte.|الاتجاهان. نجاحان بفاصل أسبوع يحذفان البطاقة. نعتمد الإجابة الأضعف.|Hai chiều. Đúng cả hai lần cách nhau một tuần để bỏ thẻ. Tính kết quả thấp hơn.|双向练习。间隔一周两次全对后移除，以较弱答案为准。|Nos dois sentidos. Dois acertos completos com uma semana de intervalo retiram o cartão. Vale a pior resposta.|Ambos sentidos. Dos aciertos completos separados por una semana retiran la tarjeta. Cuenta la peor respuesta.|İki yön. Bir hafta arayla iki tam başarı kartı kaldırır. Düşük sonuç geçerli.',
 meaning85:'Meaning?|معنی‌اش چیه؟|Quel sens ?|ما المعنى؟|Nghĩa là gì?|意思？|Significado?|¿Qué significa?|Anlamı?',
 again85:'One more try · tomorrow and day 3|یک تمرین دیگر · مرور فردا و روز سوم|Encore · J+1 et J+3|مجددًا · غدًا وبعد ٣ أيام|Thử lại · 1 và 3 ngày|再试 · 1、3天|Outra vez · 1 e 3 dias|Otra vez · 1 y 3 días|Tekrar · 1 ve 3 gün',
 next85:'Next|بعدی|Suivant|التالي|Tiếp|下一步|Próximo|Siguiente|Sonraki',
 week84:'In 7 days|۷ روز بعد|Dans 7 jours|بعد ٧ أيام|Sau 7 ngày|7天后|Em 7 dias|En 7 días|7 gün sonra',
 retry:'Review again|مرور دوباره|Revoir|مراجعة|Ôn lại|再练习|Rever|Repasar|Tekrar',
 remove:'Remove|حذف کارت|Retirer|حذف|Xóa|移除|Remover|Quitar|Sil',
 home:'Russian|زبان روسی|Russe|الروسية|Tiếng Nga|俄语|Russo|Ruso|Rusça',
 notes:'Library|کتابخانه|Bibliothèque|المكتبة|Thư viện|资料库|Biblioteca|Biblioteca|Kitaplık',
 tools:'Explore|امکانات|Explorer|استكشف|Khám phá|探索|Explorar|Explorar|Keşfet',
 chat:'Square|میدان|Place|الميدان|Quảng trường|广场|Praça|Plaza|Meydan',
 me:'Me|من|Moi|أنا|Tôi|我|Eu|Yo|Ben',
 path:'Learning map|نقشهٔ یادگیری|Parcours|مسار التعلم|Lộ trình|学习路线|Percurso|Ruta|Öğrenme yolu',
 lb:'Leitner|لایتنر|Leitner|لايتنر|Leitner|莱特纳|Leitner|Leitner|Leitner',
 stats:'Daily activity|فعالیت امروز|Activité du jour|نشاط اليوم|Hôm nay|今日活动|Atividade diária|Actividad diaria|Bugünkü etkinlik',
 travel:'Explore Russia|روسیه‌گردی|Explorer la Russie|اكتشف روسيا|Khám phá Nga|探索俄罗斯|Explorar a Rússia|Explorar Rusia|Rusya’yı keşfet',
 mall:'Moscow|مسکو|Moscou|موسكو|Moskva|莫斯科|Moscou|Moscú|Moskova',
 play:'3D city · Practise real situations|شهر سه‌بعدی و تمرین موقعیت‌های روزمره|Ville 3D · Vie quotidienne|مدينة ثلاثية الأبعاد|Thành phố 3D|三维城市|Cidade 3D|Ciudad 3D|3B şehir',
 places:'500 places · Maps and tickets|۵۰۰ مقصد، نقشه و بلیت|500 lieux et billets|٥٠٠ وجهة وتذاكر|500 địa điểm|500 个地点|500 destinos|500 destinos|500 yer',
 admin:'Admin|مدیریت',goals:'Your study focus|هدف و رشتهٔ تحصیلی|Objectif|هدف الدراسة|Mục tiêu|学习目标|Objetivo|Objetivo|Hedef',
 general:'General Russian|روسی عمومی|Russe général|الروسية العامة|Tiếng Nga cơ bản|通用俄语|Russo geral|Ruso general|Genel Rusça',
 engineering:'Engineering|مهندسی|Ingénierie|الهندسة|Kỹ thuật|工程|Engenharia|Ingeniería|Mühendislik',
 med:'Medicine and dentistry|پزشکی و دندان‌پزشکی|Médecine|الطب|Y học|医学|Medicina|Medicina|Tıp',
 arts:'Arts and humanities|هنر و علوم انسانی|Arts et lettres|الفنون والآداب|Nghệ thuật|人文艺术|Humanidades|Humanidades|Sanat',
 city:'Daily life and work|زندگی و کار|Vie quotidienne|الحياة والعمل|Đời sống|生活和工作|Vida diária|Vida diaria|Günlük yaşam',
 immersion:'Russian interface|رابط روسی|Interface russe|واجهة روسية|Giao diện tiếng Nga|俄语界面|Interface em russo|Interfaz en ruso|Rusça arayüz',
 auto:'Automatic · near B1|خودکار • نزدیک B1|Auto · vers B1|تلقائي قرب B1|Tự động · B1|自动 · B1|Automático · B1|Automático · B1|Otomatik · B1',
 native:'My language|زبان خودم|Ma langue|لغتي|Ngôn ngữ của tôi|我的语言|Meu idioma|Mi idioma|Kendi dilim',
 notice:'Practise Russian while navigating. Tap the language button for 10 seconds of help. Lessons and glossaries keep your language.|برای تمرین روزمره، منوها روسی می‌شن. با دکمهٔ بالای صفحه ۱۰ ثانیه ترجمه رو ببین. زبان درس‌نامه‌ها و واژه‌نامه‌ها عوض نمی‌شه.|Les menus passent au russe. Touchez la langue pour 10 s de traduction. Les cours restent dans votre langue.|القوائم بالروسية للتدريب. اضغط للترجمة ١٠ ثوانٍ. لغة الدروس لا تتغير.|Menu tiếng Nga. Chạm để dịch trong 10 giây. Bài học giữ nguyên.|菜单将变为俄语。轻触翻译10秒，课程语言不变。|Menus em russo. Toque para traduzir por 10 s. As lições não mudam.|Menús en ruso. Toca para traducir 10 s. Las lecciones no cambian.|Menüler Rusça. 10 saniyelik çeviri için dokun. Ders dili değişmez.',
 save:'Save|ذخیره|Enregistrer|حفظ|Lưu|保存|Guardar|Guardar|Kaydet',
 start:'Start|شروع|Commencer|ابدأ|Bắt đầu|开始|Começar|Empezar|Başla',
 review:'Review|مرور|Révision|مراجعة|Ôn tập|复习|Revisão|Repasar|Tekrar'
 }
 const pref=()=>{try{return JSON.parse(parent.lessonStore.getItem('miraFocus6')||'{}')||{}}catch{return {}}}
 const ru85={policy:'Оба направления. Два успешных повтора с интервалом в неделю убирают карточку. Учитывается худший ответ.',week84:'Через 7 дней',meaning85:'Что это значит?',again85:'Ещё раз · через 1 и 3 дня',next85:'Дальше',remove:'Убрать'}
 const label=k=>window.miraRU&&ru85[k]?ru85[k]:window.miraRU&&k==='chat'?'Площадь':strings[k]?.split('|')[['en','fa','fr','ar','vi','zh','pt','es','tr'].indexOf(lang)]||strings[k]?.split('|')[0]||''
 const icon=k=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+({map:'M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3zM9 2v17M15 5v17',book:'M12 6Q8 2 2 5V20Q8 17 12 21Q16 17 22 20V5Q16 2 12 6V21',star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',arrow:'M5 19 19 5M6 5h13v13'})[k]+'"/></svg>'
 const shortcut=()=>'<button class="v6-road" data-bn="path">'+icon('map')+label('path')+'<svg class="trail64" viewBox="0 0 56 32" width="56" height="32" fill="none" stroke="currentColor" aria-hidden="true"><path d="M5 24C7 8 21 9 23 19S40 31 48 7" stroke-width="2.4" stroke-dasharray="3 4"/><circle cx="5" cy="24" r="3" fill="currentColor"/><circle cx="48" cy="7" r="5" stroke-width="2"/></svg></button>'
 const dest={engineering:3,med:4,arts:10,city:2,general:1}
 function tools(){
  const events=Shelf64.ui('Events & sport|رویدادها و مسابقات|Sorties et sports|فعاليات ورياضة|Sự kiện và thể thao|活动与体育|Eventos e esportes|Eventos y deportes|Etkinlik ve spor|События и спорт')
  const music=Shelf64.ui('Russian songs|آهنگ‌های روسی|Chansons russes|أغانٍ روسية|Bài hát Nga|俄语歌曲|Canções russas|Canciones rusas|Rusça şarkılar|Русские песни')
  const soon=Shelf64.ui('Coming soon|به‌زودی|Bientôt|قريباً|Sắp ra mắt|即将推出|Em breve|Próximamente|Yakında|Скоро')
  return M65.tools(events,music,soon)
 }
 function settings(){
  const p=pref()
  return '<div class="v6-settings"><label>'+label('goals')+'<select id="focus-six">'+Object.keys(dest).map(k=>'<option value="'+k+'" '+(k===p.field?'selected':'')+'>'+label(k)+'</option>').join('')+'</select></label><label>'+label('immersion')+'<select id="lang-six">'+['auto','ru','native'].map(k=>'<option value="'+k+'" '+(k===p.mode?'selected':'')+'>'+(k==='ru'?'Русский':label(k))+'</option>').join('')+'</select></label>'+(parent.showInsights?'<button data-bn="admin">'+label('admin')+'</button>':'')+'</div>'
 }
 function map(g,se,list){
  const idx=list.indexOf(se),active=LPC.chapter(g.nx?.lesson?.chapter)?.season,limit=active?list.findIndex(x=>x.id===active):list.length
  const buttons=list.map((x,i)=>'<button data-hm="chap" data-id="'+HMX.esc(x.id)+'" style="--seq:'+i+'" '+(i===idx?'aria-current="step"':'')+'><i>'+String(i+1).padStart(2,'0')+'</i><span>'+(i>limit?'🔒 ':'')+HMX.esc(HMX.S(x.def.t||''))+'</span></button>').join('')
  return window.pins86()+'<div class="v6-index"><div><strong dir="ltr">'+(g.cefr||'МИРА')+' · '+g.pct+'%</strong><button data-catalog aria-controls="chapters61" aria-expanded="false">'+label('chapters')+' ⌄</button><span dir="ltr">'+g.done+' / '+g.total+'</span></div><div id="chapters61" inert><div class="v6-chapters">'+buttons+'</div></div></div>'
 }
 function toggleCatalog(show){
  const el=document.getElementById('chapters61')
  if(!el)return
  el.inert=!show
  document.querySelectorAll('[data-catalog]').forEach(b=>b.setAttribute('aria-expanded',show))
 }
 document.addEventListener('click',e=>{if(e.target.closest('[data-catalog]'))toggleCatalog(document.getElementById('chapters61').inert)})
 document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleCatalog(false)})
 let auto=false,until=0,timer,checking=false,last='',russian=false
 const store=data=>parent.lessonStore.setItem('miraFocus6',JSON.stringify({...pref(),...data}))
 function refresh(){
  const active=russian&&Date.now()>=until
  if(active!==window.miraRU){
   window.miraRU=active
   document.documentElement.classList.toggle('immersion',active)
   document.dispatchEvent(new Event('mira-ui'))
  }
  const b=document.getElementById('v6-help')
  if(b){b.hidden=!russian;b.textContent='⇄ '+lang.toUpperCase()+' · '+(active?10:Math.max(1,Math.ceil((until-Date.now())/1000)))+'s'}
  if(Date.now()>=until)clearInterval(timer)
 }
 function update(){
  if(checking||!window.HMG||!document.body)return
  checking=true
  try{
   let b=document.getElementById('v6-help')
   if(!b){
    b=document.createElement('button');b.id='v6-help';b.setAttribute('translate','no');b.hidden=true
    b.onclick=()=>{until=Date.now()+10000;clearInterval(timer);refresh();timer=setInterval(refresh,200)}
    document.body.append(b)
   }
   b.title=label('native')+' · 10s'
   const p=pref(),mode=p.mode||'auto'
   auto=near(HMG())
   russian=mode==='ru'||mode==='auto'&&auto
   if(!russian)until=0
   refresh()
   if(russian&&!p.notice&&!document.querySelector('#v6-note,#plx,#splash,.fl-on,.wn')){
    let n=document.createElement('aside');n.id='v6-note';n.setAttribute('translate','no');n.innerHTML='<b>Русский · МИРА</b><p>'+label('notice')+'</p><button>OK</button>'
    n.querySelector('button').onclick=()=>{store({notice:true});n.remove()};document.body.append(n)
   }
   if(!russian)document.querySelector('#v6-note')?.remove()
   if(russian)document.dispatchEvent(new Event('mira-redraw'))
   if(!going)queueMicrotask(remember)
  }finally{checking=false}
 }
 document.addEventListener('change',e=>{
  if(e.target.id==='focus-six'||e.target.id==='lang-six'){
   store({[e.target.id==='focus-six'?'field':'mode']:e.target.value})
   until=0;update()
  }
 })
 function here(){
  if(typeof tab==='undefined')return ''
  return tab===100?'h'+(window.RFX?.get()?.hv||'home'):String(tab)
 }
 let going=false,exitTimer
 function remember(){
  if(going||!window.frameElement?.isConnected||!window.RFX||typeof tab==='undefined')return
  const key=here()
  if(key===last)return
  if(!last){last=key
   if(!parent.history.state?.mira6&&!parent.history.state?.city){
    parent.history.replaceState({...parent.history.state,base61:true},'')
    parent.history.pushState({mira6:key},'')
   }
   return}
  if(parent.history.state?.base61)parent.history.pushState({mira6:last},'')
  clearTimeout(exitTimer);document.getElementById("exit61")?.remove()
  last=key
  if(!parent.history.state?.city)try{parent.history.replaceState({mira6:key},'')}catch{}
 }
 parent.addEventListener('popstate',e=>{
  if(!window.frameElement?.isConnected||document.getElementById('mall-ov'))return
  if(window.frameElement.hidden){parent.document.getElementById('back')?.click();parent.history.pushState({mira6:here()},'');return}
  going=true
  try{
   const dismiss=()=>parent.history.pushState({mira6:here()},'')
   if(document.getElementById('pad66')){keys66();dismiss();return}
   if(document.getElementById('score66')){document.getElementById('score66').remove();dismiss();return}
   if(tab===9&&window.fieldBack?.()){dismiss();return}
   if(document.querySelector('.read65 .fold66:not(:has(.quiz66))'))document.querySelector('.read65 [aria-expanded=true][data-grow]')?.click()
   if(document.querySelector('.fold66,#growth62[open]')){G62.up();parent.history.pushState({mira6:here()},'');return}
   const view68=document.querySelector('.edition68[open]')
   if(view68){if(view68.back74?.())return;view68.close();dismiss();return}
   const overlay=document.querySelector('#lesson63[open]')
   if(overlay||document.querySelector('#chapters61:not([inert])')){
    if(overlay)overlay.close();else toggleCatalog(false)
    parent.history.pushState({mira6:here()},'');return
   }
   const detail=document.getElementById('mira-travel')?.shadowRoot?.querySelector('dialog[open]')
   const chat=document.querySelector('#dialogs.inside [data-back]')
   if(chat&&innerWidth<760){chat.click();parent.history.pushState({mira6:here()},'');return}
   if(here()==='href'&&RFX.get().ro!==-1){
    RFX.root();draw();parent.history.pushState({mira6:here()},'');return
   }
   const floating=document.querySelector('#mq-bagov,dialog[open],#plx,.fl-on')
   if(detail||floating){
    if(detail)detail.dispatchEvent(new Event('cancel',{cancelable:true}))
    else if(document.querySelector('#mq-bagov'))document.querySelector('#mq-bagov').remove()
    else if(document.querySelector('#plx'))document.querySelector('#plx [data-pl="x"],#plx .pl-x')?.click()
    else if(document.querySelector('dialog[open]'))document.querySelector('dialog[open]').close()
    else document.querySelector('[data-fl="pause"]')?.click()
    parent.history.pushState({mira6:here()},'');return
   }
   if(!document.querySelector('.nh')||here()!=='hhome'){
    if(tab===25&&tp.run)tpMenu();else if([18,25].includes(tab))homeView('tools');else if(tab===131)navGo(130)
    else if(tab!==100&&tab!==130&&tab!==80&&tab!==9){RFX.root();homeView('ref')}
    else homeView('home')
    last=here();dismiss();return
   }
   if(!e.state?.base61){dismiss();return}
   const msg=document.createElement('div');msg.id='exit61';msg.role='status';msg.textContent=label('exit');document.body.append(msg)
   clearTimeout(exitTimer);exitTimer=setTimeout(()=>{
    msg.remove()
    if(window.frameElement?.isConnected&&parent.history.state?.base61)dismiss()
   },2200)
  }finally{going=false}
 })
 window.M6={label,tools,shortcut,settings,map,update,sync:()=>{if(tab===130||tab===100)draw();else update()}}
 window.addEventListener('load',()=>{
  update()
  const watch=new MutationObserver(changes=>{
   for(const c of changes)for(const el of c.removedNodes)
    if(['splash','plx'].includes(el.id)||el.classList?.contains('wn')){update();return}
  })
  watch.observe(document.body,{childList:true})
 })
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()})
}
