const dayKey=ms=>new Date(ms+10800000).toISOString().slice(0,10)
export function activity({user,auth,A,F,db,store}){
  const key='rus3.'+user.uid+'.metrics'
  const allowed=()=>user.uid===auth.currentUser?.uid&&store.getItem(key)==='yes'
  const opt=document.getElementById('metrics')
  opt.checked=allowed()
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
    visit=0;seconds%=1;mall=lessons=0
    F.setDoc(F.doc(db,'activity',uid+'_'+day),data,{merge:true}).catch(()=>{})
  }
  function resume(){last=performance.now();started=!document.hidden;report()}
  opt.onchange=()=>{store.setItem(key,opt.checked?'yes':'no');seconds=lessons=mall=0;resume()}
  document.addEventListener('visibilitychange',()=>{elapsed();resume()})
  addEventListener('online',report)
  setInterval(()=>{if(started&&allowed()){elapsed();report()}},90000)
  window.miraEvent=k=>{if(allowed()){if(k==='mall')mall++;if(k==='lesson')lessons++}}
  resume()
  if(user.uid!=='qxRZgXEy4tT2hNTiCRqxeWXlgmY2')return
  window.showInsights=async()=>{
    if(auth.currentUser?.uid!==user.uid)return
    const d=document.createElement('dialog')
    d.dir='rtl';d.className='insights'
    d.innerHTML=`<div class="dash-head"><button aria-label="بستن" class="dismiss">×</button><div><small>МИРА • ۳.۲</small><h2>گزارش فعالیت</h2></div><a target="_blank" rel="noopener" href="https://console.firebase.google.com/project/rusyaz/authentication/users">فهرست حساب‌ها ↗</a></div>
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
      const rows=(await F.getDocsFromServer(q)).docs.map(s=>s.data())
      const unique=arr=>new Set(arr.map(x=>x.uid)).size
      const sum=(k,r=rows)=>r.reduce((n,x)=>n+x[k],0)
      const n=v=>v.toLocaleString('fa-IR')
      const daily=days.map(v=>sum('visits',rows.filter(x=>x.day===v)))
      const today=rows.filter(x=>x.day===days[6])
      const active=unique(rows.filter(x=>x.seen?.toMillis()>now-180000))
      const visits=sum('visits'),share=100*sum('phone')/(visits||1)
      const stats=[['فعال در ۳ دقیقهٔ اخیر',active],['کاربران امروز',unique(today)],['کاربران هفته',unique(rows)],['دفعات باز شدن',visits],['شروع درس',sum('lessons')],['ورود به فروشگاه',sum('mall')],['دقیقه در برنامه',Math.round(sum('seconds')/60)],['میانگین دقیقه در هر بازدید',Math.round(sum('seconds')/60/(visits||1))]]
      out.innerHTML=`<p>هفت روز اخیر به وقت مسکو · ${new Date().toLocaleTimeString('fa-IR',{timeZone:'Europe/Moscow',hour:'2-digit',minute:'2-digit'})}</p>
      <div class="dash-grid">${stats.map(([label,value])=>'<div><b>'+n(value)+'</b>'+label+'</div>').join('')}</div>
      <h3>بازدید روزانه</h3><div class="bars">${daily.map((v,i)=>'<div><b>'+n(v)+'</b><i style="height:'+Math.max(2,94*v/Math.max(...daily,1))+'px"></i>'+new Date(days[i]).toLocaleDateString('fa-IR',{weekday:'short',timeZone:'Europe/Moscow'})+'</div>').join('')}</div>
      <h3>نمایش روی موبایل و دسکتاپ</h3>
      <div class="ratio"><i style="width:${share}%"></i></div>
      <p>صفحهٔ کوچک ${n(sum('phone'))} • صفحهٔ بزرگ ${n(sum('desktop'))}</p>
      <p>${rows.length?'':'هنوز فعالیتی ثبت نشده. '}فقط فعالیت آنلاین دستگاه‌هایی که در حساب کاربری گزارش‌دهی رو فعال کرده‌اند نمایش داده می‌شه. تعداد بازدید با تعداد ثبت‌نام فرق داره.</p><button class="primary">به‌روزرسانی</button>`
      out.querySelector('button').onclick=()=>{d.close();window.showInsights()}
    }catch{out.textContent='دریافت گزارش انجام نشد. اتصال اینترنت و تأیید ایمیل رو بررسی کن.'}
  }
}
