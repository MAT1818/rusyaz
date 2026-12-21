const dayKey=ms=>new Date(ms+10800000).toISOString().slice(0,10)
export function activity({user,auth,A,F,db,store}){
  const allowed=()=>user.uid===auth.currentUser?.uid
  let visit=1,seconds=0,mall=0,lessons=0,last=performance.now(),started=false
  const phone=matchMedia('(max-width:760px)').matches
  function elapsed(){
    const now=performance.now()
    if(allowed()&&started)seconds+=Math.min(95,(now-last)/1000)
    last=now
  }
  function report(){
    if(!allowed()||!navigator.onLine||!(visit||seconds>=1||mall||lessons))return
    const day=dayKey(Date.now()),uid=user.uid
    const inc=F.increment
    const data={day,uid,seen:F.serverTimestamp(),visits:inc(visit),phone:inc(phone?visit:0),desktop:inc(phone?0:visit),seconds:inc(Math.floor(seconds)),mall:inc(mall),lessons:inc(lessons)}
    const batch=[visit,Math.floor(seconds),mall,lessons]
    visit=0;seconds%=1;mall=lessons=0
    F.setDoc(F.doc(db,'activity',uid+'_'+day),data,{merge:true}).catch(()=>{visit+=batch[0];seconds+=batch[1];mall+=batch[2];lessons+=batch[3]})
  }
  function resume(){last=performance.now();started=!document.hidden;report()}
  addEventListener('pagehide',()=>{elapsed();started=false;report()})
  addEventListener('pageshow',resume)
  document.addEventListener('visibilitychange',()=>{elapsed();resume()})
  addEventListener('online',report)
  setInterval(()=>{if(started&&allowed()){elapsed();report()}},90000)
  window.miraEvent=k=>{if(allowed()){if(k==='mall')mall++;if(k==='lesson')lessons++}}
  resume()
  if(user.uid!=='qxRZgXEy4tT2hNTiCRqxeWXlgmY2')return
  window.showInsights=async()=>{
    if(auth.currentUser?.uid!==user.uid)return
    const d=document.createElement('dialog')
    d.dir=document.documentElement.dir;d.className='insights'
    d.setAttribute('aria-label','مدیریت میرا')
    d.innerHTML=`<div class="dash-head"><div><small>МИРА &nbsp; / &nbsp; مدیریت</small><h2>نبض فعالیت</h2></div><button aria-label="بستن" class="dismiss">×</button></div>
    <div class="tools"><div><button data-tab="people">کاربران</button><button data-tab="stats">گزارشات</button></div></div>
    <div class="result" role="status">دریافت آمار…</div>`
    document.body.append(d)
    d.querySelector('.dismiss').onclick=()=>d.close()
    d.onclose=()=>d.remove()
    d.showModal()
    const out=d.querySelector('.result')
    try{
      await A.reload(user)
      if(!user.emailVerified){
        out.innerHTML='<p>برای دسترسی به گزارش، ایمیل حساب مدیر باید تأیید بشه. بعد از تأیید، پنل رو دوباره باز کن.</p><button class="primary">ارسال لینک تأیید ایمیل</button>'
        out.querySelector('button').onclick=async e=>{
          e.target.disabled=true
          try{await A.sendEmailVerification(user);out.textContent='لینک تأیید ارسال شد. بعد از تأیید، پنل رو دوباره باز کن.'}
          catch{out.textContent='ارسال انجام نشد. کمی بعد دوباره تلاش کن.'}
        }
        return
      }
      await A.getIdToken(user,true)
      const now=Date.now(),days=Array.from({length:7},(_,i)=>dayKey(now-(6-i)*86400000))
      const q=F.query(F.collection(db,'activity'),F.where('day','>=',days[0]),F.where('day','<=',days[6]))
      const activityRows=(await F.getDocsFromServer(q)).docs.map(s=>s.data())
      const members=(await F.getDocsFromServer(F.collection(db,'members'))).docs.map(s=>({...s.data(),uid:s.id})).sort((a,b)=>b.seen.toMillis()-a.seen.toMillis())
      const ids=new Set(members.map(m=>m.uid))
      const rows=activityRows.filter(r=>ids.has(r.uid))
      const unique=arr=>new Set(arr.map(x=>x.uid)).size
      const sum=(k,r=rows)=>r.reduce((n,x)=>n+x[k],0)
      const n=v=>v.toLocaleString(document.documentElement.lang)
      let period=7
      const tabs=d.querySelectorAll('[data-tab]')
      function mark(key){tabs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===key))}
      function roster(target,period){
        const byId=new Map()
        for(const row of period){
          if(!byId.has(row.uid))byId.set(row.uid,[])
          byId.get(row.uid).push(row)
        }
        const list=document.createElement('section')
        const date=t=>t?.toDate().toLocaleDateString(document.documentElement.lang,{timeZone:'Europe/Moscow'})
        for(const person of members){
          const data=byId.get(person.uid)||[]
          if(target!==out&&!data.length)continue
          const row=document.createElement('div')
          row.style.cssText='padding:13px;border-bottom:1px solid #8da3c330;overflow-wrap:anywhere'
          const title=document.createElement('strong'),meta=document.createElement('small')
          title.translate=false;title.textContent=person.name+' · '+person.uid.slice(-6)
          meta.style.cssText='display:block;margin-top:6px;line-height:2'
          meta.textContent=target===out?'عضویت '+date(person.joined)+' · آخرین ورود '+date(person.seen):
            n(sum('visits',data))+' بازدید · '+n(Math.round(sum('seconds',data)/60))+' دقیقه · '+n(sum('lessons',data))+' درس · '+n(sum('mall',data))+' مسکو'
          row.append(title,meta);list.append(row)
        }
        const search=document.createElement('input')
        search.type='search';search.placeholder='جست‌وجو با نام یا شناسه'
        search.setAttribute('aria-label',search.placeholder)
        const empty=document.createElement('p')
        empty.textContent='کاربری با این مشخصات پیدا نشد.'
        empty.hidden=true
        const norm=s=>s.toLowerCase().replaceAll('ي','ی').replaceAll('ك','ک').trim()
        search.oninput=()=>{
          let found=0
          for(const row of list.children){
            row.hidden=!norm(row.firstChild.textContent).includes(norm(search.value))
            if(!row.hidden)found++
          }
          empty.hidden=!!found
        }
        list.className='member-list'
        if(list.childElementCount)target.append(search,list,empty)
        else{empty.textContent='هنوز داده‌ای برای این بخش نداریم.';empty.hidden=false;target.append(empty)}
      }
      function people(){
        mark('people')
        const today=members.filter(m=>dayKey(m.joined.toDate().getTime())===days[6]).length
        out.innerHTML='<div class="dash-grid"><div>کل کاربران<b>'+n(members.length)+'</b></div><div>عضویت امروز<b>'+n(today)+'</b></div><div>فعال در هفته<b>'+n(unique(rows.filter(r=>r.visits||r.seconds)))+'</b></div></div>'
        roster(out,rows)
      }
      tabs[0].onclick=people;tabs[1].onclick=()=>draw()
      function draw(){
        mark('stats')
        const dates=days.slice(-period)
        const records=rows.filter(x=>dates.includes(x.day))
        const total=k=>sum(k,records)
        const daily=dates.map(v=>sum('visits',records.filter(x=>x.day===v)))
        const active=unique(rows.filter(x=>x.seen?.toMillis()>now-180000))
        const visits=total('visits'),share=visits?Math.round(100*total('phone')/visits):0
        const stamp=new Date(now).toLocaleTimeString(document.documentElement.lang,{timeZone:'Europe/Moscow',hour:'2-digit',minute:'2-digit'})
        const stats=[['کاربر یکتا',unique(records)],['بازدید',visits],['شروع درس',total('lessons')],['ورود به مسکو',total('mall')]]
        const day=v=>new Date(v).toLocaleDateString(document.documentElement.lang,{weekday:'short',timeZone:'Europe/Moscow'})
        const peak=Math.max(1,...daily)
        out.innerHTML=`
        <div class="tools"><span>مسکو · ${stamp}</span><div>${[1,7].map(k=>'<button data-days="'+k+'" aria-pressed="'+(period===k)+'">'+(k===1?'امروز':'۷ روز اخیر')+'</button>').join('')}</div></div>
        <div class="pulse"><i></i><b>${n(active)}</b> کاربر فعال در ۳ دقیقهٔ اخیر</div>
        <div class="dash-grid">${stats.map(([label,value])=>'<div><span>'+label+'</span><b>'+n(value)+'</b></div>').join('')}</div>
        <div class="charts">
        <section><h3>بازدید روزانه</h3>
        <div class="bars">${daily.map((v,i)=>'<div><b>'+n(v)+'</b><i style="height:'+Math.max(3,95*v/peak)+'px"></i>'+day(dates[i])+'</div>').join('')}</div></section>
        <section><h3>سهم بازدید بر اساس صفحه</h3>
        <div class="device"><div class="ring" style="--pct:${share}%;--rest:${visits?'#ffc973':'#30435f'}"><b>${visits?n(share)+'٪':'—'}</b></div>
        <div><span>کوچک · ${n(total('phone'))}</span><span>بزرگ · ${n(total('desktop'))}</span></div></div></section></div>
        <div class="duration"><span>زمان حضور <b>${n(Math.round(total('seconds')/60))} دقیقه</b></span><span>میانگین هر بازدید <b>${n(Math.round(total('seconds')/(visits||1)))} ثانیه</b></span></div>
        <footer><p>${records.length?'':'هنوز آماری در این بازه ثبت نشده. '}آمار تجمیعی حساب‌های واردشده از زمان ثبت در نسخهٔ جدید. فعالیت آفلاین ممکن است با تأخیر یا ناقص ثبت شود.</p><button class="primary">تازه‌سازی آمار</button></footer>`
        const named=document.createElement('div')
        named.innerHTML='<h3>فعالیت کاربران ثبت‌شده</h3>'
        roster(named,records)
        out.append(named)
        out.querySelectorAll('[data-days]').forEach(b=>b.onclick=()=>{period=+b.dataset.days;draw()})
        out.querySelector('.primary').onclick=()=>{d.close();window.showInsights()}
      }
      draw()
    }catch{out.textContent='دریافت گزارش انجام نشد. اتصال اینترنت و تأیید ایمیل رو بررسی کن.'}
  }
}
