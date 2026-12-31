import {notes} from './notes81.js'
import {coach} from './coach81.js'
import {mentorRules,finals} from './mentor.js'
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

const lemmas={'Анну':'Анна','папе':'папа','Италии':'Италия','России':'Россия','молока':'молоко','сыра':'сыр','чая':'чай','пятом':'пятый','стулом':'стул','скамеек':'скамейка','чёрной':'чёрный','ближайшую':'ближайший','уютное':'уютный','с сестрой':'сестра','ему':'он','ей':'она','Спортом':'спорт','яблоки':'яблоко','ведёт':'вести','шёл':'идти','вошёл':'войти','ношу':'носить','везёт':'везти','бывал':'бывать','разбей':'разбить','пойдём':'пойти','прочитавший':'прочитать','читающая':'читать','Закончив':'закончить','Читая':'читать','строится':'строить','построен':'построить'}
for(const list of Object.values(transfer))for(const example of list){
 const a=example.split('[')[1].split('/')[0]
 if(!lemmas[a]&&forms[a]&&a!=='это')lemmas[a]=forms[a]
}
// Store a whole observation together. Several right answers immediately after a mistake
// do not count as successful spaced retrieval.
export function observe(old,success,now,session,variant){
 const same=old?.session===session
 const due=!old||now>=old.due||session>=old.after
 const step=!success?0:!old?1:!same&&due?Math.min(5,old.step+1):old.step
 const keep=success&&old&&(same||!due)
 const day=Math.floor(now/86400000)
 const days=success&&!same&&due?Math.min(5,(old?.days||0)+Number(old?.day!==day)):success?old?.days||0:0
 return {step,session,day,days,ts:now,last:variant??old?.last,misses:(old?.misses||0)+Number(!success),
  due:keep?old.due:now+[0,1,3,7,14,30][step]*86400000,
  after:keep?old.after:session+[1,3,7,14,28,55][step]}
}

