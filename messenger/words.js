const alphabet='оеаинтсрвлкмдпуяызьбгчйхжшюцщэфъ'
let loading
async function index(){
 const r=await fetch(new URL('./ru.bin',import.meta.url))
 if(!r.ok)throw Error('dictionary')
 const raw=await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).text()
 const blocks=new Map()
 let i=1
 while(i<raw.length){
  const prefix=raw.slice(i,i+2)
  if(!blocks.has(prefix))blocks.set(prefix,[i-1,i])
  const j=raw.indexOf('\n',i)
  if(j<0)break
  blocks.get(prefix)[1]=j+1
  i=j+1
 }
 const chunks=new Map()
 return w=>{
  const k=w.slice(0,2),range=blocks.get(k)
  if(!range)return false
  if(!chunks.has(k))chunks.set(k,raw.slice(...range))
  return chunks.get(k).includes('\n'+w+'\n')
 }
}
function variants(w,known){
 const answers=new Set()
 const add=s=>{if(known(s))answers.add(s)}
 for(let i=0;i<=w.length;i++){
  const a=w.slice(0,i),b=w.slice(i)
  if(b)add(a+b.slice(1))
  if(b.length>1)add(a+b[1]+b[0]+b.slice(2))
  for(const c of alphabet){
   if(b)add(a+c+b.slice(1))
   add(a+c+b)
  }
  if(answers.size>4)break
 }
 return [...answers].slice(0,4)
}
self.onmessage=async({data})=>{
 try{
  const known=await (loading??=index())
  for(const m of data.text.matchAll(/[а-яё]+/giu)){
   const w=m[0].toLowerCase().replaceAll('ё','е')
   if(w.length<4||w.length>22||known(w)||m.index>0&&m[0][0]!==w[0])continue
   const words=variants(w,known)
   if(words.length){postMessage({id:data.id,at:m.index,word:m[0],words});return}
  }
  postMessage({id:data.id})
 }catch{loading=null;postMessage({id:data.id,offline:true})}
}
