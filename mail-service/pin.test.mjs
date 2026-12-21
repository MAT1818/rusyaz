import {test} from 'node:test'
import assert from 'node:assert/strict'
import {randomUUID,createHmac} from 'node:crypto'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8')
function setup(){
 let now=Date.now(),mail
 const store=new Map(),email='test@example.org'
 const context=vm.createContext({
  Date:{now:()=>now},Utilities:{getUuid:randomUUID,computeHmacSha256Signature:(s,k)=>createHmac('sha256',k).update(s).digest(),base64EncodeWebSafe:b=>b.toString('base64url')},
  PropertiesService:{getScriptProperties:()=>({getProperty:k=>store.get(k),setProperty:(k,v)=>store.set(k,v),getProperties:()=>Object.fromEntries(store),deleteProperty:k=>store.delete(k)})},
  MailApp:{getRemainingDailyQuota:()=>90,sendEmail:m=>mail=m},ScriptApp:{getOAuthToken:()=>''},
  UrlFetchApp:{fetch:(_,o)=>{
   assert.deepEqual(JSON.parse(o.payload),{email,requestType:'PASSWORD_RESET',returnOobLink:true})
   return {getResponseCode:()=>200,getContentText:()=>JSON.stringify({oobLink:'https://example.org/?oobCode=test-token'})}
  }}
 })
 vm.runInContext(read('Code.gs'),context)
 const send=()=>context.handle_({action:'send',email})
 const sent=send(),code=mail.body.match(/\b\d{6}\b/)[0]
 assert.equal(mail.to,email)
 assert.ok(!mail.body.includes('https:')&&!mail.htmlBody.includes('https:'))
 assert.deepEqual(Object.keys(sent),['challenge'])
 return {send,advance:n=>now+=n,verify:(override={})=>context.handle_({action:'verify',email,code,...sent,...override})}
}
test('address binding, resend delay, one-use redemption',()=>{
 const t=setup()
 assert.equal(t.send().error,'rate')
 assert.equal(t.verify({email:'other@example.org'}).error,'expired')
 assert.equal(t.verify().token,'test-token')
 assert.equal(t.verify().error,'expired')
})
test('lockout, expiry, replacement',()=>{
 const t=setup()
 for(let n=0;n<5;n++)assert.equal(t.verify({code:'bad'}).error,n===4?'rate':'wrong')
 assert.equal(t.verify().error,'expired')
 t.advance(70000);assert.equal(t.send().error,'rate')
 const x=setup();x.advance(300000);assert.equal(x.verify().error,'expired')
 const y=setup();y.advance(61000);assert.ok(y.send().challenge);assert.equal(y.verify().error,'expired')
})
test('Persian, Arabic and leading zeros',async()=>{
 const {digits}=await import('data:text/javascript;base64,'+Buffer.from(read('../welcome/pin.js')).toString('base64'))
 assert.equal(digits('۰۱۲ ٣٤5'),'012345')
})
