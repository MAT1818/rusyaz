// Installed lazily in the course frame. Only explicit, sense-checked entries
// are used as derivations. Spelling prompts are intentionally separate.
function buildHints952(){
 const lex=new Map()
 const key=s=>String(s||'').toLowerCase().normalize('NFC').replace(/\u0301/g,'').replace(/ё/g,'е').trim().replace(/\s+/g,' ').replace(/[!?.…]+$/,'')
 function put(words,parts,fa,en,kind='build'){
  for(const word of words.split(','))lex.set(key(word),{parts,fa,en,kind})
 }
 // Historical senses: Shansky, Etymological Dictionary of Russian, vol. 9,
 // entries любопытный / любознательный. The mnemonic isn't an equation with опыт.
 put('любопытный,любопытная,любопытное,любопытные,любопытно,любопытство','любить + пытати','любить یعنی دوست داشتن و пытати در روسی قدیم یعنی پرسیدن و جست‌وجو کردن. بین این دو پایه، о می‌آید. کنجکاو کسی است که دوست دارد سر دربیاورد.','To love + to inquire (Old Russian), linked by о. Picture someone who loves asking why.','history')
 put('любознательный,любознательная,любознательность','любить + знать','دوست داشتن و دانستن. کسی که عاشق دانستن است، مشتاق یادگیری است.','Love + know. A person who loves finding things out.','history')
 put('спасибо','спаси + Бог','در اصل دعایی بود به معنی «خدا حفظت کند» که به یک واژهٔ تشکر تبدیل شد.','Originally a blessing meaning “May God save you”.','history')
 const rows=`самолёт|сам + летать|خود + پرواز کردن. چیزی که خودش در هوا پرواز می‌کند.|Self + fly. Picture a plane in flight.
вертолёт|вертеть + летать|چرخاندن + پرواز. پره‌ها می‌چرخند تا بالگرد پرواز کند.|Turn + fly. Think of spinning blades.
водопад|вода + падать|آب + افتادن. آب از صخره پایین می‌افتد.|Water + fall. See the stream falling.
землетрясение|земля + трясти|زمین + تکان دادن. زمین زیر پایت می‌لرزد.|Earth + shake. Feel the ground move.
пароход|пар + ходить|بخار + حرکت کردن. کشتی با بخار پیش می‌رود.|Steam + move. A steamship.
пешеход|пешком + ходить|پیاده + رفتن. کسی که پیاده راه می‌رود.|On foot + walk. A pedestrian.
переход|пере- + ход|از یک طرف به طرف دیگر رفتن. خط عابر پیاده را ببین.|Across + movement. Picture a crossing.
пылесос|пыль + сосать|گرد و خاک + مکیدن. جاروبرقی خاک را می‌مکد.|Dust + suck. Picture a vacuum cleaner.
снегопад|снег + падать|برف + افتادن. باریدن برف را ببین.|Snow + fall.
листопад|лист + падать|برگ + افتادن. برگ‌ریزان پاییز.|Leaf + fall.
ледокол|лёд + колоть|یخ + شکستن. کشتی مسیرش را با شکستن یخ باز می‌کند.|Ice + split. An icebreaker.
носорог|нос + рог|بینی + شاخ. کدام حیوان روی بینی‌اش شاخ دارد؟|Nose + horn. Think of a rhino.
мышеловка|мышь + ловить|موش + گرفتن. تلهٔ موش.|Mouse + catch. A mousetrap.
мясорубка|мясо + рубить|گوشت + خرد کردن. چرخ گوشت.|Meat + chop. A meat grinder.
водопровод|вода + проводить|آب + رساندن. لوله‌هایی که آب را می‌رسانند.|Water + conduct. Water pipes.
водоснабжение|вода + снабжение|آب + تأمین. تأمین آب یک محله.|Water + supply.
теплопроводность|тепло + проводимость|گرما + رسانایی. دستهٔ فلزی زود داغ می‌شود.|Heat + conductivity. Think of a hot metal handle.
теплоёмкость|тепло + ёмкость|گرما + ظرفیت. برای گرم کردن جسم چقدر گرما لازم است؟|Heat + capacity.
светодиод|свет + диод|نور + دیود. دیودی که نور می‌دهد.|Light + diode. An LED.
полупроводник|полу- + проводник|نیمه + رسانا. رسانایی‌اش بین رسانا و عایق است.|Semi + conductor.
электродвигатель|электро- + двигатель|برق + موتور. موتور برقی.|Electric + motor.
электромагнетизм|электро- + магнетизм|الکتریسیته + مغناطیس.|Electricity + magnetism.
электромонтаж|электро- + монтаж|برق + نصب. نصب تجهیزات برقی.|Electrical + installation.
автосервис|авто + сервис|خودرو + خدمات. برای تعمیر ماشین کجا می‌روی؟|Car + service.
микросхема|микро- + схема|ریز + مدار. یک مدار روی تراشه.|Micro + circuit.
микропроцессор|микро- + процессор|ریز + پردازنده.|Micro + processor.
микроконтроллер|микро- + контроллер|ریز + کنترل‌کننده.|Micro + controller.
гидроизоляция|гидро- + изоляция|آب + عایق‌کاری. راه نفوذ آب را می‌بندی.|Water + insulation. Waterproofing.
подмножество|под- + множество|زیر + مجموعه. یک مجموعه در دل مجموعهٔ دیگر.|Sub + set.
подземный|под + земля|زیر + زمین. مسیر مترو را تصور کن.|Under + earth. Think of the metro.
подоконник|под + окно|زیر + پنجره. جایی که گلدان را می‌گذاری.|Under + window. A windowsill.
подснежник|под + снег|زیر + برف. گلی که از زیر برف سر می‌زند.|Under + snow. A snowdrop.
однокурсник|один + курс|یک + دورهٔ تحصیلی. هم‌دورهٔ تو در دانشگاه.|Same + course. A fellow student.
трудолюбивый|труд + любить|کار و تلاش + دوست داشتن. آدم سخت‌کوش.|Labour + love. Hard-working.
дружелюбный|дружба + любить|دوستی + دوست داشتن. مثل کسی که با روی باز سلام می‌کند.|Friendship + love. Friendly.
книжный|книга + -н-|کتاب. در این خانواده г به ж تبدیل می‌شود. مثل книжный магазин یعنی کتاب‌فروشی.|Book. Notice г changing to ж in книжный магазин.
домашний|дом + -ашн-|خانه. домашнее задание تکلیفی است که به خانه می‌بری.|Home. Think of homework.
безопасность|без + опасность|بدون + خطر. اگر خطری نیست، در امانی.|Without + danger. Safety.
бесплатный|бес- + плата|بدون + هزینه. برایش پول نمی‌دهی.|Without + payment. Free of charge.
бесконечность|бес- + конец|بدون + پایان. خطی را تصور کن که تمام نمی‌شود.|Without + end. Infinity.
бездомный|без + дом|بدون + خانه.|Without + home.
выходной|выход + -н-|روز تعطیل را با بیرون رفتن از محل کار به خاطر بسپار.|Connect the day off to leaving work.
вход,входить,войти|в- + ходить|حرکت به داخل. از در وارد می‌شوی.|Move in. Enter.
выход,выходить,выйти|вы- + ходить|حرکت به بیرون. از در خارج می‌شوی.|Move out. Exit.
приходить,прийти|при- + ходить|رسیدن به مقصد. دوستت به خانه می‌رسد.|Arrive on foot.
уходить,уйти|у- + ходить|دور شدن از مبدأ. مهمان از خانه می‌رود.|Leave on foot.
переходить,перейти|пере- + ходить|عبور کردن. از این سوی خیابان به آن سو می‌روی.|Go across the street.
подходить,подойти|под- + ходить|در معنای حرکتی، به چیزی نزدیک می‌شوی.|In the movement sense, walk up to something.
приносить|при- + носить|چیزی را تا مقصد می‌آوری.|Carry something here.
уносить|у- + носить|چیزی را با خودت دور می‌بری.|Carry something away.
переводить|пере- + водить|چیزی را از یک طرف به طرف دیگر می‌بری. در ترجمه، معنی از زبانی به زبان دیگر می‌رود.|Lead across. A translation carries meaning between languages.
переписать|пере- + писать|دوباره + نوشتن. متن را از نو بنویس.|Write again.
прочитать|про- + читать|خواندن را تا پایان پیش می‌بری.|Read through to the end.
перечитать|пере- + читать|دوباره + خواندن.|Read again.
подписать|под- + писать|زیر نوشته نامت را می‌نویسی و امضا می‌کنی.|Write underneath. Sign.
учиться|учить + -ся|учить می‌تواند آموزش دادن باشد. учиться یعنی خودت در حال یادگیری هستی.|Compare teaching someone and learning yourself.
знакомиться|знакомить + -ся|معرفی کردن به آشنا شدن با هم تبدیل می‌شود.|Introduce someone → get acquainted.
выключатель|выключать + -тель|خاموش کردن + وسیله. کلید برق را بزن.|Switch off + device. A switch.
переключатель|переключать + -тель|عوض کردن حالت + وسیله. کلید تغییر حالت.|Switch between modes + device.
двигатель|двигать + -тель|حرکت دادن + وسیله. موتور باعث حرکت می‌شود.|Move + device. An engine.
строительство|строитель + -ство|ساختن. به فرایند ساخت‌وساز فکر کن.|Build. Think of construction.`
 for(const line of rows.split('\n'))put(...line.split('|'))
 const each=(raw,fn)=>raw.split(' ').forEach(row=>fn(...row.split('/')))
 each('приятный удобный возможный знакомый большой полный подходящий правильный интересный счастливый дорогой высокий хороший далеко давно просто плохо верно обычно удобно приятно возможно много',base=>put('не'+base,'не- + '+base,'не- معنی '+base+' را منفی می‌کند. اول معنی بخش دوم را به یاد بیاور.','не- negates the second part. Recall it first.'))
 each('учитель/учить/آموزش‌دادن/teach писатель/писать/نوشتن/write водитель/водить/رانندگی/drive читатель/читать/خواندن/read строитель/строить/ساختن/build преподаватель/преподавать/تدریس/teach покупатель/покупать/خریدن/buy слушатель/слушать/گوش‌دادن/listen переводчик/переводить/ترجمه/translate продавец/продавать/فروختن/sell художник/художество/هنر/art работник/работа/کار/work путешественник/путешествовать/سفرکردن/travel', (word,base,fa,en)=>{
 const suffix=word.endsWith('тель')?'-тель':word.endsWith('ник')?'-ник':word.endsWith('чик')?'-чик':'-ец'
 put(word,base+' + '+suffix,base+' یعنی «'+fa+'». اینجا پسوند به کسی اشاره می‌کند که این کار را انجام می‌دهد.',base+' → '+en+'. Here the suffix marks the person who does it.')
 })
 each('скорость/скорый/سریع/fast точность/точный/دقیق/precise возможность/возможный/ممکن/possible трудность/трудный/سخت/difficult старость/старый/پیر/old юность/юный/جوان/young зрелость/зрелый/بالغ/mature мощность/мощный/قدرتمند/powerful плотность/плотный/متراکم/dense прочность/прочный/محکم/strong упругость/упругий/کشسان/elastic жёсткость/жёсткий/سفت/stiff вязкость/вязкий/چسبناک/viscous жидкость/жидкий/مایع/liquid устойчивость/устойчивый/پایدار/stable независимость/независимый/مستقل/independent проводимость/проводимый/قابل‌هدایت/conductible уверенность/уверенный/مطمئن/confident реальность/реальный/واقعی/real опасность/опасный/خطرناک/dangerous полезность/полезный/مفید/useful радость/рад/خوشحال/glad новость/новый/جدید/new слабость/слабый/ضعیف/weak вежливость/вежливый/مؤدب/polite пластичность/пластичный/شکل‌پذیر/plastic шероховатость/шероховатый/زبر/rough конфиденциальность/конфиденциальный/محرمانه/confidential радиоактивность/радиоактивный/پرتوزا/radioactive',(word,base,fa,en)=>put(word,base+' + -ость','از صفت «'+fa+'» شروع کن. ‎-ость این ویژگی را به اسم تبدیل می‌کند.','Start with “'+en+'”. The suffix -ость turns a quality into a noun.'))
 const families=`дом,домик,домашний|خانه، خانهٔ کوچک، خانگی|house, little house, domestic
работа,работать,работник|کار، کار کردن، کارمند|work, to work, worker
школа,школьник,школьный|مدرسه، دانش‌آموز، مربوط به مدرسه|school, schoolchild, school-related
учить,учиться,ученик,учитель|یاد دادن، یاد گرفتن، شاگرد، معلم|teach, learn, student, teacher
друг,дружба,дружить|دوست، دوستی، دوست بودن. به تغییر г و ж دقت کن.|friend, friendship, be friends. Notice г and ж.
вода,водный,водопад|آب، آبی، آبشار|water, aquatic, waterfall
читать,чтение,читатель|خواندن، مطالعه، خواننده|read, reading, reader
писать,письмо,писатель|نوشتن، نامه، نویسنده|write, letter, writer
книга,книжка,книжный|کتاب، کتاب کوچک، مربوط به کتاب|book, little book, book-related
говорить,разговор,разговаривать|حرف زدن، مکالمه، گفت‌وگو کردن|speak, conversation, converse
знать,знание,узнавать|دانستن، دانش، پی بردن|know, knowledge, find out
любить,любовь,любимый|دوست داشتن، عشق، محبوب|love, affection, beloved
слушать,слушатель,послушать|گوش دادن، شنونده، کمی گوش دادن|listen, listener, listen for a while
строить,строитель,строительство|ساختن، سازنده، ساخت‌وساز|build, builder, construction
дорога,дорожный,дорожка|راه، جاده‌ای، مسیر کوچک|road, road-related, path
снег,снежный,снежинка|برف، برفی، دانهٔ برف|snow, snowy, snowflake
рука,ручка,ручной|دست، دسته یا خودکار، دستی|hand, handle or pen, manual
лес,лесной,лесник|جنگل، جنگلی، جنگلبان|forest, forest-related, forester
солнце,солнечный|خورشید، آفتابی|sun, sunny
город,городской,пригород|شهر، شهری، حومهٔ شهر|city, urban, suburb
море,морской,моряк|دریا، دریایی، ملوان|sea, marine, sailor
цвет,цветной,бесцветный|رنگ، رنگی، بی‌رنگ|colour, colourful, colourless
свет,светлый,светить|نور، روشن، تابیدن|light, bright, shine
чай,чайник,чайная|چای، کتری، چایخانه|tea, kettle, tea room
кофе,кофейный,кофейня|قهوه، مربوط به قهوه، کافه|coffee, coffee-related, coffee shop
молоко,молочный|شیر، لبنی|milk, dairy
хлеб,хлебный|نان، مربوط به نان|bread, bread-related
билет,билетный|بلیت، مربوط به بلیت. билетная касса یعنی باجهٔ بلیت.|ticket, ticket-related. билетная касса is a ticket office.
врач,врачебный|پزشک، مربوط به کار پزشک|doctor, medical
боль,болеть,больной,больница|درد، درد داشتن، بیمار، بیمارستان|pain, hurt, sick, hospital
лечить,лечение,лечебный|درمان کردن، درمان، درمانی|treat, treatment, therapeutic
язык,языковой|زبان، مربوط به زبان|language, linguistic
студент,студентка,студенческий|دانشجو، دانشجوی زن، دانشجویی|student, female student, student-related
спорт,спортсмен,спортивный|ورزش، ورزشکار، ورزشی|sport, athlete, athletic
спать,сон,сонный|خوابیدن، خواب، خواب‌آلود|sleep, dream, sleepy
ехать,приехать,уехать|با وسیله رفتن، رسیدن، از جایی رفتن|go by transport, arrive, leave
идти,войти,выйти|رفتن، وارد شدن، خارج شدن|go, enter, exit
бежать,бег,бегать|دویدن در یک جهت، دو، دویدن به‌طور کلی|run in one direction, a run, run habitually
летать,лететь,полёт|پرواز کردن، در حال پرواز به یک سو بودن، پرواز|fly, fly in one direction, flight
день,дневной,ежедневно|روز، روزانه، هر روز|day, daytime, daily
ночь,ночной,ночевать|شب، شبانه، شب را جایی گذراندن|night, nightly, stay overnight
утро,утренний,утром|صبح، صبحگاهی، در صبح|morning, morning-related, in the morning
вечер,вечерний,вечером|عصر، عصرگاهی، هنگام عصر|evening, evening-related, in the evening
зима,зимний,зимой|زمستان، زمستانی، در زمستان|winter, wintry, in winter
лето,летний,летом|تابستان، تابستانی، در تابستان|summer, summer-related, in summer
весна,весенний,весной|بهار، بهاری، در بهار|spring, spring-related, in spring
осень,осенний,осенью|پاییز، پاییزی، در پاییز|autumn, autumnal, in autumn
музыка,музыкант,музыкальный|موسیقی، موسیقی‌دان، مربوط به موسیقی|music, musician, musical
фильм,фильмы|فیلم، فیلم‌ها|film, films
семья,семейный|خانواده، خانوادگی|family, family-related
мама,мамочка|مامان، مامان‌جان|mum, dear mum
папа,папочка|بابا، باباجان|dad, dear dad
счастье,счастливый,счастливо|خوشبختی، خوشحال، با خوشی|happiness, happy, happily
красота,красивый,красиво|زیبایی، زیبا، به زیبایی|beauty, beautiful, beautifully
помочь,помощь,помощник|کمک کردن، کمک، دستیار|help, assistance, assistant
вопрос,спросить,спрашивать|سؤال، یک بار پرسیدن، در حال پرسیدن|question, ask once, be asking
ответ,ответить,отвечать|پاسخ، یک بار پاسخ دادن، پاسخ دادن مکرر|answer, answer once, answer repeatedly
цена,ценный,оценка|قیمت، ارزشمند، ارزیابی|price, valuable, assessment
учёба,учебник,учебный|تحصیل، کتاب درسی، آموزشی|study, textbook, educational
сахар,сахарный|شکر، شکری|sugar, sugary
яблоко,яблоня|سیب، درخت سیب|apple, apple tree
рыба,рыбак,рыбный|ماهی، ماهیگیر، مربوط به ماهی|fish, fisherman, fish-related
поезд,поездка,ездить|قطار، سفر، با وسیله رفت‌وآمد کردن|train, trip, travel by vehicle
москва,москвич,московский|مسکو، اهل مسکو، مربوط به مسکو|Moscow, Muscovite, Moscow-related
россия,россиянин,российский|روسیه، شهروند روسیه، مربوط به کشور روسیه|Russia, Russian citizen, relating to Russia`
 for(const line of families.split('\n')){
  const [list,fa,en]=line.split('|')
  for(const word of list.split(','))if(!lex.has(key(word)))put(word,list.replaceAll(',',' · '),fa,en,'family')
 }
 for(const line of `доброе утро|доброе + утро|خوب + صبح. утро خنثی است و صفتش به -ое ختم می‌شود.|Good + morning. The adjective matches neuter утро.
добрый день|добрый + день|خوب + روز. چون день مذکر است، می‌گویی добрый.|Good + day. День is masculine.
спокойной ночи|спокойной + ночи|آرزوی شبی آرام. جملهٔ کامل‌تر Желаю спокойной ночи است.|Wish someone a peaceful night. Think of Желаю спокойной ночи.
до свидания|до + свидания|تا + دیدار. تا دیدار بعدی!|Until + meeting. Until we meet again.
с собой|с + собой|با + خود. قهوه را با خودت می‌بری.|With + oneself. Take the coffee with you.
домашнее задание|домашнее + задание|خانگی + تکلیف. تکلیفی که در خانه انجام می‌دهی.|Home + assignment.
рабочий день|рабочий + день|کاری + روز. روز کاری.|Working + day.
скорая помощь|скорая + помощь|فوری + کمک. برای کمک فوری آمبولانس می‌آید.|Rapid + help. An ambulance comes to help.
точка зрения|точка + зрения|نقطه + دید. از کجا به موضوع نگاه می‌کنی؟|Point + of view.
новый год|новый + год|جدید + سال. صفت قبل از اسم می‌آید.|New + year.
ремень безопасности|ремень + безопасности|کمربند + ایمنی. واژهٔ دوم شکل اضافی безопасность است.|Belt + of safety.
стиральная машина|стиральная + машина|مربوط به شستن لباس + دستگاه. ماشین لباس‌شویی.|Laundry + machine.
может быть|может + быть|می‌تواند + باشد. یعنی شاید.|Can + be. Maybe.
очень хорошо|очень + хорошо|خیلی + خوب.|Very + well.`.split('\n')){
 const [w,p,a,b]=line.split('|');put(w,p,a,b,'phrase')
 }
 for(const row of `портфель|porter + feuille|دو بخش فرانسوی به معنی حمل کردن و برگ کاغذ. کیفی را ببین که هر صبح برگه‌ها را تا کلاس می‌برد.|Picture a case carrying sheets of paper.
ранец|Ranzen|از آلمانی آمده. کیف سرباز را تصور کن که بعدتر روی شانهٔ دانش‌آموز نشسته است.|From German. Picture a soldier’s pack on a schoolchild.
рюкзак|Rucksack|این وام‌واژهٔ آلمانی یادآور کیسهٔ وسایل سفر است که روی پشت می‌نشیند.|German loan. Picture a pack on your back.
каникулы|Сириус · Canicula|رد نام تعطیلات به ستارهٔ شباهنگ در صورت فلکی سگ بزرگ می‌رسد. آسمان پرستارهٔ تعطیلات تابستان را تصور کن.|The history of this word leads back to Sirius, the Dog Star.
неделя|не + делать|این واژه زمانی نام روز استراحت، یکشنبه، بود و بعد به کل هفته گفته شد. روی تقویم یک روز را برای هیچ کاری نکردن خالی بگذار.|Once Sunday, a day off. Now a whole week.
понедельник|по + неделя|وقتی неделя به معنی یکشنبه بود، روز پس از آن دوشنبه بود. یک برگ تقویم را ورق بزن.|The day following the old неделя, Sunday.
вторник|второй|از دوشنبه شروع به شمارش کن. سه‌شنبه دومین روز است.|Count from Monday. Tuesday comes second.
среда|середина|وسط ردیف پنج روز کاری را علامت بزن. چهارشنبه وسط است. همین واژه در محیط‌زیست هم معنی محیط می‌دهد.|Wednesday sits in the middle. The word can also mean environment.
четверг|четыре|از دوشنبه چهار خانهٔ تقویم را بشمار تا به پنجشنبه برسی.|Count four days starting on Monday.
пятница|пять|جمعه پنجمین روز از دوشنبه است. پنج انگشتت را باز کن و برای آخر هفته دست تکان بده.|Friday is day five. Wave five fingers at the weekend.`.split('\n'))put(...row.split('|'),'history')
 for(const row of `быстро,быстрый|быстрый поезд · едет быстро|اولی خود قطار را توصیف می‌کند، دومی نحوهٔ حرکتش را. از خودت بپرس چه جور قطاری؟ چطور می‌رود؟|What kind of train? How does it go?
красивый,красиво|красивый голос · красиво поёт|اول صدای زیبا را تصور کن، بعد کسی را که زیبا می‌خواند. صفت کنار اسم است و قید کنار فعل.|A beautiful voice. Singing beautifully.
читать,прочитать|читал · прочитал|یک نشانک وسط کتاب و یک نشانک روی آخرین صفحه بگذار. اولی مشغول خواندن بود، دومی خواندن را تمام کرد.|Bookmark halfway through versus finishing the book.
писать,написать|писала · написала|اول قلم را در حال حرکت ببین، بعد نامهٔ آمادهٔ ارسال را. دومی نتیجه دارد.|A moving pen versus a finished letter.
учить,учиться|учить слова · учиться в школе|کلمه‌ها را روی میز می‌گذاری و یاد می‌گیری. خودت به مدرسه می‌روی و درس می‌خوانی. جای ся را به یاد بسپار.|Learn words versus study at school.
слышать,слушать|слышу · слушаю|صدای خیابان به گوشت می‌رسد، اما به موسیقی با توجه گوش می‌دهی.|Hearing traffic versus listening to music.
видеть,смотреть|вижу · смотрю|از پنجره کوه را می‌بینی. دوربین را برمی‌داری و به کوه نگاه می‌کنی.|Seeing a mountain versus looking at it.
идти,ехать|иду · еду|دو کفش کنار چرخ ماشین بکش. اولی پیاده است، دومی با وسیله.|Shoes versus wheels.
домой,дома|куда? · где?|فلش به سوی خانه یعنی домой، نقطهٔ ثابت داخل خانه یعنی дома.|An arrow home versus a dot at home.
надеть,одеть|надеть пальто · одеть ребёнка|پالتو را می‌پوشی، به بچه لباس می‌پوشانی. بعد از فعل به چیز یا شخص دقت کن.|Put on a coat. Dress a child.
знать,уметь|знаю правило · умею плавать|یکی دانستن قانون است، دیگری بلد بودن شنا. برای مهارت دنبال فعل دوم بگرد.|Knowing a rule versus knowing how to swim.
класть,положить|кладу · положил|حرکت دست به سمت میز را با اولی، کتاب روی میز را با دومی به یاد بیاور.|Putting it down versus having put it down.
спросить,попросить|спросить адрес · попросить воды|علامت سؤال کنار نشانی و لیوان خالی کنار آب. اطلاعات می‌خواهی یا چیزی درخواست می‌کنی؟|Ask a question versus request water.
помнить,вспомнить|помню · вспомнил|اولی عکس روی دیوار ذهن است، دومی لحظه‌ای که عکس گمشده را دوباره پیدا می‌کنی.|Remembering versus suddenly recalling.
утром,вечером|утро · утром |صبح اسم است. برای گفتن اینکه چه وقت بیدار شدی، پایان ом را اضافه کن. همین الگو را با вечер امتحان کن.|Compare morning and in the morning.
сейчас,теперь|сейчас · теперь|اولی را کنار ساعت همین لحظه بگذار. دومی را کنار دو عکس قبل و بعد از تغییر.|This moment versus now that things have changed.`.split('\n')){
  const [words,...fields]=row.split('|')
  for(const w of words.split(','))if(!lex.has(key(w)))put(w,...fields,'memory')
 }
 return {key,lex}
}

