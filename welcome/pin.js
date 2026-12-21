// Public deployment URL only. An empty value preserves existing Firebase emails until deployment.
export const pinService=''
export const digits=s=>s.replace(/[۰-۹٠-٩]/g,c=>String(c.charCodeAt(0)&15)).replace(/[^0-9]/g,'').slice(0,6)
export async function exchange(action,email,challenge,code){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),30000)
  try{
    if(!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(pinService))throw Error()
    const res=await fetch(pinService,{method:'POST',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:controller.signal,body:JSON.stringify({action,email,challenge,code})})
    if(!res.ok)throw Error()
    const data=await res.json(),value=action==='send'?data.challenge:data.token
    if(data.error||typeof value!=='string'||!value)throw {pin:data.error||'service'}
    return value
  }catch(e){throw {pin:e.pin||'service'}}finally{clearTimeout(timer)}
}
