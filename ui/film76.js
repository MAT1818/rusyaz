// Adapted descriptions, not a reconstruction of the silent film's soundtrack.
const mailWords=[
 'поезд|قطار|train|قطار|train|tren|trem|tren|tàu hỏa|火车',
 'вагон|واگن|carriage|عربة|wagon|vagón|vagão|vagon|toa tàu|车厢',
 'письмо|نامه|letter|رسالة|lettre|carta|carta|mektup|lá thư|信',
 'пакет|بسته|packet|طرد|paquet|paquete|pacote|paket|bưu kiện|包裹',
 'почтальон|پستچی|postman|ساعي البريد|facteur|cartero|carteiro|postacı|bưu tá|邮递员',
 'ночь|شب|night|ليلة|nuit|noche|noite|gece|đêm|夜晚'
]
const mail=[
 [5.9,[2,3.4],'Едет поезд.','قطار در حرکت است.|A train is moving.|يسير قطار.|Un train roule.|Avanza un tren.|Um trem passa.|Tren gidiyor.|Tàu đang chạy.|火车在行驶。'],
 [9,[7,7.8],'Почтовый вагон.','واگن پست|A mail carriage.|عربة البريد|Wagon postal|Vagón de correos|Vagão postal|Posta vagonu|Toa bưu chính|邮政车厢'],
 [12.6,[9.2,9.9,10.7],'Это почтовая сумка.','این کیف پست است.|This is a mailbag.|هذه حقيبة البريد.|Voici un sac postal.|Es una bolsa de correo.|É uma mala postal.|Bu bir posta çantası.|Đây là túi thư.|这是邮袋。'],
 [15.9,[13,13.8],'Вот письмо.','این هم نامه.|Here is a letter.|هذه رسالة.|Voici une lettre.|Aquí hay una carta.|Aqui está uma carta.|İşte mektup.|Đây là một lá thư.|这是一封信。'],
 [19,[16.2,16.9,17.4,17.8],'Пакеты лежат на полках.','بسته‌ها روی قفسه‌ها هستند.|Packets lie on the shelves.|الطرود على الرفوف.|Les paquets sont sur les étagères.|Los paquetes están en los estantes.|Os pacotes estão nas prateleiras.|Paketler raflarda.|Các gói nằm trên kệ.|包裹在架子上。'],
 [23.9,[20.3,20.7,21.5,22.4],'В пути сортируют почту.','در راه نامه‌ها و بسته‌ها را مرتب می‌کنند.|Mail is sorted on the way.|يُفرز البريد في الطريق.|Le courrier est trié en route.|Clasifican el correo en ruta.|Separam a correspondência no caminho.|Postalar yolda ayrılıyor.|Thư được phân loại trên đường.|途中分拣邮件。'],
 [29.9,[24.4,24.9,25.9,27.1],'В вагоне два почтальона.','در واگن دو پستچی هستند.|Two postmen are in the carriage.|في العربة ساعيا بريد.|Deux facteurs sont dans le wagon.|Hay dos carteros en el vagón.|Há dois carteiros no vagão.|Vagonda iki postacı var.|Trong toa có hai bưu tá.|车厢里有两名邮递员。'],
 [35.9,[30.2,30.9,32,33.2],'Они качаются всю ночь.','تمام شب تکان می‌خورند.|They sway all night.|يتمايلان طوال الليل.|Ils se balancent toute la nuit.|Se balancean toda la noche.|Balançam a noite toda.|Bütün gece sallanıyorlar.|Họ lắc lư suốt đêm.|他们整夜摇晃。'],
 [47.8,[38,39.6,41.5,43],'Поезд въезжает в тоннель.','قطار وارد تونل می‌شود.|The train enters a tunnel.|يدخل القطار النفق.|Le train entre dans un tunnel.|El tren entra en un túnel.|O trem entra em um túnel.|Tren tünele giriyor.|Tàu đi vào đường hầm.|列车驶入隧道。']
]
// Time, caption, skill, target, distractors, grammar mini-lesson
export const metroChecks=[
 [1.9,0,'V','Станция','Билет Переход Вагон'],
 [4.85,1,'G','станцию','станция станции станцией','на + куда? → станцию · на + где? → станции'],
 [16.52,3,'G','закрываются','закрывается закрылось закрываешь','дверь → закрывается · двери → закрываются'],
 [20.55,4,'L','Следующая','Конечная Первая Последняя'],
 [24.24,5,'V','справа','слева прямо далеко']
]
export const mailChecks=[
 [3.1,0,'V','поезд','автобус велосипед грузовик'],
 [6.91,1,'G','Почтовый','Почтовая Почтовое Почтовые','вагон → почтовый · сумка → почтовая · письмо → почтовое'],
 [13.5,3,'V','письмо','колесо окно пальто'],
 [24.23,6,'G','почтальона','почтальон почтальоны почтальонов','1 почтальон · 2–4 почтальона · 5 почтальонов'],
 [32.1,7,'L','ночь','неделю дорогу смену']
]
export const post={id:'post76',name:'Почта',level:'A2',duration:48.04,cues:mail,terms:mailWords,checks:mailChecks}
export function localize(lang,ru){
 const i=['fa','en','ar','fr','es','pt','tr','vi','zh'].indexOf(lang)
 const tr=s=>s.split('|')[i]||s.split('|')[1]
 const tx=(s,r)=>ru?r:tr(s)
 return {tr,
 studio:tx('استودیوی میرا|Mira Studio|استوديو ميرا|Studio Mira|Estudio Mira|Estúdio Mira|Mira Stüdyo|Studio Mira|米拉工作室','Студия Мира'),
 films:tx('فیلم و انیمیشن|Film & animation|أفلام ورسوم|Films et animation|Cine y animación|Cinema e animação|Film ve çizgi film|Phim và hoạt hình|电影与动画','Кино и мультфильмы'),
 music:tx('موسیقی|Music|موسيقى|Musique|Música|Música|Müzik|Âm nhạc|音乐','Музыка'),
 vocab:tx('واژه‌ها|Words|كلمات|Mots|Palabras|Palavras|Kelimeler|Từ vựng|词汇','Слова'),
 grammar:tx('گرامر|Grammar|القواعد|Grammaire|Gramática|Gramática|Dil bilgisi|Ngữ pháp|语法','Грамматика'),
 gap:tx('جای خالی|Fill the gap|أكمل|Texte à trous|Completar|Lacuna|Boşluğu doldur|Điền từ|填空','Пропуск'),
 silent:tx('انیمیشن صامت با زیرنویس آموزشی|Silent animation with study captions|رسوم صامتة مع نص تعليمي|Animation muette sous-titrée|Animación muda subtitulada|Animação muda legendada|Altyazılı sessiz animasyon|Hoạt hình câm có phụ đề|带学习字幕的默片','Немая анимация с учебными субтитрами'),
 listen:tx('اعلان‌های مترو|Metro announcements|إعلانات المترو|Annonces du métro|Avisos del metro|Avisos do metrô|Metro anonsları|Thông báo tàu điện|地铁广播','Объявления в метро'),
 before:tx('قبل از تماشا|Before watching|قبل المشاهدة|Avant de voir|Antes de ver|Antes de assistir|İzlemeden önce|Trước khi xem|观看前','Перед просмотром'),
 review:tx('مرور اشتباه‌ها|Review mistakes|مراجعة الأخطاء|Revoir les erreurs|Repasar errores|Rever erros|Hataları gözden geçir|Ôn lỗi|复习错题','Разбор ошибок'),
 retry:tx('یک بار دیگر|Try again|حاول مجددا|Réessayer|Reintentar|Tentar novamente|Tekrar dene|Thử lại|重试','Ещё раз'),
 result:tx('نتیجهٔ جلسه|Lesson results|نتيجة الدرس|Résultats|Resultados|Resultados|Sonuçlar|Kết quả|本课成绩','Итоги урока'),
 first:tx('در تلاش اول|On first try|من المحاولة الأولى|Au premier essai|Al primer intento|Na primeira tentativa|İlk denemede|Lần đầu|首次答对','С первой попытки'),
 reveal:tx('نمایش ترجمه|Translation|ترجمة|Traduction|Traducción|Tradução|Çeviri|Bản dịch|翻译','Перевод'),
 replay:tx('بازپخش|Replay|إعادة|Revoir|Repetir|Repetir|Tekrar|Phát lại|重播','Повтор'),
 fail:tx('فیلم بارگذاری نشد. دوباره امتحان کن.|Video unavailable. Retry.|تعذّر تحميل الفيديو|Vidéo indisponible|Vídeo no disponible|Vídeo indisponível|Video yüklenemedi|Không tải được video|无法加载视频','Видео недоступно')}
}