// Runs in the lesson engine's lexical scope, just like practice76.
function grammar(data,advance,base,m,finals,ling,notes){
 const {family,diagram}=m
 const order=(x,y,nz)=>m.order(x,y,nz)||ling.match(x.join(' '),y.join(' '))
 function diagnose(q,u){
  if(q.mode==='typed'&&q.ty!=='listen'&&!q.wrl?.some(w=>ling.norm(w.f)===ling.norm(u))&&ling.typo(q.show,u))return 'spelling'
  return m.diagnose(q,u)
 }
 function accepts(q,u){
  if(q.example77&&ling.match(q.example77,u))return true
  if(q.ty==='listen')return false
  if(q.also81&&ling.match(q.also81,u))return true
  if(q.ans?.some(a=>ling.match(a,u)))return true
  if(typeof q.show!=='string')return false
  const alt=alternates[q.show]
  if(!alt)return false
  return alt.some(x=>ling.norm(x)===ling.norm(u)||q.example77&&ling.match(q.example77.replace(q.show,x),u))
 }
 const alternates={'о нём':['о нем'],'со мной':['со мною'],'с тобой':['с тобою'],'сестрой':['сестрою'],'мамой':['мамою'],'рукой':['рукою'],'водой':['водою'],'со своей сестрой':['со своею сестрою'],'с сестрой':['с сестрою']}

 const stats=()=>D.mentor80??={}
 const log=(topic,ok,err)=>{
  const old=stats()[topic]||{}
  stats()[topic]={attempts:(old.attempts||0)+1,hits:(old.hits||0)+Number(ok),error:ok?old.error:err,ts:Date.now()}
 }
 const storyKeys='21 08 61 04 28 08 19 45 06 m_phase 61 08 44 39 26 39 38 36 31 21 34 21 15 07 07 31 31 31 82 50 48 48 58 15 07 38 39 62 m_phase 55 52 39 48 m_phase 78 31 39 m_purpose 58 m_condition 31 44 48 95 m_walk 07 34 03 19 54 31 10 63 50 15 m_phase 31 55 24 07 19 48 m_purpose 50 95 57'.split(' ')
 function story(n,ok){
  const k=storyKeys[n],id=ORD.find(x=>key(x)===k)
  if(!id)return
  log(family(id),ok,'story')
  const state=scheduled()
  if(!ok||state[id]||D.res[id]?.done)state[id]=advance(state[id],ok,Date.now(),count())
  save()
 }
 function lessonNote(id){
  const pair=P[id]?.verbCards?.[0]?.v
  if(pair){
   const motion=+key(id).slice(4)>=300
   return [pair[0]+' / '+pair[1],(motion?'→ ':'НСВ · ')+pair[7][0],(motion?'↔ ':'СВ · ')+pair[7][1]]
  }
  return notes[key(id)]||diagram(id)
 }
 function reference91(q,lid){
  const id=String(q?.les||lid||''),k=key(id),kind=family(id),sp=P[id]
  const lang91=s=>esc(S(s)),tr=(fa,en,ru)=>esc(M63.t(fa,en,ru))
  const rows=window.G62?.rows||[]
  let v=rows[q?.index87]||sp?.verbCards?.[0]?.v||(/^verb\d+$/.test(k)?rows[+k.slice(4)]:null)
  const contrast={
   m_read:['читал|прочитал','читал|прочитал','читал|прочитал'],
   m_write:['писала|написала','писал|написал','писал|написал'],
   m_future:['буду работать|поработал','буду делать|сделаю','буду готовить|приготовил'],
   m_duration:['решала|решила','решал|решил','решал|решил'],
   m_phase:['учить|выучить','заканчивал|закончить',null],
   m_fact:['бывал|побываешь','заканчивал|закончил','читаешь|прочитал'],
   m_warn:['разбивай|разбей','курите|закурите','роняй|урони'],
   m_sequence:['получал|получил','готовил|приготовил','готовила|приготовила']
  }[k]?.[q?.variant77]?.split('|')
  if(!v&&['aspect','motion'].includes(kind)&&!['m_depart','m_exit','m_lead'].includes(k)){
   const words=new Set([q?.show,...(q?.opts||[]).map(o=>o.t)].join(' ').toLowerCase().match(/[а-яё]+/g)||[])
   v=rows.find(r=>r&&(kind==='motion')===!r[2]&&[r[0],r[1],...r[5],...r[6]].some(w=>words.has(w)))
  }
  if(contrast&&v&&!contrast.every((w,i)=>[v[i],...v[5+i]].some(x=>w.split(' ').includes(x))))v=null
  let h=''
  if(contrast)h='<div class="duo91" dir="ltr">'+contrast.map((w,i)=>'<div><small>'+ (i?tr('کامل · СВ','Perfective · СВ','СВ'):tr('ناقص · НСВ','Imperfective · НСВ','НСВ'))+'</small><b>'+esc(w)+'</b></div>').join('')+'</div>'
  if(v){
   const motion=!v[2],labels=motion?[tr('یک جهت','One direction','В одном направлении'),tr('رفت‌وبرگشت یا چند جهت','Repeated or multidirectional','В разных направлениях')]:
   [lang91('Imperfective|ناقص|Imperfectif|غير تام|Chưa hoàn thành|未完成体|Imperfectivo|Imperfectivo|Bitmemiş'),lang91('Perfective|کامل|Perfectif|تام|Hoàn thành|完成体|Perfectivo|Perfectivo|Bitmiş')]
   const persons=['я','ты','он / она','мы','вы','они','он','она','они']
   if(!contrast)h='<div class="duo91" dir="ltr">'+labels.map((l,i)=>'<div><small dir="auto">'+l+'</small><b>'+esc(v[i])+'</b><span>'+ (motion?(i?'НСВ ↔':'НСВ →'):i?'СВ · результат':'НСВ · процесс')+'</span></div>').join('')+'</div>'
   h+='<div dir="auto">'+(motion?tr('هر دو فعل ناقص‌اند. جهت حرکت را مقایسه کن.','Both verbs are imperfective. Compare direction.','Оба глагола несовершенного вида.'):tr('ناقص برای روند، عادت یا بیان وقوع کار است. کامل عمل را به‌صورت یک رویداد یکپارچه نشان می‌دهد.','Imperfective for process, habit or fact. Perfective for an event viewed as a whole.','НСВ — процесс, привычка или факт. СВ — целостное событие.'))+'</div>'
   h+='<table dir="ltr"><thead><tr><th></th><th>'+esc(v[0])+'</th><th>'+esc(v[1])+'</th></tr></thead><tbody>'+persons.map((p,i)=>(i===0||i===6?'<tr><th colspan="3">'+(i?'Прошедшее время':motion?'Настоящее время':'Настоящее · Будущее')+'</th></tr>':'')+(v===rows[230]&&[0,1,3,4].includes(i)?'':'<tr><th>'+p+'</th><td>'+esc(v[5][i])+'</td><td>'+esc(v[6][i])+'</td></tr>')).join('')+'</tbody></table>'
  }
  if(q?.lab80!=null)h+='<div dir="ltr">'+esc(finals[q.lab80][3])+'</div>'
  else if(notes[k]||isGrammar(id)||kind!=='contrast'){
   const [pattern,...lines]=notes[k]||diagram(id)
   if(!sp?.verbCards)h+='<div dir="ltr" lang="ru"><b>'+esc(pattern)+'</b>'+lines.map(x=>'<p>'+esc(x)+'</p>').join('')+'</div>'
  }else if(!v&&!contrast&&q?.hint&&typeof q.hint==='string'&&q.hint!==q.example77&&q.ty!=='mean')h='<div dir="auto">'+lang91(q.hint)+'</div>'
  return h?'<section class="rule91">'+h+'</section>':''
 }
 function guide(id){
  if(!isGrammar(id))return ''
  const [formula,a,b]=lessonNote(id)
  const verb=P[id].verbCards?.[0]?.v
  const side=verb?(+key(id).slice(4)>=300?'→ сейчас • ↔ туда и обратно / регулярно':'НСВ · процесс / факт / привычка → СВ · целое событие'):''
  const chart=verb?'<div class="forms81">'+[2,7,8].map(i=>'<div><small>'+({2:'он / она',7:'она · вчера',8:'они · вчера'})[i]+'</small><b>'+esc(verb[5][i])+'</b><b>'+esc(verb[6][i])+'</b></div>').join('')+'</div>':''
  return '<details class="guide80"><summary>'+esc(M63.t('فرمول و مقایسه','Pattern and contrast','Схема и сравнение'))+'</summary><div dir="ltr" lang="ru"><b>'+esc(formula)+'</b><p>'+esc(a)+'</p><p>'+esc(b)+'</p>'+chart+(side?'<small>'+esc(side)+'</small>':'')+'</div></details>'
 }
 function dashboard(){
  const grouped={}
  for(const id of ORD.filter(isGrammar)){
   const r=scheduled()[id];if(!r)continue
   const f=family(id),g=grouped[f]??={total:0,due:0,stable:0,master:0}
   g.total++;if(priority(id)>0)g.due++
   else if(r.step>=4&&r.days>=3)g.master++
   else if(r.step>=2)g.stable++
  }
  return Object.entries(grouped).map(([k,g])=>({...g,k,...stats()[k]})).sort((a,b)=>b.due-a.due)
 }

 const key=id=>id.split('-').pop()
 const pool=id=>data[key(id)]
 const scheduled=()=>D.grammar77??={}
 const count=()=>D.round77||0
 const isGrammar=id=>!!pool(id)
 const dictate='Listen and type the missing form|گوش کن و قسمت جاافتاده را بنویس|Écoute et écris la forme manquante|استمع واكتب الجزء الناقص|Nghe và điền từ còn thiếu|听写缺失部分|Ouça e escreva a forma que falta|Escucha y escribe la forma que falta|Dinle ve eksik biçimi yaz'
 function dictation(id,n,review){
  const q=make(id,n,true,review)
  q.text77=q.html;q.ans=[q.show];q.ty='listen';q.say=q.example77
  q.html='<p class="px-p">'+esc(S(dictate))+'</p><p class="px-s ru">'+esc(pool(id)[n].replace(/\[.*?\]/,'_____'))+'</p>'
  return q
 }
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
  const aspect=({m_write:'писать / написать',m_read:'читать / прочитать'})[key(id)]
  const prompt=sp.verbCards?'прошедшее время · '+sp.verbCards[0].v.slice(0,2).join(' / '):aspect&&['m_read','m_write'].includes(key(id))?'прошедшее время · '+aspect:base[a]
  const edit=!prompt||nz(prompt)===nz(a)||/^(кто|что|где|да|нет)$/i.test(a)
  const request=edit?'Correct the marked form|بخش مشخص‌شده را اصلاح کن|Corrige la forme|صحح الصيغة|Sửa dạng từ|改正标记词|Corrija a forma|Corrige la forma|İşaretli biçimi düzelt':write
  const why=full+'|'+full
  const w=[[b,why,'E2']]
  const it=typed?{t:'typed',p:request,ru:edit?line.replace(m[0],'«'+b+'»'):gap+'　('+prompt+')',a:[a],show:a,w,lv:3}
   :mc({p:cue,ru:gap,a,w,lv:2})
  const q=toQ(sp,it,'apply'+n)
  if(typed&&/^(m_read|m_write|m_sequence|m_condition|m_walk)$/.test(key(id))&&/(?:^| )я \[/i.test(line)&&!line.includes("я позвонил")&&/л( бы)?$/.test(a)){
   const feminine=a.replace(/л( бы)?$/,'ла$1')
   q.ans.push(feminine)
   q.also81=full.replace(a,feminine)
  }
  if(sp.verbCards&&!typed)q.html='<small lang="ru">Прошедшее время</small>'+q.html
  q.past80=!!sp.verbCards;q.hint=rule(sp);q.variant77=n;q.example77=full;q.rv=rv?1:0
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
   if(kind===2||kind===5||(kind===0&&/^[12]B/.test(q.les))){
    out[j]=make(q.les,variant,true,review)
   }else if(kind===1&&/^[12]B/.test(q.les)){
    out[j]=dictation(q.les,variant,review)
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
  if(s.id==='2B-G'||s.id==='2B-S12-E'){
   const take=s.type==='G'?16:10
   const weak=D.workshop80||{}
   const mix=shuf(finals.map((_,j)=>j)).sort((a,b)=>(weak[b]||0)-(weak[a]||0))
   for(let j=0;j<take;j++){
    const idx=mix[j],[line,answer,wrong,why]=finals[idx]
    const manual=line.includes('(')&&![4,5,14].includes(idx)
    const w=[[wrong,why,'E2']]
    const it=manual?{t:'typed',p:write,ru:line,a:[answer],show:answer,w,lv:3}:mc({p:cue,ru:line,a:answer,w,lv:3})
    const q=toQ(s,it,'workshop'+idx)
    q.hint=why;q.rule='lab80-'+idx;q.lab80=idx
    q.example77=line.replace('___',answer)
    out[out.length-take+j]=q
   }
  }
  return out
 }
 function lesson(sp,qs){
  const id=sp.id
  if(isGrammar(id)){
   const n=seen(id)?.last===0?1:0
   const extra=make(id,n,!!sp.verbCards||/^[12]B/.test(id))
   extra.own=1
   qs[4]=extra
   if(sp.verbCards){
    // A second independent cue, without displaying a conjugated answer.
    if(!id.startsWith('1A-')){
     const side=n===0?1:0,v=sp.verbCards[0].v
     const slot=+key(id).slice(4)===230?5:shuf([0,1,3,4,5])[0]
     const person=['я','ты','он','мы','вы','они'][slot]
     const word=v[5+side][slot]
     const item=toQ(sp,{t:'typed',p:write,ru:person+' · '+v[side]+' → _____ (настоящее / простое будущее)',a:[word],show:word,lv:3},'conjugate80')
     item.own=1;qs[0]=item
    }
    // Teach form recognition first, then a different past-tense situation.
    ;[qs[3],qs[4]]=[qs[4],qs[3]]
   }
   if(/^[12]B/.test(id)){
    const pos=qs.findIndex(x=>x.say)
    if(pos>=0){
     const d=dictation(id,1-n,false)
     d.own=1
     qs[pos]=d
    }
   }
   const used=new Set()
   for(let j=0;j<qs.length;j++){
    const q=qs[j],fp=nz(q.html+' '+q.show)
    if(used.has(fp)&&q.mode==='typed'){
     if(qs.some(x=>x.variant77===1-n)){
      const sample=pool(id)[n]
      const gap=sample.match(/\[([^/]+)\/([^\]]+)\]/)
      const target=sample.replace(gap[0],gap[1])
      const tokens=target.replace(/[.!?]$/,'').split(/ +/)
      const assembled=toQ(sp,{t:'build',p:'Reorder the words|واژه‌ها را مرتب کن|Remets en ordre|رتب الكلمات|Sắp xếp từ|排列单词|Ordene as palavras|Ordena las palabras|Kelimeleri sırala',tgt:tokens,show:target,lv:3},'syntax80')
      qs[j]=assembled
     }else qs[j]=make(id,1-n,true)
     qs[j].own=1
    }
    used.add(fp)
    qs[j].hint=rule(sp)
   }
  }
  const previous=ORD.slice(0,ORD.indexOf(id)).filter(k=>isGrammar(k)&&D.res[k]?.done&&priority(k)>0)
  const ranked=previous.sort((a,b)=>priority(b)-priority(a))
  const unique=[...new Set(ranked.map(family))].map(f=>ranked.find(x=>family(x)===f))
  const limit=ranked.length>7?3:ranked.length>2?2:1
  for(const due of unique.slice(0,limit).reverse()){
   const n=seen(due)?.last===0?1:0
   const q=make(due,n,seen(due).step>=2,true)
   q.retry=1;q.spaced77=true
   qs.unshift(q)
  }
  return qs
 }
 function record(lid,q,ok){
  if(q.lab80!=null){
   const weak=D.workshop80??={}
   weak[q.lab80]=ok&&!q.attempt75?0:1
   return
  }
  if(!isGrammar(q.les)||P[lid]?.type==='C')return
  log(family(q.les),ok&&!q.attempt75,q.error80||family(q.les))
  const questions=D.items80??={}
  const code=q.sig
  const metrics=questions[code]??={tries:0,correct:0}
  metrics.tries++;if(ok&&!q.attempt75)metrics.correct++;else metrics.error=q.error80||family(q.les)
  const state=scheduled()
  state[q.les]=advance(state[q.les],ok&&!q.attempt75,Date.now(),count(),q.variant77)
 }
 function report(s){
  const missed=new Map()
  for(const a of s.ans){
   const q=s.q.find(v=>v.sig===a.sig)
   if(!q||(a.ok&&!q.attempt75))continue
   if(q.lab80!=null){
    const [task,solution,wrong,why]=finals[q.lab80]
    missed.set(q.rule,{title:'B2 · '+(q.lab80+1),rule:why,answer:q.example77,task:task.replace('___','_____'),solution,options:shuf([solution,wrong])})
    continue
   }
   if(!isGrammar(q.les))continue
   const variants=pool(q.les)
   const line=variants.find((x,n)=>n!==q.variant77&&!s.q.some(v=>v.les===q.les&&v.variant77===n))||variants[q.variant77===0?1:0]
   const m=line.match(/\[([^/]+)\/([^\]]+)\]/)
   missed.set(q.les,{title:P[q.les].title.ru,rule:S(rule(P[q.les])),answer:q.example77||q.show,
    task:line.replace(m[0],'_____')+(P[q.les].verbCards?' (прошедшее время)':''),solution:m[1],options:shuf(m.slice(1))})
  }
  return [...missed.values()]
 }
 function repair(id,k,sess){
  if(!isGrammar(id))return null
  return pool(id).map((_,n)=>make(id,n)).filter(q=>!sess.has(q.sig)).slice(0,k).map(q=>({...q,retry:1}))
 }
 function familiarity(word,ok){
  const pool=D.words81??={}
  const key=ling.norm(word)
  if(typeof ok==='boolean'){pool[key]=ok?Math.min(3,(pool[key]||0)+1):-1;save()}
  return pool[key]||0
 }
 return {reference91,ling,familiarity,accepts,lessonNote,results:()=>D.results80||{},store:(id,row)=>{(D.results80??={})[id]=row;save()},lesson,check,record,report,repair,guide,order,diagnose,story,dashboard}
}
function reportCard77(m){
 const balance=m.gate80?M63.lab.gate(m.gate80,m.acc):''
 if(!m.review77?.length)return balance
 const label=M63.t('قاعده‌های نیازمند تمرین','Grammar to practise','Что повторить')
 return balance+'<details class="review77" open><summary>'+esc(label)+' · '+m.review77.length+'</summary>'+
  m.review77.map((x,i)=>'<article><b dir="ltr">'+esc(x.title)+'</b><p>'+esc(x.rule)+'</p><strong dir="ltr">'+esc(x.answer)+'</strong>'+
   (x.options?'<p dir="ltr" lang="ru">'+esc(x.task)+'</p>'+x.options.map(w=>'<button type="button" data-fl="revisit77" data-item="'+i+'">'+esc(w)+'</button>').join('')+'<output aria-live="polite"></output>':'')+'</article>').join('')+'</details>'
}

