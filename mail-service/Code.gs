// Server-only Google Apps Script. No API credentials, codes or passwords in the client bundle.
const PROJECT = 'rusyaz'
function result_(value){
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON)
}
function doPost(e){
  if(!e.postData || e.postData.length>1024)return result_({error:'invalid'})
  const lock=LockService.getScriptLock()
  if(!lock.tryLock(3500))return result_({error:'busy'})
  try{
    const body=JSON.parse(e.postData.contents)
    return result_(handle_(body))
  }catch(_){return result_({error:'service'})}
  finally{lock.releaseLock()}
}
function handle_({email,action,challenge,code}){
  if(typeof email!=='string'||email.length>254||!/^[a-z0-9._+%-]+@[a-z0-9.-]+\.[a-z]{2,63}$/i.test(email))return {error:'invalid'}
  email=email.toLowerCase()
  const props=PropertiesService.getScriptProperties(),now=Date.now()
  let key=props.getProperty('key')
  if(!key){key=Utilities.getUuid()+Utilities.getUuid();props.setProperty('key',key)}
  const mac=s=>Utilities.computeHmacSha256Signature(s,key)
  const hash=s=>Utilities.base64EncodeWebSafe(mac(s))
  const id='otp.'+hash(email)
  const r=JSON.parse(props.getProperty(id)||'{}')
  const digits=nonce=>{
    const bytes=mac('Mira|'+email+'|'+nonce)
    return String(bytes.slice(0,6).reduce((a,b)=>a*256+(b&255),0)%1000000).padStart(6,'0')
  }
  if(action==='send'){
    if(now<r.sent+60000||now<r.blocked)return {error:'rate'}
    const recent=(r.history||[]).filter(t=>t>now-3600000)
    if(recent.length>=4||MailApp.getRemainingDailyQuota()<1)return {error:'rate'}
    const bucket=JSON.parse(props.getProperty('sends')||'[]').filter(t=>t>now-60000)
    if(bucket.length>=10)return {error:'rate'}
    props.setProperty('sends',JSON.stringify([...bucket,now]))
    const nonce=Utilities.getUuid()
    const otp=digits(nonce)
    MailApp.sendEmail({name:'Mira',to:email,subject:'Mira · کد تأیید ایمیل | Verification code',
      body:'Mira verification code: '+otp+'\nValid for 5 minutes. Never share this code. If you did not request it, ignore this email.',
      htmlBody:'<div style="font-family:Arial,sans-serif;background:#081b35;color:#fff;text-align:center;padding:32px"><b style="color:#ffdc91;letter-spacing:5px">МИРА</b><p dir="rtl">کد تأیید ایمیل شما در میرا</p><p style="font-size:36px;font-weight:bold;letter-spacing:7px;color:#99f5de" dir="ltr">'+otp+'</p><p dir="rtl">این کد تا پنج دقیقه اعتبار دارد. آن را به هیچ‌کس ندهید. اگر درخواست نکرده‌اید، این ایمیل را نادیده بگیرید.</p><small>Valid for 5 minutes. Never share this code.</small></div>'})
    props.setProperty(id,JSON.stringify({nonce,sent:now,tries:0,history:[...recent,now]}))
    if(!props.getProperty('cleanup')||+props.getProperty('cleanup')<now-3600000){
      const all=props.getProperties()
      for(const k in all)if(k.startsWith('otp.')&&JSON.parse(all[k]).sent<now-3600000)props.deleteProperty(k)
      props.setProperty('cleanup',String(now))
    }
    return {challenge:nonce}
  }
  if(action!=='verify'||!r.nonce||r.nonce!==challenge||now>=r.sent+300000||r.tries>=5||r.used)return {error:'expired'}
  r.tries++
  if(typeof code!=='string'||!/^\d{6}$/.test(code)||digits(r.nonce)!==code){
    if(r.tries>=5)r.blocked=now+600000
    props.setProperty(id,JSON.stringify(r))
    return {error:r.tries===5?'rate':'wrong'}
  }
  // The token is minted for this verified address only, with no second email.
  const response=UrlFetchApp.fetch('https://identitytoolkit.googleapis.com/v1/projects/'+PROJECT+'/accounts:sendOobCode',{
    method:'post',contentType:'application/json',muteHttpExceptions:true,followRedirects:false,
    headers:{Authorization:'Bearer '+ScriptApp.getOAuthToken(),'X-Goog-User-Project':PROJECT},
    payload:JSON.stringify({requestType:'PASSWORD_RESET',email,returnOobLink:true})
  })
  if(response.getResponseCode()!==200)return {error:'service'}
  const link=JSON.parse(response.getContentText()).oobLink||''
  const match=link.match(/[?&]oobCode=([A-Za-z0-9_-]+)/)
  if(!match)return {error:'service'}
  r.used=true
  props.setProperty(id,JSON.stringify(r))
  return {token:match[1]}
}
