export function nextUI(){
 const t=(fa,en,ru)=>window.miraRU?ru:window.miraText?.(en,lang==='fa'?fa:en)??(lang==='fa'?fa:en)
 function city(){
  return '<section class="v6-tools city65"><article><small>МИРА　/　55°45′ N　37°37′ E</small><h1>Москва</h1><p>'+t('با میرا بین مغازه‌ها بگرد و خرید کردن به روسی رو تمرین کن.','Explore the shops and practise shopping in Russian.','Загляни в магазины и потренируй русский с Мирой.')+'</p><button data-mall="open">▶　'+Shelf64.ui('Enter the game|ورود به بازی|Jouer|ابدأ اللعب|Vào trò chơi|开始游戏|Jogar|Jugar|Oyuna gir|Войти в игру')+'</button></article></section>'
 }
 function tools(events,music,soon){
  let i=0
  const card=(icon,name,desc,id=['guide','near','dates','money','student','talk'][i++])=>'<button disabled aria-disabled="true" data-tool85="'+id+'" title="'+desc+'"><i></i><b>'+name+'</b><small class="later952">'+soon+'</small></button>'
  return '<section class="v6-tools hub65"><h1>'+M6.label('tools')+'</h1><button class="song68" data-song68><small>МИРА　/　01</small><b>'+t('استودیوی میرا','Mira Studio','Студия Мира')+'</b><span>'+t('فیلم و موسیقی','Film & music','Кино и музыка')+'　▷</span></button><article><button data-journey="travel">'+M6.label('travel')+'</button><button data-journey="events">'+events+'</button></article><h3>'+t('زندگی روزمره','Everyday life','Каждый день')+'</h3><article>'+
  card('✧',t('روسیه‌یار','Russia guide','Гид по России'),t('سیم‌کارت، بانک، خوابگاه و مدارک','SIM, bank, housing and documents','Связь, банк, жильё и документы'))+
  card('⌖',t('اطراف من','Nearby','Рядом'),t('دیدنی‌ها و خدمات نزدیک','Local sights and services','Места и услуги поблизости'))+
  card('◷',t('تقویم مهاجر','Key dates','Календарь'),t('یادآوری موعدها و تمدید مدارک','Renewal reminders','Напоминания о продлении документов'))+
  card('₽',t('خرج‌و‌دخل','Living costs','Расходы'),t('برنامهٔ ماهانه به روبل','Monthly budget in rubles','Бюджет на месяц в рублях'))+
  '</article><h3>'+t('دانشگاه و زبان','Campus & language','Учёба и язык')+'</h3><article>'+
  card('✎',t('دانشجوپلاس','Student perks','Студентам'),t('تخفیف‌ها و خدمات دانشجویی','Student discounts and services','Скидки и услуги'))+
  card('Я',t('روسی در موقعیت','Real-life Russian','Русский в жизни'),t('از داروخانه تا مترو، جمله‌های مخصوص هر مکان','Phrases for each place','Фразы для разных ситуаций'))+
  card('',t('تایپ روسی','Russian typing','Русская печать'),'ЙЦУКЕН',25)+
  card('',t('ماشین‌حساب','Calculator','Калькулятор'),'ƒ(x)',18)+
  '</article></section>'
 }
 window.M65={tools,city}
}
