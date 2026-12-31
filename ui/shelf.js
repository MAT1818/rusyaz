export function normalizeSearch(s){
 return String(s??'').toLowerCase().replace(/[۰-۹]/g,x=>String(x.charCodeAt(0)-1776)).replace(/[٠-٩]/g,x=>String(x.charCodeAt(0)-1632)).replace(/ё/g,'е').replace(/ي|ى/g,'ی').replace(/ك/g,'ک').replace(/آ|أ|إ/g,'ا').normalize('NFD').replace(/[\u0300-\u0305\u0307-\u036f\u064b-\u065f]/g,'').normalize('NFC').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
}
export function shelf(norm){
 const codes=['en','fa','fr','ar','vi','zh','pt','es','tr','ru']
 const ui=s=>s.split('|')[window.miraRU?9:codes.indexOf(lang)]||s.split('|')[0]
 const fields=[
 [0,'К','Cases|پادژها|Cas|الحالات الإعرابية|Các cách|格|Casos|Casos|İsim halleri|Падежи','پادژ پادژها حالت اسمی падеж падежи cases'],
 [1,'Аа','Other grammar|دیگر گرامرها|Autres règles|قواعد أخرى|Ngữ pháp khác|其他语法|Outras regras|Otra gramática|Diğer dil bilgisi|Другая грамматика','گرامرهای دیگر دستور زبان گرامر грамматика grammaire grammar'],
 [5,'◉','Describing people|صفت‌های انسان|Décrire une personne|صفات الإنسان|Miêu tả người|人物描写|Descrever pessoas|Describir personas|İnsan özellikleri|Описание человека','اعضای بدن چهره ظاهر لباس مو چشم body face clothes mood части тела одежда внешность caractère جسم 身体 cuerpo corpo vücut'],
 [3,'Я','Conjugation|صرف افعال|Conjugaison|تصريف الأفعال|Chia động từ|动词变位|Conjugação|Conjugación|Fiil çekimi|Спряжение глаголов','صرف فعل глагол verbs verb'],
 [9,'◆','Leitner|لایتنر|Leitner|لايتنر|Leitner|记忆卡|Leitner|Leitner|Leitner|Карточки','فلش کارت مرور واژگان flashcards Лейтнер'],
 [11,'⚙','Engineering|مهندسی|Ingénierie|الهندسة|Kỹ thuật|工程|Engenharia|Ingeniería|Mühendislik|Инженерия','مکانیک خودرو автомобиль mechanical'],
 [12,'✚','Medicine|پزشکی|Médecine|الطب|Y học|医学|Medicina|Medicina|Tıp|Медицина','آناتومی anatomy دندانپزشکی стоматология'],
 [101,'∑','Mathematics|ریاضیات|Mathématiques|الرياضيات|Toán học|数学|Matemática|Matemáticas|Matematik|Математика','ریاضی math'],
 [13,'λ','Physics|فیزیک|Physique|الفيزياء|Vật lý|物理|Física|Física|Fizik|Физика'],
 [14,'⚗','Chemistry|شیمی|Chimie|الكيمياء|Hóa học|化学|Química|Química|Kimya|Химия'],
 [2,'⌘','Computer science|اینفورماتیک|Informatique|المعلوماتية|Tin học|计算机|Informática|Informática|Bilişim|Информатика','کامپیوتر رایانه'],
 [15,'◎','Geography|جغرافیا|Géographie|الجغرافيا|Địa lý|地理|Geografia|Geografía|Coğrafya|География'],
 [4,'◷','History|تاریخ|Histoire|التاريخ|Lịch sử|历史|História|Historia|Tarih|История']
 ]
 const motion='Motion verbs|افعال حرکتی|Verbes de mouvement|أفعال الحركة|Động từ chuyển động|运动动词|Verbos de movimento|Verbos de movimiento|Hareket fiilleri|Глаголы движения'
 const topic=[
 'Nominative|فاعلی|Nominatif|الرفع|Cách 1|主格|Nominativo|Nominativo|Yalın|Именительный',
 'Genitive|اضافی|Génitif|المضاف إليه|Cách 2|属格|Genitivo|Genitivo|İlgi|Родительный',
 'Dative|داتیو|Datif|المجرور|Cách 3|与格|Dativo|Dativo|Yönelme|Дательный',
 'Accusative|مفعولی|Accusatif|المفعول|Cách 4|宾格|Acusativo|Acusativo|Belirtme|Винительный',
 'Instrumental|ابزاری|Instrumental|الأداة|Cách 5|工具格|Instrumental|Instrumental|Vasıta|Творительный',
 'Prepositional|حرف اضافه|Prépositionnel|حروف الجر|Cách 6|前置格|Prepositivo|Preposicional|Bulunma|Предложный',
 'Agreement|تطابق صفت و اسم|Accord|المطابقة|Sự hòa hợp|一致关系|Concordância|Concordancia|Uyum|Согласование',
 'Numerals|اعداد|Nombres|الأعداد|Số từ|数词|Numerais|Numerales|Sayılar|Числительные',
 'Pronouns|ضمایر|Pronoms|الضمائر|Đại từ|代词|Pronomes|Pronombres|Zamirler|Местоимения',
 'Verb aspect|نمود فعل|Aspect verbal|جانب الفعل|Thể động từ|动词体|Aspecto verbal|Aspecto verbal|Fiil görünüşü|Вид глагола',
 'Government|وابستگی فعل و پادژ|Régime verbal|تعدية الفعل|Chi phối|支配关系|Regência|Régimen verbal|Fiil yönetimi|Управление',
 'Complex sentences|جمله‌های مرکب|Phrases complexes|الجمل المركبة|Câu phức|复合句|Frases complexas|Oraciones compuestas|Birleşik cümleler|Сложные предложения']
 const order=[12,8,6,13,16,7,14,9,'aspect',15,'move',17,10,11]
 topic.push('Gender and number|جنسیت و شمار|Genre et nombre|الجنس والعدد|Giống và số|性和数|Gênero e número|Género y número|Cinsiyet ve sayı|Род и число',
 'Present|زمان حال|Présent|المضارع|Hiện tại|现在时|Presente|Presente|Şimdiki zaman|Настоящее время',
 'Past|گذشته|Passé|الماضي|Quá khứ|过去时|Passado|Pasado|Geçmiş|Прошедшее время',
 'Future|آینده|Futur|المستقبل|Tương lai|将来时|Futuro|Futuro|Gelecek|Будущее время',
 'Negation|منفی کردن|Négation|النفي|Phủ định|否定|Negação|Negación|Olumsuzluk|Отрицание',
 'Imperative|فعل امری|Impératif|الأمر|Mệnh lệnh|祈使式|Imperativo|Imperativo|Emir|Повелительное наклонение')
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const art=[
 'M12 5Q8 2 2 5v14q5-2 10 1 5-3 10-1V5q-5-3-10 0v15M5 9h3m8 0h3m-14 4h3m8 0h3',
 'M2 19 8 4l6 15M4 14h8m10 5v-8m0 4a3.5 3.5 0 1 0-7 0 3.5 3.5 0 1 0 7 0',
 'M5 21v-2a7 5 0 0 1 14 0v2M12 3a4.5 4.5 0 1 1 0 9 4.5 4.5 0 1 1 0-9M4 4v4M2 6h4m14 4v4m-2-2h4',
 'M4 7h15m-4-4 4 4-4 4M20 17H5m4-4-4 4 4 4',
 'M6 4h14a1 1 0 0 1 1 1v11H6zM3 8v12h14M10 10l2 2 5-5',
 'M4 18 13 9a5 5 0 0 1 6-6l-3 3 2 2 3-3a5 5 0 0 1-6 6l-9 10zM3 3l6 6m5 5 6 6-2 2-6-6',
 'M8 3h8v5h5v8h-5v5H8v-5H3V8h5z',
 'M20 6V3H5l8 9-8 9h15v-3',
 'M12 10a2 2 0 1 1 0 4 2 2 0 1 1 0-4M3 6C7-1 26 13 21 18S-2 11 3 6M3 18C-2 11 18 0 21 6S7 25 3 18',
 'M8 3h8M10 3v7L4 20q0 1 2 1h12q2 0 2-1l-6-10V3M8 14h8',
 'M3 4h18v13H3zM8 21h8m-4-4v4M9 8l-3 3 3 3m6-6 3 3-3 3',
 'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20M2 12h20M12 2q-9 10 0 20 9-10 0-20',
 'M3 8l9-5 9 5H3zm3 3v7m6-7v7m6-7v7M3 21h18'
 ]
 const glyph=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+art[i]+'"/></svg>'
 const cache=new Map()
 function build(spec){
  const key=lang+!!window.miraRU
  if(cache.has(key))return cache.get(key)
  const rows=[]
  function add(k,action,label,hint,terms,main=false){
   const f=fields.find(x=>x[0]===k)
   rows.push({k,action,label,hint,main,icon:f[1],idx:fields.indexOf(f),terms:[label,hint,...terms].map(norm).filter(Boolean)})
  }
  for(const [k,,name,extra] of fields){
   const direct={5:50,3:30,9:90}[k]
   const ru=name.split('|')[9]
   add(k,direct?'data-hm="go" data-t="'+direct+'"':'data-rf="'+k+'"',ui(name),window.miraRU?'':ru,[...name.split('|'),extra],true)
   if(direct)continue
   if(k===1){
    for(const i of order){
     const text=i==='move'?motion:i==='aspect'?'НСВ ⇄ СВ':topic[i]
     const u=G62.units[i]
     add(k,'data-grow="'+(u?'unit:'+i:i)+'"',ui(text),u?u[1]:i==='move'?'идти ⇄ ходить':'делать ⇄ сделать',[...text.split('|'),...(u?u.slice(0,5):[]),i==='aspect'?'св нсв کامل ناقص совершенный несовершенный':i==='move'?'حرکت فعل حرکتی حرکت افعال движения':'' ])
    }
    continue
   }
   const items=new Map()
   for(const c of new Set([lang,...codes.slice(0,9)])){
    for(const r of spec(k===101?1:k,c)){
     if([18,25].includes(r.i))continue
     if(!items.has(r.i))items.set(r.i,{...r,t:[]})
     items.get(r.i).t.push(r.lab,r.sub)
    }
   }
   for(const r of items.values()){
    const txt=k===0&&r.i<6?topic[r.i]:''
    if(window.miraRU){
     if(k===0&&r.i>=6)r.lab=r.i===6?'Повторение':'Тест'
     if(!/[а-яё]/i.test(r.lab)){
      const alt=r.t.find(x=>/[а-яё]/i.test(x))
      if(alt)r.lab=alt
     }
     r.sub=ui(name)
    }
    add(k,'data-hm="go" data-t="'+r.i+'"',txt?ui(txt):r.lab,txt?(window.miraRU?G62.units[r.i][1]:G62.units[r.i][0]):r.sub||ui(name),[...r.t,...txt.split('|'),...(txt?[G62.units[r.i][1],'پادژ '+(r.i+1),'case '+(r.i+1)]:[])])
   }
  }
  G62.rows.forEach(([a,b,,en,fa,l,r],i)=>add(i>=300?1:3,'data-grow="verb:'+i+'"',a+' ⇄ '+b,window.miraRU?(i>=300?'Движение':'НСВ · СВ'):lang==='fa'?fa:en,[a,b,en,fa,...l,...r]))
  cache.set(key,rows);return rows
 }
 function list(ro,q,spec,art={}){
  const all=build(spec),s=norm(q)
  const rate=x=>Math.max(...x.terms.map(y=>y===s?100:y.startsWith(s)?70:y.includes(s)?40:y.replaceAll(' ','').includes(s.replaceAll(' ',''))?25:0))
  const hits=s?all.map(x=>[x,rate(x)]).filter(a=>a[1]).sort((a,b)=>b[1]-a[1]):[]
  const rows=s?hits.filter(([,score])=>hits[0][1]!==100||score===100).map(([row])=>row):all.filter(x=>ro<0?x.main:x.k===ro&&!x.main&&!x.action.includes('verb:'))
  const f=fields.find(x=>x[0]===ro)
  const back=!s&&f?'<button class="back64" data-rf="-1">↩　'+esc(ui(f[2]))+'</button>':''
  const atlas=["0", "1", "2", "3", "4", "5", "6", "7", "u12", "u8", "u6", "u13", "u16", "u7", "u14", "u9", "uaspect", "u15", "umove", "u17", "u10", "u11", "110", "111", "112", "119", "115", "116", "117", "118", "113", "114", "125", "126", "120", "121", "122", "123", "124", "127", "128", "140", "141", "142", "143", "144", "145", "146", "147", "148", "19", "10", "11", "12", "13", "14", "15", "16", "17", "18", "400", "401", "402", "403", "404", "405", "406", "407", "408", "409", "410", "411", "412", "413", "414", "415", "416", "417", "418", "419", "420", "421", "422", "423", "424", "425", "426", "427", "428", "429", "430", "431", "432", "433", "434", "435", "436", "437", "438", "439", "440", "450", "451", "452", "453", "500", "590", "591", "501", "502", "503", "504", "505", "506", "507", "508", "509", "510", "511", "512", "513", "514", "515", "516", "517", "518", "519", "520", "521", "522", "523", "524", "525", "526", "527", "528", "529", "530", "531", "532", "533", "534", "535", "536", "537", "538", "539", "540", "541", "542", "543", "544", "545", "20", "21", "22", "23", "26", "27", "24", "25", "40", "41", "42", "43", "600", "601", "602", "603", "604", "605", "606", "607", "608", "609", "44", "45", "701", "702", "46", "703", "704", "48", "705", "706", "49", "707", "708", "52", "47"]
  const photo=x=>{
   const [,attr,key]=x.action.match(/data-(t|grow)="([^"]+)"/)||[]
   const i=atlas.indexOf(attr==='grow'?'u'+key.split(':').pop():key)
   if(i<0)return glyph(x.idx)
   return '<span class="photo67" style="background-image:url(ui/atlas'+Math.floor(i/25)+'.webp);background-size:509% 509%;background-position:'+i%5*25+'% '+Math.floor(i%25/5)*25+'%"></span>'
  }
  const coords85=idx=>{
   const n=idx>4?idx-1:idx
   return '--ix:'+([834,626,420,214][n%4]*100/1084)+'%;--iy:'+([301,475,647][Math.floor(n/4)]*100/776)+'%;'
  }
  const picture=x=>art[({0:'cap',1:'book',5:'chat',3:'bot',9:'star',11:'gear',12:'steth',101:'calc',13:'atom',14:'atom',2:'lap',15:'temple',4:'temple'})[x.k]]
  if(!s&&ro<0)rows.sort((a,b)=>Number(b.k===9)-Number(a.k===9))
  const words=s?window.lexShelf84?.(q)||'':''
  return back+words+'<div class="grid64">'+rows.map((x,j)=>'<button type="button" title="'+esc(x.label)+'" class="tile64 '+(x.main?(x.k===9?'glass65 deck65':'glass65'):'glass65 sub67')+'" style="'+coords85(x.idx)+'--h:'+([202,261,340,173,29,216,347,184,229,155,204,36,13][x.idx])+'" '+x.action+'><i aria-hidden="true">'+(x.main?picture(x)?'<img alt="" src="'+picture(x)+'">':glyph(x.idx):photo(x,j))+'</i><span><b dir="auto">'+esc(x.label)+'</b><small dir="auto">'+esc(x.hint)+'</small>'+(x.k===9&&x.main?'<strong class="due85">'+lbDueCount()+' · '+ui('Due|آمادهٔ مرور|À revoir|للمراجعة|Đến hạn|待复习|Para rever|Por repasar|Tekrar|К повторению')+'</strong>':'')+'</span><em>›</em></button>').join('')+'</div>'+(words||rows.length?'':'<p class="empty64">'+ui('No matches|نتیجه‌ای پیدا نشد|Aucun résultat|لا نتائج|Không tìm thấy|无结果|Sem resultados|Sin resultados|Sonuç yok|Ничего не найдено')+'</p>')
 }
 const badge=sub=>'<span class="mq-ic stamp64 '+sub+'" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(sub==='K'?'<rect x="2" y="4" width="20" height="16" rx="4"/><path d="M10 8l6 4-6 4z"/>':sub==='S'?'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14M6 9l2 .5M6 13l2 .5M16 9l2-.5M16 13l2-.5"/>':'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v1a7 7 0 0 0 14 0v-1M12 18v4M9 22h6"/>')+'</svg></span>'
 const key='miraDiscovery64'
 let viewed={}
 try{viewed=JSON.parse(parent.lessonStore.getItem(key))||{}}catch{}
 const watch='[data-node68^=studio74-],[data-song68],[data-screen],.mp-lv,[data-piece],[data-room=league],[data-room=wall],[data-room=friends],.mq-nd[data-story68],[data-bn],.tile64,[data-journey],[data-grow="report"],.nh-cta'
 // A feature revision changes only when that feature has something new to see.
 const revisions={notes:4,tools:3,deck:4,song:3,stories:9,path:11,me:2,badges:2,puzzle:2,chat:3,league:4,friends:3,wall:2}
 const seenBefore=new Set(Object.keys(viewed).filter(k=>viewed[k]&&/^\d+\.\d+\.\d+\//.test(k)).map(k=>k.split('/').pop()))
 function code(b){
  const k=item(b)
  if(!k||(!revisions[k]&&seenBefore.has(k)))return ''
  return 'feature/'+k+'/'+(revisions[k]||1)
 }
 function item(b){
  if(b.matches('[data-song68],[data-node68^=studio74-]'))return 'song'
  if(b.matches('[data-screen]'))return 'badges'
  if(b.matches('.mp-lv'))return 'overview'
  if(b.matches('[data-piece]'))return 'puzzle'
  if(b.matches('[data-story68]'))return 'stories'
  if(b.matches('[data-room=league],[data-room=wall],[data-room=friends]'))return b.dataset.room
  if(b.matches('.sub67'))return ''
  const d=b.dataset
  if(d.bn)return ['me','notes','chat','tools'].includes(d.bn)?d.bn:''
  if(d.journey)return ['travel'].includes(d.journey)?d.journey:''
  if(d.grow)return d.grow==='report'?'report':''
  if(d.rf!==undefined)return d.rf==='-1'?'':'section'+d.rf
  if(d.t)return d.t==='90'?'deck':''
  return b.matches('.nh-cta')?'path':''
 }
 let currentGrid,layoutFrame
 const resize=typeof ResizeObserver==='function'?new ResizeObserver(scheduleFit):null
 function scheduleFit(){
  if(!layoutFrame)layoutFrame=requestAnimationFrame(()=>{
   layoutFrame=0
   const grid=currentGrid
   if(!grid?.isConnected||!grid.clientWidth)return
   const width=grid.clientWidth,gap=parseFloat(getComputedStyle(grid).columnGap)||12
   const tiles=[...grid.querySelectorAll('.tile64:not(.deck65)')]
   if(!tiles.length)return
   const texts=tiles.map(b=>b.querySelector(':scope > span'))
   grid.classList.add('measure70')
   const widths=texts.map(s=>s.scrollWidth)
   grid.classList.remove('measure70')
   const target=Math.max(154,Math.min(310,Math.max(...widths)+36))
   const columns=Math.max(1,Math.min(4,Math.floor((width+gap)/(target+gap))))
   grid.style.gridTemplateColumns='repeat('+columns+',minmax(0,1fr))'
   const room=(width+gap)/columns-gap
   tiles.forEach((b,i)=>{
    const wide=widths[i]>room-30
    b.style.gridColumn=wide?'1/-1':''
    b.classList.toggle('row70',(wide||columns===1)&&width>=widths[i]+116)
    b.classList.toggle('room70',widths[i]>width-30)
   })
  })
 }
 function observeGrid(){
  const grid=document.querySelector('.grid64')
  if(currentGrid===grid)return
  resize?.disconnect();currentGrid=grid
  if(grid){
   resize?.observe(grid)
   for(const el of grid.querySelectorAll('.tile64>span'))resize?.observe(el)
   scheduleFit()
  }
 }
 document.fonts?.addEventListener('loadingdone',scheduleFit)
 window.addEventListener('resize',scheduleFit)
 function paint(){
  observeGrid()
  for(const b of document.querySelectorAll(watch)){
   const id=code(b)
   b.toggleAttribute(b.matches('[data-piece],[data-story68],[data-screen],.mp-lv,[data-song68],[data-room=league],[data-room=wall],[data-room=friends]')?'data-new68':'data-dot64',!!id&&!viewed[id]&&!b.matches('.on,:disabled,[aria-disabled=true]'))
  }
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest(watch)
  if(!b)return
  const id=code(b)
  if(id&&!viewed[id]){
   viewed[id]=true
   try{parent.lessonStore.setItem(key,JSON.stringify(viewed))}catch{}
   paint()
  }
 },true)
 let queued=false
 const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;paint()})}}
 document.addEventListener('DOMContentLoaded',()=>{
  new MutationObserver(list=>{
   if(list.some(x=>[...x.addedNodes].some(n=>n.nodeType===1&&(n.matches(watch)||n.querySelector(watch)))))schedule()
  }).observe(document.body,{subtree:true,childList:true})
  schedule()
 })
 function glide(old,bar){
  const next=bar.querySelector('.on')
  if(!old?.width||!next||!next.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const dx=old.left-next.getBoundingClientRect().left
  if(Math.abs(dx)<4)return
  next.animate([{transform:'translateX('+dx+'px)',opacity:.45},{transform:'translateX(0)',opacity:1}],{duration:280,easing:'cubic-bezier(.15,.83,.3,1)'})
 }
 window.Shelf64={glide,order,badge,list,ui,topic,motion}
}
