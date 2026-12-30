import {symbol,avatar,time,places,icon} from './square82.js'
import {check} from '../messenger/check.js'
const avatars=['🦊','🐻','🐳','🐧','🦉','🐼','🐈','🐯']
export const russian=s=>/^[А-Яа-яЁё0-9 ,.!?«»():…—-]{1,320}$/u.test(s)&&/[А-Яа-яЁё]/u.test(s)
export const alias=s=>/^[a-zA-Zа-яА-ЯёЁ0-9آ-ی _-]{2,24}$/u.test(s)
let stop=()=>{}
export async function circle(root,t,F,db,id,score,focus){
 stop()
 let alive=true,off=()=>{},generation=0,member
 const doc=root.ownerDocument
 const guard=new MutationObserver(()=>{if(!root.isConnected||root.hidden)cleanup()})
 function cleanup(){alive=false;off();guard.disconnect()}
 guard.observe(doc.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']})
 stop=cleanup
 const profile=uid=>F.doc(db,'circle65',uid),me=profile(id)
 const collection=name=>F.collection(db,name)
 function add(tag,text='',par=root,cls=''){
  const node=doc.createElement(tag);node.textContent=text;node.className=cls;par.append(node);return node
 }
 const error=()=>add('p',t('اتصال به دایره برقرار نشد. دوباره تلاش کن.','Could not connect. Try again.','Ошибка связи. Попробуйте ещё раз.'))
 function button(text,run,par=root){
  const b=add('button',text,par)
  b.type='button'
  b.onclick=async()=>{b.disabled=true;try{await run()}catch{if(alive)error()}finally{b.disabled=false}}
  return b
 }
 function clear(){root.className='area82 friends82';off();generation++;root.replaceChildren()}
 function edit(){
  clear()
  add('p',t('فقط نام مستعار، آواتار و امتیازت برای اعضا نمایش داده می‌شه. نام واقعی یا اطلاعات تماس ننویس.','Members see your nickname, avatar and points. Leave out personal details.','Участники видят псевдоним, аватар и баллы. Не указывайте личные данные.'))
  const name={value:member.alias};add('b',member.alias)
  const row=add('div') 
  let face=member?.face||0
  avatars.forEach((v,i)=>{const b=button(v,()=>{face=i;for(const x of row.children)x.setAttribute('aria-pressed',String(x===b))},row);b.innerHTML=doc.defaultView.P66.awards.art('portraits',i);b.setAttribute('aria-label','Аватар '+(i+1));b.setAttribute('aria-pressed',String(i===face))})
  const msg=add('small')
  button(member?t('ذخیره','Save','Сохранить'):t('عضو می‌شوم','Join','Вступить'),async()=>{
   if(!name.value){msg.textContent=t('۲ تا ۲۴ حرف، عدد یا فاصله','2–24 letters, digits or spaces','2–24 буквы, цифры или пробелы');return}
   const data={alias:name.value.trim(),score,face}
   await F.setDoc(me,data);member=data;await board()
  })
  if(member){
   button('↩',board)
   button(t('خروج از دایره','Leave circle','Покинуть круг'),async()=>{
    if(!confirm(t('پروفایل اجتماعی و دوستی‌ها حذف شوند؟ سابقهٔ پیام‌ها از دسترس خارج می‌شود.','Remove social profile and friendships? Message history becomes inaccessible.','Удалить профиль и связи? Переписка станет недоступна.')))return
    const links=await bonds()
    await Promise.all(links.map(d=>F.deleteDoc(d.ref)))
    await F.deleteDoc(me);window.lessonStore?.setItem('leftLeague67','1');member=null;off();root.textContent=t('از میدان خارج شدی.','You left the Square.','Вы вышли из сообщества.')
   })
  }
 }
 const bonds=async()=> (await Promise.all(['a','b'].map(k=>F.getDocs(F.query(collection('bonds65'),F.where(k,'==',id)))))).flatMap(x=>x.docs)
 function chat(link,person){
  clear()
  const g=generation
  root.classList.add('direct82')
  const head=add('div','',root,'chatHead82')
  symbol(button('',board,head),'back',t('بازگشت','Back','Назад'))
  add('b',person.alias,head).dir='auto';avatar(add,head,person)
  let first=true
  const stream=add('section','',root,'message65')
  stream.dir='ltr';stream.lang='ru';stream.setAttribute('role','log')
  const lines=F.collection(link.ref,'lines')
  off=F.onSnapshot(F.query(lines,F.orderBy('at','desc'),F.limit(50)),snap=>{
   if(g!==generation||!alive)return
   const follow=first||stream.scrollHeight-stream.scrollTop-stream.clientHeight<55
   first=false
   const frag=doc.createDocumentFragment(),old=new Map([...stream.children].map(p=>[p.dataset.id,p]))
   for(const d of [...snap.docs].reverse()){
    const m=d.data(),existing=old.get(d.id)
    if(existing&&existing.querySelector('time')){frag.append(existing);continue}
    const bubble=add('p',m.text,frag,m.by===id?'mine':'')
    bubble.dataset.id=d.id
    time(add,bubble,m.at)
    if(m.text.startsWith('Давай сходим сюда: ')){
     const a=add('a','　↗ Яндекс Карты',bubble)
     a.target='_blank';a.rel='noopener noreferrer'
     a.href='https://yandex.ru/maps/?text='+encodeURIComponent(m.text.slice('Давай сходим сюда: '.length))
    }
   }
   stream.replaceChildren(frag)
   if(follow)stream.scrollTop=stream.scrollHeight
  },()=>{if(alive&&g===generation)error()})
  const bar=add('div','',root,'send82')
  const input=add('input','',bar);input.lang='ru';input.dir='ltr';input.placeholder='Только по-русски…';input.maxLength=320
  const tip=add('small')
  input.oninput=()=>{
   tip.replaceChildren()
   const s=input.value.trim()
   if(!s)return
   if(!russian(s)){tip.textContent=t('فقط حروف روسی و نشانه‌گذاری ساده','Russian letters and basic punctuation only','Только русские буквы и простая пунктуация');return}
   const fixed=check(s)
   if(fixed.text!==s)button('✦ '+fixed.text,()=>{input.value=fixed.text;tip.replaceChildren()},tip)
  }
  const send=button('',async()=>{
   const text=input.value.trim()
   if(!russian(text)){input.oninput();return}
   await F.addDoc(lines,{text,by:id,at:F.serverTimestamp()});doc.defaultView.P66?.earn('chat',Date.now())
   if(input.value.trim()===text){input.value='';tip.replaceChildren()}
  },bar)
  symbol(send,'send','Отправить')
  input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)send.click()}
  const picker=add('details')
  bar.prepend(symbol(button('',()=>picker.open=!picker.open,bar),'clip','Прикрепить'))
  add('summary','⌖ '+t('پیشنهاد مکان','Suggest a place','Предложить место'),picker)
  picker.ontoggle=async()=>{
   if(!picker.open||picker.querySelector('input'))return
   const filter=add('input','',picker),choices=add('section','',picker)
   filter.placeholder='Москва · Moscow'
   try{
    const list=await places()
    filter.oninput=()=>{
     choices.replaceChildren()
     const q=filter.value.trim().toLowerCase()
     list.filter(p=>p.terms.includes(q)).slice(0,8).forEach(p=>{
      button(p.ru+' · '+p.city,()=>{
       const name=(p.ru+', '+p.city).replace(/[^А-Яа-яЁё0-9 ,.!?«»():…—-]/gu,' ').trim()
       input.value='Давай сходим сюда: '+name
       input.oninput();picker.open=false;input.focus()
      },choices)
     })
    }
    filter.oninput()
   }catch{filter.remove();choices.remove();error()}
  }
 }
 async function board(){
  clear()
  const g=generation
  add('p','…')
  const [list,links]=await Promise.all([F.getDocs(F.query(collection('circle65'),F.orderBy('score','desc'),F.limit(40))),bonds()])
  const people=new Map(list.docs.map(d=>[d.id,d.data()]))
  people.set(id,member)
  const rel=new Map()
  for(const d of links){
   const b=d.data(),uid=b.a===id?b.b:b.a
   if(!rel.get(uid)?.data().accepted)rel.set(uid,d)
  }
  await Promise.all([...rel.keys()].filter(x=>!people.has(x)).map(async x=>{const p=await F.getDoc(profile(x));if(p.exists())people.set(x,p.data())}))
  if(!alive||g!==generation)return
  root.replaceChildren()
  const mine=add('div','',root,'chatHead82')
  avatar(add,mine,member)
  button(member.alias+' · '+score+' Шаг',edit,mine).dir='auto'
  symbol(button('',board,mine),'refresh',t('تازه‌سازی','Refresh','Обновить'))
  const search=add('input','',root,'search82')
  search.type='search';search.dir='auto';search.placeholder=t('جست‌وجوی دوستان','Search friends','Поиск друзей')
  search.oninput=()=>{for(const r of root.querySelectorAll('.peer65'))r.hidden=!r.querySelector('b').textContent.toLowerCase().includes(search.value.trim().toLowerCase())}
  const P=doc.defaultView.P66
  if(P){const a=P.get(),n=[...rel.values()].filter(x=>x.data().accepted).length;if(a.friends!==n){a.friends=n;P.save(a)}}
  if(focus&&rel.get(focus)?.data().accepted&&people.has(focus)){const k=focus;focus=null;return chat(rel.get(k),people.get(k))}
  const sorted=[...people].sort((a,b)=>b[1].score-a[1].score)
  function person([uid,p],rank,group,list85=root){
   const row=add('div','',list85,'peer65')
   avatar(add,row,p)
   const meta=add('div','',row)
   add('b',p.alias,meta).dir='auto'
   add('small',p.score+' Шаг',meta).dir='ltr'
   if(uid===id)return
   const d=rel.get(uid),state=d?.data()
   if(!d)button('＋ '+t('دعوت','Invite','Добавить'),async()=>{await F.setDoc(F.doc(db,'bonds65',id+'_'+uid),{a:id,b:uid,accepted:false});await board()},row)
   else if(group){
    if(state.accepted){
     const b=symbol(button('',()=>chat(d,p),row),'friends',t('پیام','Chat','Чат'))
     row.onclick=e=>{if(!e.target.closest('button'))b.click()}
     row.style.cursor='pointer'
    }
    else if(state.b===id)button('✓ '+t('پذیرش','Accept','Принять'),async()=>{await F.updateDoc(d.ref,{accepted:true});await board()},row)
    else add('small','◷',row)
    button('×',async()=>{if(confirm(t('لغو ارتباط؟','Remove connection?','Удалить связь?'))){await Promise.all(links.filter(x=>[x.data().a,x.data().b].includes(uid)).map(x=>F.deleteDoc(x.ref)));await board()}},row)
   }
  }
  if(rel.size){add('h4',t('دوستان و درخواست‌ها','Friends & requests','Друзья и заявки'));sorted.filter(([uid])=>rel.has(uid)).forEach(x=>person(x,0,true))}
  add('h4',t('پیشنهاد دوستی','Find friends','Знакомства'))
  const suggestions=add('div','',root,'suggest85')
  sorted.filter(([k])=>k!==id&&!rel.has(k)).slice(0,40).forEach(x=>person(x,0,false,suggestions))
 }
 try{
  clear();add('p','…')
  member=(await F.getDoc(me)).data()
  if(!member)return edit()
  if(member.score!==score){await F.updateDoc(me,{score});member.score=score}
  await board()
 }catch{error()}
}
