export function nextUI(){
 const t=(fa,en,ru)=>window.miraRU?ru:lang==='fa'?fa:en
 function city(){
  return '<section class="v6-tools city65"><article><small>МИРА　/　55°45′ N　37°37′ E</small><h1>Москва</h1><p>'+t('با میرا بین مغازه‌ها بگرد و خرید کردن به روسی رو تمرین کن.','Explore the shops and practise shopping in Russian.','Загляни в магазины и потренируй русский с Мирой.')+'</p><button data-mall="open">▶　'+Shelf64.ui('Enter the game|ورود به بازی|Jouer|ابدأ اللعب|Vào trò chơi|开始游戏|Jogar|Jugar|Oyuna gir|Войти в игру')+'</button></article></section>'
 }
 function tools(events,music,soon){
  const card=(icon,name,desc)=>'<details><summary><b>'+icon+'</b>'+name+'<small>'+soon+'</small></summary><p>'+desc+'</p></details>'
  return '<section class="v6-tools hub65"><h1>'+M6.label('tools')+'</h1><article><button data-journey="travel">'+M6.label('travel')+'</button><button data-journey="events">'+events+'</button></article><button id="friends65">◎　'+t('دایرهٔ دوستان','Friends circle','Круг друзей')+'　‹</button><section id="circle65" hidden></section><h3>'+t('زندگی روزمره','Everyday life','Каждый день')+'</h3><article>'+
  card('✧',t('روسیه‌یار','Russia guide','Гид по России'),t('سیم‌کارت، بانک، خوابگاه و مدارک','SIM, bank, housing and documents','Связь, банк, жильё и документы'))+
  card('⌖',t('اطراف من','Nearby','Рядом'),t('دیدنی‌ها و خدمات نزدیک','Local sights and services','Места и услуги поблизости'))+
  card('◷',t('تقویم مهاجر','Key dates','Календарь'),t('یادآوری موعدها و تمدید مدارک','Renewal reminders','Напоминания о продлении документов'))+
  card('₽',t('خرج‌و‌دخل','Living costs','Расходы'),t('برنامهٔ ماهانه به روبل','Monthly budget in rubles','Бюджет на месяц в рублях'))+
  '</article><h3>'+t('دانشگاه و زبان','Campus & language','Учёба и язык')+'</h3><article>'+
  card('✎',t('دانشجوپلاس','Student perks','Студентам'),t('تخفیف‌ها و خدمات دانشجویی','Student discounts and services','Скидки и услуги'))+
  card('Я',t('روسی در موقعیت','Real-life Russian','Русский в жизни'),t('از داروخانه تا مترو، جمله‌های مخصوص هر مکان','Phrases for each place','Фразы для разных ситуаций'))+
  card('♫',t('فیلم و موسیقی','Film & music','Кино и музыка'),music+' · '+t('کلیپ‌های کوتاه','Short clips','Короткие видео'))+'</article></section>'
 }
 document.addEventListener('click',async e=>{
  if(!e.target.closest('#friends65'))return
  const root=document.querySelector('#circle65')
  root.hidden=!root.hidden
  if(!root.hidden)await parent.openCircle?.(root,t)
 })
 window.M65={tools,city}
}
