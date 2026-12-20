import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {reply} from './dialog.js'
import {integrate} from '../ui/integrate.js'
const read=path=>readFileSync(new URL(path,import.meta.url),'utf8')
test('each contact can handle their suggested conversation topic',()=>{
 for(const [i,[msg,phrase]] of [['чай','чайник'],['Далеко?','двадцать'],['Фантастика','планету'],['На мосту','моста'],['Во сколько?','восемь']].entries()){
  const a=reply(i,msg)
  assert.ok(a[0].includes(phrase))
  assert.equal(a.length,3)
  assert.notEqual(reply(i,msg,a[0])[0],a[0])
 }
})
test('new inbox is directly reachable and medicine stays separate',()=>{
 const html=integrate(read('../lessons.txt'))
 assert.ok(html.includes('messenger/dialog.js'))
 assert.ok(html.includes('window.bodyPage=()=>bp()'))
 assert.ok(html.includes('window.medPage=()=>modeBar(1)'))
 assert.doesNotMatch(read('../studio/studio.js'),/legacy|2D/)
 for(const file of ['dialog.js','dialog.css','people.webp'])assert.ok(read('../sw.js').includes('messenger/'+file))
})
import {check} from './check.js'
test('Russian suggestions combine spelling and inflection and preserve punctuation',()=>{
 for(const [a,b] of [
  ['Превет, я живёт в Москва!','Привет, я живу в Москве!'],
  ['Мне нравиться книги','Мне нравятся книги'],
  ['Ты люблю кошка','Ты любишь кошку'],
  ['Мы идём в школа.','Мы идём в школу.'],
  ['Я хочу читаю книга','Я хочу читать книгу'],
  ['У нас два кошка','У нас две кошки'],
  ['Я люблю читать книги.','Я люблю читать книги.'],
  ['Они уже в Москве.','Они уже в Москве.']
 ])assert.equal(check(a).text,b)
})
test('practice chat is absent from navigation, tasks and reminders',()=>{
 const html=integrate(read('../lessons.txt'))
 for(const x of ['sg:\'c\',sid:SID','if(CD.pend&&!CD.who','fixPending();setInterval(()=>{sync();fabUpd()', "row('chat',IC.chat","fmt(S(T.nav),{n:NM()}):S(T.navg))+(n?"])assert.equal(html.includes(x),false,x)
 assert.ok(html.includes('window.CH={sync,place,check,open:()=>navGo(9)'))
 assert.ok(!read('dialog.js').includes('Guided lesson chats'))
})
