import {circle,russian} from './circle.js'
const faces=['🦊','🐻','🐳','🐧','🦉','🐼','🐈','🐯']
export function field(F,db,uid,store,still){
 const ref=(...parts)=>F.doc(db,...parts),coll=(...parts)=>F.collection(db,...parts),me=ref('circle65',uid)
 let start
 async function ensure(){
  if(!start)start=(async()=>{
   let member=(await F.getDoc(me)).data()
   if(!member&&still()&&store.getItem('leftLeague67')!=='1'){
    const num=crypto.getRandomValues(new Uint32Array(1))[0]
    member={alias:'Мира '+(100000+num%900000),face:num%8,score:0}
    await F.setDoc(me,member)
   }
   joined=!!member
   return member
  })().finally(()=>start=null)
  return start
 }
 let joined=null,cache=new Map(),session=0
 const name=()=>String(JSON.parse(store.getItem('profile')||'{}').name||'').replace(/[^a-zA-Zа-яА-ЯёЁ0-9آ-ی _-]/gu,'').trim().slice(0,60)||'Мира'
 const scoreRef=k=>ref('league66',k,'players',uid)
 const update=async pairs=>{
  if(!joined||!still())return
  const batch=F.writeBatch(db)
  for(const [k,score] of pairs)batch.set(scoreRef(k),{score})
  await batch.commit()
 }
 async function publish(pairs){
  try{if(!joined)await ensure();if(joined)await update(pairs)}catch{}
 }
 async function load(root,t,mode){
  const n=++session,doc=root.ownerDocument,win=doc.defaultView,P=win.P66,valid=()=>still()&&root.isConnected&&n===session
  const add=(tag,label='',parent=root,cls='')=>{
   const el=doc.createElement(tag);el.className=cls;el.textContent=label;parent.append(el);return el
  }
  const fail=()=>{if(valid())add('p',t('اتصال برقرار نشد. دوباره تلاش کن.','Connection failed. Retry.','Нет связи. Повторите попытку.'))}
  function btn(label,fn,parent=root){
   const b=add('button',label,parent);b.type='button'
   b.onclick=async()=>{b.disabled=true;try{await fn()}catch{fail()}finally{b.disabled=false}}
   return b
  }
  const title=p=>p?p.alias:'—'
  async function person(id){
   if(!cache.has(id))cache.set(id,Promise.resolve(F.getDoc(ref('circle65',id))).then(d=>d.data()))
   return cache.get(id)
  }
  const reload=()=>load(root,t,mode)
  root.replaceChildren()
  add('p','МИРА　·　…')
  let member
  try{
   member=await ensure()
   if(!valid())return
   root.replaceChildren();joined=!!member
   const pairs=P.scores(),alias=member?.alias||name(),score=Math.min(50000,pairs[0][1])
   if(!member){
    joined=false
    add('h2','Шаг　·　'+pairs[0][1])
    add('p',t('با عضویت در میدان، نام ثبت‌نامی، آواتار، امتیازها و نوشته‌هات برای اعضا نمایش داده می‌شن.','Members see your registered name, avatar, scores and public posts.','Участники видят ваше имя, аватар, баллы и публикации.'))
    btn(t('عضویت در میدان','Join the square','Вступить')+' · '+alias,async()=>{store.setItem("leftLeague67","0");await F.setDoc(me,{alias,face:member?.face??Math.max(0,faces.indexOf(JSON.parse(store.getItem('profile')||'{}').avatar)),score});await reload()})
    return
   }
   if(member.score!==score)await F.updateDoc(me,{alias,score})
   cache.clear()
   if(mode==='friends'){joined=null;return await circle(root,t,F,db,uid,score)}
   let mine69,relations=[]
   const nativeNames={fa:'فارسی',ru:'Русский',en:'English',ar:'العربية',fr:'Français',es:'Español',tr:'Türkçe',pt:'Português',vi:'Tiếng Việt',zh:'中文'}
   function attach(row,[id,points,p]){
    row.tabIndex=0;row.setAttribute('role','button')
    row.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();row.click()}}
    row.onclick=async()=>{
     if(!valid())return
     const d=add('dialog','',doc.body,'edition68 member69')
     d.onclose=()=>d.remove()
     const head=add('div','',d,'top68')
     btn('×',()=>d.close(),head);add('b','МИРА · Шаг',head)
     add('strong',faces[p.face]||'◇',d);add('h2',p.alias,d)
     add('b',points+' Шаг',d)
     const stats=add('section','',d),icons=add('aside','',d),actions=add('div','',d)
     d.showModal()
     const active=Number.isInteger(p.face)
     if(!active)add('p',t('هنوز وارد میدان نشده','Has not visited the Square yet','Ещё не в сообществе'),d)
     if(id!==uid){
      const rel=relations.filter(r=>[r.data().a,r.data().b].includes(id)),link=rel.find(x=>x.data().accepted)||rel[0]
      if(!link)btn(t('درخواست دوستی','Add friend','Добавить в друзья'),async()=>{
       await F.setDoc(ref('bonds65',uid+'_'+id),{a:uid,b:id,accepted:false})
       d.close();await reload()
      },actions).disabled=!active
      else if(!link.data().accepted){
       if(link.data().b===uid)btn(t('پذیرفتن درخواست','Accept','Принять'),async()=>{await F.updateDoc(link.ref,{accepted:true});d.close();await reload()},actions)
       else add('small',t('در انتظار پذیرش','Request pending','Заявка отправлена'),actions)
      }
      btn(t('پیام','Message','Сообщение'),async()=>{
       d.close();joined=null;session++;await circle(root,t,F,db,uid,score,id)
      },actions).disabled=!link?.data().accepted
     }
     let v
     try{if(active)v=id===uid?mine69:(await F.getDoc(ref('profiles69',id))).data()}catch{add('small',t('خطای دریافت','Unavailable','Нет связи'),d)}
     if(!valid()||!d.open)return
     const medals=P.medals()
     for(const [label,value] of [[t('زبان مادری','Native language','Родной язык'),nativeNames[v?.native]],[t('دوستان','Friends','Друзья'),v?.friends],[t('روزهای فعال','Active days','Активные дни'),v?.days],[t('مدال‌ها','Medals','Медали'),v&&medals.filter((_,i)=>v.medals&(1<<i)).length]]){
      const a=add('article','',stats);add('small',label,a);add('b',value??'—',a)
     }
     medals.forEach(([label],i)=>{
      if(!(v?.medals&(1<<i)))return
      const icon=add('i','',icons);icon.title=label;icon.setAttribute('aria-label',label)
      icon.style.backgroundImage='url(ui/gems'+(i>=12?'2':'')+'.webp)'
      icon.style.backgroundPosition=i%4*100/3+'% '+Math.floor(i%12/4)*50+'%'
     })
    }
   }
   if(mode==='league'){
    const links=await Promise.all(['a','b'].map(key=>F.getDocs(F.query(coll('bonds65'),F.where(key,'==',uid)))))
    if(!valid())return
    const state=P.get()
    state.friends=new Set(links.flatMap(x=>x.docs.map(d=>d.data()).filter(v=>v.accepted).map(v=>v.a===uid?v.b:v.a))).size
    P.save(state)
    relations=links.flatMap(x=>x.docs)
    let native=''
    try{const k=JSON.parse(store.getItem('welcomeV1')||'{}').lang;if(Object.hasOwn(nativeNames,k))native=k}catch{}
    mine69={native,days:Object.keys(state.days||{}).length,friends:state.friends,medals:P.medals().reduce((a,[,on],i)=>on?a|(1<<i):a,0)}
    try{
     const r=ref('profiles69',uid),prev=(await F.getDoc(r)).data()
     if(!native&&prev?.native)mine69.native=prev.native
     if(still()&&Object.keys(mine69).some(k=>prev?.[k]!==mine69[k]))await F.setDoc(r,mine69)
    }catch{fail()}
   }
   if(mode==='wall')return await wall()
   await update(pairs)
   if(!valid())return
   const head=add('div','',root,'pod66')
   if(/^Мира [0-9]{6}$/.test(alias)){
    add('small',t('نام مستعار تو','Your alias','Ваш псевдоним')+' · '+alias,root)
    btn(t('نمایش نام ثبت‌نامی','Show my profile name','Показывать моё имя')+' · '+name(),async()=>{await F.updateDoc(me,{alias:name()});await reload()})
   }
   const buttons=add('div','',root,'switch66'),rows=add('div')
   const roster=async()=>{
    const docs=async path=>{
     const list=[]
     let cursor
     do{
      const page=(await F.getDocs(F.query(coll(path),...(cursor?[F.startAfter(cursor)]:[]),F.limit(40)))).docs
      list.push(...page);cursor=page.length===40?page.at(-1):null
     }while(cursor&&still())
     return list
    }
    const [seeds,active]=await Promise.all([docs('roster68'),docs('circle65')])
    const all=new Map(active.map(d=>[d.id,d.data()]))
    const add=id=>{if(!all.has(id))all.set(id,{alias:'Мира · '+id.slice(-5)})}
    for(const d of seeds)add(d.id)
    if(uid==='qxRZgXEy4tT2hNTiCRqxeWXlgmY2'&&still()){
     const registered=(await F.getDocs(coll('members'))).docs
     const missing=registered.filter(d=>!all.has(d.id))
     for(let i=0;i<missing.length&&still();i+=8){
      const b=F.writeBatch(db)
      for(const d of missing.slice(i,i+8))b.set(ref('roster68',d.id),{score:0})
      await b.commit()
      for(const d of missing.slice(i,i+8))add(d.id)
     }
    }
    return all
   }
   const pool=roster().catch(()=>{if(valid())fail();return new Map()})
   const players=(k,count)=>F.getDocs(F.query(coll('league66',k,'players'),F.orderBy('score','desc'),F.limit(count)))
   let index=0,unsub=()=>{}
   async function ranks(i){
    index=i;unsub()
    for(const [j,x] of [...buttons.children].entries())x.setAttribute('aria-pressed',String(i===j))
    const [key,points]=P.scores()[i]
    head.textContent='Шаг  ·  '+points
    const q=F.query(coll('league66',key,'players'),F.orderBy('score','desc'),F.limit(40))
    unsub=F.onSnapshot(q,async snap=>{
     try{
      let ranked=snap.docs
      while(ranked.length&&ranked.length%40===0&&valid()){
       const page=(await F.getDocs(F.query(coll('league66',key,'players'),F.orderBy('score','desc'),F.startAfter(ranked.at(-1)),F.limit(40)))).docs
       if(!page.length)break
       ranked=ranked.concat(page)
      }
      const data=(await Promise.all(ranked.map(async d=>[d.id,d.data().score,await person(d.id)]))).filter(x=>x[2])
      const seen=new Set(data.map(x=>x[0]))
      for(const [id,p] of await pool)if(!seen.has(id))data.push([id,0,p])
      if(!valid()||index!==i)return
      head.replaceChildren();rows.replaceChildren();add('small',t('شرکت‌کنندگان','Players','Участники')+' · '+data.length,head)
      const mine=data.findIndex(x=>x[0]===uid)
      add('small',t('رتبهٔ من','My rank','Место')+'　'+(mine<0||!data[mine][1]?'—':mine+1)+'　·　'+(data[mine]?.[1]??points)+' Шаг',head)
      const podium=add('div','',head)
      for(const j of [1,0,2]){
       if(!data[j]||!data[j][1])continue
       const [,v,p]=data[j],slot=add('div','',podium,'slot'+j)
       attach(slot,data[j]);add('strong',['♛','Ⅱ','Ⅲ'][j],slot);add('b',title(p),slot);add('span',v,slot)
      }
      data.forEach(([id,v,p],j)=>{
       const row=add('article','',rows,'line66'+(id===uid?' self66':''))
       attach(row,data[j]);add('small',v?'# '+(j+1):'—',row);add('b',title(p),row);add('strong',v+' Шаг',row)
      })
     }catch{fail()}
    },fail)
   }
   ;[t('هفته','Week','Неделя'),t('ماه','Month','Месяц'),t('سال','Year','Год')].forEach((v,i)=>btn(v,()=>ranks(i),buttons))
   const guard=new MutationObserver(()=>{if(!valid()){unsub();guard.disconnect()}})
   guard.observe(doc.body,{childList:true,subtree:true})
   ranks(0)
   add('p',t('هر دقیقهٔ فعالیت ۱ قدم، مرور هر واژه و پیام تمرینی ۲، بازدید ۴، آزمون ۵، مأموریت ۱۰ و مرحله ۱۵ قدم. هر مورد روزی یک بار، تا ۵۰ مورد از هر نوع و ۹۰ دقیقه. دوره‌ها به وقت مسکو از نو شروع می‌شن.','Active minute +1, word or chat +2, visit +4, quiz +5, mission +10, stage +15. Unique activities daily, up to 50 per type and 90 minutes. Resets on Moscow time.','Минута +1, слово или чат +2, место +4, тест +5, задание +10, этап +15. До 50 разных действий каждого вида и 90 минут в день. Время московское.'))
   for(const k of P.past()){
    if(P.get().checked?.[k])continue
    const first=(await players(k,1)).docs[0]
    const p=P.get();(p.checked??={})[k]=true
    if(first?.id===uid&&first.data().score>0)(p.wins??={})[k]=true
    P.save(p)
   }
  }catch{fail()}
  async function wall(){
   const board=coll('wall66')
   const entry=(box,send,limit=320)=>{
    const x=add('textarea','',box);x.rows=2;x.dir='ltr';x.lang='ru';x.placeholder='Что нового?';x.maxLength=limit
    const msg=add('small','',box)
    btn('Опубликовать',async()=>{
     const text=x.value.trim()
     if(!russian(text)){msg.textContent='Только по-русски';return}
     await send(text);x.value='';msg.textContent=''
    },box)
    return x
   }
   root.replaceChildren()
   const composer=add('div'),select=add('select','',composer)
   add('option','⌖ Выбрать место',select).value=''
   const places=await (await fetch(new URL('../explore/places.json',import.meta.url))).json()
   const dict=new Map(places.map(z=>[z.id,z]))
   for(const z of places)add('option',z.ru+' · '+z.city,select).value=z.id
   const input=entry(composer,async text=>{await F.addDoc(board,{text,uid,at:F.serverTimestamp(),place:select.value});await reload()})
   select.onchange=()=>{if(select.value&&!input.value)input.value='Кто хочет пойти вместе?'}
   btn('↻',reload,composer)
   const posts=await F.getDocs(F.query(board,F.orderBy('at','desc'),F.limit(20)))
   if(posts.empty)add('p','Здесь появятся первые записи.')
   async function paint(d,item){
    const v=d.data(),a=add('b',title(await person(v.uid)),item)
    if(v.uid===uid)btn('×',async()=>{if(confirm('Удалить?')){await F.deleteDoc(d.ref);item.remove()}},a)
    add('p',v.text,item).dir='ltr'
    const z=dict.get(v.place)
    if(z){const link=add('a','⌖ '+z.ru+' · '+z.city,item);link.href='https://yandex.ru/maps/?pt='+z.lon+','+z.lat+'&z=16';link.target='_blank';link.rel='noopener'}
   }
   await Promise.all(posts.docs.map(async d=>{
    const item=add('section','',root,'post66')
    await paint(d,item)
    const likes=F.collection(d.ref,'likes'),comments=F.collection(d.ref,'comments')
    const state=await F.getDocs(likes)
    let liked=state.docs.some(x=>x.id===uid),count=state.size
    const like=btn('',async()=>{
     const l=F.doc(likes,uid)
     if(liked)await F.deleteDoc(l);else await F.setDoc(l,{at:F.serverTimestamp()})
     count+=liked?-1:1;liked=!liked;refresh()
    },item)
    function refresh(){like.textContent=(liked?'♥ ':'♡ ')+count}
    refresh()
    const detail=add('details','',item);add('summary','Комментарии',detail)
    const list=add('div','',detail)
    async function read(){
     const posts=await F.getDocs(F.query(comments,F.orderBy('at','desc'),F.limit(30)))
     list.replaceChildren()
     for(const c of posts.docs)await paint(c,add('article','',list))
    }
    detail.ontoggle=()=>{if(detail.open)read().catch(fail)}
    entry(detail,async text=>{await F.addDoc(comments,{text,uid,at:F.serverTimestamp(),place:''});await read()})
   }))
  }
 }
 return {load,publish}
}
