import {mentorRules} from './mentor.js'

// Resolve forms against the course paradigms, never infer direction from a time word alone.
export function explain87(q,answer,user,line,rows,t,family){
 const norm=x=>String(x||'').toLowerCase().replace(/́/g,'').replace(/ё/g,'е').trim()
 const words=x=>norm(x).match(/[а-я]+/g)||[]
 const a=norm(answer),u=norm(user),tokens=words(line),notes=[]
 let cue='',example=''
 const find=(re)=>line.match(re)?.[0]||''
 const add=(...args)=>notes.push(t(...args))
 if(q.lab80!=null){
  const lessons=[
   ['در نقل غیرمستقیم، گویندهٔ اصلی حالا شخصی است که درباره‌اش حرف می‌زنیم. پس «я» با توجه به آن شخص به «он» یا «она» تبدیل می‌شود.','In reported speech the original speaker is now being discussed. Change я to он or она to match that speaker.','В пересказе говорящий становится третьим лицом. Замените я на он или она.'],
   ['پرسش اصلی جواب بله یا خیر دارد. در نقل آن «ли» درست بعد از بخش مورد پرسش قرار می‌گیرد. «что» یک خبر را معرفی می‌کند.','Report a yes/no question with ли immediately after the questioned element. Что introduces a statement.','В косвенном вопросе без вопросительного слова ставим ли после ключевого слова. Что вводит сообщение.'],
   ['اگر کسی خبر می‌دهد «что» می‌آید. اگر از دیگری می‌خواهد کاری انجام دهد از «чтобы» و فعل به شکل گذشته استفاده می‌کنیم.','Use что for reported facts. A request to someone else takes чтобы and a past form.','Сообщение вводит что. Просьба к другому лицу требует чтобы и форму прошедшего времени.'],
   ['ترتیب علت و نتیجه را بخوان. «так как» پیش از دلیل می‌آید و «так что» نتیجه را معرفی می‌کند.','Так как introduces the reason. Так что introduces the consequence.','Так как вводит причину, а так что — следствие.'],
   ['بعد از «несмотря на» یک گروه اسمی در حالت چهارم می‌آید. اگر بخش بعدی فاعل و فعل مستقل دارد، «хотя» لازم است.','Несмотря на takes an accusative noun phrase. Хотя introduces a full clause.','После несмотря на нужен винительный падеж, после хотя — предложение.'],
   ['در درخواست رسمی، عمل بعد از «прошу» به شکل مصدر می‌آید. گیرندهٔ مدرک جواب «кому?» است و حالت سوم می‌گیرد.','After прошу use an infinitive for the requested action. The recipient answers кому and takes the dative.','После прошу действие выражается инфинитивом. Адресат отвечает на вопрос кому.'],
   ['پایان اسم را حرف اضافه تعیین می‌کند. «согласно» حالت سوم می‌خواهد و «в соответствии с» حالت پنجم.','Согласно governs the dative. В соответствии с governs the instrumental.','Согласно требует дательного падежа, в соответствии с — творительного.'],
   ['«благодаря» برای علتِ کمک‌کننده با حالت سوم می‌آید. «из-за» معمولاً علت نامطلوب را با حالت دوم می‌آورد.','Благодаря takes a dative cause, often beneficial. Из-за usually introduces an adverse cause in the genitive.','Благодаря требует дательного падежа, из-за — родительного.'],
   ['در عدد مرکب، هر جزء را جداگانه صرف کن. مثلاً در پاسخ به «с кем?» هر دو جزء «двадцать пять» به «двадцатью пятью» تبدیل می‌شوند.','Decline every part of the compound numeral. For с кем use двадцатью пятью.','Склоняйте каждую часть числительного. С кем? С двадцатью пятью студентами.'],
   ['برای «который» جنس و شمار را از اسم قبل بگیر. حالت دستوری را از نقش آن در جملهٔ وابسته پیدا کن، مثلاً «мечтать о ком?» حالت ششم می‌خواهد.','Который gets gender and number from its antecedent and case from its role inside the relative clause.','Род и число который зависят от определяемого слова, падеж — от роли в придаточном.'],
   ['«пришлось» ساخت بی‌شخص است. کسی که مجبور به انجام کار شده پاسخ «кому?» است و فعل اصلی به صورت مصدر می‌آید.','Пришлось is impersonal. Put the person under obligation in the dative and the action in the infinitive.','Пришлось — безличная форма. Кому пришлось? Затем нужен инфинитив.'],
   ['در ساخت مجهول با «ся» چیزی که عمل روی آن انجام می‌شود فاعل دستوری است. با مفرد «ется» و با جمع «ются» می‌آید.','In these passive constructions the affected item is the subject. Match the verb to its number.','В пассивной конструкции предмет действия становится подлежащим. Согласуйте с ним число глагола.'],
   ['واژهٔ پرسشی مشخص می‌کند کدام بخش خبر تازه است. در چینش خنثی، پاسخ اصلی را آخر جمله می‌گذاریم تا تکیه بگیرد.','Identify the new information from the question. Neutral word order places that focus last.','Вопрос определяет новую информацию. В нейтральном порядке слов она в конце.'],
   ['«Неужели» شگفتی یا ناباوری را می‌رساند. برای تأیید گرفتن از مخاطب از عبارت ثابت «не так ли?» استفاده کن.','Неужели expresses surprise. Не так ли asks for confirmation.','Неужели выражает удивление, а не так ли запрашивает подтверждение.'],
   ['در منفی‌سازی معمول، «ни» جای «не» کنار فعل را نمی‌گیرد. در «не с кем» نبودنِ شخص مناسب برای انجام عمل را بیان می‌کنیم.','Ни does not replace verbal не. Не с кем means there is nobody to do the action with.','Ни не заменяет не при глаголе. Не с кем означает отсутствие собеседника или партнёра.'],
   ['«бы» فرض را نشان می‌دهد. فعل شکل گذشته می‌گیرد حتی اگر فرض مربوط به آینده باشد. در مفرد جنس فاعل را بررسی کن.','Бы marks a hypothetical event and takes a past form even for a future situation. Check gender in the singular.','Бы требует форму прошедшего времени даже для будущей ситуации. Проверьте род в единственном числе.'],
   ['برای منع خودِ کار، امر ناقص می‌آید. برای هشدار دربارهٔ یک نتیجهٔ ناخواسته و اتفاقی از امر کامل استفاده کن.','Forbid the activity with an imperfective imperative. Warn against an accidental outcome with a perfective imperative.','Запрет действия требует НСВ. Предупреждение о случайном результате — СВ.'],
   ['تجربه یا فرایند بدون تأکید بر پایان، وجه ناقص می‌خواهد. وقتی رسیدن به نتیجه مطرح است وجه کامل را انتخاب کن.','Experience or an ongoing process takes the imperfective. A reached endpoint calls for the perfective.','Опыт или процесс передаём НСВ, достижение результата — СВ.'],
   ['صفت فعلی مثل صفت با اسمش هماهنگ می‌شود. اول جنس و شمار اسم را پیدا کن و بعد نقشش را در جمله بسنج.','A participle agrees with its noun. Match gender and number, then determine case from the sentence.','Причастие согласуется с существительным в роде, числе и падеже.'],
   ['در بیان نتیجه با صفت مفعولی کوتاه، پایان را از فاعل بگیر. مفرد مؤنث «а» و جمع «ы» می‌گیرد.','The short passive participle agrees with the subject. Here use а for feminine singular and ы for plural.','Краткое причастие согласуется с подлежащим. Здесь женский род на а, множественное число на ы.'],
   ['انجام‌دهندهٔ هر دو کار باید یکی باشد. برای کاری که پیش از فعل اصلی تمام شده از قید فعلی کامل مثل «открыв» استفاده کن.','Both actions must have the same agent. A perfective converb such as открыв marks a completed prior action.','Оба действия выполняет одно лицо. Открыв выражает завершённое предшествующее действие.'],
   ['از نقش اسم بفهم به خودِ کار نیاز داری یا انجام‌دهنده. «строительство» فرایند ساخت است و «строитель» کسی است که می‌سازد.','Distinguish process from agent. Строительство means construction, строитель means builder.','Отличайте процесс от лица. Строительство — процесс, строитель — человек.'],
   ['برای دو دیدگاه از «с одной стороны» و «с другой стороны» استفاده کن. در بیان موافقت با کسی، «с кем?» حالت پنجم می‌خواهد.','Pair с одной стороны with с другой стороны. Agreement with a person takes с plus the instrumental.','С одной стороны образует пару с с другой стороны. Согласен с кем? Нужен творительный.'],
   ['در «по данным» منبع داده را با «чего?» و حالت دوم بیاور. در «согласно» خود منبع حالت سوم می‌گیرد.','По данным takes a genitive source. Согласно takes the dative.','По данным чего? Нужен родительный падеж. Согласно чему? Дательный.']
  ]
  if(lessons[q.lab80])add(...lessons[q.lab80])
 }
 if(q.mode==='build'){
  const target=q.target||answer.split(' '),given=user.split(' ')
  const i=target.findIndex((w,i)=>norm(w)!==norm(given[i]))
  if(i>=0){
   cue=target.slice(Math.max(0,i-1),i+2).join(' ')
   add('در الگوی این تمرین، جایگاه '+(i+1)+' برای «'+target[i]+'» است. این بخش را یک‌جا بساز.','In the model sentence, slot '+(i+1)+' takes “'+target[i]+'”. Rebuild this group together.','В образце на месте '+(i+1)+' стоит «'+target[i]+'». Соберите этот фрагмент вместе.')
  }else if(given.length>target.length)add('بعد از پایان جمله واژهٔ اضافه گذاشتی.','There is an extra word at the end.','В конце лишнее слово.')
 }
 const idx=q.index87??Number(q.les?.match(/verb(\d+)$/)?.[1])
 const has=(v,k)=>[v[k],...(v[k+5]||[])].some(x=>norm(x)===a)
 const v=rows[idx]||(/^(?:motion|aspect)$/.test(family)||q.index87===undefined&&a.length>2?rows.find((v,i)=>v&&(i>=300||family==='aspect')&&(has(v,0)||has(v,1))):null)
 if(v&&(has(v,0)||has(v,1))){
  const exact=k=>[v[k],...v[5+k]].includes(answer)
  const ambiguous=has(v,0)&&has(v,1)
  const k=!ambiguous?+has(v,1):exact(0)!==exact(1)?+exact(1):+(line.includes(v[1])||line===v[7][1])
  const motion=rows.indexOf(v)>=300
  const forms=v[5+k],inf=v[k],other=v[1-k]
  const j=forms.findIndex(x=>norm(x)===a||a===norm(inf)&&tokens.includes(norm(x)))
  const repeat=find(/кажд[а-яё]+\s+[а-яё]+|по (?:[а-яё]+ам|[а-яё]+ям)|часто|обычно|регулярно|иногда|всегда|туда и обратно|и обратно|много раз/iu)
  const one=find(/к (?:остановке|берегу|отелю|двери|маме|реке|стене)|в тот момент|сейчас|прямо|в эту минуту|к метро|вчера|завтра|сегодня/iu)
  const result=find(/на этот раз|уже|наконец|до конца|за (?:час|минуту|день)|к вечеру|полностью/iu)
  const ability=motion&&k&&find(/отлично|хорошо|умеет|умею/iu)
  cue=ability||(k&&!motion?result:repeat)||one||''
  const clue=cue?'«'+cue+'» · ':''
  if(motion){
   if(ability)add(clue+'اینجا توانایی را توصیف می‌کنیم. برای مهارت کلی '+inf+' می‌آید، چون مسیر مشخصی را دنبال نمی‌کنیم.','This is a general ability, so use '+inf+' without a specific path.','Общее умение без направления движения выражаем глаголом '+inf+'.')
   else if(k)add(clue+(repeat?'اینجا رفت‌وآمد یا تکرار مهم است. ':'اینجا حرکت را به‌صورت عادت، رفت‌وبرگشت یا در چند جهت می‌بینیم. ')+inf+' فعل چندجهته است. '+other+' یک مسیر مشخص در حال طی شدن را نشان می‌دهد.',clue+inf+' describes repeated trips, a round trip or motion in different directions. '+other+' focuses on a single trip in progress.',clue+inf+' обозначает повторные поездки, движение туда и обратно или в разных направлениях. '+other+' описывает один путь в процессе.')
   else add(clue+'حرکت را در یک مسیر مشخص دنبال می‌کنیم. برای این نگاه یک‌جهته '+inf+' می‌آید. '+other+' رفت‌وآمد یا حرکت چندجهته را می‌رساند.',clue+'We follow one directed trip in progress, so use '+inf+'. '+other+' describes repeated or multidirectional motion.',clue+'Здесь один путь в определённом направлении, поэтому '+inf+'. '+other+' обозначает повторное или разнонаправленное движение.')
   if(repeat&&k&&!ability)add('تکرار به‌تنهایی کافی نیست. اگر هر بار فقط یک بخش از مسیر را در حال انجام ببینیم، فعل یک‌جهته هم ممکن است.','Repetition alone is not decisive. A repeated scene can still show one leg of a trip in progress.','Повторяемость сама по себе не решает выбор. Можно каждый раз описывать один отрезок пути в процессе.')
   if(q.index87==null&&v[4])notes.push(t(v[4],v[3],'')+' · '+v[0]+' / '+v[1])
  }else if(k)add(clue+inf+' کامل است. عمل را به‌صورت یک کل با مرز یا نتیجه می‌بینیم. '+other+' روی فرایند یا تکرار تمرکز می‌کند.',clue+inf+' is perfective. We see a bounded event as a whole. '+other+' focuses on process or repetition.',clue+inf+' — СВ, действие как целое. '+other+' — НСВ, процесс или повторение.')
  else add(clue+inf+' ناقص است. خودِ عمل، استمرار یا تکرار آن مطرح است. '+other+' عمل را یک کل محدود نشان می‌دهد.',clue+inf+' is imperfective. Focus on the activity or repetition. '+other+' presents a bounded event.',clue+inf+' — НСВ, важен сам факт, процесс или повторение. '+other+' — СВ, действие как целое.')
  if(j>=0){
   const pron=['я','ты','он / она','мы','вы','они','он','она','они'][j]
   const subjects=line.match(/(?<![а-яё])(?:я|ты|он[аи]?|мы|вы|Маша|Олег|Анна|Иван|Дима|Павел|Саша|Пётр|Лена|Катя|Самолёт|Миша|Лодка|Отец|Мама|Курьер|Водитель|Турист|Малыш|Кот|Пастух|Девочка)(?![а-яё])/giu)||[]
   const subject=subjects.find(x=>{
    const p=norm(x)
    if(j===8)return ['мы','вы','они'].includes(p)
    if(j>=6)return !['мы','вы','они'].includes(p)
    return j===2?!['я','ты','мы','вы','они'].includes(p):p===pron
   })||pron
   const person=t(['اول‌شخص مفرد','دوم‌شخص مفرد','سوم‌شخص مفرد','اول‌شخص جمع','دوم‌شخص جمع','سوم‌شخص جمع','مفرد مذکر','مفرد مؤنث','جمع'][j],['1st singular','2nd singular','3rd singular','1st plural','2nd plural','3rd plural','masculine singular','feminine singular','plural'][j],['1-е л. ед. ч.','2-е л. ед. ч.','3-е л. ед. ч.','1-е л. мн. ч.','2-е л. мн. ч.','3-е л. мн. ч.','м. р. ед. ч.','ж. р. ед. ч.','мн. ч.'][j])
   const time=j>=6?t('گذشته','past','прошедшее'):!motion&&k?t('آیندهٔ ساده','simple future','простое будущее'):t('حال','present','настоящее')
   notes.push(subject+' · '+person+' · '+time+'　'+inf+' → '+forms[j])
   if(j>=6)add('در گذشته، جنس در مفرد و شمار در جمع شکل فعل را تعیین می‌کند.','Past forms agree in number and, in the singular, gender.','В прошедшем времени важны число и в единственном числе род.')
   const wrong=forms.findIndex(x=>norm(x)===u)
   if(wrong>=0&&wrong!==j)notes.push(user+' ← '+['я','ты','он / она','мы','вы','они','он','она','они'][wrong]+' · '+(wrong>=6?t('گذشته','past','прошедшее'):t('غیرگذشته','non-past','непрошедшее')))
  }
  example=v[7]?.[1-k]||''
 }else{
  const groups=[['мой','моя','моё','мои'],['твой','твоя','твоё','твои'],['наш','наша','наше','наши'],['ваш','ваша','ваше','ваши'],['этот','эта','это','эти'],['он','она','оно','они'],['один','одна','одно','одни']]
  const group=groups.find(g=>g.map(norm).includes(a)&&g.map(norm).includes(u))
  if(group){
   const label=i=>t(['مذکر مفرد','مؤنث مفرد','خنثی مفرد','جمع'][i],['masculine singular','feminine singular','neuter singular','plural'][i],['м. р. ед. ч.','ж. р. ед. ч.','ср. р. ед. ч.','мн. ч.'][i])
   const tag=x=>label(group.map(norm).indexOf(x))
   cue=line.match(new RegExp('(?<![а-яё])'+a.replaceAll('е','[её]')+'(?![а-яё])','iu'))?.[0]||''
   add('در این الگو واژه باید از نظر جنس و شمار با اسم هماهنگ شود.','In this pattern, match the noun in gender and number.','В этой модели нужно согласование с существительным в роде и числе.')
   notes.push(answer+' · '+tag(a)+'　/　'+user+' · '+tag(u))
  }
  const rules={
   position:[/в|на/,'Где? → в / на + П. п.','مکان را می‌گوییم. برای مقصد حرکت، سؤال به куда تغییر می‌کند.','A location, as opposed to a destination (куда?).','Это место, а не цель движения (куда?).'],
   destination:[/в|на/,'Куда? → в / на + В. п.','مقصد حرکت مطرح است. برای حضور در همان جا از где و حالت ششم استفاده می‌کنیم.','A destination. Use the prepositional for location (где?).','Цель движения. Для места (где?) нужен предложный.'],
   absence:[/нет|без|не было|не будет/,'Кого? Чего? → Р. п.','چیزی که وجود ندارد یا همراه ما نیست، در حالت دوم می‌آید.','The absent item takes the genitive.','Отсутствующий предмет ставим в родительном.'],
   recipient:[/к|дать|даю|дал|подарил/,'Кому? → Д. п.','گیرنده را از چیزی که منتقل می‌شود جدا کن. گیرنده حالت سوم می‌گیرد.','The recipient takes the dative. Distinguish it from the thing given.','Получатель стоит в дательном. Отличайте его от предмета передачи.'],
   company:[/с|со/,'С кем? → Т. п.','اینجا с همراهی را می‌رساند و حالت پنجم می‌خواهد.','Here с means with and requires the instrumental.','Здесь с означает совместность и требует творительного.'],
   about:[/о|об|обо/,'О ком? О чём? → П. п.','موضوع صحبت پس از о در حالت ششم می‌آید.','The topic after о takes the prepositional.','Тема после о стоит в предложном.']
  }
  const rule=rules[family]
  if(rule&&q.ty!=='mean'&&q.mode!=='pairs'){
   cue=find(new RegExp('(?<![а-яё])(?:'+rule[0].source+')(?![а-яё])','iu'))
   if(cue)notes.push(rule[1]+' · '+t(...rule.slice(2)))
  }
 }
 if(q.mode==='typed'&&a.includes(' ')&&u!==a){
  const wanted=words(a),got=words(u)
  function extra(left,right){
   const rest=right.slice()
   return left.filter(x=>{const i=rest.indexOf(x);if(i<0)return true;rest.splice(i,1);return false})
  }
  const missing=extra(wanted,got),extraWords=extra(got,wanted)
  if(missing.length)notes.push(t('در الگوی درست','In the model','В образце')+' · '+missing.join('، '))
  if(extraWords.length)notes.push(t('در پاسخ تو','In your answer','В вашем ответе')+' · '+extraWords.join('، '))
  if(!missing.length&&!extraWords.length&&wanted.join(' ')!==got.join(' ')){
   const i=wanted.findIndex((w,j)=>w!==got[j])
   notes.push(t('ترتیب واژه‌ها را مقایسه کن','Compare the word order','Сравните порядок слов')+' · '+wanted.slice(Math.max(0,i-1),i+2).join(' '))
  }
 }
 if(!notes.length&&(q.mode==='typed'||q.ty==='listen')&&a!==u&&a&&!a.includes(' ')){
  let i=0
  while(i<a.length&&a[i]===u[i])i++
  add('از حرف '+(i+1)+' به بعد مقایسه کن.','Compare from letter '+(i+1)+'.','Сравните с буквы '+(i+1)+'.')
  notes.push((u.slice(i)||'∅')+' → '+(a.slice(i)||'∅'))
 }
 return {cue,notes,example}
}

