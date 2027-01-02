import fs from 'node:fs'
import assert from 'node:assert/strict'
const read=p=>fs.readFileSync(p,'utf8')
const {memory95}=new Function(read('ui/study93.js').split('import {dict}')[0]+';return {memory95}')()
let count=0, drills=0, lines=0, graded=0, last=''
for(let i=0;i<32;i++)for(const [key,[tag,forms,links,tip,examples]] of Object.entries(JSON.parse(read('ui/learn96-'+i+'.json')))){
 assert.equal(Array.from(key).reduce((s,c)=>s+c.charCodeAt(0),0)%32,i)
 assert.equal(examples.length,2)
 for(const n of [0,1])assert.notEqual(examples[0][n],examples[1][n],key)
 for(const [ru,fa,type,target] of examples){
  assert(ru&&fa&&target&&!ru.includes('~')&&!fa.includes('~'),key)
  if(type===3)lines++
 }
 if(examples.some(v=>v[2]===3))drills++
 count++
}
console.log({count,drills,lines})
let en={},root={dataset:{},isConnected:true,contains:()=>true,insertAdjacentHTML(){},querySelector:k=>k==='.root952'?null:en[k]??={value:'',focus(){},scrollIntoView(){}}},el={querySelector:()=>root}
Object.assign(globalThis,{window:globalThis,document:{hidden:true,baseURI:'https://example.test/'},fetch:async p=>({ok:true,json:()=>JSON.parse(read(p))}),lbT:a=>a,plTop:()=>'',plE:v=>v.replaceAll('<','&lt;'),lbCatOf:()=>'gen',plS:v=>v,dictionary84:{meaning:w=>w.m,base:k=>k},lbSave:()=>{},lbGradeClick:()=>graded++,plSay:v=>{last=v}})
function start(ru){en={};window.LBX={i:0,limit:2,q:[1,1],reverse:[true]};memory95(LBX,{ru,m:'معنی'},el)}
function submit(v){en.input.value=v;en.form.onsubmit({preventDefault(){}})}
function click(action){root.onclick({target:{closest:()=>({dataset:{do:action}})}})}
const wait=()=>new Promise(r=>setImmediate(r))
for(const word of ['любопы́тный','читать','школа','быстро','каникулы','хороший','красивый','до свидания','ёлка']){
 start(word);submit('ххх');await wait()
 assert(!en['.learn952'].innerHTML.includes('املایی'))
 if(word==='любопы́тный')assert(en['.learn952'].innerHTML.includes('пытати'))
 if(word==='школа')assert.equal(en['.learn952'].innerHTML,'')
 submit(word);const html=en['.book96'].innerHTML
 assert.equal(html.match(/<article>/g)?.length,2,word)
 assert(!html.includes('undefined'))
 assert(html.includes('recall96'),word)
 assert(!html.includes('شکل‌های واژه'))
 if(word==='читать'){
  assert(html.includes('<details class="verb961">'))
  en['.verb961'].open=true;await en['.verb961'].ontoggle()
  assert(en['.forms961'].innerHTML.includes('читаете'))
 }else assert(!html.includes('verb961'))
 if(word==='красивый')assert(html.includes('красиво'))
 click('listen960');let first=last;click('listen961');assert(first&&last!==first);assert.equal(graded,0)
}
for(const w of "кошка собака лошадь корова медведь лиса волк заяц белка еж утка птица бабочка пчела мышь слон сыр яйцо масло мед банан апельсин лимон виноград клубника арбуз морковь картофель помидор огурец лук гриб окно дверь стол стул кровать диван лампа зеркало холодильник плита чайник чашка ложка вилка нож тарелка солнце луна звезда облако дождь снег радуга молния река море озеро водопад дерево цветок лист огонь рубашка платье брюки юбка куртка пальто свитер футболка шапка шарф перчатки носки ботинки очки зонт рюкзак самолет корабль велосипед мотоцикл трамвай грузовик лодка мост светофор дорога чемодан паспорт карта ключ письмо фотоаппарат рисовать плавать танцевать петь играть смеяться плакать думать мыть резать открывать прыгать нести шить лететь фотографировать".split(" ")){start(w);submit(w);assert(root.innerHTML.includes('tile961'),w)}
start('читать');submit('читать');await wait();assert(en['.book96'].innerHTML.includes('читатель'))
click('know');assert.equal(graded,1)
start('читать');submit('читать');start('школа');await wait();assert(!en['.book96'])
globalThis.fetch=async()=>{throw Error('Offline')};memory95.bank96.clear()
start('дом');submit('дом');await wait();assert.equal(root.dataset.verdict,'know')
console.log('Leitner examples, audio, first miss, scoring, stale response and offline grading passed')

