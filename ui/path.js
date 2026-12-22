// Fields: concept, Russian label, EN/FA cue, two contrasting examples with the tested span in brackets.
const grammar=`
walk|идти · ходить|On foot, use идти for a trip in progress and ходить for a habit. Both are НСВ.|برای حرکت پیاده در یک جهت از идти و برای رفت‌وآمد همیشگی از ходить استفاده کن. هر دو НСВ هستند.|Сейчас я [иду] домой.|I am walking home now.|الان دارم پیاده به خانه می‌روم.|Я часто [хожу] пешком.|I often walk.|اغلب پیاده می‌روم.
ride|ехать · ездить|Use ехать for a ride in progress and ездить for regular trips by transport.|برای حرکت فعلی با وسیله ехать و برای سفرهای تکراری ездить به کار می‌رود. هر دو НСВ هستند.|Я [еду] на метро.|I am on the metro now.|الان با مترو در راهم.|Я [езжу] туда каждый день.|I ride there every day.|هر روز با وسیله به آنجا می‌روم.
read|читать · прочитать|НСВ focuses on the activity. СВ presents it as a completed whole.|НСВ روی روند کار تمرکز دارد. СВ کار را به‌صورت یک کل با نتیجه نشان می‌دهد. در گذشته هر دو ممکن‌اند.|Я [читал] книгу весь вечер.|I was reading all evening.|تمام عصر مشغول خواندن کتاب بودم.|Я [прочитал] книгу до конца.|I finished the book.|کتاب را تا آخر خواندم.
write|писать · написать|A repeated action takes НСВ. A single achieved result takes СВ here.|برای کار تکراری از НСВ و اینجا برای یک نتیجهٔ مشخص از СВ استفاده کن.|Она часто [писала] письма.|She often wrote letters.|او اغلب نامه می‌نوشت.|Она уже [написала] ответ.|She has already written a reply.|او جواب را نوشته و تمام کرده است.
future|буду делать · сделаю|Future НСВ uses буду plus the infinitive. Future СВ is one conjugated verb.|آیندهٔ НСВ با буду و مصدر ساخته می‌شود. در СВ خود فعل صرف می‌شود و معنی آینده دارد.|Вечером я [буду делать] уроки.|I will be doing homework tonight.|عصر مشغول انجام تکالیف خواهم بود.|Я [сделаю] всё к пяти.|I will get everything done by five.|تا ساعت پنج همه‌چیز را تمام می‌کنم.
69|из нового дома|After из and у, masculine and neuter adjectives take -ого or -его.|بعد از из و у صفت مذکر و خنثی در حالت اضافی پایان ого یا его می‌گیرد.|Я вышел из [нового] дома.|I left the new building.|از ساختمان جدید بیرون آمدم.|Это [новый] дом.|This is a new building.|این ساختمان جدید است.
70|у старой школы|Compare feminine -ой after у with -ую for a destination.|برای اسم مؤنث بعد از у صفت به ой و برای مقصد بعد از в به ую ختم می‌شود.|Мы у [старой] школы.|We are by the old school.|کنار مدرسهٔ قدیمی هستیم.|Мы идём в [старую] школу.|We are going to the old school.|به مدرسهٔ قدیمی می‌رویم.
71|к новому врачу|К takes the dative. Compare masculine -ому and feminine -ой.|بعد از к حالت داتیو می‌آید. پایان صفت مذکر ому و مؤنث ой است.|Я иду к [новому] врачу.|I am going to the new doctor.|پیش پزشک جدید می‌روم.|Я иду к [новой] соседке.|I am going to my new neighbour.|پیش همسایهٔ جدیدم می‌روم.
72|с близким другом|With с meaning together with, use the instrumental.|وقتی с یعنی همراهِ، از حالت ابزاری استفاده کن. برای مذکر им و برای مؤنث اینجا ей می‌آید.|Я еду с [близким] другом.|I am travelling with a close friend.|با یک دوست صمیمی سفر می‌کنم.|Я еду с [хорошей] подругой.|I am travelling with a good friend.|با یک دوست خوبم سفر می‌کنم.
73|моему · моим|Match the possessive to the case required by к or с.|ضمیر ملکی را با حالت اسم هماهنگ کن. к داتیو و с به معنی همراهِ ابزاری می‌خواهد.|Мы идём к [моему] брату.|We are going to my brother’s place.|به خانهٔ برادرم می‌رویم.|Мы идём с [моим] братом.|We are walking with my brother.|با برادرم می‌رویم.
74|синий · синего|A soft adjective changes from -ий to -его in the masculine genitive.|در صفت نرم مذکر پایان ий در حالت اضافی به его تبدیل می‌شود.|Где [синий] чемодан?|Where is the blue suitcase?|چمدان آبی کجاست؟|У меня нет [синего] чемодана.|I have no blue suitcase.|چمدان آبی ندارم.
75|на вокзале · на вокзал|Location takes the prepositional. A destination with на takes the accusative.|با на برای مکان ثابت حالت حرف اضافه‌ای و برای مقصد حالت مفعولی می‌آید.|Я на [новом] вокзале.|I am at the new station.|در ایستگاه جدید هستم.|Я еду на [новый] вокзал.|I am heading to the new station.|به ایستگاه جدید می‌روم.
77|в городах|Plural location often ends in -ах or -ях.|برای مکان جمع معمولاً از ах یا ях استفاده می‌کنیم.|Мы живём в разных [городах].|We live in different cities.|در شهرهای مختلف زندگی می‌کنیم.|Мы любим эти [города].|We love these cities.|این شهرها را دوست داریم.
78|звонить друзьям|The recipient takes plural -ам or -ям.|گیرندهٔ کار در جمع داتیو پایان ам یا ям می‌گیرد.|Я звоню [друзьям].|I call my friends.|به دوستانم زنگ می‌زنم.|Я жду [друзей].|I am waiting for my friends.|منتظر دوستانم هستم.
79|с коллегами|For company use с with -ами or -ями in the plural.|برای همراهی با چند نفر بعد از с معمولاً از ами یا ями استفاده کن.|Я обедаю с [коллегами].|I have lunch with colleagues.|با همکارانم ناهار می‌خورم.|Я пишу [коллегам].|I write to colleagues.|به همکارانم می‌نویسم.
80|новым · новыми|Plural adjectives take -ым for recipients and -ыми for companions here.|اینجا صفت جمع برای گیرنده ым و برای همراه ыми می‌گیرد.|Я помогаю [новым] студентам.|I help new students.|به دانشجویان جدید کمک می‌کنم.|Я говорю с [новыми] студентами.|I speak with new students.|با دانشجویان جدید صحبت می‌کنم.
81|детям · детьми|Learn the irregular instrumental детьми alongside детям.|صورت نامنظم ابزاری дети را کنار داتیو آن یاد بگیر.|Я читаю [детям].|I read to the children.|برای بچه‌ها کتاب می‌خوانم.|Я гуляю с [детьми].|I walk with the children.|با بچه‌ها قدم می‌زنم.
82|вижу машины|Inanimate plural objects keep the nominative form.|مفعول جمع بی‌جان شکل فاعلی را حفظ می‌کند.|Я вижу [машины].|I see cars.|ماشین‌ها را می‌بینم.|Здесь нет [машин].|There are no cars here.|اینجا ماشینی نیست.
83|покупаю билеты|Contrast a direct object with a plural location.|مفعول مستقیم جمع را با حالت مکانی جمع مقایسه کن.|Мы покупаем [билеты].|We are buying tickets.|داریم بلیت می‌خریم.|На [билетах] есть номер.|There is a number on the tickets.|روی بلیت‌ها شماره هست.
85|нет комнат|Many feminine nouns lose -а in the genitive plural.|بسیاری از اسم‌های مؤنث در جمع اضافی а را از دست می‌دهند.|Есть свободные [комнаты].|There are rooms available.|اتاق خالی هست.|Нет свободных [комнат].|No rooms are available.|اتاق خالی نیست.
86|много домов|Many masculine nouns add -ов after много.|خیلی از اسم‌های مذکر در جمع اضافی بعد از много پایان ов می‌گیرند.|Здесь новые [дома].|There are new buildings here.|اینجا ساختمان‌های جدید هست.|Здесь много [домов].|There are many buildings here.|اینجا ساختمان زیاد است.
87|нет ключей|The genitive plural of ключ ends in -ей.|جمع اضافی ключ به ей ختم می‌شود.|Вот мои [ключи].|Here are my keys.|این هم کلیدهایم.|У меня нет [ключей].|I have no keys.|کلید ندارم.
88|много мест|The genitive plural of место has no ending.|در جمع اضافی место پایانه حذف می‌شود.|Остались свободные [места].|There are seats left.|هنوز صندلی خالی مانده.|Свободных [мест] нет.|There are no seats left.|صندلی خالی نمانده.
89|окна · окон|An extra о appears inside окон in the genitive plural.|در جمع اضافی окно یک о بین دو صامت ظاهر می‌شود.|Открой [окна].|Open the windows.|پنجره‌ها را باز کن.|Здесь пять [окон].|There are five windows here.|اینجا پنج پنجره هست.
90|без лишних слов|Plural adjectives take -ых or -их after без.|صفت جمع بعد از без به ых یا их ختم می‌شود.|Это [лишние] слова.|These words are unnecessary.|این حرف‌ها اضافی‌اند.|Давай без [лишних] слов.|Let’s get to the point.|بیا بدون حرف اضافه شروع کنیم.
91|вижу студентов|Animate plural objects use the genitive form.|مفعول جمع جاندار شکل اضافی می‌گیرد.|Здесь учатся [студенты].|Students study here.|دانشجوها اینجا درس می‌خوانند.|Я вижу [студентов].|I see the students.|دانشجوها را می‌بینم.
92|сколько минут|Сколько takes the genitive plural of countable nouns.|بعد از сколько اسم قابل شمارش به صورت جمع اضافی می‌آید.|Сколько [минут] осталось?|How many minutes are left?|چند دقیقه مانده؟|Осталась одна [минута].|One minute is left.|یک دقیقه مانده است.
94|один · одна|One agrees with the gender of the noun.|عدد یک با جنسیت اسم هماهنگ می‌شود.|У меня [один] билет.|I have one ticket.|یک بلیت دارم.|У меня [одна] сумка.|I have one bag.|یک کیف دارم.
95|два · две|Use две for feminine nouns and два for masculine or neuter nouns.|برای مؤنث две و برای مذکر یا خنثی два می‌آید. اسم اینجا مفرد اضافی است.|Дайте [два] билета.|Two tickets please.|دو بلیت بدهید.|Дайте [две] карты.|Two cards please.|دو کارت بدهید.
96|два часа · пять часов|After 5–20 use the genitive plural in counting.|هنگام شمارش از ۵ تا ۲۰ اسم به شکل جمع اضافی می‌آید.|Я ждал два [часа].|I waited two hours.|دو ساعت صبر کردم.|Я ждал пять [часов].|I waited five hours.|پنج ساعت صبر کردم.
97|двадцать один · одиннадцать|Check the last digit, except for 11–14.|رقم آخر را ببین اما ۱۱ تا ۱۴ همیشه جمع اضافی می‌خواهند.|Мне двадцать один [год].|I am twenty-one.|بیست و یک سالم است.|Ему одиннадцать [лет].|He is eleven.|یازده سالش است.
98|на втором этаже|Ordinal numbers change like adjectives.|عدد ترتیبی مثل صفت با اسم تغییر می‌کند.|Это [второй] этаж.|This is the second floor.|اینجا طبقهٔ دوم است.|Офис на [втором] этаже.|The office is on the second floor.|دفتر در طبقهٔ دوم است.
99|который час?|Distinguish the current time from the time of an event.|برای گفتن ساعت وقوع یک رویداد از в استفاده کن.|Сейчас [три] часа.|It is three now.|الان ساعت سه است.|Начнём [в три] часа.|We will start at three.|ساعت سه شروع می‌کنیم.
100|рубль · рубля|After 21 use рубль and after 22 use рубля.|بعد از ۲۱ از рубль و بعد از ۲۲ از рубля استفاده کن.|Проезд стоит двадцать один [рубль].|The fare is 21 rubles.|کرایه ۲۱ روبل است.|Вода стоит двадцать два [рубля].|Water costs 22 rubles.|آب ۲۲ روبل است.
102|кого · кому|Ask кого for the person you see and кому for the recipient.|برای کسی که می‌بینی кого و برای گیرندهٔ پیام кому بپرس.|[Кого] ты видишь?|Whom do you see?|چه کسی را می‌بینی؟|[Кому] ты пишешь?|Who are you writing to?|به چه کسی می‌نویسی؟
103|чей · чья|The question word agrees with the thing owned.|ضمیر پرسشی با جنسیت چیزی که درباره‌اش می‌پرسی هماهنگ می‌شود.|[Чей] это паспорт?|Whose passport is this?|این گذرنامه مال کیست؟|[Чья] это куртка?|Whose jacket is this?|این کاپشن مال کیست؟
104|ему · к нему|After к add н to the third-person pronoun.|بعد از حرف اضافهٔ к به ابتدای ضمیر سوم شخص н اضافه می‌شود.|Я звоню [ему].|I call him.|به او زنگ می‌زنم.|Я иду [к нему].|I am going to his place.|دارم پیش او می‌روم.
105|со мной · обо мне|Notice the extra vowel in со and обо before these forms.|به صدادار آخر со و обо قبل از این صورت‌های ضمیر دقت کن.|Она едет [со мной].|She is travelling with me.|او با من سفر می‌کند.|Она думает [обо мне].|She is thinking about me.|او به من فکر می‌کند.
106|за столом · за стол|Use the instrumental for position and the accusative for motion into position.|با за برای موقعیت ثابت حالت ابزاری و برای رفتن به آن موقعیت حالت مفعولی می‌آید.|Мы сидим за [столом].|We are sitting at the table.|پشت میز نشسته‌ایم.|Мы садимся за [стол].|We are taking our seats at the table.|داریم پشت میز می‌نشینیم.
107|сестре · с сестрой|Let the verb and preposition determine the case.|برای انتخاب حالت به فعل و حرف اضافه با هم توجه کن.|Я дарю цветы [сестре].|I give flowers to my sister.|به خواهرم گل می‌دهم.|Я говорю [с сестрой].|I talk with my sister.|با خواهرم حرف می‌زنم.
110|куда · откуда|В for a destination pairs with из for the origin.|برای مقصد в و برای بازگشت از همان مکان из می‌آید.|Я иду [в аптеку].|I am walking to the pharmacy.|به داروخانه می‌روم.|Я иду [из аптеки].|I am walking from the pharmacy.|از داروخانه می‌آیم.
111|в Москву · из Москвы|City names also change case for destination and origin.|اسم شهر هم برای مقصد و مبدأ تغییر حالت می‌دهد.|Мы летим в [Москву].|We are flying to Moscow.|به مسکو پرواز می‌کنیم.|Мы летим из [Москвы].|We are flying from Moscow.|از مسکو پرواز می‌کنیم.
112|шёл · ходил|Шёл describes a walk in progress. Ходил can describe a visit and return.|шёл حرکت پیاده در جریان را نشان می‌دهد. ходил می‌تواند به یک رفت‌وبرگشت کامل اشاره کند. هر دو НСВ هستند.|Я ещё [шёл] домой.|I was still on my way home.|هنوز داشتم پیاده به خانه می‌رفتم.|Вчера я [ходил] в музей.|I went to the museum and back yesterday.|دیروز به موزه رفتم و برگشتم.
113|к врачу · от врача|Use к with the dative to approach someone and от with the genitive to leave.|برای رفتن پیش کسی к با داتیو و برای برگشتن از پیش او от با اضافی می‌آید.|Я еду [к врачу].|I am going to the doctor.|دارم پیش پزشک می‌روم.|Я еду [от врача].|I am coming back from the doctor.|دارم از پیش پزشک برمی‌گردم.
114|через · вдоль|Через takes the accusative for crossing. Вдоль takes the genitive for following a line.|برای عبور از عرض چیزی через با مفعولی و برای حرکت در امتداد آن вдоль با اضافی می‌آید.|Идите [через площадь].|Walk across the square.|از عرض میدان رد شوید.|Идите [вдоль реки].|Walk along the river.|در امتداد رودخانه بروید.
115|напротив · рядом с|Напротив takes the genitive. Рядом с takes the instrumental.|بعد از напротив حالت اضافی و بعد از рядом с حالت ابزاری می‌آید.|Вход [напротив банка].|The entrance is opposite the bank.|ورودی روبه‌روی بانک است.|Вход [рядом с банком].|The entrance is next to the bank.|ورودی کنار بانک است.
depart|поехать · приехать|Поехать marks setting off by transport. Приехать marks reaching the destination.|поехать شروع حرکت با وسیله و приехать رسیدن به مقصد را بیان می‌کند. هر دو СВ هستند.|В восемь мы [поехали] на вокзал.|At eight we set off for the station.|ساعت هشت به سمت ایستگاه راه افتادیم.|В девять мы [приехали] на вокзал.|At nine we arrived at the station.|ساعت نه به ایستگاه رسیدیم.
exit|войти · выйти|Войти means enter. Выйти means exit. Both are СВ.|войти یعنی وارد شدن و выйти یعنی خارج شدن. برای رفت‌وآمد تکراری از входить و выходить استفاده کن.|Она [вошла] в вагон.|She entered the carriage.|او وارد واگن شد.|Она [вышла] из вагона.|She got out of the carriage.|او از واگن خارج شد.
carry|нести · носить|For carrying on foot use нести in one direction and носить for a habit.|برای حمل با دست در یک جهت нести و برای عادت носить می‌آید.|Сейчас я [несу] чемодан.|I am carrying a suitcase now.|الان دارم چمدان می‌برم.|Я всегда [ношу] с собой воду.|I always carry water with me.|همیشه با خودم آب می‌برم.
lead|вести · везти|Вести means leading on foot. Везти means transporting in a vehicle.|вести یعنی پیاده همراهی کردن. везти یعنی کسی یا چیزی را با وسیله بردن.|Я [веду] сына за руку.|I am leading my son by the hand.|دست پسرم را گرفته‌ام و او را می‌برم.|Я [везу] сына на машине.|I am driving my son.|پسرم را با ماشین می‌برم.
117|помогать кому?|Помогать and звонить take the dative.|بعد از помогать و звонить از داتیو استفاده کن. دیدن کسی مفعولی می‌خواهد.|Я помогаю [другу].|I help a friend.|به دوستی کمک می‌کنم.|Я вижу [друга].|I see a friend.|دوستی را می‌بینم.
118|интересоваться чем?|Интересоваться takes the instrumental. Любить takes a direct object.|بعد از интересоваться از ابزاری و بعد از любить از مفعولی استفاده کن.|Я интересуюсь [музыкой].|I am interested in music.|به موسیقی علاقه‌مندم.|Я люблю [музыку].|I love music.|موسیقی را دوست دارم.
119|мечтать о чём?|Мечтать о takes the prepositional. Планировать takes the accusative.|بعد از мечтать о حالت حرف اضافه‌ای و بعد از планировать حالت مفعولی می‌آید.|Мы мечтаем [о поездке].|We dream of a trip.|آرزوی سفر داریم.|Мы планируем [поездку].|We are planning a trip.|داریم برای سفر برنامه می‌ریزیم.
120|благодарить кого?|Благодарить takes the accusative. Спасибо takes the dative.|بعد از благодарить شخص مفعولی است. بعد از спасибо گیرنده داتیو است.|Я благодарю [вас].|I thank you.|از شما تشکر می‌کنم.|Спасибо [вам].|Thank you.|ممنون از شما.
121|бояться чего?|Бояться takes the genitive. Compare the direct object of видеть.|بعد از бояться از حالت اضافی استفاده کن. با مفعول دیدن مقایسه کن.|Он боится [темноты].|He is afraid of the dark.|از تاریکی می‌ترسد.|Он видит [темноту].|He sees darkness.|تاریکی را می‌بیند.
122|дать кому что?|The recipient is dative and the thing given is accusative.|گیرنده داتیو و چیزی که می‌دهیم مفعولی است.|Я дал [сестре] книгу.|I gave my sister a book.|به خواهرم کتاب دادم.|Я дал брату [книгу].|I gave my brother a book.|به برادرم کتاب دادم.
123|нет времени|Нет and не было take the genitive to express absence.|برای بیان نبودن بعد از нет و не было از حالت اضافی استفاده کن.|У нас есть [время].|We have time.|وقت داریم.|У нас не было [времени].|We had no time.|وقت نداشتیم.
124|слушать · слышать|Слушать is intentional. Слышать describes perception.|слушать گوش دادن عمدی است و слышать شنیدن صداست.|Я люблю [слушать] музыку.|I love listening to music.|دوست دارم موسیقی گوش کنم.|Я плохо [слышу] вас.|I can barely hear you.|صدایتان را خوب نمی‌شنوم.
126|с девяти до пяти|Both с and до take the genitive for the boundaries of a period.|برای آغاز و پایان یک بازهٔ زمانی بعد از с و до حالت اضافی می‌آید.|Мы работаем [с девяти].|We work from nine.|از ساعت نه کار می‌کنیم.|Мы работаем [до пяти].|We work until five.|تا ساعت پنج کار می‌کنیم.
127|через час · час назад|Через points ahead. Назад follows a duration and points back.|через قبل از مدت به آینده و назад بعد از مدت به گذشته اشاره می‌کند.|Поезд уйдёт [через час].|The train leaves in an hour.|قطار یک ساعت دیگر می‌رود.|Поезд ушёл [час назад].|The train left an hour ago.|قطار یک ساعت پیش رفت.
128|в пятницу · по пятницам|Compare a particular Friday with a weekly routine.|برای یک جمعهٔ مشخص в و برای عادت هفتگی по با جمع داتیو به کار می‌رود.|Встретимся [в пятницу].|Let’s meet on Friday.|جمعه همدیگر را ببینیم.|Мы встречаемся [по пятницам].|We meet on Fridays.|جمعه‌ها همدیگر را می‌بینیم.
129|на час · за час|На gives the intended length of a stay. За measures time to a result.|на مدت موردنظر برای ماندن و за زمان لازم برای رسیدن به نتیجه را نشان می‌دهد.|Я зашёл [на час].|I stopped by for an hour.|برای یک ساعت سر زدم.|Я всё закончил [за час].|I finished it all in an hour.|همه را در یک ساعت تمام کردم.
duration|решать · решить|An activity can last an hour without completion. За час with СВ gives time to completion.|مدت کار بدون اشاره به نتیجه با НСВ می‌آید. برای زمان رسیدن به نتیجه اینجا از за و СВ استفاده کن.|Я [решал] задачу целый час.|I worked on the problem for a whole hour.|یک ساعت کامل مشغول حل مسئله بودم.|Я [решил] задачу за час.|I solved the problem in an hour.|در یک ساعت مسئله را حل کردم.
phase|начать · успеть|Начать takes an НСВ infinitive. Успеть here highlights a result with СВ.|بعد از начать مصدر НСВ می‌آید. بعد از успеть اینجا نتیجه مهم است و مصدر СВ می‌آید.|Я начал [читать] отчёт.|I started reading the report.|شروع به خواندن گزارش کردم.|Я успел [прочитать] отчёт.|I managed to finish reading the report in time.|به‌موقع گزارش را تا آخر خواندم.
130|первое · первого|Use neuter for today’s date and the genitive to say when something happens.|برای تاریخ امروز عدد ترتیبی خنثی و برای تاریخ وقوع رویداد حالت اضافی به کار می‌رود.|Сегодня [первое] мая.|Today is May first.|امروز اول ماه مه است.|Приеду [первого] мая.|I will arrive on May first.|اول ماه مه می‌رسم.
131|до · после|До is before a time or event. После is after. Both take the genitive.|до یعنی پیش از یک رویداد و после یعنی پس از آن. هر دو اضافی می‌خواهند.|Позвони [до] урока.|Call before class.|قبل از کلاس زنگ بزن.|Позвони [после] урока.|Call after class.|بعد از کلاس زنگ بزن.
133|свой · его|Свой points back to the subject. Его can point to another man.|свой مالکیت را به فاعل برمی‌گرداند. его در این مثال به مرد دیگری اشاره می‌کند.|Олег взял [свой] билет.|Oleg took his own ticket.|اولگ بلیت خودش را برداشت.|Олег взял [его] билет.|Oleg took the other man’s ticket.|اولگ بلیت آن مرد را برداشت.
134|кто-то · кто-нибудь|Use -то for a particular unknown person and -нибудь for any person in an open question.|برای فردی مشخص اما ناشناس از то و برای هر کسی در پرسش باز از нибудь استفاده کن.|Мне [кто-то] звонил.|Someone called me.|یک نفر به من زنگ زد.|Здесь есть [кто-нибудь]?|Is anyone here?|کسی اینجا هست؟
135|никто · никого|Keep не with a negative pronoun. Use никто as subject and никого as object.|با ضمیر منفی не را نگه دار. برای فاعل никто و برای مفعول никого می‌آید.|[Никто] не пришёл.|Nobody came.|هیچ‌کس نیامد.|Я [никого] не видел.|I saw nobody.|هیچ‌کس را ندیدم.
136|старше меня|A simple comparative can take a genitive or чем plus the comparison form.|بعد از صفت تفضیلی ساده می‌توان حالت اضافی یا ساختار чем را آورد.|Он старше [меня].|He is older than me.|او از من بزرگ‌تر است.|Она моложе, чем [я].|She is younger than I am.|او از من کوچک‌تر است.
137|себя · себе|Себя refers to the subject. Its dative form is себе.|ضمیر بازتابی себя به فاعل برمی‌گردد و در داتیو به себе تغییر می‌کند.|Я вижу [себя] в зеркале.|I see myself in the mirror.|خودم را در آینه می‌بینم.|Я купил [себе] кофе.|I bought myself coffee.|برای خودم قهوه خریدم.
138|которая · которую|Который matches its noun in gender and number. Its case comes from its own clause.|جنس و شمار который از اسم قبلی و حالتش از نقش آن در جملهٔ وابسته می‌آید.|Вот книга, [которая] мне понравилась.|Here is the book that I liked.|این همان کتابی است که خوشم آمد.|Вот книга, [которую] я купил.|Here is the book that I bought.|این همان کتابی است که خریدم.
warn|не делай · не сделай|A general prohibition often uses НСВ. A warning about an accidental result can use СВ.|منع عادی معمولاً با НСВ می‌آید. برای هشدار دربارهٔ یک نتیجهٔ ناخواسته می‌توان از СВ استفاده کرد.|Не [роняй] вещи на пол!|Do not drop things on the floor!|وسایل را روی زمین نینداز!|Смотри, не [урони] телефон!|Watch out, do not drop your phone!|مواظب باش گوشی از دستت نیفتد!
fact|ты читал · ты прочитал|НСВ can ask about experience. СВ can ask whether a goal was reached.|برای پرسش از تجربه از НСВ و برای پرسش از رسیدن به نتیجه از СВ استفاده کن.|Ты когда-нибудь [читал] Толстого?|Have you ever read Tolstoy?|تا حالا اثری از تولستوی خوانده‌ای؟|Ты уже [прочитал] весь роман?|Have you finished the entire novel yet?|تا حالا کل رمان را تمام کرده‌ای؟
sequence|готовила · приготовила|A background action often uses НСВ while a single event uses СВ.|روند پس‌زمینه را با НСВ و رویداد مشخص در دل آن را با СВ بیان کن.|Когда я вошёл, Анна [готовила] ужин.|Anna was cooking when I came in.|وقتی وارد شدم آنا داشت شام درست می‌کرد.|Анна [приготовила] ужин и позвала нас.|Anna made dinner and called us.|آنا شام را آماده کرد و صدایمان زد.
condition|если · если бы|Use если for a real possibility and если бы with past forms for a hypothetical situation.|برای احتمال واقعی اگر از если و برای فرض خلاف واقع از если бы با صورت گذشته استفاده کن.|Если [будет] время, я приду.|If I have time I will come.|اگر وقت داشته باشم می‌آیم.|Если бы [было] время, я бы пришёл.|If I had time I would come.|اگر وقت داشتم می‌آمدم.
purpose|чтобы · что|Чтобы plus an infinitive states a purpose when the subject stays the same. Что introduces a fact.|برای هدف با فاعل مشترک از чтобы و مصدر استفاده کن. برای گزارش یک واقعیت از что استفاده کن.|Я приехал, [чтобы] учиться.|I came to study.|آمدم تا درس بخوانم.|Я знаю, [что] ты занят.|I know you are busy.|می‌دانم که سرت شلوغ است.
part|читающий · прочитавший|Читающий describes the reader in action. Прочитавший describes someone who has finished.|читающий یعنی کسی که در حال خواندن است. прочитавший کسی است که خواندن را تمام کرده است.|Студент, [читающий] книгу, молчит.|The student reading the book is silent.|دانشجویی که دارد کتاب می‌خواند ساکت است.|Студент, [прочитавший] книгу, ответил.|The student who finished the book answered.|دانشجویی که کتاب را تمام کرده بود جواب داد.
gerund|читая · прочитав|Both actions share a subject. Читая means while reading. Прочитав means after finishing.|فاعل هر دو کار یکی است. читая هم‌زمانی و прочитав کامل شدن کار اول را نشان می‌دهد.|[Читая] письмо, я улыбался.|I smiled while reading the letter.|هنگام خواندن نامه لبخند می‌زدم.|[Прочитав] письмо, я ответил.|After reading the letter I replied.|بعد از خواندن نامه جواب دادم.
passive|строится · построен|The reflexive form here describes ongoing construction. The short participle describes the result.|اینجا فعل با ся روند ساخت را نشان می‌دهد. صفت فعلی کوتاه نتیجهٔ آن را بیان می‌کند.|Мост ещё [строится].|The bridge is still being built.|پل هنوز در حال ساخت است.|Мост уже [построен].|The bridge has already been built.|پل ساخته شده است.
`
// Topic, then eight stressed forms with their English and Persian meanings.
const sets=`
Район|Neighbourhood|محله|подъе́зд,building entrance,ورودی ساختمان;лифт,lift,آسانسور;эта́ж,floor,طبقه;двор,courtyard,حیاط;сосе́д,neighbour,همسایه;кры́ша,roof,سقف;ла́вочка,bench,نیمکت;переу́лок,lane,کوچه
Жильё|Renting a home|اجارهٔ خانه|аре́нда,rent,اجاره;зало́г,deposit,ودیعه;догово́р,contract,قرارداد;хозя́ин,owner,مالک;ме́бель,furniture,مبلمان;отопле́ние,heating,گرمایش;счётчик,meter,کنتور;перее́зд,move,اسباب‌کشی
В поликлинике|At the clinic|در درمانگاه|за́пись,appointment,نوبت;о́чередь,queue,صف;по́лис,insurance policy,بیمه‌نامه;кабине́т,consulting room,اتاق معاینه;реце́пт,prescription,نسخه;осмо́тр,checkup,معاینه;спра́вка,certificate,گواهی;приём,consultation,ویزیت
Занятия|Classes|کلاس درس|расписа́ние,timetable,برنامهٔ زمانی;зада́ние,assignment,تکلیف;оце́нка,grade,نمره;ле́кция,lecture,سخنرانی;семина́р,seminar,سمینار;конспе́кт,lecture notes,جزوه;переме́на,school break,زنگ تفریح;экза́мен,exam,امتحان
На работе|At work|محیط کار|колле́га,colleague,همکار;отде́л,department,بخش;должно́сть,position,سمت;зарпла́та,salary,حقوق;о́тпуск,leave,مرخصی;сме́на,shift,شیفت;нача́льник,boss,رئیس;отчёт,report,گزارش
Сервисы|Services|خدمات|доста́вка,delivery,تحویل;зака́з,order,سفارش;возвра́т,return,مرجوعی;обме́н,exchange,تعویض;ски́дка,discount,تخفیف;че́к,receipt,رسید;гара́нтия,warranty,ضمانت;ремо́нт,repair,تعمیر
На рынке|At the market|بازار|ве́с,weight,وزن;паке́т,bag,کیسه;прила́вок,counter,پیشخوان;огуре́ц,cucumber,خیار;помидо́р,tomato,گوجه;зерно́,grain,دانه;я́года,berry,توت;фру́кты,fruit,میوه‌ها
Упаковка|Containers|بسته‌بندی|бу́тылка,bottle,بطری;па́чка,pack,بسته;ба́нка,jar,شیشهٔ مواد غذایی;коро́бка,box,جعبه;стака́н,glass,لیوان;кусо́к,piece,تکه;ло́жка,spoon,قاشق;по́рция,portion,پرس
В кафе|At a café|کافه|за́втрак,breakfast,صبحانه;обе́д,lunch,ناهار;у́жин,dinner,شام;счёт,bill,صورت‌حساب;чаевы́е,tip,انعام;заку́ска,starter,پیش‌غذا;десе́рт,dessert,دسر;навы́нос,to go,بیرون‌بر
Деньги|Money|پول|сда́ча,change,باقی پول;на́личные,cash,نقد;перево́д,transfer,انتقال وجه;коми́ссия,fee,کارمزد;бала́нс,balance,موجودی;ку́рс,exchange rate,نرخ ارز;су́мма,amount,مبلغ;платёж,payment,پرداخت
Время суток|Time of day|ساعات روز|рассве́т,dawn,سپیده‌دم;по́лдень,noon,ظهر;зака́т,sunset,غروب;по́лночь,midnight,نیمه‌شب;ра́но,early,زود;по́здно,late,دیر;вчера́,yesterday,دیروز;послеза́втра,the day after tomorrow,پس‌فردا
Количество|Quantity|مقدار|полови́на,half,نصف;че́тверть,quarter,یک چهارم;треть,third part,یک سوم;па́ра,pair,جفت;деся́ток,set of ten,ده‌تا;со́тня,hundred,صدتا;ты́сяча,thousand,هزار;миллио́н,million,میلیون
Документы|Documents|مدارک|анке́та,form,فرم;по́дпись,signature,امضا;печа́ть,stamp,مهر;заявле́ние,application,درخواست;ко́пия,copy,رونوشت;оригина́л,original,اصل مدرک;разреше́ние,permit,مجوز;регистра́ция,registration,ثبت
Общение|Communication|ارتباط|звоно́к,call,تماس;сообще́ние,message,پیام;вложе́ние,attachment,پیوست;ссы́лка,link,پیوند;сеть,network,شبکه;связь,connection,ارتباط;досту́п,access,دسترسی;паро́ль,password,رمز عبور
Где именно?|Where exactly?|دقیقاً کجا؟|сле́ва,on the left,سمت چپ;спра́ва,on the right,سمت راست;све́рху,from above,از بالا;сни́зу,from below,از پایین;внутри́,inside,داخل;снару́жи,outside,بیرون;впереди́,ahead,جلو;позади́,behind,پشت سر
В метро|On the metro|در مترو|переса́дка,transfer,تعویض خط;ве́тка,branch line,شاخهٔ خط;платфо́рма,platform,سکو;ваго́н,carriage,واگن;турнике́т,turnstile,گیت;эскала́тор,escalator,پله‌برقی;вы́ход,exit,خروجی;вход,entrance,ورودی
На улице|Street directions|مسیریابی|перекрёсток,intersection,تقاطع;перехо́д,crossing,گذرگاه;светофо́р,traffic light,چراغ راهنمایی;тротуа́р,pavement,پیاده‌رو;поворо́т,turn,پیچ;у́гол,corner,گوشه;ту́пик,dead end,بن‌بست;мо́ст,bridge,پل
Дорога|On the road|در راه|маршру́т,route,مسیر;про́бка,traffic jam,ترافیک;объе́зд,detour,مسیر جایگزین;остано́вка,stop,ایستگاه;опозда́ние,late arrival,دیر رسیدن;заде́ржка,delay,تأخیر;отправле́ние,departure,حرکت;прибы́тие,arrival,ورود به مقصد
Просьбы|Requests|درخواست‌ها|помога́ть,to help,کمک کردن;сове́товать,to advise,پیشنهاد دادن;объясня́ть,to explain,توضیح دادن;отвеча́ть,to reply,جواب دادن;доверя́ть,to trust,اعتماد کردن;меша́ть,to disturb,مزاحم شدن;обеща́ть,to promise,قول دادن;звони́ть,to call,زنگ زدن
Решения|Decisions|تصمیم‌ها|выбира́ть,to choose,انتخاب کردن;реша́ть,to decide,تصمیم گرفتن;сомнева́ться,to doubt,تردید داشتن;отка́зываться,to decline,رد کردن;соглаша́ться,to agree,موافقت کردن;тре́бовать,to demand,مطالبه کردن;зави́сеть,to depend,وابسته بودن;избега́ть,to avoid,دوری کردن
Эмоции|Emotions|احساسات|ра́доваться,to be glad,خوشحال شدن;грусти́ть,to feel sad,غمگین بودن;боя́ться,to be afraid,ترسیدن;волнова́ться,to worry,نگران شدن;зли́ться,to be angry,عصبانی شدن;удивля́ться,to be surprised,تعجب کردن;скуча́ть,to miss,دلتنگ شدن;горди́ться,to be proud,افتخار کردن
Сроки|Deadlines|مهلت‌ها|срок,deadline,مهلت;во́время,on time,به‌موقع;зара́нее,in advance,از قبل;неме́дленно,immediately,فوری;накану́не,the day before,روز قبل;неда́вно,recently,اخیراً;нако́нец,finally,سرانجام;вско́ре,soon,به‌زودی
Планы|Plans|برنامه‌ها|успе́ть,to manage in time,به‌موقع رسیدن;перенести́,to reschedule,تغییر زمان دادن;отмени́ть,to cancel,لغو کردن;назначи́ть,to schedule,تعیین کردن;подтверди́ть,to confirm,تأیید کردن;зако́нчить,to finish,تمام کردن;продли́ть,to extend,تمدید کردن;успева́ть,to keep up,از برنامه عقب نماندن
Сравнение|Comparison|مقایسه|быстре́е,faster,سریع‌تر;ме́дленнее,slower,آهسته‌تر;вре́днее,more harmful,مضرتر;поле́знее,more useful,مفیدتر;де́шевле,cheaper,ارزان‌تر;доро́же,more expensive,گران‌تر;удо́бнее,more convenient,راحت‌تر;бли́же,closer,نزدیک‌تر
Аргументы|Arguments|استدلال|причи́на,cause,علت;сле́дствие,consequence,پیامد;дово́д,argument,دلیل;при́мер,example,مثال;мне́ние,opinion,نظر;разли́чие,difference,تفاوت;исключе́ние,exception,استثنا;вы́вод,conclusion,نتیجه‌گیری
`
// A new situation with no Russian stem to cue the answer.
const situations={
 walk:[1,'How would you describe walking to university every morning?','هر صبح پیاده به دانشگاه می‌روی. کدام فعل را برای این عادت به کار می‌بری؟'],
 ride:[0,'You are on a bus right now. Which verb describes your journey?','همین الان داخل اتوبوسی و داری به دانشگاه می‌روی. کدام فعل مناسب است؟'],
 read:[0,'You spent an hour reading but did not finish. Which form fits?','یک ساعت مطالعه کردی و به آخر کتاب نرسیدی. کدام صورت مناسب است؟'],
 write:[1,'She finished the application and handed it in. Which form describes writing it?','درخواست را کامل نوشت و تحویل داد. برای نوشتن کدام صورت مناسب است؟'],
 future:[1,'You promise to get the job done by noon. Which form stresses the result?','قول می‌دهی تا ظهر کار را تمام کنی. کدام صورت روی نتیجه تأکید دارد؟'],
 112:[1,'You went to the bank on foot yesterday and are back. Which form describes the visit?','دیروز پیاده به بانک رفتی و برگشتی. کدام صورت کل رفت‌وبرگشت را بیان می‌کند؟'],
 depart:[0,'Your train has just left the platform. How do you tell friends you have set off?','قطار همین حالا از سکو حرکت کرد. با کدام فعل می‌گویی راه افتادیم؟'],
 exit:[1,'She stepped off the bus. Which form describes that movement?','او از اتوبوس پیاده شد. کدام صورت این حرکت را می‌رساند؟'],
 carry:[0,'You are carrying groceries home right now. Which verb fits?','همین الان خریدها را در دست گرفته‌ای و به خانه می‌بری. کدام فعل مناسب است؟'],
 lead:[1,'You are taking a friend to the airport in a taxi. Which form fits?','داری دوستت را با تاکسی به فرودگاه می‌بری. کدام فعل را به کار می‌بری؟'],
 duration:[1,'The solution took ten minutes and you got the answer. Which form stresses that?','ظرف ده دقیقه جواب را پیدا کردی. کدام صورت نتیجه را نشان می‌دهد؟'],
 phase:[0,'Which infinitive follows начал when you start a new book?','بعد از начал برای شروع یک کتاب کدام مصدر درست است؟'],
 fact:[0,'Ask about someone’s previous experience of reading an author. Which form fits?','می‌خواهی بدانی طرف مقابل قبلاً چیزی از نویسنده خوانده یا نه. کدام صورت مناسب است؟'],
 warn:[1,'A glass is about to slip from a friend’s hand. Which form follows не?','لیوان دارد از دست دوستت می‌افتد. برای هشدار بعد از не کدام صورت مناسب است؟'],
 sequence:[0,'Dinner was still being prepared when the guests knocked. Which form describes the background action?','وقتی مهمان‌ها در زدند آنا هنوز مشغول پختن شام بود. کدام صورت برای کار در حال انجام مناسب است؟'],
 gerund:[1,'You finished reading the email before forwarding it. Which form opens your sentence?','بعد از خواندن ایمیل آن را فرستادی. برای شروع جمله کدام صورت مناسب است؟']
}
const bridges=[
 ['1A-S3-31','walk'],['1A-S3-35','ride'],['1A-S6-55','read'],['2A-S7-64','write'],['2A-S8-69','future'],
 ['1B-S13-112','depart'],['1B-S13-113','exit'],['1B-S13-114','carry'],['1B-S13-115','lead'],
 ['1B-S15-129','duration'],['1B-S15-130','phase']
]
const advanced=['fact','warn','sequence','condition','purpose','part','gerund','passive']