function install87(explain,mentor){
 const t=(...x)=>M63.t(...x)
 const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 const plain=x=>String(x||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim()
 const restart=()=>t('شروع دوبارهٔ مرحله','Restart stage','Начать этап заново')
 const out=()=>'<div class="out87" role="alert">'+t('هر سه قلب مصرف شد. این مرحله از ابتدا با سه قلب شروع می‌شود.','No hearts left. Restart this stage with three hearts.','Сердца закончились. Начните этот этап заново с тремя сердцами.')+'</div>'
 const hearts=(n=0)=>'<div class="lives87" role="group" aria-live="polite" aria-label="'+t('قلب باقی‌مانده','Hearts left','Осталось сердец')+' '+(3-n)+'">'+[0,1,2].map(i=>'<svg aria-hidden="true" viewBox="0 0 24 24" class="'+(i>=3-n?'empty':'')+'"><path d="M12 21C9 18 2 14 2 8A5.5 5.5 0 0 1 12 5A5.5 5.5 0 0 1 22 8Q22 14 12 21Z"/><path stroke="white" fill="none" stroke-linecap="round" d="M5 9Q5 6 8 6"/></svg>').join('')+'<small dir="ltr">'+(3-n)+' / 3</small></div>'
 function hint(q,g){
  const u=String(g.user||'').trim().toLowerCase(),a=String(g.show||q.show||'').toLowerCase()
  let i=0
  while(i<a.length&&a[i]===u[i])i++
  return t('یک فرصت دیگر · ','One more try · ','Ещё попытка · ')+(q.past80?t('در گذشته جنس و شمار فاعل را بررسی کن.','Check gender and number in the past.','Проверьте род и число в прошедшем времени.'):t('از نویسهٔ '+(i+1)+' دوباره بررسی کن.','Check from character '+(i+1)+'.','Проверьте с позиции '+(i+1)+'.'))
 }
 function card(q,fb){
  const right=String(fb.show||q.show||''),user=String(fb.user||'')
  const line=plain(q.example77||q.full||q.line87||q.html?.split('px-s ru">')[1]?.split('</p>')[0]||q.say||q.w).replace(/_+|＿|…/,()=>right).replace(/«[^»]+»/,x=>q.example77||q.full||!q.html?.includes('px-s ru')?x:right)

  const family=mentor.family(q.les||'')
  const data=explain(q,right,user,line,window.G62?.rows||[],t,family)
  const pair=(x,y)=>'<div class="pair87"><del dir="auto">'+esc(x)+'</del><span>→</span><strong dir="auto">'+esc(y)+'</strong></div>'
  let h=q.mode==='pairs'?q.pairs.map((p,i)=>fb.bad?.[i]?pair(user.split(' · ')[i],p.join(' → ')):'').join(''):pair(user,right)
  const block=(s,c='')=>'<div class="'+c+'" dir="auto">'+s+'</div>'
  if(line&&line!==right){
   const key=data.cue||q.highlight87||right
   h+=block(key?esc(line).split(esc(key)).join('<mark>'+esc(key)+'</mark>'):esc(line),'line87')
  }
  let clue=''
  try{clue=q.hint&&typeof q.hint==='string'?HMX.S(q.hint):''}catch{}
  const opt=q.opts?.find(o=>o.t===user)
  let why=''
  try{why=opt?.why?HMX.S(opt.why):''}catch{}
  if(q.ty==='mean'||!data.example&&(q.ty==='listen'||q.ty==='noun')){
   for(const word of q.ty==='mean'?[q.w]:[right,user]){
    if(!word||!/^([а-яё́-]+)$/iu.test(word))continue
    try{
     const m=typeof dictionary84!=='undefined'?dictionary84.meaning({ru:word}):lbDictOf(word)
     if(m&&m!=='—'&&m!==word)data.notes.push(word+' · '+m)
    }catch{}
   }
  }
  if(q.ty==='mean'&&q.w&&typeof LBDICT!=='undefined'){
   const reverse=Object.keys(LBDICT).find(w=>LBDICT[w]?.includes(user)&&w!==q.w)
   if(reverse)data.notes.push(user+' ← '+reverse)
  }
  const notes=[...new Set([...data.notes,why,fb.detail87,fb.rule,clue,fb.msg].filter(x=>typeof x==='string'&&x.trim()&&x!==line&&x!==right&&x.length>2&&!(line&&x.replace(/^↔ · /,'')===line)))]
  if(data.notes.length&&notes.length>data.notes.length&&notes.at(-1)===fb.msg&&!why&&fb.msg?.length<45)notes.pop()
  const more=[]
  if(data.example)more.push(data.example)
  else if(q.les&&family!=='contrast'&&q.mode!=='pairs'&&q.ty!=='mean')more.push(...mentor.diagram(q.les))
  const detail=notes.splice(data.example?data.notes.length:Math.max(2,data.notes.length+1)).concat(more)
  const step=x=>block(esc(plain(x)).replace(/[а-яё́]+(?:[ /→]+[а-яё́]+)*/giu,w=>'<bdi dir="ltr">'+w+'</bdi>'),'reason87')
  return '<section class="coach87" role="status"><div class="title87">'+t('چرا این پاسخ؟','Why this answer?','Почему так?')+'</div>'+h+notes.map(step).join('')+(detail.length?'<details><summary>'+t('نکته و مقایسه','Compare and review','Сравнить и повторить')+'</summary>'+detail.map(step).join('')+'</details>':'')+'</section>'
 }
 const simple=(line,right,user,msg,index,example,lab80)=>card({line87:example||line,index87:index,lab80},{show:right,user,msg})
 window.C87={card,simple,hearts,out,hint,restart}
}

export function coach87(html){
 function patch(a,b){
  if(!html.includes(a))throw new Error('Coach hook missing '+a)
  html=html.replace(a,()=>b)
 }
 patch('<script id="app-changelog">','<link rel="stylesheet" href="ui/coach87.css"><script>('+install87+')('+explain87+',('+mentorRules+')())</script><script id="app-changelog">')
 patch('if(ok){h+=`<p class="ru">${q.full||esc(g.show)}</p>`}', 'if(!ok&&!g.bad)h+=C87.card(q,{...g,rule:S(R[q.rule]||R[String(q.rule).split(".")[1]]||"")});if(ok){h+=`<p class="ru">${q.full||esc(g.show)}</p>`}')
 patch('function whyH(x,k){',`function whyH(x,k){
 if(k!=null&&k!==0)return C87.card({line87:x.q},{user:x.o[k],show:x.a||x.o[0],msg:tagMsg(x.o[k],x.t[k]||'w'),rule:cs(x.c)+' · '+(RU[x.r]?.[IX[lang]]||RU[x.r]?.[0]||'')})
 `)
 patch('function mwhy(x,k){const r=x.r;',`function mwhy(x,k){const r=x.r;
 if(k!=null&&k!==0){
  const o=x.o[k]
  return C87.card({line87:x.t===1?r.s:r.ex},{user:x.t===1?o.ru:o.rd,show:x.t===1?r.ru:r.rd,rule:o.ex+' → '+o.rd+' · '+L5(o.rt),msg:r.ex+' → '+r.rd+' · '+L5(r.rt)})
 }`)
 patch('function iwhy(x,k){const r=x.r;',`function iwhy(x,k){const r=x.r;
 if(k!=null&&k!==0){
  const o=x.o[k]
  return C87.card({},{user:x.t===1?o.ru:L5(o.tr),show:x.t===1?r.ru:L5(r.tr),rule:r.ru+' · '+L5(r.tr),msg:o.ru+' · '+L5(o.tr)})
 }`)
 const field=html.match(/r\.innerHTML=ok\?\x60<div style="color:#16a34a;font-weight:700">✔ \$\{v\}.*?;if\(!ok\)\$\("e"\+i\)\.innerHTML=whyH\(qs\[i\],null\);/)?.[0]
 if(field)patch(field,`r.textContent=ok?'✓ '+v:'';if(!ok)$('e'+i).innerHTML=C87.card({line87:qs[i].q,mode:'typed'},{user:v,show:a,rule:RU[qs[i].r]?.[IX[lang]]||RU[qs[i].r]?.[0]||cs(qs[i].c)});`)
 patch('const fb=done?`<p class="rcl-fb', 'const fb=done&&sel!==q.ok?C87.simple(q.ru||q.stem,q.opts[q.ok],q.opts[sel],q.why):done?`<p class="rcl-fb')
 patch("const fb=document.getElementById('wdfb');try",`const fb=document.getElementById('wdfb');
 if(!ok){const alt=WDQ.find(w=>w.a===wdS.opts[k]);fb.insertAdjacentHTML('afterbegin',C87.simple(q.q,q.a,wdS.opts[k],alt?wdS.opts[k]+' · '+wdG(alt.en,alt.fa):wdG(q.en,q.fa)))}
 try`)
 patch("function gmCheck(i){const b=GI[i.dataset.id];",`function gmCheck(i){const b=GI[i.dataset.id];document.querySelector('#pz .gm-bar + .coach87')?.remove();`)
 patch("if(!ok){if(G.mode=='play'){G.wrong[b.id]=1;",`if(!ok){const row=GM.find(r=>r.cells?.some(c=>c?.boxes.includes(b))),target=CASES[b.n]
 const picked=b.sel?CASES[+i.value]?.name:i.value
 const base=[row?.g,b.hint,target.name,target.q].filter(Boolean).join(' · ')
 const reason=TG[b.n].map(x=>x[1]?T(x[0],x[1]):x[0]).join(' · ')
 document.querySelector('#pz .gm-bar')?.insertAdjacentHTML('afterend',C87.simple(base,b.sel?CASES[+b.ans[0]].name:gmTxt(b),picked,reason))
 if(G.mode=='play'){G.wrong[b.id]=1;`)
 patch("if(e.key=='Enter'){const t=e.target;if(t&&t.id=='fl-in'", "if(e.key=='Enter'){const t=e.target;if(t?.closest?.('summary,[data-fl=restart87]'))return;if(t&&t.id=='fl-in'")
 patch('bad:g.bad||null};',`bad:g.bad||null};
 if(!g.ok){s.misses87=(s.misses87||0)+1;if(typeof g.er?.x==='string'&&g.er.x.length>5)s.fb.detail87=S(g.er.x)}`)
 patch('p=p||{};tick();let r=null;',`p=p||{};tick();let r=null;
 if(s.misses87>=3){if(a==='restart87'){SS=newSession(I);SEL={};LAST=now();persist()}return viewData()}`)
 patch("if(s.step=='practice'&&s.qi>=s.q.length&&!s.sum)finish(I);",`if(s.misses87>=3){persist();try{eyesHook(a,p,r)}catch{}return r||viewData()}
 if(s.step=='practice'&&s.qi>=s.q.length&&!s.sum)finish(I);`)
 patch('function finish(I){const s=SS;tick();','function finish(I){const s=SS;if(s.misses87>=3)return;tick();')
 const old=html.match(/  else h\+=\x60<p><b>\$\{esc\(S\(T\.ans\)\)\}:[^\n]+/)?.[0]
 if(!old)throw Error('Missing feedback hook')
 patch(old,'  else h+=C87.card(q,fb)')
 const root='return`<div class="flx fl-${cls}" id="fl-root"'
 patch(root,`if(v.item){if(SS.misses87>=3)sheet='<div class="fl-fb no">'+C87.card(v.item,v.fb)+C87.out()+'</div>'+cta('restart87',C87.restart());sheet=v.fb&&!v.fb.ok?sheet.replace('<section class="coach87"',C87.hearts(SS.misses87)+'<section class="coach87"'):C87.hearts(SS.misses87)+sheet}
 `+root)
 return html
}
