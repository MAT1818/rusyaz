export function coach(){
 const norm=x=>String(x).toLowerCase().replace(/ё/g,'е').replace(/́/g,'').replace(/[^а-я0-9-]+/g,' ').trim()
 const words=x=>norm(x).split(' ').filter(Boolean)
 // Strong evidence only. These suggestions never silently rewrite an answer.
 const corrections=[
 [/(?:^| )(?:я |мы )?(?:живу|живем|учусь|работаю|находится) в (москва|москву)(?= |$)/,'Москве','где? → в Москве'],
 [/(?:^| )(?:иду|еду|пойду|поеду) в школа(?= |$)/,'школу','куда? → в школу'],
 [/(?:^| )(?:из|около) москва(?= |$)/,'Москвы','из / около + Р. п.'],
 [/(?:^| )я (?:живешь|живем|живут)(?= |$)/,'живу','я → живу'],
 [/(?:^| )мы (?:живу|живет|живешь)(?= |$)/,'живём','мы → живём'],
 [/(?:^| )я (?:говорит|говоришь|говорим)(?= |$)/,'говорю','я → говорю'],
 [/(?:^| )мы (?:идет|иду|идут)(?= |$)/,'идём','мы → идём'],
 [/(?:^| )я (?:хочет|хотим|хочешь)(?= |$)/,'хочу','я → хочу'],
 [/(?:^| )(?:мой|мое) (?:книга|подруга|сестра)(?= |$)/,'моя','моя + ж. р.'],
 [/(?:^| )мне нравится (?:книги|фильмы|занятия)(?= |$)/,'нравятся','мн. ч. → нравятся'],
 [/(?:^| )я хочу (?:купил|куплю|купила)(?= |$)/,'купить','хочу + инфинитив'],
 [/(?:^| )согласно (?:плана|договора)(?= |$)/,'Д. п.','согласно плану / договору'],
 [/(?:^| )по приезду в /,'по приезде','после приезда → по приезде'],
 [/(?:^| )в течении (?:недели|месяца|часа|дня)(?= |$)/,'в течение','как долго? → в течение'],
 [/(?:^| )не смотря на (?:дождь|усталость|погоду)(?= |$)/,'несмотря на','уступка → несмотря на'],
 [/(?:^| )ихний(?= |$)/,'их','их дом'],
 ]
 const targets=[
 /что/,/ли/,/чтобы/,/поэтому|так что|из за|из-за|потому/,/хотя|несмотря|однако|вопреки/,/прошу|пожалуйста|не могли|можно ли/,/согласно|соответствии/,/из-за|благодаря/,/пятью/,/котор/,/пришлось|придется/,/ется|ются|ится|атся|ятся/,/\?/,/неужели|разве/,/никт|никог|ничего|некому/,/ бы | б /,/не /,/\?/,/ющ|ащ|ящ|ущ/,/ен|ан|ят/,/[вя],/,/перевод/,/но |однако|зато|стороны|хотя/,/опрос|данн|отчет|исслед/
 ]
 function writing(text,model,index=-1){
  const s=norm(text),tokens=words(text),ref=words(model),issues=[]
  for(const [re,fix,why] of corrections){
   const match=s.match(re)
   if(match)issues.push(match[0].trim()+' → '+fix+' · '+why)
  }
  const clues=[...new Set(ref.filter(x=>x.length>4).map(x=>x.slice(0,4)))]
  const echoes=clues.filter(stem=>tokens.some(x=>x.startsWith(stem)))
  const repeated=text.split(/[.!?;…]+/).some(line=>words(line).some((w,i,a)=>w===a[i+1]&&w.length>1))
  const check=targets[index]
  return {issues,echoes,count:tokens.length,distinct:new Set(tokens).size,repeated,
   copied:s===norm(model),target:check?check.test(' '+text.toLowerCase().replaceAll('ё','е')+' '):null}
 }
 function match(a,b){
  if(/[^а-яё0-9́ .,;:!?«»—–\-\s]/iu.test(b))return false
  const x=words(a),y=words(b)
  if(!x.length||!y.length||x.length!==y.length)return false
  if(x.join(' ')===y.join(' '))return true
  const adverb=/^(?:в (?:понедельник|пятницу|субботу|воскресенье|среду|четверг|семь|восемь|девять|десять)|по (?:вечерам|утрам|субботам)|в этом году|в прошлом году|каждый (?:вечер|день)|каждое утро|сегодня|вчера|завтра|утром|вечером|сейчас|раньше|обычно|иногда)(?= |$)/
  const reduce=t=>{
   for(const i of [0,1,2,t.length-3,t.length-2,t.length-1]){
    if(i<0)continue
    const cap=t.slice(i).join(' ').match(adverb)
    if(!cap)continue
    const end=i+cap[0].split(' ').length,body=t.slice(0,i).concat(t.slice(end))
    if(i>1&&end!==t.length)continue
    if(!/^(я|ты|он|она|мы|вы|они|али|анна|маша|олег)$/.test(body[0])||body.length<2||body.includes('не')||body.includes('если'))continue
    return cap[0]+'|'+body.join(' ')
   }
  }
  const key=reduce(x)
  return !!key&&key===reduce(y)
 }
 function typo(a,b){
  const x=norm(a),y=norm(b)
  if(x.length<4||y.length<4||Math.abs(x.length-y.length)>1||x===y||x.slice(-2)!==y.slice(-2))return false
  let i=0;while(x[i]===y[i])i++
  if(x.length===y.length)return x.slice(i+1)===y.slice(i+1)||(x[i]===y[i+1]&&x[i+1]===y[i]&&x.slice(i+2)===y.slice(i+2))
  return x.length<y.length?x.slice(i)===y.slice(i+1):x.slice(i+1)===y.slice(i)
 }
 return {norm,writing,match,typo}
}