function align963(expected,typed){
 const a=Array.from(expected),b=Array.from(typed)
 let left=0,right=0
 while(left<a.length&&a[left]===b[left])left++
 while((a.length-left)*(b.length-left)>512000&&right<a.length-left&&right<b.length-left&&a[a.length-1-right]===b[b.length-1-right])right++
 const pairs=a.slice(0,left).map(c=>[c,c])
 const n=a.length-left-right,m=b.length-left-right
 if(!m||!n||n*m>512000){
  for(let i=0;i<Math.max(n,m);i++)pairs.push([i<n?a[left+i]:'',i<m?b[left+i]:''])
 }else{
  const d=Array.from({length:n+1},()=>new Uint32Array(m+1))
  const swap=(i,j)=>i+1<n&&j+1<m&&a[left+i]===b[left+j+1]&&a[left+i+1]===b[left+j]
  for(let i=n;i>=0;i--)for(let j=m;j>=0;j--){
   d[i][j]=i===n?2*(m-j):j===m?2*(n-i):a[left+i]===b[left+j]?d[i+1][j+1]:
    Math.min(3+d[i+1][j+1],2+d[i][j+1],2+d[i+1][j],swap(i,j)?3+d[i+2][j+2]:Infinity)
  }
  let i=0,j=0
  while(i<n||j<m){
   if(i<n&&j<m&&a[left+i]===b[left+j])pairs.push([a[left+i++],b[left+j++]])
   else if(swap(i,j)&&d[i][j]===3+d[i+2][j+2]){
    pairs.push([a[left+i++],b[left+j++]],[a[left+i++],b[left+j++]])
   }else if(j<m&&d[i][j]===2+d[i][j+1])pairs.push(['',b[left+j++]])
   else if(i<n&&d[i][j]===2+d[i+1][j])pairs.push([a[left+i++],''])
   else pairs.push([a[left+i++],b[left+j++]])
  }
 }
 for(let i=a.length-right;i<a.length;i++)pairs.push([a[i],a[i]])
 return pairs
}
function memory95(x,w,el){
 const t=lbT, e=plE, norm=v=>String(v||'').normalize().toLowerCase().replace(/\u0301/g,'').replace(/[.!?،,؛…]+$/g,'').trim().replace(/\s+/g,' ')
 const labels=[t('معنی','Meaning'),t('یادآوری','Recall'),t('در جمله','Context'),t('دیکتهٔ شنیداری','Dictation')]
 const ru=w.ru,m=dictionary84.meaning(w)||w.m||'',k=norm(ru)
 const lex=`дом|Вот наш _.
квартира|У нас новая _.
университет|Это Московский государственный _.
врач|Моя сестра — _.
парк|Мы идём в _.
улица|Где эта _?
горы|Вдали видны _.
озеро|Рядом большое _.
самолёт|Наш _ уже взлетел.
поезд|Когда отправляется _?
такси|Вызовите _, пожалуйста.
автобус|Вот наш _!
книга|На столе лежит _.
телефон|У меня звонит _.
деньги|Где мои _?
часы|На стене висят _.
хлеб|Купи свежий _.
молоко|Я пью тёплое _.
вода|В стакане холодная _.
чай|Я люблю _ с лимоном.
яблоко|Я ем красное _.
груша|Эта _ сладкая.
борщ|На обед у нас _.
рыба|Сегодня на ужин _.
семья|Это моя _.
подруга|Анна — моя лучшая _.
идти|Мне пора _ домой.
спать|Пора ложиться _.
писать|Я учусь _ по-русски.
работать|Я начинаю _ в девять.
слушать|Я люблю _ музыку.
говорить|Вы умеете _ по-русски?
метро|Я еду на _.
замо́к|На двери висит _.
за́мок|На холме стоит старый _.
рынок|По субботам мы ходим на _.
кофе|Один _, пожалуйста.
с собой|Кофе _, пожалуйста.|36
билет|Где можно купить _?|32
билета|Два _, пожалуйста.|32
из|Я выхожу _ метро.|32
хожу|Я каждый день _ в школу пешком.|26
сколько стоит|_ этот хлеб?|16
доброе утро|_! Как вы спали?|1
спасибо|Большое _ за помощь!|25
пожалуйста|Один кофе, _.|36
магазин|Я иду в _ за фруктами.|35
аэропорт|Мы едем в _.|8
вокзал|Нам нужен Киевский _.|9
машина|Это моя _.|10
москва|_ — столица России.|5
город|Это мой родной _.|5
студент|Я _ первого курса.|2
учиться|Я хочу _ в Москве.|2
читать|Я люблю _ книги.|12
время|У меня есть свободное _.|15
купить|Я хочу _ яблоки.|35
есть|Я хочу _ суп.|22
пить|Я хочу _ воду.|18
идти пешком|До парка лучше _.|26
как дела|Привет! _?|25
спокойной ночи|_! До завтра!|27
домой|Пора идти _.|0
привет|_! Как дела?|25
до свидания|_! До завтра!|25
помощь|Спасибо за _!|3
больница|Где ближайшая _?|3
урок|Скоро начнётся _.|2
школа|Это наша _.|2
учитель|Он _ математики.|2
друг|Это мой лучший _.|40
мама|Моя _ дома.|24
папа|Мой _ работает.|24
сын|Это их _.|24
дочь|Это их _.|24
погода|Какая сегодня _?|4
лес|За домом густой _.|7
гора|Какая высокая _!|6
небо|Посмотри на _!|6
ехать|Нам пора _ на вокзал.|10
гулять|Мы любим _ в парке.|4
бежать|Я могу быстро _.|55
сидеть|Можно здесь _?|4
готовить|Я люблю _ борщ.|22
еда|Здесь вкусная _.|22
суп|Я ем горячий _.|22
завтрак|Что у нас на _?|16
обед|Пора на _.|22
ужин|Что на _?|23
музыка|Мне нравится эта _.|50
гитара|У меня есть _.|50
компьютер|Мой _ работает.|47
работа|Мне нравится моя _.|29
звонить|Можно вам _ вечером?|31
повторить|Вы можете _ вопрос?|2
понимать|Я начинаю _ по-русски.|2
любить|Важно _ свою работу.|52
жить|Я хочу _ в Москве.|5
строить|Они начали _ дом.|44
цена|Какая _ у этого товара?|35
рубль|У меня остался один _.|14
купить билет|Где можно _?|32
на метро|Я еду в центр _.|32
в парк|Мы идём гулять _.|4
на работу|Утром я еду _.|29
врачом|Я хочу стать _.|3`.split('\n').map(l=>l.split('|'))
 let idx=lex.findIndex(a=>norm(a[0])===k)
 if(k==='замок')idx=/قلعه|castle/i.test(m)||ru.includes('а́')?34:/قفل|lock/i.test(m)||ru.includes('о́')?33:-1
 if(k==='есть'&&!/خورد|eat/i.test(m))idx=-1
 let row=lex[idx],scene=Number(row?.[2]??idx)
 const parts=ru.trim().split(/\s+/)
 const blank=parts.reduce((best,p,i)=>p.length>parts[best].length?i:best,0)
 const fill=idx<0&&parts.length>=2
 const phrase=fill?parts.map((v,i)=>i===blank?'_':v).join(' '):row?.[1]?.includes('_')?row[1]:''
 const full=fill?ru:phrase.replace("_",()=>ru)

 const hash=Array.from(k).reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7)
 if(scene<0){
 const cats={food:35,travel:9,transport:11,nature:7,home:1,city:5,health:3,work:29,education:2,family:24,time:15,money:14}
 const more={people:40,math:41,phys:42,eng:43,build:44,elec:45,auto:46,cs:47,hist:48,geo:49,leisure:50,body:51,feelings:52,func:53,gen:53,adj:54,verbs:55,med:3,school:2}
 const cat=window.lbCatOf(w)
 scene=more[cat]??cats[cat]??53
 }
 function art(){
 const images='кошка собака лошадь корова медведь лиса волк заяц белка еж утка птица бабочка пчела мышь слон сыр яйцо масло мед банан апельсин лимон виноград клубника арбуз морковь картофель помидор огурец лук гриб окно дверь стол стул кровать диван лампа зеркало холодильник плита чайник чашка ложка вилка нож тарелка солнце луна звезда облако дождь снег радуга молния река море озеро водопад дерево цветок лист огонь рубашка платье брюки юбка куртка пальто свитер футболка шапка шарф перчатки носки ботинки очки зонт рюкзак самолет корабль велосипед мотоцикл трамвай грузовик лодка мост светофор дорога чемодан паспорт карта ключ письмо фотоаппарат рисовать плавать танцевать петь играть смеяться плакать думать мыть резать открывать прыгать нести шить лететь фотографировать'.split(' ')
 const picture=v=>{const key=wordKey(v);return images.indexOf(({кот:'кошка',пес:'собака',картошка:'картофель',томат:'помидор',воробей:'птица',полететь:'лететь',нарисовать:'рисовать',засмеяться:'смеяться',помыть:'мыть',открыть:'открывать',прыгнуть:'прыгать',сфотографировать:'фотографировать',ложечка:'ложка',снежный:'снег',солнечный:'солнце',дождливый:'дождь'})[key]||key)}
 let tile=picture(k)
 if(tile<0&&idx<0)try{tile=picture(dictionary84.base(k))}catch{}
 if(tile>=0)return '<div class="art95 tile961" role="img" aria-label="'+e(ru)+'" style="background-image:url(ui/tiles961-'+Math.floor(tile/16)+'.jpg);background-position:'+(tile%4*100/3)+'% '+(Math.floor(tile%16/4)*100/3)+'%"></div>'
 let n=scene>=40?4:scene<32?4:scene<36?2:1,src=scene>=40?'pro95':scene<16?'scene950':scene<32?'scene951':scene<36?'gridLR':'cafeLR',i=scene>=40?scene-40:scene<32?scene%16:scene%4
 
 if(scene<0)return '<div class="mu95" style="--h:'+hash%360+'"><span dir="ltr">'+e(ru.slice(0,2).toUpperCase())+'</span></div>'
 return '<div class="art95"><div style="width:'+n*104+'%;aspect-ratio:1;left:-'+(2+(i%n)*104)+'%;top:'+(-35.8-Math.floor(i/n)*171.6)+'%;background-image:url(ui/'+src+'.webp);background-size:'+(scene===36?'cover;background-position:center':'100% 100%')+'"></div>'+(idx<0?'<span class="topic95">'+e(t('فضای موضوعی','Topic'))+' · '+e(ru.slice(0,2).toUpperCase())+'</span>':'')+'</div>'
 }
 const retry=x.i>=x.limit, stats=w.skills95||{}, rev=x.reverse[x.i]
 let mode=rev?(phrase&&stats[1]?.[0]>0&&(!stats[2]||stats[2][0]<=stats[1][0])?2:1):0
 if(!m)mode=3;else if(!rev&&stats[0]?.[0]>=2&&(!stats[3]||stats[3][0]<stats[0][0]/2))mode=3
 let help=false, tried=false,played=false,self=false, answer=mode===0?m:ru
 const btn=(id,label,c='')=>'<button type="button" class="'+c+'" data-do="'+id+'">'+label+'</button>'
 let pending962='',nearReason='',nearTried=false,locked962=false
 function growth962(){
  const logs=x.log95||[],now=!retry&&pending962
  const grades=logs.map(l=>l[1]);if(now)grades.push(now)
  const total=Math.max(1,Math.min(x.limit||x.q.length,x.q.length)),done=Math.min(total,grades.length)
  const solved=grades.filter(g=>g==='know'||g==='soso').length
  const streak=grades.slice().reverse().findIndex(g=>g!=='know'),run=streak<0?grades.length:streak
  const level=Math.min(1,solved/total)
  return '<div class="grow962" aria-live="polite"><span><i style="transform:scale('+(0.72+level*.5)+')">🌱</i> '+t('مرور','Done')+' <bdi>'+done+' / '+total+'</bdi></span><span>✓ '+t('درست','Solved')+' '+solved+'</span><span>✦ '+t('پیاپی','Streak')+' '+run+'</span></div><div class="track95"><i style="width:'+100*done/total+'%"></i></div>'
 }
 el.innerHTML=plTop()+'<div class="wrap95"><div class="m95" translate="no"></div></div>'
 const root=el.querySelector('.m95'),q=s=>root.querySelector(s)
 const head=()=>growth962()+'<div class="cap95"><span>МИРА　/　'+(retry?t('تکرار','Retry'):labels[mode])+'</span><span>'+t('کارت','Card')+' '+(x.i+1)+'</span></div>'

 const wordKey=s=>norm(s).replace(/ё/g,'е').replace(/^[«» .,?!…]+|[«» .,?!…]+$/g,'')
 const bank=memory95.bank96??=new Map()
 let info,phase='ask'
 const labels96={nm:'اسم مذکر',nf:'اسم مؤنث',nn:'اسم خنثی',np:'اسم جمع',n:'اسم',vi:'فعل ناقص',vp:'فعل کامل',a:'صفت',r:'قید',pr:'ضمیر',con:'حرف ربط',part:'ادات',num:'عدد',prep:'حرف اضافه',int:'شبه‌جمله',x:'عبارت',o:'واژه'}
 let lemma961=wordKey(k)
 function table961(tag,f,extra={}){
  const values={0:f.j,1:f.u,2:f.h,6:f.m,7:f.f,...extra}
  const person=['я','ты','он / она','мы','вы','они','он','она','оно','они']
  const rows=(head,first,last,map)=>{
   let cells=''
   for(let i=first;i<last;i++){
    const v=map[i]
    if(v)cells+='<tr><th>'+person[i]+'</th><td>'+e(v)+'</td></tr>'
   }
   return cells?'<table dir="ltr" lang="ru"><caption dir="auto">'+head+'</caption><tbody>'+cells+'</tbody></table>':''
  }
  const imp=tag==='vi',be=lemma961==='быть'
  return '<small>'+t(imp?'فعل ناقص':'فعل کامل',imp?'Imperfective':'Perfective')+' · <bdi>'+e(lemma961)+'</bdi></small>'+
   rows(imp&&!be?t('حال','Present'):t('آینده','Future'),0,6,values)+
   rows(t('گذشته','Past'),6,10,values)+
   (imp&&!be?rows(t('آینده','Future'),0,6,'буду будешь будет будем будете будут'.split(' ').map(v=>v+' '+lemma961)):'')+
   (f.P||f.O?'<small>'+t(f.P?'کامل':'ناقص',f.P?'Perfective':'Imperfective')+' · '+e(f.P||f.O)+'</small>':'')
 }
 function focus96([s,,,target],hide=false){
  const flat=v=>v.toLowerCase().replace(/ё/g,'е').replace(/\u0301/g,'')
  const a=flat(s),b=flat(target),letter=c=>c&&/[а-яё]/i.test(c)
  let i=a.indexOf(b)
  while(i>=0&&(letter(a[i-1])||letter(a[i+b.length])))i=a.indexOf(b,i+1)
  if(i<0||!b)return hide?'':e(s)
  const raw=v=>s.match(/.\u0301?/gu)?.slice(0,v).join('').length||0
  const l=raw(i),r=raw(i+b.length)
  return e(s.slice(0,l))+'<mark>'+(hide?'•••••':e(s.slice(l,r)))+'</mark>'+e(s.slice(r))
 }
 function paint96(){
  if(!info||x!==LBX||!root.isConnected||phase!=='answer')return
  const [tag,f,links,,lines]=info,box=q('.book96')
  if(!box)return
  q('.legacy96')?.remove?.()
  const verb=tag==='vi'||tag==='vp'
  const family=links.filter(([v])=>v!==f.P&&v!==f.O).map(([v,p,g])=>'<span><small>'+e(labels96[p]||'واژه')+'</small><bdi lang="ru">'+e(v)+'</bdi>'+e(g)+'</span>').join('')
  box.innerHTML='<div class="samples961">'+lines.map((l,i)=>'<article><button type="button" data-do="listen96'+i+'" aria-label="'+t('شنیدن مثال ','Play example ')+(i+1)+'">▶</button><div lang="ru" dir="ltr">'+focus96(l)+'</div><div class="fa961" dir="rtl">'+(l[2]===3?'<small>تمرین واژه · </small>':'')+e(l[1])+'</div></article>').join('')+'</div>'+
   (verb?'<details class="verb961"><summary>'+t('صرف فعل','Conjugation')+'</summary><div class="forms961">'+table961(tag,f)+'</div></details>':'')+
   (family?'<details><summary>'+t('واژه‌های مرتبط','Related words')+'</summary><div class="chips96">'+family+'</div></details>':'')+
   (lines.every(l=>focus96(l,true))?'<details class="recall96"><summary>'+t('تمرین جای خالی','Recall')+'</summary>'+lines.map(l=>'<details><summary lang="ru" dir="ltr">'+focus96(l,true)+'</summary><div lang="ru" dir="ltr">'+focus96(l)+'</div>'+e(l[1])+'</details>').join('')+'</details>':'')
  const toggle=verb&&q('.verb961')
  if(toggle)toggle.ontoggle=async()=>{
   if(!toggle.open)return
   try{
    const all=await(memory95.verbs961??=fetch('ui/verbs961.json').then(r=>{if(!r.ok)throw Error();return r.json()}))
    if(x===LBX&&root.isConnected&&all[lemma961])q('.forms961').innerHTML=table961(tag,f,all[lemma961])
   }catch{memory95.verbs961=null}
  }
 }
 async function load96(){
  const id=wordKey(k)
  if(!id||typeof fetch!=='function'||!document.baseURI)return
  const find=async key=>{
   const n=Array.from(key).reduce((v,c)=>v+c.charCodeAt(0),0)%32
   if(!bank.has(n))bank.set(n,fetch('ui/learn96-'+n+'.json').then(r=>{if(!r.ok)throw Error();return r.json()}).catch(()=>{bank.delete(n);return null}))
   const data=await bank.get(n)
   return Array.isArray(data?.[key])?data[key]:null
  }
  info=await find(id)
  if(!info){
   let base=''
   try{base=wordKey(dictionary84.base(id))}catch{}
   if(base&&base!==id){info=await find(base);if(info)lemma961=base}
  }
  paint96()
 }
 load96().catch(()=>{})
 let speechTimer
 function pronounce(delay=0){
  clearTimeout(speechTimer)
  speechTimer=setTimeout(()=>{
   if(x===LBX&&root.isConnected&&root.querySelector('.back95,.ask95 strong')&&!document.hidden)plSay(ru,.85)
  },delay)
 }
 function feedback(state){
  root.dataset.verdict=state
  const lines={
   know:t('✓ درست بود، قبول شد','✓ Correct · accepted'),
   soso:t('✓ درست شد، با کمک یا تلاش دوباره','✓ Correct with help or a retry'),
   again:t('✕ اشتباهه، دوباره امتحان کن','✕ Incorrect · try again'),
   forgot:t('✕ اشتباه بود، قبول نشد','✕ Incorrect · not accepted'),
   near:nearReason,
   nearEnd:t('نزدیک بود، ولی تأیید نشد. پاسخ دقیق رو ببین.','Close, but not accepted. Check the target.'),
   review:t('◉ فقط نمایش پاسخ، خودت ارزیابی کن','◉ Answer revealed · rate yourself')
  }
  q('.verdict951').textContent=lines[state]
  if(state!=='review'&&state!=='near'&&state!=='nearEnd')try{window.SFX?.play(state==='again'?'forgot':state)}catch{}
 }
 const notice='<div class="verdict951" role="status" aria-live="polite"></div>'
 function ask(){phase='ask';
 clearTimeout(speechTimer);delete root.dataset.verdict
 answer=mode===0?m:mode===2&&fill?parts[blank]:ru
 root.innerHTML=head()+notice+'<div class="ask95">'+(mode===3?btn('play','▶　'+t('گوش کن','Listen'),'gold95'):'<strong dir="auto">'+e(mode?m:ru)+'</strong>')+
 (mode===2?'<p dir="ltr">'+e(phrase.replace('_',' _____ '))+'</p>':'')+
 '<small>'+ (mode===0?t('معنی‌اش یادت هست؟','What does it mean?'):mode===2?t('فقط جای خالی رو بنویس','Fill the blank only'):mode===3?t('چه شنیدی؟','What did you hear?'):t('به روسی چی می‌شه؟','How do you say it in Russian?'))+'</small></div>'+
 '<form><input autocomplete="off" spellcheck="false" dir="auto" aria-label="'+labels[mode]+'" placeholder="'+(mode?'По-русски…':labels[0])+'"><div class="tip95" aria-live="polite"></div><div class="learn952" aria-live="polite"></div><button class="gold95">'+t('بررسی پاسخ','Check')+'</button></form><div class="controls95">'+(support952()?btn('hint',t('ریشهٔ واژه','Word origin')):'')+btn('show',t('دیدن پاسخ','Reveal'))+(m?btn('switch',mode===3?t('متنی','Text'):'♫ '+t('دیکته','Dictation')):'')+'</div>'
 if(mode===0)pronounce();q('input').onkeydown=ev=>ev.stopPropagation();q('form').onsubmit=event=>{event.preventDefault();check()}
 q('input').onfocus=()=>setTimeout(()=>q('input')?.scrollIntoView({block:'center'}),280)
 }
 function support952(revealed=false){
  const {lex,key}=memory95.hints??=buildHints952()
  const base=v=>{try{return key(dictionary84.base(v))||key(v)}catch{return key(v)}}
  const goal=key(answer)
  const h=lex.get(key(k))||lex.get(base(k))
  if(!h||!['history','build','family'].includes(h.kind)||key(k).length<7)return ''
  const title={history:t('ریشهٔ تاریخی','Origin'),family:t('هم‌خانواده‌ها','Word family'),build:t('ساخت واژه','Word formation')}
  const line=h.parts.split(/ (\+|·) /).map(v=>{
   if(v==='+'||v==='·')return '<i>'+v+'</i>'
   const hide=!revealed&&mode&&key(v)===goal
   return '<bdi lang="ru">'+(hide?'…':e(v))+'</bdi>'
  }).join('')
  return '<aside class="root952"><strong class="caption952">'+title[h.kind]+'</strong><div class="bits952" dir="ltr">'+line+'</div><div class="note952" dir="'+t('rtl','ltr')+'">'+e(t(h.fa,h.en))+'</div></aside>'
 }

 function judge962(raw){
  const clean=v=>norm(v).normalize('NFKC').replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[\u064B-\u0652\u0670\u0640\u200e\u200f\u2066-\u2069]/g,'').replace(/[\u200c\u200d\u00a0]/g,' ').replace(/[؟!.,،؛…?]+$/g,'').trim().replace(/\s+/g,' ')
  const a=clean(raw),goal=clean(answer)
  if(!a)return 'empty'
  const targets=mode?[goal]:[goal,...goal.split(/\s*[،,؛;\/]\s*/).filter(Boolean)]
  if(targets.includes(a))return 'exact'
  const has=(row,v)=>row.split('|').some(w=>clean(w)===v)
  const either=rows=>rows.split('\n').some(row=>has(row,a)&&targets.some(g=>has(row,g)))
  if(!mode&&/[آ-ی]/.test(goal)){
   if(targets.some(g=>has('دیر کردن|دیر رسیدن|تاخیر کردن|تأخیر کردن',g))&&has('تعلل|تعلل کردن|درنگ کردن|وقت تلف کردن|معطل کردن|کوتاهی کردن|این دست آن دست کردن',a))return 'delay'
   if(either(`نان|نون
خانه|خونه
مادر|مامان|مامانی
پدر|بابا|بابایی
برادر|داداش
خواهر|آبجی
دندان|دندون
باران|بارون
آسمان|آسمون
خیابان|خیابون
مهمان|مهمون
زمستان|زمستون
تابستان|تابستون
تهران|تهرون
آنجا|اونجا|آن جا|اون جا
آنها|اونا|آن ها
آن|اون
اینها|اینا|این ها
هندوانه|هندونه
کودک|بچه
چگونه|چطوری|چجوری
می خواهم|می خوام|میخوام
می روم|میرم|می رم
نمی دانم|نمی دونم|نمیدونم
می دانم|می دونم|میدونم
خواندن|خوندن
ماندن|موندن
آمدن|اومدن
توانستن|تونستن
بیمارستان|بیمارستون
کدام|کدوم
برای|واسه
چه چیزی|چی
بله|آره
متشکرم|مرسی|ممنونم
را|رو`))return 'casual'
   if(either(`پس از|بعد از
قبل از|پیش از
هرگز|هیچ وقت|هیچوقت
لازم|ضروری|واجب
ممکن است|شاید|امکان دارد
نخست|اول|ابتدا|در ابتدا
پایان|آخر|انتها
عدد|شماره
فکر کردن|اندیشیدن|تفکر کردن
صدا|آوا
معمولی|عادی
قوی|نیرومند|قدرتمند
ضعیف|ناتوان
کامل|تمام|کلی
زود|سریع
دیر|دیرهنگام
تأخیر|تاخیر|دیرکرد|تعلل
راه|مسیر|جاده
خیابان|خیابون
دریا|بحر
غروب|شامگاه
صبح|بامداد
نزدیک|کنار
بلیت|بلیط
چشم|دیده
گام|قدم
خوابیدن|خفتن
درست|صحیح
اشتباه|نادرست|غلط
انجام دادن|کردن
تمام شدن|به پایان رسیدن
باز کردن|گشودن
منتظر ماندن|منتظر شدن
بلند شدن|برخاستن
نزدیک شدن|نزدیک آمدن
بیمار|مریض
بیماری|مریضی
به یاد آوردن|یاد آوردن|به خاطر آوردن
از یاد بردن|فراموش کردن
پرواز کردن|پریدن
فرار کردن|گریختن
تلاش کردن|سعی کردن|کوشش کردن
کارمند|کارکن
دانشگاه|دانشکده
تلفن|گوشی|موبایل
کفش|پاپوش
لباس|پوشاک
هواپیما|طیاره
پاییز|خزان
مهربان|خوش قلب
شجاع|دلیر
آرامش|آسایش
کودک|طفل
سرما|سردی
آفتاب|خورشید
قطعاً|حتما|حتماً|قطعا
اتاق|اطاق
بدون|بی
دیر کردن|دیر رسیدن|تأخیر داشتن|تأخیر کردن|تاخیر داشتن|تاخیر کردن|با تاخیر رسیدن
صحبت کردن|گفتگو کردن|گفت و گو کردن|حرف زدن|سخن گفتن|گفتن
نگاه کردن|دیدن|تماشا کردن|نگریستن
شنیدن|گوش دادن|گوش کردن
رفتن|پیاده رفتن|راه رفتن|قدم زدن
تحصیل کردن|درس خواندن|یاد گرفتن|آموختن|یادگیری
درس دادن|آموزش دادن|یاد دادن|تدریس کردن
خواندن|مطالعه کردن
فهمیدن|درک کردن|متوجه شدن
دانستن|بلد بودن
دوست داشتن|علاقه داشتن|عاشق بودن|محبت کردن
خریدن|خرید کردن|تهیه کردن
فروختن|به فروش رساندن
آمدن|رسیدن|وارد شدن
برگشتن|بازگشتن|بازگشت
پرسیدن|سوال کردن|سؤال کردن|پرس و جو کردن
پاسخ دادن|جواب دادن
کار کردن|فعالیت کردن|مشغول بودن
آغاز کردن|شروع کردن
تمام کردن|پایان دادن|به پایان رساندن
زندگی کردن|زیستن|ساکن بودن
صبر کردن|منتظر ماندن|انتظار کشیدن
پیدا کردن|یافتن
فرستادن|ارسال کردن
گرفتن|دریافت کردن
کمک کردن|یاری کردن|کمک رساندن
نشان دادن|نمایش دادن
رانندگی کردن|راندن
نوشیدن|آشامیدن
خوردن|میل کردن
خانه|منزل|مسکن
خودرو|ماشین|اتومبیل
پزشک|دکتر|طبیب
دوست|رفیق|یار
زمان|وقت|هنگام
غذا|خوراک|خوراکی
کار|شغل|حرفه
مسافرت|سفر
آدم|انسان|شخص|فرد
ملاقات|دیدار|قرار
معلم|آموزگار|مدرس
دانش آموز|شاگرد
پول|وجه|پول نقد
قیمت|بها|هزینه
نام|اسم
کتابخانه|کتاب خانه
آدرس|نشانی
سوال|پرسش|سؤال
جواب|پاسخ
درود|سلام
ممنون|سپاسگزارم|متشکرم|ممنونم|سپاس|تشکر
زیبا|قشنگ|خوشگل|خوش رو
خوب|عالی|خوش|نیک
خوشحال|شاد|خوشبخت|خرسند
ناراحت|غمگین|اندوهگین
بزرگ|عظیم|بزرگ جثه
کوچک|کوچولو|ریز
سریع|تند|با سرعت|به سرعت
آرام|آهسته|کند|به آرامی
مشکل|سخت|دشوار
راحت|آسان|ساده
جالب|جذاب|دیدنی
کنجکاو|جستجوگر|پرسشگر
الان|حالا|اکنون|هم اکنون
چگونه|چطور
همیشه|دائما|دائماً|همواره
گاهی|بعضی وقت ها|گاهی اوقات
بسیار|خیلی|زیاد
جدید|نو|تازه
قدیمی|کهن|کهنه
خسته|کوفته|بی حال
بار دیگر|دوباره|مجدد|باز هم`))return 'related'
   if(targets.some(v=>v.replaceAll(' ','')===a.replaceAll(' ','')))return 'space'
   if(targets.some(v=>v!==a&&v.replace(/ (کردن|شدن|زدن|داشتن|دادن|گرفتن|رفتن|بودن|کشیدن|خوردن)$/,'')===a))return 'partial'
  }
  if(mode&&either('автомобиль|машина\nдом|жилище\nврач|доктор\nдруг|приятель\nпривет|здравствуйте\nкрасивый|прекрасный\nговорить|сказать|разговаривать\nвидеть|смотреть\nслушать|слышать\nопоздать|опаздывать|медлить|задержаться\nбыстро|скоро\nспасибо|благодарю\nсейчас|теперь\nесть|кушать\nидти|ходить\nучить|учиться'))return 'related'
  if(mode&&a.replaceAll('ё','е')===goal.replaceAll('ё','е'))return 'typo'
  if(!mode&&/^(?:نه |نا|بی |نمی |نکردن|نبودن|نداشتن)/.test(a)!==/^(?:نه |نا|بی |نمی |نکردن|نبودن|نداشتن)/.test(goal))return 'wrong'
  if(!mode&&targets.some(v=>a===('ن'+v)||v===('ن'+a)||a===v.replace(/ کردن$/,' نکردن')||a===v.replace(/ داشتن$/,' نداشتن')))return 'wrong'
  function close(v){
   if(a.length<3||v.length<4||Math.abs(a.length-v.length)>1||a.length>120)return false
   let i=0
   while(i<a.length&&a[i]===v[i])i++
   if(a.length===v.length)return a.slice(i+1)===v.slice(i+1)||(a[i]===v[i+1]&&a[i+1]===v[i]&&a.slice(i+2)===v.slice(i+2))
   return a.length>v.length?a.slice(i+1)===v.slice(i):v.slice(i+1)===a.slice(i)
  }
  return targets.some(close)?'typo':'wrong'
 }
 function check(){
 if(phase==='answer')return
 const value=norm(q('input').value),result=judge962(value)
 if(result==='empty'||mode===3&&!played){q('.tip95').textContent=mode===3&&!played?t('اول گوش کن','Listen first'):t('پاسخ رو بنویس','Enter an answer');return}
 if(result==='exact')return reveal(tried||help?'soso':'know')
 const near=result!=='wrong'
 if(near&&nearTried)return reveal('forgot',false,true)
 if(!near&&tried)return reveal('forgot')
 if(near){
  nearTried=true
  nearReason=({
   casual:t('نزدیکه، ولی محاوره‌ایه. شکل رسمی رو بنویس.','Close. Try the formal wording.'),
   delay:t('نزدیکه. منظور اینجا به‌موقع نرسیدنه. دقیق‌تر بنویس.','Close. Think of arriving after the expected time.'),
   related:t('معنی نزدیکه، هنوز تأیید نشده. دقیق‌تر بنویس.','Related, but not accepted yet. Try a more precise word.'),
   partial:t('بخشی درسته. عبارت رو کامل کن.','Partly right. Complete the phrase.'),
   space:t('نزدیکه. فاصلهٔ بین کلمه‌ها رو بررسی کن.','Close. Check the spacing.'),
   typo:t('تقریباً درسته. املای کلمه رو اصلاح کن.','Almost. Check the spelling.')
  })[result]
 }
 tried=true;feedback(near?'near':'again');phase='retry';q('.learn952').innerHTML=support952()
 if(!mode){q('.tip95').textContent='';q('input').focus();q('input').select?.();return}
 const aligned=align963(norm(answer),value)
 const extras=aligned.some(([c])=>!c),gaps=aligned.some(([c,v])=>c&&c!==v)
 const mask=aligned.map(([c,v])=>!c?'<i class="extra963"><bdi>'+e(v===' '?'␣':v)+'</bdi><sup>×</sup></i>':c!==v?'<i class="gap963">'+(c===' '?'␣':'')+'</i>':c===' '?'<i class="space963"></i>':'<i>'+e(c)+'</i>').join('')
 const tip=extras?(gaps?t('حرف‌های ×دار رو حذف کن و جاهای خالی رو کامل کن.','Remove × letters and fill the gaps.'):t('فقط حرف‌های ×دار اضافه‌ان. حذفشون کن.','Remove only the letters marked ×.')):t('فقط جاهای خالی رو اصلاح کن.','Correct the gaps.')
 q('.tip95').innerHTML='<div class="letters963" lang="ru" dir="ltr">'+mask+'</div><small>'+tip+'</small>'
 q('input').focus()
 if(q('.learn952').innerHTML)q('.learn952').scrollIntoView?.({block:'nearest'})
 }
 function reveal(grade,shown=false,nearEnd=false){
 pending962=shown?'':grade
 const val=q('input')?.value||''
 root.innerHTML=head()+notice+art()+'<div class="back95">'+
 '<strong dir="ltr">'+e(ru)+'</strong>'+btn('play','▶','sound95')+'<div dir="auto">'+e(m)+'</div>'+
 (phrase&&!info?'<p class="legacy96" dir="ltr">'+e(full)+' '+btn('example','♫','sound95')+'</p>':'')+
 (val&&grade!=='know'?'<small dir="auto">'+t('پاسخ تو ‌','Your answer · ')+'<bdi>'+e(val)+'</bdi>'+'</small>':'')+'</div>'+
 (grade==='forgot'&&!shown||tried?support952(true):'')+
 (grade==='forgot'&&!shown&&!retry?'<div class="result95">'+t('این کارت دوباره مرور می‌شه','This card will return')+'</div>':'')+
 (retry?btn('retry',t('ادامه','Next'),'gold95'):grade==='soso'||grade==='know'||grade==='forgot'&&!shown?btn(grade,t('ادامه','Next'),'gold95'):'<div class="controls95">'+['forgot','soso',...(help?[]:['know'])].map(g=>btn(g,e(plS('lb_'+g)))).join('')+'</div>')
  phase='answer'
  root.insertAdjacentHTML?.('beforeend','<section class="book96" aria-live="polite"></section>')
  paint96()
  feedback(shown?'review':nearEnd?'nearEnd':grade);pronounce(shown?0:365)
 }
 root.onclick=ev=>{
 const b=ev.target.closest('button[data-do]');if(!b||!root.contains(b)||x!==LBX)return
 const action=b.dataset.do
 if(action==='listen960'||action==='listen961'){
  clearTimeout(speechTimer)
  if(info)plSay(info[4][Number(action.slice(-1))][0],.85)
  return
 }
 if(action==='play'||action==='example'){clearTimeout(speechTimer);played=true;plSay(action==='play'?ru:full,.85);return}
 if(action==='switch'){if(tried)help=true;mode=mode===3?(rev?1:0):3;played=false;ask();return}
 if(action==='hint'){help=true;q('.learn952').innerHTML=support952();q('input').focus();return}
 if(action==='show'){self=true;if(tried)help=true;reveal('forgot',true);return}
 if(locked962||phase!=='answer'||!['know','soso','forgot','retry'].includes(action))return
 locked962=true
 if(!retry){
 const counts=[...(stats[mode]||[0,0,0])];const slot=self&&action==='know'?3:['know','soso','forgot'].indexOf(action);counts[slot]=(counts[slot]||0)+1
 w.skills95={...stats,[mode]:counts}
 ;(x.log95??=[]).push([mode,self&&action==='know'?'self':action])
 lbSave()
 }
 x.flipped=true;lbGradeClick(retry?'soso':action)
 }
 ask()
}

