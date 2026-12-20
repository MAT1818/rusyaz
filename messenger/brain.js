// No conversation data goes to the model host. Only the pinned weights are fetched.
const url='https://huggingface.co/unsloth/Qwen3-0.6B-GGUF/resolve/50968a4468ef4233ed78cd7c3de230dd1d61a56b/Qwen3-0.6B-Q4_K_M.gguf'
const size=396705472
const bucket='mira-weights-1'
const partSize=8*1024*1024
const file=i=>url+'?part='+i
async function restore(cache){
 if(!await cache.match(url))return null
 const blobs=[]
 for(let pos=0;pos<size;pos+=partSize){
  const piece=await cache.match(file(pos))
  if(!piece){await cache.delete(url);return null}
  blobs.push(await piece.blob())
 }
 return new Blob(blobs)
}
async function persist(cache,blob){
 for(let pos=0;pos<size;pos+=partSize)await cache.put(file(pos),new Response(blob.slice(pos,pos+partSize)))
 await cache.put(url,new Response('complete'))
}
const runtime=new URL('./runtime/wllama.wasm',import.meta.url).href
let engine,opening,queue=Promise.resolve(),cancel
const clean=s=>s.replace(/<\||\|>|<\/?think>/gi,' ').trim()
export async function cached(){
 try{return !!await (await caches.open(bucket)).match(url)}catch{return false}
}
export function ready(){return !!engine}
export function stop(){cancel?.abort()}
export async function remove(){
 stop()
 await opening?.catch(()=>{})
 await queue.catch(()=>{})
 const old=engine;engine=null
 await old?.exit()
 await caches.delete(bucket)
}
export async function load(progress,allowDownload=true){
 if(engine)return
 if(opening)return opening
 const controller=new AbortController()
 cancel=controller
 opening=(async()=>{
  const cache=await caches.open(bucket)
  let blob=await restore(cache)
  if(!blob){
   if(!allowDownload)throw Error('cache miss')
   const response=await fetch(url,{signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer'})
   if(!response.ok||!response.body)throw Error('download')
   const reader=response.body.getReader()
   let received=0
   const stream=new ReadableStream({
    async pull(out){
     try{
      const {value,done}=await reader.read()
      if(done){if(received!==size)throw Error('size');out.close();return}
      received+=value.length
      if(received>size)throw Error('size')
      progress(Math.floor(received*100/size));out.enqueue(value)
     }catch(e){out.error(e)}
    },cancel(){return reader.cancel()}
   })
   blob=await new Response(stream).blob()
   try{await persist(cache,blob)}catch{await caches.delete(bucket)}
  }
  progress(100)

  if(blob.size!==size||await blob.slice(0,4).text()!=='GGUF'){await cache.delete(url);throw Error('bad file')}
  const {Wllama}=await import('./runtime/wllama.js')
  const quiet=()=>{}
  const model=new Wllama({'single-thread/wllama.wasm':runtime},{logger:{log:quiet,debug:quiet,warn:quiet,error:quiet}})
  try{
   await model.loadModel([blob],{n_ctx:1536,n_batch:128,n_threads:1})
   controller.signal.throwIfAborted()
   engine=model
  }catch(e){try{await model.exit()}catch{}throw e}
 })()
 try{await opening}finally{opening=null;cancel=null}
}
const personas=['Анна, бариста','Максим, гид','София, библиотекарь','Тимур, фотограф','Лиза, музыкант']
export function generate(id,log,mode,onToken,signal){
 const job=async()=>{
  signal.throwIfAborted()
  if(!engine)throw Error('not ready')
  const task=mode==='reply'?'Ты '+personas[id]+'. Ответь другу на русском в 1–2 коротких предложениях по теме. Обращайся на ты.':
   mode==='correct'?'Исправь ошибки в русском тексте. Сохрани смысл. Выведи только исправленный текст.':
   mode==='translate'?'Translate to '+(id===1?'Persian':'English')+'. Output the translation only.':
   'Напиши новый короткий текст по-русски на тему сообщения. Только текст.'
  const turn=(role,s)=>'<|im_start|>'+role+'\n'+clean(s)+'<|im_end|>\n'
  const context=log.slice(mode==='reply'?-3:-1).map((m,i,items)=>turn(m.mine?'user':'assistant',m.line[0].slice(0,i===items.length-1?500:120))).join('')
  const prompt=turn('system',task+' /no_think')+context+'<|im_start|>assistant\n<think>\n\n</think>\n\n'
  const tokens=await engine.tokenize(prompt,true)
  if(tokens.length>1320)throw Error('too long')
  const out=await engine.createCompletion(prompt,{nPredict:mode==='correct'?185:100,useCache:true,stopTokens:[151645],abortSignal:signal,
    sampling:{temp:mode==='correct'?.1:.56,top_k:20,top_p:.92,penalty_repeat:1.12},
    onNewToken:(n,p,s)=>{if(!signal.aborted)onToken(clean(s))}})
  signal.throwIfAborted()
  const result=clean(out.replace(/<think>[\s\S]*?<\/think>/gi,''))
  if(!result||mode!=='translate'&&!/[а-яё]/i.test(result))throw Error('invalid answer')
  return result
 }
 const next=queue.then(job,job)
 queue=next.catch(()=>{})
 return next
}
