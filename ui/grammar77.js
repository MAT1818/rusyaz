import {forms} from './forms.js'
import {transfer,verbScenes} from './transfer77.js'
import {rows,anchors} from './verb-data.js'
import {contexts} from './practice76.js'

export const cases77={...transfer}
for(const i of Object.values(anchors).flat()){
 const [, , , , ,left,right]=rows[i]
 const n=i<300?i/5:i-240
 cases77['verb'+i]=verbScenes[n].map(line=>line.replace(/\*([01])/,(_,side)=>
  '['+[left[7],right[7]][+side]+'/'+[right[7],left[7]][+side]+']'))
}
for(const k of Object.keys(contexts))cases77[k]=[...cases77[k],contexts[k]]

const lemmas={}
for(const list of Object.values(transfer))for(const example of list){
 const a=example.split('[')[1].split('/')[0]
 if(forms[a]&&a!=='это')lemmas[a]=forms[a]
}
// Store a whole observation together. Several right answers immediately after a mistake
// do not count as successful spaced retrieval.
export function observe(old,success,now,session,variant){
 const same=old?.session===session
 const due=!old||now>=old.due||session>=old.after
 const step=!success?0:!old?1:!same&&due?Math.min(5,old.step+1):old.step
 const keep=success&&old&&(same||!due)
 return {step,session,ts:now,last:variant??old?.last,misses:(old?.misses||0)+Number(!success),
  due:keep?old.due:now+[0,1,3,7,14,30][step]*86400000,
  after:keep?old.after:session+[1,3,7,14,28,55][step]}
}