function meaning(ru,m,logs=[]){
 en={};window.LBX={i:logs.length,limit:4,q:[1,2,3,4],reverse:[false,false,false,false],log95:logs}
 memory95(LBX,{ru,m},el)
}
function answer(v,result){submit(v);assert.equal(root.dataset.verdict,result,v)}
meaning('хлеб','نان');answer('نون','near');assert.equal(LBX.log95.length,0);answer('نان','soso')
assert(root.innerHTML.includes('1 / 4'));click('soso');click('soso');assert.equal(LBX.log95.length,1)
meaning('опаздывать','دیر کردن',LBX.log95);answer('تعلل کردن','near');answer('دیر کردن','soso');click('soso')
assert.equal(LBX.log95.length,2)
meaning('опаздывать','دیر کردن');answer('سیب','again');answer('خیابان','forgot')
meaning('хлеб','نان');answer('نون','near');answer('نون','nearEnd');click('forgot');assert.equal(LBX.log95[0][1],'forgot')
meaning('машина','ماشین');answer('خودرو','near');answer('ماشين','soso')
meaning('дом','خانه');answer('خونه','near');answer('خانه','soso')
meaning('дом','خانه');answer('کتاب','again')
meaning('друг','دوست');answer('دشمن','again')
meaning('думать','فکر کردن');answer('فکر','near');answer('فكر‌كردن','soso')
meaning('учить','درس دادن، یاد گرفتن');answer('یاد گرفتن','know')
meaning('хлеб','نان',[[0,'know'],[0,'know']]);answer('نان','know');assert(root.innerHTML.includes('پیاپی 3'))
start('хлеб');answer('хлеп','near');answer('хлеб','soso')
start('книга');answer('дом','again');answer('книга','soso')
start('читать');click('switch');click('play');answer('читат','near');answer('читать','soso')
console.log('Meaning, colloquial Persian, alternatives, Russian spelling, dictation and progress passed')

const align=new Function(src963()+';return align963')()
function src963(){return read('ui/study93.js').split('import {dict}')[0]}
for(const word of ['книга','хлеб','работать','касса','доброе утро','здравствуйте']){
 const correct=pair=>pair[0]===pair[1]
 for(let i=0;i<=word.length;i++){
  const extra=align(word,word.slice(0,i)+'щ'+word.slice(i))
  assert.equal(extra.filter(correct).length,word.length)
  assert.deepEqual(extra[i],['','щ'])
  if(i===word.length)break
  const gap=align(word,word.slice(0,i)+word.slice(i+1))
  assert.equal(gap.filter(correct).length,word.length-1)
  assert.equal(gap.filter(p=>!p[1]).length,1)
  const wrong=align(word,word.slice(0,i)+'щ'+word.slice(i+1))
  assert.equal(wrong.filter(correct).length,word.length-1)
 }
}
assert.deepEqual(align('хлеб','хлбе').slice(-2),[['е','б'],['б','е']])
start('машина');submit('ашина');assert.equal(en['.tip95'].innerHTML.match(/gap963/g).length,1)
assert.equal(en['.tip95'].innerHTML.match(/<i>/g).length,5)
start('машина');submit('машинаа');assert(en['.tip95'].innerHTML.includes('<bdi>а</bdi><sup>×</sup>'));assert(!en['.tip95'].innerHTML.includes('gap963'))
const fn=read('ui/study93.js').split('function _plSecLB(')[1].split('export function study93')[0]
Object.assign(globalThis,{lbSubTag:()=>'',LB_SESSION:10,lbDayStart:n=>new Date().setHours(n*24,0,0,0)})
const panel=new Function('return function _plSecLB('+fn)()
let demo=Array.from({length:15},(_,id)=>({id,ru:'привет',m:'سلام',last:Date.now(),due:Date.now()-1}))
assert(panel(demo,demo,15).includes('۱۰ واژه'))
assert(!panel([],[],0).includes('data-plh="lbgo"'))
assert(panel([],[],0).includes('data-plh="lbbank"'))
assert(!panel([{...demo[0],due:lbDayStart(1)}],[],1).includes('data-plh="lbgo"'))
console.log('Alignment, insertion indicators, dashboard, session limit and waiting state passed')

assert.deepEqual(align('машина','ашинаа').at(-1),['','а'])