// Installed inside the lesson closure, so reviews, score, pronunciation and checkpoints
// use the same flow as the original packs. Old lesson identifiers are never renumbered.
function extend(by,bridges,advanced){
 for(const [anchor,tag] of bridges){
  const group=Object.values(by).find(a=>a.some(x=>x.id===anchor))
  if(!group)throw Error('Missing lesson '+anchor)
  const i=group.findIndex(x=>x.id===anchor),{lv,s}=group[i]
  group.splice(i+1,0,{id:lv+'-S'+s+'-m_'+tag,type:'T',lv,s,c:tag})
 }
 by[12]=advanced.map(tag=>({id:'2B-S12-m_'+tag,lv:'2B',type:'T',s:12,c:tag}))
}
function append(grammar,sets,situations){
 const lines=s=>s.trim().split('\n').map(l=>l.split('|'))
 const lessons=new Map(lines(grammar).map(([id,...r])=>[id,r]))
 const vocab=lines(sets)
 for(const node of plan()){
  const {id,type}=node
  if(P[id]||!['T','W'].includes(type))continue
  if(type==='W'){
   const [ru,en,fa,data]=vocab.shift()
   const words=data.split(';').map(part=>{
    const [st,e,f]=part.split(',')
    return W(strip(st),st,'',e,f)
   })
   define({id,type,concept:'lex.'+id,title:{ru,t:en+'|'+fa},words,focused:true})
   continue
  }
  const key=id.split('-').pop().replace(/^m_/,'')
  const [ru,en,fa,...data]=lessons.get(key)
  const hint=en+'|'+fa, ex=[],custom=[]
  for(let i=0;i<6;i+=3){
   const [marked,e,f]=data.slice(i,i+3)
   const ans=marked.match(/\[([^\]]+)\]/)[1]
   ex.push({ru:marked.replace(/[\[\]]/g,''),tr:e+'|'+f,ans,gap:marked.replace('['+ans+']','____')})
  }
  for(const [i,s] of ex.entries()){
   const alt=ex[1-i],wrong=[[alt.ans,hint,'E2']]
   custom.push(mc({k:'contrast',p:s.tr,ru:s.gap,a:s.ans,w:wrong}),
    mc({k:'meaning',p:T.tp,ru:s.ru,a:s.tr,w:[[alt.tr,hint,'E9']]}),
    mc({k:'listen',lv:2,p:T.lt,say:s.ru,a:s.ru,w:[[alt.ru,hint,'E9']]}),
    {...bld(s,[],2),p:s.tr},
    {k:'gap',t:'typed',lv:3,p:s.tr,ru:s.gap,a:[s.ans],show:s.ans,w:wrong})
  }
  if(situations[key]){
   const [index,e,f]=situations[key]
   custom.push(mc({k:'transfer',lv:2,p:e+'|'+f,a:ex[index].ans,w:[[ex[1-index].ans,hint,'E2']]}))
  }
  const words=ex.map(s=>({ru:s.ru,st:s.ru,m:s.tr}))
  define({id,type,concept:node.c||key,title:{ru,t:ex.map(s=>s.ans).join(' ↔ ')},words,custom,hint,
   contrast:true,card:{chips:ex.map(s=>s.ans).join(' · '),rule:hint,ex}})
 }
 if(vocab.length)throw Error('Unused vocabulary')
}
function drills(sp){
 const get=k=>shuf(sp.custom.filter(q=>q.k===k))
 const pair=get('contrast'),typed=get('gap').find(x=>x.show!==pair[0].a)
 return [pair[0],get('meaning')[0],get('listen')[0],get('build')[0],get('transfer')[0]||pair[1],typed]
}
function examples(sp){
 const ex=sp.card.ex
 return [{k:'contrast',title:sp.title.ru,rule:sp.hint,ex,est:30},
  ...ex.map(s=>({k:'example',ru:s.ru,tr:s.tr,focus:s.ans,end:null,word:'',scene:'subject',est:18}))]
}
function contrastCard(c){
 const mark=s=>esc(s.ru).replace(esc(s.ans),'<mark>'+esc(s.ans)+'</mark>')
 const sample=(s,i)=>'<button type="button" class="cx-line" data-fl="say" data-t="'+esc(s.ru)+'"><i>'+IC.play+'</i><span><b class="ru" dir="ltr">'+mark(s)+'</b><small>'+esc(S(s.tr))+'</small></span></button>'
 return '<section class="cx"><h2 class="ru" dir="ltr">'+esc(c.title)+'</h2><p dir="auto">'+esc(S(c.rule))+'</p>'+c.ex.map(sample).join('')+'</section>'
}
export function expandPath(html){
 const insert=(mark,code)=>{
  const at=html.indexOf(mark)
  if(at<0)throw Error('Missing path anchor '+mark.slice(0,35))
  html=html.slice(0,at)+code+html.slice(at+mark.length)
 }
 const args=x=>JSON.stringify(x).replaceAll('<','\\u003c')
 insert("const LVC={'1A':'A1','2A':'A2','1B':'B1'}","const LVC={'1A':'A1','2A':'A2','1B':'B1','2B':'B2'}")
 insert('const BAG={\'1A-S1-W07\'',`CHP.push({k:12,lv:'2B',n:[140,147],ru:'За пределами B1',t:'Starting B2 · Aspect and complex clauses|شروع B2 · نمود و جمله‌های پیچیده'});
const BAG={'1A-S1-W07'`)
 insert('const nodes=[];CHP.forEach(c=>',`(${extend})(by,${args(bridges)},${args(advanced)});
 const nodes=[];CHP.forEach(c=>`)
 insert('const h=Math.ceil(b.length/2),pre=c.lv', 'const h=({2:b.findIndex(x=>x.id==="1A-S3-29"),3:b.findIndex(x=>x.id==="1A-S5-48"),4:b.findIndex(x=>x.id==="2A-S8-69")})[c.k]??Math.ceil(b.length/2),pre=c.lv')
 insert("function cardBody(c){const t=",`function cardBody(c){if(c.k==='contrast')return (${contrastCard})(c);const t=`)
 insert('let ru=esc(c.ru);if(e&&w)',"let ru=esc(c.ru);if(c.focus)ru=ru.replace(esc(c.focus),'<mark>'+esc(c.focus)+'</mark>');if(e&&w)")
 // A returning learner keeps access to a previously unlocked lesson at an insertion point.
 insert("if(p.type!=='C')prevReal=id});",`if(p.type!=='C')prevReal=id});
 for(const [prev,tag] of ${args(bridges.slice(0,4))}){
   if(!LPC._D().l[prev]?.done)continue;
   const at=les.findIndex(x=>x.id.endsWith('-m_'+tag));
   if(at>=0&&les[at+1]?.req[0]===les[at].id)les[at+1].req=[prev]
 }`)
 insert('function bankOf(sp){if(sp._b)', 'function bankOf(sp){if(sp.contrast)return sp.custom;if(sp._b)')
 insert('const b=[],own=sp.words||[],pool=own.concat(earlierWords(sp.id))','const b=[],own=sp.words||[],pool=sp.focused?own:own.concat(earlierWords(sp.id).filter(w=>!/[.!?]$/.test(w.ru)))')
 insert('function pickOwn(sp,n){',`function pickOwn(sp,n){if(sp.contrast)return (${drills})(sp);`)
 insert('function cards(id){const sp=P[id],g=cardsG(id);',`function cards(id){const sp=P[id];if(sp?.contrast)return flash(id).concat((${examples})(sp));const g=cardsG(id);`)
 insert('/* the order of authored nodes must equal the start of the generated plan */',`(${append})(${args(grammar)},${args(sets)},${args(situations)});`)
 return html
}