// Runs in the lesson engine's lexical scope, just like practice76.
function grammar(data,advance,base){
 const key=id=>id.split('-').pop()
 const pool=id=>data[key(id)]
 const scheduled=()=>D.grammar77??={}
 const count=()=>D.round77||0
 const isGrammar=id=>!!pool(id)
 const cue='Choose the form that fits|صورت مناسب را در جمله انتخاب کن|Choisis la forme correcte|اختر الصيغة المناسبة|Chọn dạng phù hợp|选择正确形式|Escolha a forma correta|Elige la forma correcta|Uygun biçimi seç'
 const write='Write the correct form|شکل درست را بنویس|Écris la bonne forme|اكتب الصيغة الصحيحة|Viết dạng đúng|写出正确形式|Escreva a forma certa|Escribe la forma correcta|Doğru biçimi yaz'
 function rule(s){return s.card?.rule||s.hint||s.title.ru}
 function seen(id){
  const r=scheduled()[id]
  if(r)return r
  if(D.wl?.[id])return {step:0,due:0,after:0,misses:1,ts:0}
 }
 function priority(id){
  const r=seen(id)
  if(!r)return 0
  if(r.after>count()&&r.due>Date.now())return -1
  return (r.step===0&&r.ts?15:10)-r.step+Math.min(2,r.misses/4)+Math.min(3,(Date.now()-r.ts)/86400000)
 }
 function make(id,n,typed=false,rv=false){
  const sp=P[id],line=pool(id)[n],m=line.match(/\[([^/]+)\/([^\]]+)\]/)
  const [,a,b]=m,full=line.replace(m[0],a),gap=line.replace(m[0],'_____')
  const prompt=sp.verbCards?sp.verbCards[0].v.slice(0,2).join(' / '):base[a]||shuf([a,b]).join(' / ')
  const why=full+'|'+full
  const w=[[b,why,'E2']]
  const it=typed?{t:'typed',p:write,ru:gap+'　('+prompt+')',a:[a],show:a,w,lv:3}
   :mc({p:cue,ru:gap,a,w,lv:2})
  const q=toQ(sp,it,'apply'+n)
  q.hint=rule(sp);q.variant77=n;q.example77=full;q.rv=rv?1:0
  return q
 }
 function bank(id){
  const s=P[id],last=seen(id)?.last
  const rows=pool(id),seq=shuf([0,1]).sort((a,b)=>Number(a===last)-Number(b===last))
  if(rows.length>2)seq.push(2)
  const items=seq.map(n=>make(id,n))
  const old=bankOf(s).filter(x=>['build','gap','contrast','custom','transfer','form','person','spell','listen','typed'].includes(x.k))
  const sorted=shuf(old).sort((a,b)=>Number(!!a.say)-Number(!!b.say))
  for(const x of sorted){
   if(['typed','spell'].includes(x.k)&&!s.verbCards&&!x.ru)continue
   if(x.t==='mc'&&!x.ru&&!x.say&&x.k!=='transfer')continue
   if(x.say&&!s.contrast&&!s.verbCards)continue
   const q=toQ(s,x,'test'+bankOf(s).indexOf(x))
   if(q&&(!q.opts||q.opts.length>1)){q.hint=rule(s);items.push(q)}
  }
  return items
 }
 function check(s){
  const at=ORD.indexOf(s.id),review=s.type==='R'
  const scope=ORD.filter((id,i)=>isGrammar(id)&&(s.type==='G'?levelOf(id)===levelOf(s.id):P[id].season===s.season)&&(!['X','R'].includes(s.type)||i<at))
  if(review){
   const prior=ORD.slice(0,at).filter(id=>isGrammar(id)&&P[id].season!==s.season&&priority(id)>0&&D.res[id]?.done)
   scope.push(...prior.sort((a,b)=>priority(b)-priority(a)).slice(0,3))
  }
  const buckets=shuf(scope).map(id=>({id,items:bank(id)}))
  if(review)buckets.sort((a,b)=>priority(b.id)-priority(a.id))
  // Cover distinct rules first, rotate across chapters in the level gate.
  const groups={}
  for(const b of buckets)(groups[P[b.id].season]??=[]).push(b)
  const order=[]
  while(order.length<buckets.length)for(const g of Object.values(groups))if(g.length)order.push(g.shift())
  const out=[],used=new Set()
  for(let turn=0;turn<30&&out.length<s.n;turn++){
   for(const b of order){
    if(out.length>=s.n)break
    while(b.items.length){
     const q=b.items.shift()
     const fp=nz(q.example77||q.say||q.html)
     if(used.has(fp))continue
     used.add(fp)
     q.rv=review?1:0
     out.push(q);break
    }
   }
  }
  // The same scope is sampled in different ways without repeating a stem.
  for(let j=0;j<out.length;j++){
   const q=out[j]
   if(q.variant77==null)continue
   const sp=P[q.les],variant=q.variant77,kind=j%6
   if(kind===2||kind===5){
    out[j]=make(q.les,variant,true,review)
   }else if(kind===1){
    q.ty='listen';q.say=q.example77;q.text77=q.html
    q.html='<p class="px-p">'+esc(S(T.lt))+'</p>'
   }else if(kind===3){
    const raw=pool(q.les)[variant]
    q.html='<p class="px-p">'+esc(S(cue))+'</p>'
    q.opts.forEach(o=>{o.t=raw.replace(/\[.*?\]/,o.t)})
    q.ans=q.show=q.example77
   }else if(kind===4&&!sp.verbCards&&sp.card?.ex?.length){
    const original=sp.card.ex.find(x=>x.tr&&x.ru?.split(' ').length>=3&&!x.ru.includes("·")&&!used.has(nz(x.ru)))
    if(!original)continue
    used.add(nz(original.ru))
    const b=toQ(sp,bld(original,[],2),'assembly'+variant)
    b.hint=rule(sp);b.rv=q.rv
    out[j]=b
   }
  }
  return out
 }
 function lesson(sp,qs){
  const id=sp.id
  if(isGrammar(id)){
   const n=seen(id)?.last===0?1:0
   const extra=make(id,n,!!sp.verbCards)
   extra.own=1
   qs[4]=extra
   if(sp.verbCards){
    // Teach form recognition first, then a different past-tense situation.
    ;[qs[3],qs[4]]=[qs[4],qs[3]]
   }
   for(const q of qs)q.hint=rule(sp)
  }
  const previous=ORD.slice(0,ORD.indexOf(id)).filter(k=>isGrammar(k)&&D.res[k]?.done&&priority(k)>0)
  const due=previous.sort((a,b)=>priority(b)-priority(a))[0]
  if(due){
   const n=seen(due)?.last===0?1:0
   const q=make(due,n,false,true)
   q.retry=1;q.spaced77=true
   qs.unshift(q)
  }
  return qs
 }
 function record(lid,q,ok){
  if(!isGrammar(q.les)||P[lid]?.type==='C')return
  const state=scheduled()
  state[q.les]=advance(state[q.les],ok&&!q.attempt75,Date.now(),count(),q.variant77)
 }
 function report(s){
  const missed=new Map()
  for(const a of s.ans){
   const q=s.q.find(v=>v.sig===a.sig)
   if(!q||!isGrammar(q.les)||(a.ok&&!q.attempt75))continue
   const variants=pool(q.les)
   const line=variants.find((x,n)=>n!==q.variant77&&!s.q.some(v=>v.les===q.les&&v.variant77===n))||variants[q.variant77===0?1:0]
   const m=line.match(/\[([^/]+)\/([^\]]+)\]/)
   missed.set(q.les,{title:P[q.les].title.ru,rule:S(rule(P[q.les])),answer:q.example77||q.show,
    task:line.replace(m[0],'_____'),solution:m[1],options:shuf(m.slice(1))})
  }
  return [...missed.values()]
 }
 function repair(id,k,sess){
  if(!isGrammar(id))return null
  return pool(id).map((_,n)=>make(id,n)).filter(q=>!sess.has(q.sig)).slice(0,k).map(q=>({...q,retry:1}))
 }
 return {lesson,check,record,report,repair}
}
function reportCard77(m){
 if(!m.review77?.length)return ''
 const label=M63.t('قاعده‌های نیازمند تمرین','Grammar to practise','Что повторить')
 return '<details class="review77" open><summary>'+esc(label)+' · '+m.review77.length+'</summary>'+
  m.review77.map((x,i)=>'<article><b dir="ltr">'+esc(x.title)+'</b><p>'+esc(x.rule)+'</p><strong dir="ltr">'+esc(x.answer)+'</strong>'+
   (x.options?'<p dir="ltr" lang="ru">'+esc(x.task)+'</p>'+x.options.map(w=>'<button type="button" data-fl="revisit77" data-item="'+i+'">'+esc(w)+'</button>').join('')+'<output aria-live="polite"></output>':'')+'</article>').join('')+'</details>'
}

