// The email contains a single-use Firebase link. Keep it out of storage and logs.
export function emailCode(value){
 let raw=value.trim()
 for(let n=0;n<3;n++){
   if(!/^https?:/i.test(raw))return /^[a-zA-Z0-9_-]{1,2048}$/.test(raw)?raw:''
   const u=new URL(raw)
   if(u.hash.startsWith('#verify=')){
     raw=u.hash.slice(8)
     if(!/^https?:/i.test(raw))raw=decodeURIComponent(raw)
     continue
   }
   if(u.searchParams.has('mode')&&u.searchParams.get('mode')!=='resetPassword')return ''
   return u.searchParams.get('oobCode')||''
 }
 return ''
}
