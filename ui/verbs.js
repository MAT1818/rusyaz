import {attach77} from './grammar77.js'
import {contexts,wordIds,vocabulary,exercises} from './practice76.js'
import {anchors,rows} from './verb-data.js'

// Inject into the existing lesson engine. Neither a second store nor a parallel map.
function buildUnits(plan,anchors){
 const out=[]
 for(const n of plan){
  out.push(n)
  // First establish person and a basic clause before asking for conjugation.
  const source=n.id==='1A-S1-08'?'1A-S1-04':n.id
  for(const start of n.id==='1A-S1-04'?[]:anchors[source]||[]){
   const motion=start>=300
   out.push({id:n.lv+'-S'+n.s+'-verb'+start,lv:n.lv,s:n.s,type:motion?'T':'W',start,anchor:n.id})
  }
 }
 return out
}
function teach(node){
 const {id,start,type,anchor}=node, motion=start>=300
 const list=[verbs[start]]
 const labels=motion?['→','↔']:['НСВ','СВ']
 const hint=motion?'Both verbs are imperfective. Choose one direction or repeated and multidirectional movement.|هر دو فعل НСВ هستند. حرکت در یک جهت را از عادت یا حرکت چندجهته جدا کن.|Deux imperfectifs : une direction ou des déplacements répétés ou variés.|كلاهما غير تام. ميّز بين اتجاه واحد والحركة المعتادة أو المتعددة الاتجاهات.|Cả hai đều chưa hoàn thành. Phân biệt đi một hướng với đi thường xuyên hoặc nhiều hướng.|两者都是未完成体。区分单向运动和习惯性或多向运动。|Ambos são imperfectivos. Compare uma direção com movimento habitual ou em várias direções.|Ambos son imperfectivos. Compara una dirección con movimiento habitual o en varias direcciones.|İkisi de bitmemiş görünüşte. Tek yönü, alışkanlık veya çok yönlü hareketten ayır.':
 'НСВ describes a process or habit. СВ presents one bounded action. Its simple non-past form refers to the future.|НСВ برای روند یا عادت است. СВ یک رویداد را به صورت یک کل نشان می‌دهد. صورت سادهٔ غیرگذشتهٔ آن معنی آینده دارد.|НСВ : processus ou habitude. СВ : action vue comme un tout, futur simple.|НСВ عملية أو عادة. СВ فعل يُنظر إليه ككل، وصيغته البسيطة لغير الماضي تدل على المستقبل.|НСВ là quá trình hoặc thói quen. СВ xem hành động như một tổng thể, dạng phi quá khứ chỉ tương lai.|НСВ 表示过程或习惯。СВ 把动作看作整体，非过去时形式表示将来。|НСВ indica processo ou hábito. СВ vê a ação como um todo, com futuro simples.|НСВ indica proceso o hábito. СВ presenta la acción como un todo, con futuro simple.|НСВ süreç veya alışkanlık anlatır. СВ eylemi bir bütün olarak ele alır, geçmiş dışı biçimi gelecek bildirir.'
 const words=[],cards=[],bank=[],ownx=['я','ты','он','она','мы','вы','они','вчера']
 list.forEach((v,j)=>{
  const [a,b,obj,en,fa,l,r,ex]=v
  const gl=en+'|'+fa
  const forms=[l,r]
  cards.push({k:'verbPair',v,impersonal:start===230,labs:labels,idx:j+1,total:list.length,tip:hint,est:motion?42:25})
  ownx.push(...ex.flatMap(tokens),...l,...r)
  for(const side of [0,1]){
   const inf=v[side],other=v[1-side],set=forms[side],key=labels[side]
   const why=key+' · '+ex[side]+'|'+key+' · '+ex[side]
   words.push(W(inf,inf,'',key+' · '+en,key+' · '+fa))
   const make=(k,lv,p,ru,answer,wrong,say='')=>bank.push({...mc({k,lv,p,ru,a:answer,w:wrong.map(x=>[x,why,'E2']),say}),pair:j})
   const focus=motion?(side?'Habit / several directions|عادت یا چند جهت':'One direction|یک جهت'):(side?'One finished result|نتیجهٔ مشخص':'Habit or process|عادت یا روند')
   make('inf',1,'Find the infinitive|مصدر فعل جمله را پیدا کن|Trouve l’infinitif|اختر المصدر|Chọn động từ nguyên mẫu|选出动词原形|Escolha o infinitivo|Elige el infinitivo|Mastarı seç',ex[side],inf,[other])
   make('form',2,focus,ex[side].replace(set[2],'____'),set[2],[forms[1-side][2],set[4]])
   make('listen',2,T.lt,'',set[2],[forms[1-side][2]],ex[side])
   const person=(start>=230&&start<235)?5:shuf([0,1,3,4,5])[0]
   const who=['я','ты','он','мы','вы','они'][person]
   make('person',2,key+' · '+gl,who+' · '+inf,set[person],[set[2],start===230?forms[1-side][5]:set[person===0?1:0]])
   bank.push({k:'spell',t:'typed',lv:3,p:gl,ru:(start===230?'они':'она')+' · вчера · '+inf+' → ____',a:[set[start===230?8:7]],show:set[start===230?8:7],pair:j})
  }
 })
 const ru=list[0][0]+' · '+list[0][1]
 const t=list[0][3]+'|'+list[0][4]
 define({id,type,anchor,concept:'verb.'+start,title:{ru,t},words,hint,ownx,verbCards:cards,_b:bank,
  card:{rule:hint,ex:[{ru:list[0][0]+' · '+list[0][1],tr:list[0][3]+'|'+list[0][4]}]}})
}
function practice(sp,n){
 // Draw both contexts and alternate the target side instead of sampling other lessons.
 const side=shuf([0,1])[0]
 return ['inf','form','listen','form','person','spell'].map((k,i)=>{
  const candidates=sp._b.filter(x=>x.k===k)
  return candidates[[side,1-side,side,side,1-side,1-side][i]]
 }).slice(0,n)
}
function render(c){
 const [a,b,obj,en,fa,l,r,ex]=c.v, motion=!obj
 const labs=c.labs
 const speak=(word,body)=>'<button type="button" data-fl="say" data-t="'+esc(word)+'">'+body+'</button>'
 const pronouns=['я','ты','он / она','мы','вы','они','он','она','они']
 const line=(inf,side,form)=>'<div class="vb-sample">'+speak(inf,'<small>'+labs[side]+'</small> '+esc(window.stress92?.(inf)||inf)+' '+IC.play)+speak(ex[side],esc(ex[side]).replace(form,'<mark>'+form+'</mark>'))+'</div>'
 const table=l.map((v,i)=>startTableRow(v,i)).join('')
 function startTableRow(v,i){
  if(c.impersonal&&[0,1,3,4].includes(i))return ''
  return (i===6?'<tr><th colspan="3">Прошедшее время</th></tr>':'')+'<tr><th>'+pronouns[i]+'</th><td>'+speak(v,v)+'</td><td>'+speak(r[i],r[i])+'</td></tr>'}
 return '<article class="vb"><small>'+(motion?'ДВИЖЕНИЕ':'ВИД ГЛАГОЛА · '+c.idx+' / '+c.total)+'</small><h2>'+esc(S(en+'|'+fa))+'</h2><p>'+esc(S(c.tip))+'</p>'+(motion?G62.route(G62.rows.findIndex(x=>x[0]===a&&x[1]===b)): '')+'<div dir="ltr" class="ru">'+line(a,0,l[2])+line(b,1,r[2])+
 '<details><summary>Спряжение · '+esc(S('Forms|صرف فعل|Conjugaison|التصريف|Chia động từ|变位|Conjugação|Conjugación|Çekim'))+'</summary><table><thead><tr><th></th><th>'+a+'<br>сейчас</th><th>'+b+'<br>'+(motion?'сейчас':'будущее')+'</th></tr></thead><tbody>'+table+'</tbody></table></details></div></article>'
}
export function withVerbs(html){
 const patch=(mark,change)=>{
  if(!html.includes(mark))throw Error('Missing verb anchor '+mark.slice(0,40))
  html=html.replace(mark,()=>change)
 }
 patch("const P={},ORD=[];",'const P={},ORD=[];const verbs='+JSON.stringify(rows)+';')
 patch('return PLC=nodes}',`return PLC=(${buildUnits})(nodes,${JSON.stringify(anchors)})}`)
 patch('const {id,type}=node',`const {id,type}=node
  if(node.start!=null){(${teach})(node);continue}`)
 patch("function cardBody(c){","function cardBody(c){if(c.k==='verbPair')return ("+render+")(c);")
 patch('function cards(id){const sp=P[id];','function cards(id){const sp=P[id];if(sp?.verbCards)return sp.verbCards;')
 patch('function pickOwn(sp,n){',`function pickOwn(sp,n){if(sp.verbCards)return (${practice})(sp,n);`)
 // Keep ordinary sessions on topic. Cross-lesson sampling belongs in review and exams.
 const topics={...contexts,...Object.fromEntries(wordIds.map((id,i)=>[id,vocabulary[i]]))}
 patch('function sessionRaw(id){',`const topics76=${JSON.stringify(topics)};function sessionRaw(id){`)
 const first=html.indexOf('if(sp.exam)return examQs(sp);'),last=html.indexOf('function examQs(sp){',first)
 if(first<0||last<0)throw Error('Missing practice boundary')
 html=html.slice(0,first)+`if(sp.exam)return examQs(sp);
 return grammar77.lesson(sp,(${exercises})(sp,topics76[id]||topics76[id.split('-').pop()]));}\n`+html.slice(last)
 patch('sp._b=b;return b}',`const late=!sp.id.startsWith('1A-')||/^1A-S[4-9]/.test(sp.id)
 sp._b=late?b.filter(it=>!/which gender|gender of this noun|what is the gender|which ending|این اسم چه جنسیتی/i.test(it.p||'')):b
 return sp._b}`)
 patch("SS=D.ss[I.lid]||null;", "SS=D.ss[I.lid]||null;if(SS&&I.pack&&SS.tc?.filter(c=>c.k==='verbPair').length>1)SS=null;")
 // The examples and their inflections appear explicitly on each card.
 patch("const bank=bankOf(sp),kn=known(id),own=sp.words||[];",'const bank=bankOf(sp),kn=known(id),own=sp.words||[];if(sp.verbCards)sp.ownx.forEach(x=>kn.add(x));')
 patch('if(sp?.verbCards)return sp.verbCards;',`if(sp?.verbCards)return sp.verbCards;`)
 // Do not re-lock an old lesson if its original prerequisite is already completed.
 patch('const r=LPC.register({front:true',`for(let j=1;j<les.length;j++){
  const p=P[les[j-1].id],next=les[j]
  if(p?.anchor&&!P[next.id]?.anchor&&next.req.length&&LPC._D().l[p.anchor]?.done)next.req=[p.anchor]
 }
 const r=LPC.register({front:true`)
 return attach77(html)
}