export function attach77(html){
 function patch(a,b){
  if(!html.includes(a))throw Error('Missing 7.3 anchor '+a.slice(0,44))
  html=html.replace(a,()=>b)
 }
 patch('const topics76=', 'const grammar77=('+grammar+')('+JSON.stringify(cases77)+','+observe+','+JSON.stringify(lemmas)+');const topics76=')
 const a=html.indexOf('function examQs(sp){'),b=html.indexOf('function cardsG(id)',a)
 if(a<0||b<=a)throw Error('exam boundary')
 html=html.slice(0,a)+'function examQs(sp){return grammar77.check(sp)}\n'+html.slice(b)
 patch('function rec(lid,q,ok,er){D.n++;','function rec(lid,q,ok,er){grammar77.record(lid,q,ok);D.n++;')
 patch('function result(lid,done,acc,left,note){','function result(lid,done,acc,left,note){if(!left)D.round77=(D.round77||0)+1;')
 patch('window.PACK={chp:', 'window.PACK={report77:grammar77.report,chp:')
 patch('s.step=\'finish\';s.sum={acc:',"s.step='finish';s.sum={review77:I.pack?PACK.report77(s):[],acc:")
 patch('function qBody(q,v){','const reportCard77='+reportCard77+';function qBody(q,v){')
 patch('(m.fast?\x60<p class="fl-note">','reportCard77(m)+(m.fast?\x60<p class="fl-note">')
 patch("if(a=='lbadd'){if(lbAdd(b.dataset.ru,", `if(a==='revisit77'){
   const item=s.sum?.review77?.[+b.dataset.item]
   if(!item||s.step!=='finish')return
   const correct=b.textContent===item.solution
   b.disabled=true;b.classList.add(correct?'yes77':'no77')
   const group=b.closest('article')
   group.querySelector('output').textContent=correct?'✓ '+item.task.replace('_____',item.solution):item.rule
   if(correct)group.querySelectorAll('button').forEach(el=>el.disabled=true)
   return
  }
  if(a=='lbadd'){if(lbAdd(b.dataset.ru,`)
 patch('function retries(lid,k,sess){const sp=P[lid];','function retries(lid,k,sess){const fix=grammar77.repair(lid,k,sess);if(fix)return fix;const sp=P[lid];')
 patch('if((c2>=3||s.cnt[ty2]>=3)&&!s.rt[tg])',`if((q.pack?(s.cnt['rule77:'+q.rule]=(s.cnt['rule77:'+q.rule]||0)+1)===2:(c2>=3||s.cnt[ty2]>=3))&&!s.rt[tg])`)
 patch('if(!g.ok&&!q.retry){const tg=',"if(!g.ok&&!q.retry&&!info(s.lid)?.pack?.exam){const tg=")
 patch('if(!s.fast&&!(I.pack&&I.pack.exam)', 'if(!s.fast&&!I.pack')
 const cut=(start,end,body)=>{
  const left=html.indexOf(start),right=html.indexOf(end,left)
  if(left<0||right<0)throw Error('Missing replacement '+start)
  html=html.slice(0,left)+body+'\n'+html.slice(right)
 }
 cut('function flash(id){const ws=[];', 'const cardEst=id=>','function flash(){return []}')

 cut('function gateBlock(lid){','const fmt=(s,o)=>S(s).replace','function gateBlock(){return ""}')
 patch(' plus a check of your words',' on grammar in context')
 patch(' و بررسی واژه‌هایت',' با کاربرد قواعد در جمله')
 patch('Check the words and their order: the sentence starts with «Это».','Check agreement and word order against the example.')
 patch('function reason(q,g){let msg=',"function reason(q,g){if(q.example77)return{msg:S(q.hint),rule:q.example77===q.show?'':q.example77,e:'E2'};let msg=")
 return html
}