import {dict} from './fa93.js'
const prompts='اسمتان چیست؟|چه کمکی از دستم برمی‌آید؟|کی به شما زنگ بزنم؟|جمعه وقت دارید؟|کِی و کجا همدیگر را ببینیم؟|چند بلیت و به چه مقصدی؟|فقط رفت؟|کجا برویم؟|هشتصد روبل می‌شود. چطور پرداخت می‌کنید؟|معمولاً چطور سر کار می‌روید؟|چرا امروز پیاده می‌روید؟|در شهر ما به چه چیزی علاقه دارید؟|دوست دارید کجا بروید؟|چه مشکلی دارید؟|چه موقع می‌توانید بیایید؟|کجایید؟ منتظرتان هستیم.|پس چه پیشنهادی دارید؟|موافق دورکاری هستید؟|پس تکلیف ارتباط با دیگران چه می‌شود؟|چرا به جلسه نیامدید؟|چطور می‌شود در آینده از این مشکل جلوگیری کرد؟|اگر زمان تغییر کند چه؟|با چه کسی زندگی می‌کنید؟|از چه چیزی خوشتان نمی‌آید؟|چهارشنبه برایتان مناسب است؟|چه ساعتی؟|کاپشن چه مشکلی پیدا کرده؟|می‌خواهید چه کار کنید؟|بهترین راه برای رفتن به مرکز شهر چیست؟|کجا باید خط عوض کنم؟|چرا سر کلاس نبودید؟|چه زمانی برای ملاقات مناسب است؟|برای بازگشایی سالن چه چیزهایی لازم است؟|چطور پیدایشان می‌کنید؟|چرا کار هنوز آماده نیست؟|کی نتیجه را تحویل می‌دهید؟|چه چیزی در این شغل برایتان جذاب است؟|چه ساعت کاری برایتان مناسب است؟|چطور نتیجه‌گیری‌های کمیسیون را بررسی می‌کنید؟|همین کافی است؟|چه پیشنهادی می‌دهید؟'.split('|')
function install(dict,prompts,align963){
 document.addEventListener('click',ev=>{
  const button=ev.target.closest?.('[data-view963]'),vault=button?.closest('.vault963')
  if(!vault)return
  const filter=button.getAttribute('aria-pressed')==='true'?'all':button.dataset.view963
  vault.querySelectorAll('[data-view963]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.view963===filter)))
  let visible=0
  vault.querySelectorAll('.row963').forEach(row=>{
   row.hidden=filter==='today'?row.dataset.today!=='1':filter==='later'?row.dataset.ready==='1':filter==='ready'?row.dataset.ready!=='1':false
   if(!row.hidden)visible++
  })
  const msg=vault.querySelector('.none963')
  if(msg)msg.hidden=visible!==0
 })
 const t=(fa,en,ru)=>window.M63?.t?.(fa,en,ru)||en
 const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const clean=x=>String(x||'').replace(/<[^>]*>|\u0301/g,'').replace(/\s+/g,' ').trim()
 const norm=x=>clean(x).toLowerCase().replaceAll('ё','е')
 const key=x=>norm(x).replace(/[.!?…»«]+/g,'').trim()
 const translations=new Map(Object.entries(dict).map(([k,v])=>[key(k),v]))
 const fa=()=>typeof lang!=='undefined'?lang==='fa':t('fa','en','ru')==='fa'
 function meaning(text,lid){
  if(!text)return ''
  const k=key(text)
  if(fa()&&translations.has(k))return translations.get(k)
  const known=window.trans90?.[text]
  if(known)return known[fa()?0:1]
  try{
   const sp=window.PACK?.spec(lid)
   for(const e of [...(sp?.card?.ex||[]),...(sp?.sents||[]),...(sp?.words||[])]){
    if(key(e.ru)!==k)continue
    const s=e.tr||e.gl||e.m
    if(typeof s==='string')return s.split('|')[fa()?1:0]||s.split('|')[0]
    if(s)return s[fa()?'fa':'en']||s.en||''
   }
  }catch{}
  return ''
 }
 function tr(text,lid){
  const m=meaning(text,lid)
  return m?'<details class="tr93"><summary>'+t('ترجمه','Translation','Перевод')+'</summary><div dir="auto">'+esc(m)+'</div></details>':''
 }
 function feedback(q,fb){
  const a=fb.show||q.show
  for(const s of [q.example77,q.full,q.line87,q.html?.split('px-s ru">')[1]?.split('</p>')[0],q.say,q.w,a]){
   if(!s)continue
   const r=tr(clean(s).replace(/_+|＿|…/,()=>a),q.les)
   if(r)return r
  }
  return ''
 }
 const hour=3600000
 function balance(now=Date.now()){
  let events={},ends=[]
  try{events=JSON.parse(localStorage.getItem('miraLife93')||'{}')||{}}catch{}
  for(const time of Object.values(events).filter(Number.isFinite).sort((a,b)=>a-b)){
   ends=ends.filter(x=>x>time)
   if(ends.length<12)ends.push((ends.at(-1)||time)+hour)
  }
  ends=ends.filter(x=>x>now)
  return {events,remaining:12-ends.length,next:ends[0]||0}
 }
 function label(){
  const {remaining,next}=balance(),s=Math.max(0,Math.ceil((next-Date.now())/1000))
  return '♥ '+remaining+' / 12'+(next?'　+1 '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0'):'')
 }
 const hearts=()=>'<div dir="ltr" class="lives87 life93">'+label()+'</div>'
 function refresh(){
  const badges=document.querySelectorAll('.life93')
  if(!badges.length)return
  const s=label()
  for(const b of badges)if(b.textContent!==s)b.textContent=s
 }
 function can(){
  if(balance().remaining)return true
  const host=document.querySelector('dialog[open]')||document.body
  document.getElementById('empty93')?.remove()
  const el=document.createElement('div');el.id='empty93';el.setAttribute('role','alert')
  el.textContent=t('جان نداری. زمان تا جان بعدی','Next heart in','Следующее сердце через')+' '+label().split('+1 ').pop()
  host.append(el);setTimeout(()=>el.remove(),4000)
  return false
 }
 function spend(){
  if(!can())return false
  let {events,remaining}=balance()
  if(remaining===12)events={}
  events[crypto.randomUUID()]=Date.now()
  localStorage.setItem('miraLife93',JSON.stringify(events));refresh()
  return true
 }
 setInterval(refresh,1000)
 function diff(a,b,blank=false){
  return align963(norm(a),norm(b)).map(([x,y])=>x===y?'<b>'+esc(x)+'</b>' :blank&&!x?'<em class="extra963">'+esc(y===' '?'␣':y)+'<sup>×</sup></em>':'<em>'+(blank?(x?'_':'×'):esc(!x?'+'+y:!y?x+'·':x))+'</em>').join('')
 }
 function mask(a,b){
  return '<span class="fix93">'+t('از اول بنویس. جای خالی را درست کن و × را حذف کن.','Retype from the start. Fill gaps and remove ×.','Напишите заново. Заполните пропуски и уберите ×.')+'<span dir="ltr">'+diff(a,b,true)+'</span></span>'
 }
 function run(d,n,done,line,roles,tone,lang){
  const [name,...rows]=roles[n]?.split('|')||['МИРА']
  const extra=[
   ['Откуда вы?','Я из Ирана.','اهل کجا هستید؟','من اهل ایرانم.','I’m from Iran.'],
   ['Вам показать дорогу?','Да, пожалуйста.','راه را نشانتان بدهم؟','بله، لطفاً.','Yes, please.'],
   ['Вам удобно утром?','Лучше после обеда.','صبح برایتان مناسب است؟','بعد از ناهار بهتر است.','After lunch is better.']
  ]
  const base=roles.slice(0,n).reduce((a,r)=>a+(r.split('|').length-1)/3,0)
  let pairs=[]
  for(let j=0;j<rows.length;j+=3)pairs.push([rows[j],rows[j+1],prompts[base+j/3],...(window.trans90[rows[j+1]]||[])])
  if(pairs.length===1)pairs.push(extra[n])
  if(line){
   const words=line.split(/\s+/),mid=Math.ceil(words.length/2),m=meaning(line,d.dataset.lesson)
   pairs=[['',words.slice(0,mid).join(' ')],['',words.slice(mid).join(' ')],['',line,'',m,m]]
  }
  const plan=[pairs[0],pairs[1],pairs[2]||pairs[0],pairs.at(-1)]
  d.querySelector(':scope > progress')?.remove()
  const box=document.createElement('section');box.className='studio93';d.append(box)
  let index=0,rec,paid=false,passed=false
  function stop(){
   if(rec){rec.onend=rec.onerror=rec.onresult=null;try{rec.abort()}catch{}rec=null}
   window.speechSynthesis?.cancel()
  }
  d.addEventListener('close',stop,{once:true})
  const get=s=>box.querySelector(s)
  const words=s=>norm(s).match(/[а-яa-z0-9]+/g)?.map(w=>({'1':'один','2':'два','3':'три','5':'пять','10':'десять'}[w]||w))||[]
  function turn(){
   stop()
   const [prompt,target,pfa,mfa,men]=plan[index],m=lang==='fa'?mfa:men
   const hidden=!!m&&!paid&&(index===3||index===2&&pairs.length===2)
   const instruction=hidden?t('به روسی جواب بده','Answer in Russian','Ответьте по-русски'):t('این متن روسی را بلند بخوان','Read this aloud','Прочитайте вслух')
   const play=(id,v)=>'<button type="button" data-'+id+'>'+v+'</button>'
   box.innerHTML='<header><b dir="ltr">'+esc(line?'МИРА':name)+'</b><strong dir="ltr">'+(index+1)+' / 4</strong></header><div class="steps93">'+plan.map((_,j)=>'<i class="'+(j<index?'past':j===index?'here':'')+'"></i>').join('')+'</div>'+
    (prompt?'<div class="other93"><small>'+t('طرف مقابل','Partner','Собеседник')+'</small><div dir="ltr" lang="ru">'+esc(prompt)+'</div>'+(lang==='fa'?'<div>'+esc(pfa)+'</div>':'')+play('hear','▷ '+t('شنیدن سؤال','Listen','Слушать'))+'</div>':'')+
    '<div class="say93"><small>'+instruction+'</small><strong dir="auto" lang="'+(hidden?lang:'ru')+'">'+esc(hidden?m:target)+'</strong>'+
    (hidden?play('reveal',t('نمایش متن روسی · هزینه ۱ ♥','Show Russian · 1 ♥','Показать текст · 1 ♥')):'<div dir="auto">'+esc(m)+'</div>'+play('play','▷ '+t('نمونه','Model','Образец'))+play('slow','▷ 0.75×'))+
    '</div><div class="actions93">'+play('mic','● '+t('شروع صحبت','Speak','Говорить'))+play('alt',t('پاسخ تایپی','Type instead','Написать'))+'</div><form hidden><input type="text" lang="ru" dir="ltr" autocomplete="off" spellcheck="false" required maxlength="250"><button>'+t('بررسی','Check','Проверить')+'</button></form><output aria-live="polite"></output><footer>'+t('بعد از پاسخ درست، دکمهٔ ادامه را بزن.','When correct, tap Continue.','После верного ответа нажмите «Далее».')+'</footer>'+play('next',index===3?t('پایان تمرین','Finish','Готово'):t('ادامه','Continue','Далее'))
   const next=get('[data-next]'),mic=get('[data-mic]'),out=get('output'),form=get('form')
   next.hidden=true
   function listen(text,rate){
    if(rec)return
    if(!window.speechSynthesis){out.textContent=t('پخش صدا در دسترس نیست','Audio unavailable','Нет звука');return}
    stop();const u=new SpeechSynthesisUtterance(text);u.lang='ru-RU';u.rate=rate;speechSynthesis.speak(u)
   }
   if(prompt)get('[data-hear]').onclick=()=>listen(prompt,.95)
   if(hidden)get('[data-reveal]').onclick=()=>{if(!passed&&!paid&&spend()){paid=true;turn()}}
   else{
    get('[data-play]').onclick=()=>listen(target,.92)
    get('[data-slow]').onclick=()=>listen(target,.75)
   }
   const expected=words(target)
   function check(value,typed){
    if(passed||!paid&&!can())return
    const got=words(value)
    if(!got.length)return fail()
    const result=align963(expected,got)
    passed=result.every(([a,b])=>a===b)
    if(!passed){if(!balance().remaining){can();return}spend()}
    tone(passed?5:6)
    out.innerHTML='<small>'+ (typed?t('نوشتهٔ تو','Your answer','Ваш ответ'):t('برداشت میکروفون · مقایسهٔ متن، نه سنجش دقیق صدا','Recognized words · text comparison only','Распознанная речь · сравнение текста'))+'</small><div dir="ltr" lang="ru">'+result.map(([a,b])=>a===b?'<b>✓ '+esc(b)+'</b>':'<em>× '+esc(b||'＿')+'</em>').join(' ')+'</div>'+
     (!passed&&!hidden?(typed?mask(target,value):'<small>'+t('حروف هدف · نقطه یعنی حرف جاافتاده، + یعنی اضافه','Target · missing · or extra +','Цель · пропуск · или лишнее +')+'</small><div dir="ltr">'+diff(expected.join(' '),got.join(' '))+'</div>'):'')+
     (passed&&hidden?'<strong dir="ltr">'+esc(target)+'</strong>':'')
    get('footer').textContent=passed?t('درست بود!','Correct!','Верно!'):t('با نمونه فرق داشت. دوباره امتحان کن.','Different from the model. Try again.','Есть отличия. Попробуйте ещё раз.')
    if(passed){
     next.hidden=false;get('.actions93').hidden=form.hidden=true;get('[data-reveal]')?.remove()
    }else if(typed){form.reset();form.querySelector('input').focus()}
    ;(passed?next:out).scrollIntoView({block:'nearest'})
   }
   function fail(){
    stop();mic.disabled=false;box.classList.remove('live')
    out.textContent=t('صدا دریافت نشد. دوباره بگو یا تایپ کن. جانی کم نشد.','No speech received. Retry or type. No heart lost.','Нет речи. Повторите или напишите. Сердце сохранено.')
   }
   mic.onclick=()=>{
    if(passed||!paid&&!can())return
    stop();form.hidden=true
    try{
     rec=new (window.SpeechRecognition||window.webkitSpeechRecognition)()
     rec.lang='ru-RU';rec.maxAlternatives=3
     rec.onresult=e=>{
      const choices=Array.from(e.results[0],x=>x.transcript)
      stop();mic.disabled=false;box.classList.remove('live')
      check(choices.find(x=>words(x).join(' ')===expected.join(' '))||choices[0],false)
     }
     rec.onerror=rec.onend=fail
     mic.disabled=true;box.classList.add('live')
     out.textContent=t('دارم گوش می‌دهم…','Listening…','Слушаю…');rec.start()
    }catch{fail()}
   }
   get('[data-alt]').onclick=()=>{stop();mic.disabled=false;box.classList.remove('live');form.hidden=false;form.querySelector('input').focus()}
   form.onsubmit=e=>{e.preventDefault();check(form.querySelector('input').value,true)}
   next.onclick=()=>{if(!passed)return;paid=passed=false;index++;stop();if(index<4)turn();else{box.remove();done()}}
   box.scrollIntoView({block:'nearest'})
  }
  turn()
 }
 window.X93={tr,feedback,run,mask,spend,can,hearts,balance}
}
function _plSecLB(list,due,n){
 const e=plE,t=lbT,now=Date.now(),mid=lbDayStart(0),tomorrow=lbDayStart(1)
 const fa=t(true,false),num=v=>v.toLocaleString(fa?'fa-IR':'en-US')
 const today=w=>w.last>=mid&&w.last<tomorrow
 const done=list.filter(today).length,waiting=n-due.length,count=Math.min(LB_SESSION,due.length)
 const picture=`<svg class="case963" viewBox="0 0 220 192" aria-hidden="true">
 <defs>
 <linearGradient id="top963" x2="0.9" y2="1"><stop stop-color="#b9fff4"/><stop offset="1" stop-color="#009e99"/></linearGradient>
 <linearGradient id="side963" x2=".95" y2=".6"><stop stop-color="#24b6a8"/><stop offset="1" stop-color="#085367"/></linearGradient>
 <linearGradient id="face963" x2=".2" y2="1"><stop stop-color="#39e2c5"/><stop offset=".55" stop-color="#159e98"/><stop offset="1" stop-color="#0a697c"/></linearGradient>
 <linearGradient id="foil963" x2=".7" y2="1"><stop stop-color="#fff5c3"/><stop offset=".48" stop-color="#ffd275"/><stop offset="1" stop-color="#dd872f"/></linearGradient>
 </defs>
 <ellipse cx="113" cy="169" rx="76" ry="12" fill="#04192c" opacity=".44"/>
 <g stroke="#79e4db" fill="none" opacity=".3"><ellipse transform="rotate(-23 110 93)" cx="110" cy="93" rx="113" ry="45"/><circle cx="109" cy="94" r="85" stroke-dasharray="2 6"/></g>
 <path d="M37 78L141 58 188 85 81 110Z" fill="#08354b" stroke="#88ffe4" stroke-width="4"/>
 <g class="float963">
 <rect x="57" y="29" width="93" height="96" rx="10" transform="rotate(-20 103 77)" fill="#65c6ff" stroke="#bce6ff" stroke-width="2"/>
 <rect x="77" y="17" width="90" height="107" rx="10" transform="rotate(10 122 70)" fill="url(#foil963)" stroke="#ffedac" stroke-width="2"/>
 <g transform="rotate(-7 113 84)"><rect x="63" y="37" width="100" height="99" rx="12" fill="#e1ae6e"/><rect x="63" y="33" width="100" height="99" rx="12" fill="#fff6de" stroke="white" stroke-width="2"/>
 <text x="113" y="77" text-anchor="middle" fill="#173349" font-size="35" font-family="Georgia,serif" font-weight="bold">Я</text>
 <path d="M87 87H139M96 95H130" stroke="#ddba78" stroke-width="4" stroke-linecap="round"/></g></g>
 <path d="M36 78L82 107 83 178 44 153Q38 149 38 143Z" fill="url(#side963)" stroke="#25b6ac" stroke-width="2"/>
 <path d="M81 107L189 84 187 146Q187 154 179 156L90 178Q81 180 81 171Z" fill="url(#face963)" stroke="#4fe3c7" stroke-width="1.5"/>
 <path d="M37 79L81 107 188 85" stroke="url(#top963)" stroke-width="6" stroke-linecap="round" fill="none"/>
 <path d="M88 115L181 95 179 145Q179 150 173 151L89 170Z" stroke="#a8f4dc" stroke-opacity=".42" fill="none"/>
 <path d="M137 111L143 122 156 122 147 133 149 146 136 141 123 150 126 135 116 127 130 123Z" fill="#075860"/>
 <path d="M137 108L143 119 156 119 147 130 149 143 136 138 123 147 126 132 116 124 130 120Z" fill="url(#foil963)" stroke="#ffe292"/>
 <path fill="#ffe59e" d="M30 31l3 10 10 3-10 3-3 10-3-10-10-3 10-3zM191 40l3 9 9 3-9 3-3 9-3-9-9-3 9-3zM52 11l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>
 </svg>`
 const stats=[['all',n,t('کل واژه‌ها','All words')],['today',done,t('مرور امروز','Reviewed today')],['later',waiting,t('در انتظار','Waiting')]]
 const upcoming=list.find(w=>w.due>now)
 const next=upcoming&&upcoming.due<8640000000000000?new Date(upcoming.due).toLocaleDateString(fa?'fa-IR':'en-GB',{month:'short',day:'numeric'}):''
 const bank=e(plS('lb_bankOpenBtn'))
 const start=count?'<button type="button" class="start963" data-plh="lbgo"><span class="play963">▶</span>'+e(plS('lb_startBtn'))+'<small>'+num(count)+' '+t('واژه','words')+'</small></button>':'<button type="button" class="start963" data-plh="lbbank">＋ '+bank+'</button>'
 const heading='<div class="top963"><h2>'+e(plS('lb_nav'))+lbSubTag()+'</h2>'+(count?'<button type="button" data-plh="lbbank">＋ '+bank+'</button>':'')+'</div>'
 const hero='<div class="hero963">'+heading+'<div class="scene963">'+picture+'<div>'+(count?'<strong>'+num(due.length)+'</strong><p>'+t('واژه آمادهٔ مرور','words ready to review')+'</p>':'<b>'+(n?t('مرورت کامله!','All caught up!'):t('اولین واژه‌ات رو اضافه کن','Add your first word'))+'</b><p>'+(next?t('مرور بعدی · ','Next review · ')+e(next):t('از بانک واژه‌ها شروع کن','Start with the word bank'))+'</p>')+'</div></div>'+start+
 '<div class="stats963">'+stats.map(([id,v,label])=>'<button type="button" data-view963="'+id+'" aria-pressed="'+(id==='all')+'"><b>'+num(v)+'</b><span>'+label+'</span></button>').join('')+'</div></div>'
 const rows=list.map(w=>{
  const ready=w.due<=now
  const days=Math.max(1,Math.round((new Date(w.due).setHours(0,0,0,0)-mid)/86400000))
  const status=ready?t('آماده','Ready'):days===1?t('فردا','Tomorrow'):num(days)+t(' روز دیگر',' days')
  return '<div class="row963" data-today="'+(+today(w))+'" data-ready="'+(+ready)+'"><div><b dir="ltr" lang="ru" translate="no">'+e(w.ru)+'</b><span dir="auto" translate="no">'+e(dictionary84.meaning(w)||w.m||'—')+'</span></div><small>'+status+'</small><button type="button" data-plh="lbdel" data-id="'+e(String(w.id))+'" aria-label="'+t('حذف ','Remove ')+e(w.ru)+'"><svg width="17" height="19" viewBox="0 0 20 22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M2 5h16M7 5V2h6v3M4 5l1 14h10l1-14M8 9v6m4-6v6"/></svg></button></div>'
 }).join('')
 return '<section class="vault963" dir="'+t('rtl','ltr')+'">'+hero+(n?'<div class="list963"><div class="label963"><b>'+e(plS('lb_listT'))+'</b><button type="button" data-view963="ready" aria-pressed="false">'+t('آمادهٔ مرور','Ready')+' · '+num(due.length)+'</button></div><p class="none963" role="status" hidden>'+t('در این بخش واژه‌ای نیست.','No words here yet.')+'</p>'+rows+'</div>':'')+'</section>'
}
export function study93(html){
 const dashboard=html.indexOf('function _plSecLB(list,due,n){')
 const stop=html.indexOf("let LBQ=",dashboard)
 if(dashboard>=0&&stop>dashboard)html=html.slice(0,dashboard)+_plSecLB.toString()+'\n'+html.slice(stop)
 const begin=html.indexOf("function lbRenderPlx(){if(!LBX)return;")
 const end=html.indexOf("function lbFlip(){",begin)
 const grad="(LB.retired??={})[id]=Date.now();delete LB.w[id]"
 if(begin>=0&&end>begin&&html.includes(grad)){
 const render=align963.toString()+'\n'+buildHints952.toString()+'\n'+memory95.toString()+'\nfunction lbRenderPlx(){if(!LBX)return;if(LBX.i>=LBX.q.length)return lbRenderSummary();const w=lbCard();if(!w){LBX.i++;return lbRenderPlx()}const el=$("plin");if(!el)return;try{return memory95(LBX,w,el)}catch(error){console.warn(error);return old95()}}\n'
 html=html.slice(0,begin)+render+html.slice(begin).replace("function lbRenderPlx()","function old95()")
 html=html.replace('M63.win(new Set(LBX.q).size,','if(!LBX.log95)M63.win(new Set(LBX.q).size,').replace('window.SFX&&SFX.play(g)','!document.querySelector(".m95")&&window.SFX&&SFX.play(g)').replace(grad,"w.gap95=Math.min(90,Math.max(14,(w.gap95||7)*2));w.due=lbDayStart(w.gap95);w.checks=[w.due]")
 .replace("w.known84=g==='know'","if(g!=='know')w.gap95=0;w.known84=g==='know'")
 .replace("plE(M6.label('policy'))",'plE(lbT("مرور دوطرفه · کارت‌ها پس از تسلط حفظ می‌شن","Two-way review · mastered cards stay saved"))')
 .replace('clearTimeout(window.__lbT);LBX=null}', `if(el&&LBX.log95){
 const logs=LBX.log95,labels=[lbT('معنی','Meaning'),lbT('یادآوری','Recall'),lbT('جمله','Context'),lbT('دیکته','Dictation')]
 el.querySelector('.pl-act')?.insertAdjacentHTML('beforebegin','<b>'+lbT('مستقل از کل تلاش‌ها','Independent / attempts')+'</b><div class="report95">'+labels.map((l,i)=>{const a=logs.filter(v=>v[0]===i);return a.length?'<span>'+l+' <b dir="ltr">'+a.filter(v=>v[1]==='know').length+' / '+a.length+'</b></span>':''}).join('')+'</div>')
 }clearTimeout(window.__lbT);LBX=null}`)
 }

 const patch=(a,b)=>{if(!html.includes(a))throw Error('Missing 9.3 hook '+a);html=html.replace(a,()=>b)}
 const tag='<script id="app-changelog">'
 patch(tag,'<link rel="stylesheet" href="ui/study93.css"><script>('+install+')('+JSON.stringify(dict)+','+JSON.stringify(prompts)+','+align963.toString()+')</script>'+tag)
 patch('STY.kb=STY.coarse','STY.kb=false')
 html=html.replaceAll('inputmode="none"','inputmode="text"').replace("${PL.kb?plKbHTML():''}","")
 patch('<span class="nh-nm">МИРА</span>','<span class="nh-nm">МИРА<small class="version93">9.6.3</small></span>${X93.hearts()}')
 patch("if(!item||s.fb)return null;const q=item.q;","if(!item||s.fb||!X93.can())return null;const q=item.q;")
 patch("h+='</div>';if(!fb.ok)h+=lbOffer(q)","h+=X93.feedback(q,fb)+'</div>';if(!fb.ok)h+=lbOffer(q)")
 patch("'<mark>'+form+'</mark>'))+'</div>'","'<mark>'+form+'</mark>'))+X93.tr(ex[side])+'</div>'")
 patch("if(!ok&&!g.bad)h+=C87.card","h+=X93.feedback(q,g);if(!ok&&!g.bad)h+=C87.card")
 patch('if(st.g)return;const g=grade(q,st);',`if(st.g||!X93.can())return;const g=grade(q,st);
 if(!g.ok){
  X93.spend()
  const el=document.getElementById('pxin')
  if(q.mode==='typed'&&el&&!st.retry93){
   st.retry93=true;el.insertAdjacentHTML('beforebegin',X93.mask(g.show||q.show,g.user||el.value));st.val=el.value='';el.focus();return
  }
 }`)
 patch('function wdAnswer(k){','function wdAnswer(k){if(!X93.can())return;')
 patch('if(!ok){const alt=WDQ.find','if(!ok){X93.spend();const alt=WDQ.find')
 patch('if(z.sel!=null)return;z.sel=i;const ok=i==q.ok?1:0;','if(z.sel!=null||!X93.can())return;z.sel=i;const ok=i==q.ok?1:0;if(!ok)X93.spend();')
 patch('if(!ok){const row=GM.find','if(!X93.can())return;if(!ok){X93.spend();const row=GM.find')
 patch('const ok=exact||close;if(ok)STY.score++;',`if(!X93.can())return;const ok=exact;if(!ok){
 X93.spend();if(!i.dataset.retry93){i.dataset.retry93='1';i.insertAdjacentHTML('beforebegin',X93.mask(cands[0],val));i.value='';i.focus();return}
 }if(ok)STY.score++;`)
 html=html.replaceAll('if(bx.dataset.d)return;bx.dataset.d=1;const k=+b.dataset.k', 'if(bx.dataset.d||!X93.can())return;if(+b.dataset.k!==0)X93.spend();bx.dataset.d=1;const k=+b.dataset.k')
 patch('if(r.dataset.d)return;r.dataset.d=1;const ok=n(v)==n(a);',`if(r.dataset.d||!v.trim()||!X93.can())return;const ok=n(v)==n(a);
 if(!ok){X93.spend();if(!r.dataset.retry93){r.dataset.retry93='1';r.innerHTML=X93.mask(a,v);$("w"+i).value='';$("w"+i).focus();return}}
 r.dataset.d=1;`)
 patch("if(box.dataset.d)return;box.dataset.d=1;const ok=a.dataset.ok=='1';","if(box.dataset.d||!X93.can())return;box.dataset.d=1;const ok=a.dataset.ok=='1';if(!ok)X93.spend();")
 patch('EQ.typed=inp.value;EQ.res=ok;ecGrade(c,ok);',`if(!X93.can())return;if(!ok){
 X93.spend();if(!inp.dataset.retry93){inp.dataset.retry93='1';inp.insertAdjacentHTML('beforebegin',X93.mask(c[3][0],inp.value));inp.value='';inp.focus();return}}
 EQ.typed=inp.value;EQ.res=ok;ecGrade(c,ok);`)
 return html
}