export function attach77(html){
 function patch(a,b){
  if(!html.includes(a))throw Error('Missing 7.3 anchor '+a.slice(0,44))
  html=html.replace(a,()=>b)
 }
 patch('function formsOpen(){try{const I=info(SS.lid),ws=lxFor(I).slice(0,8)',`function formsOpen(){try{const q=viewData()?.item,ref=window.PACK?.mentor80?.reference91(q,SS.lid)||'',I=info(SS.lid),ws=ref?[]:lxFor(I).slice(0,8)`)
 patch('document.body.appendChild(d);const cb=d.querySelector(\'[data-flfm]\');',`if(ref){
  const title=S('Grammar guide|راهنمای گرامر|Guide de grammaire|دليل القواعد|Hướng dẫn ngữ pháp|语法指南|Guia gramatical|Guía gramatical|Dil bilgisi')
  d.setAttribute('aria-label',title);d.querySelector('h2').textContent=title
  d.querySelectorAll('.fl-fmc>p,.fl-fmt').forEach(x=>x.remove())
  d.querySelector('.fl-fmc').insertAdjacentHTML('beforeend',ref)
 }
 document.body.appendChild(d);const cb=d.querySelector('[data-flfm]');`)
 patch('<div class="v4-bars" dir="ltr">', '${M63.lab.diagnostic(cefr)}<div class="v4-bars" dir="ltr">')
 patch('<div class="pl-stats"><div><b dir="ltr">${plE(plS(\'okOf\',','${M63.lab.diagnostic(LV[S.lvl])}<div class="pl-stats"><div><b dir="ltr">${plE(plS(\'okOf\',')
 patch('const topics76=', 'const grammar77=('+grammar+')('+JSON.stringify(cases77)+','+observe+','+JSON.stringify(lemmas)+',('+mentorRules+')(),'+JSON.stringify(finals)+',('+coach+')(),'+JSON.stringify(notes)+');const topics76=')
 const a=html.indexOf('function examQs(sp){'),b=html.indexOf('function cardsG(id)',a)
 if(a<0||b<=a)throw Error('exam boundary')
 html=html.slice(0,a)+'function examQs(sp){return grammar77.check(sp)}\n'+html.slice(b)
 patch('function rec(lid,q,ok,er){D.n++;','function rec(lid,q,ok,er){grammar77.record(lid,q,ok);D.n++;')
 patch('function result(lid,done,acc,left,note){','function result(lid,done,acc,left,note){if(!left)D.round77=(D.round77||0)+1;')
 patch('window.PACK={chp:', 'window.PACK={mentor80:grammar77,report77:grammar77.report,chp:')
 patch('s.step=\'finish\';s.sum={acc:',"s.step='finish';s.sum={gate80:I.pack?.type==='G'?s.lid:null,review77:I.pack?PACK.report77(s):[],acc:")
 patch('function qBody(q,v){','const reportCard77='+reportCard77+';function qBody(q,v){')
 patch('(m.fast?\x60<p class="fl-note">','reportCard77(m)+(m.fast?\x60<p class="fl-note">')
 patch("if(a=='lbadd'){if(lbAdd(b.dataset.ru,", `if(a==='revisit77'){
   const item=s.sum?.review77?.[+b.dataset.item]
   if(!item||s.step!=='finish')return
   const correct=b.textContent===item.solution
   b.disabled=true;b.classList.add(correct?'yes77':'no77')
   const group=b.closest('article')
   group.querySelector('output').textContent=correct?'✓ '+item.task.replace('_____',item.solution):item.rule
   if(!correct)group.querySelector('output').innerHTML=C87.simple(item.task,item.solution,b.textContent,item.rule)
   if(correct)group.querySelectorAll('button').forEach(el=>el.disabled=true)
   return
  }
  if(a=='lbadd'){if(lbAdd(b.dataset.ru,`)
 patch('function retries(lid,k,sess){const sp=P[lid];','function retries(lid,k,sess){const fix=grammar77.repair(lid,k,sess);if(fix)return fix;const sp=P[lid];')
 patch('if((c2>=3||s.cnt[ty2]>=3)&&!s.rt[tg])',`if((q.pack?(s.cnt['rule77:'+q.rule]=(s.cnt['rule77:'+q.rule]||0)+1)===2:(c2>=3||s.cnt[ty2]>=3))&&!s.rt[tg])`)
 patch('if(!g.ok&&!q.retry){const tg=',"if(!g.ok&&!q.retry&&!info(s.lid)?.pack?.exam){const tg=")
 patch('if(!s.fast&&!(I.pack&&I.pack.exam)', 'if(!s.fast&&!I.pack')
 patch("const ok=x.nz(u.join(' '))==x.nz(q.target.join(' '));","const ok=q.pack?PACK.mentor80.order(q.target,u,x.nz):x.nz(u.join(' '))==x.nz(q.target.join(' '));")
 patch('if(q.pack){try{PACK.rec',`if(q.pack&&!g.ok){q.error80=PACK.mentor80.diagnose(q,g.user);g.er={...g.er,e:q.error80}}
 if(q.pack){try{PACK.rec`)
 patch('s.fb={ok:!!g.ok,sc:g.sc!=null?', 's.fb={ok:!!g.ok,sc:q.pack&&g.ok&&q.attempt75 ? .7 : g.sc!=null?')
 patch('while(tot>330&&out.length>6)', 'while(tot>330&&out.length>6&&!out.some(x=>x.spaced77))')
 patch('${cardBody(c)}</div>', '${cardBody(c)}${window.PACK&&SS?.ti===0?PACK.mentor80.guide(SS.lid):""}</div>')
 patch('const r=reasonOf(q,g);let key=null;',`const r=reasonOf(q,g);let key=null;
 if(q.pack&&!g.ok){
 const code=PACK.mentor80.diagnose(q,g.user)
 const note={tense:['زمان گذشته خواسته شده.','Use past tense.','Нужно прошедшее время.'],agreement:['جنسیت و شمار رو بررسی کن.','Check gender and number.','Проверь род и число.'],spelling:['املای کلمه رو بررسی کن.','Check spelling.','Проверь написание.'],order:['ترتیب جمله رو بررسی کن.','Check word order.','Проверь порядок слов.'],ear:['به پایان واژه گوش بده.','Listen to the ending.','Послушай окончание.']}[code]
 if(note)r.msg=M63.t(...note)+' '+(r.msg||'')
 else if(q.lab80==null&&q.ty!=='listen'&&q.example77)r.msg=PACK.mentor80.lessonNote(q.les)[0]+' · '+(r.msg||'')
 }`)
 patch("if(q.mode=='typed'){const u=String(a.val||'').trim();",`if(q.mode=='typed'){const u=String(a.val||'').trim();
 if(q.pack&&u&&PACK.mentor80.accepts(q,u))return{ok:1,user:u,show:q.show};`)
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
