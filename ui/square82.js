const paths={
 league:'M7 3h10v6a5 5 0 0 1-10 0zM7 5H3v2q0 5 5 5m9-7h4v2q0 5-5 5m-4 2v6m-5 1h10',
 friends:'M21 11a9 8 0 0 1-9 8l-8 2 1-5a9 8 0 1 1 16-5M8 9h8m-8 4h5',
 wall:'M3 19l10-15h7L10 19zm1-15 16 15',
 practice:'M3 7l9-4 9 4-9 5zM6 10v6q6 5 12 0v-6m3-3v9',
 clip:'M20 11l-9 9a6 6 0 0 1-8-8l9-9a4 4 0 0 1 6 6l-9 9a2 2 0 0 1-3-3l9-9',
 pin:'M19 10q0 5-7 12-7-7-7-12a7 7 0 1 1 14 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 send:'M3 10L21 3l-6 18-4-8zM11 13L21 3',
 back:'M15 5l-7 7 7 7',refresh:'M20 11a8 8 0 1 0-2 6m2-13v7h-7',
 like:'M12 21L3 12C-2 4 7 0 12 6c5-6 14-2 9 6z',clock:'M12 3a9 9 0 1 0 .1 0M12 7v5l3 2',
 menu:'M4 6h16M4 12h16M4 18h16'
}
export function icon(name){
 return '<svg class="ico82" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>'
}
export function symbol(b,key,name){
 b.innerHTML=icon(key);b.title=name;b.setAttribute('aria-label',name);return b
}
export function avatar(add,box,p){
 const el=add('span','',box,'ava82')
 const n=p?.face
 el.style.setProperty('--tone',[21,175,207,255,42,335,150,355][n]??206)
 el.textContent=['🦊','🐻','🐳','🐧','🦉','🐼','🐈','🐯'][n]||p?.alias?.replace(/^Мира · /,'').slice(0,1).toUpperCase()||'М'
 el.setAttribute('aria-hidden','true')
 return el
}
export function time(add,box,stamp,date=false){
 const v=stamp?.toDate?.()
 if(!v)return
 const el=add('time',v.toLocaleString('ru-RU',{...(date?{day:'numeric',month:'short'}:{}),hour:'2-digit',minute:'2-digit'}),box)
 el.dateTime=v.toISOString();el.dir='ltr'
}
let downloading
export function places(){
 return downloading??=fetch(new URL('../explore/places.json',import.meta.url)).then(r=>r.json()).then(list=>list.map(z=>({...z,terms:[z.ru,z.city,z.n,...Object.values(z.i||{})].join(' ').toLowerCase()}))).catch(e=>{downloading=null;throw e})
}
const cuts=[0,50,150,300,600]
const glyphs=[
'M19 66h62L50 23z M50 23v45M25 51h50',
'M25 66L41 40l9 15 9-27 17 38z',
'M50 18v64M22 34l56 32M22 66l56-32M40 26l10 9 10-9M40 74l10-9 10 9',
'M25 70Q17 27 76 24Q80 80 25 70M20 78l41-39M43 56V41m0 15h15',
'M24 65L19 34l20 14 11-24 11 24 20-14-5 31z M29 75h42'
]
export function crest(add,box,t,points,key,index){
 const tier=cuts.findLastIndex(c=>points>=c)
 const bar=add('div','',box,'rail82')
 bar.dir='ltr'
 cuts.forEach((v,j)=>{
  const gem=add('span','',bar,j===tier?'lit82':j>tier?'lock82':'')
  gem.title=v+' Шаг'
  gem.style.setProperty('--h',[198,259,346,160,40][j])
  gem.innerHTML='<svg viewBox="0 0 100 110" aria-hidden="true"><path fill="hsl(var(--h) 82% 36%)" d="M50 4 96 30v52l-46 26L4 82V30Z"/><path fill="hsl(var(--h) 90% 56%)" d="M50 0 96 26v50l-46 26L4 76V26Z"/><path fill="#fff5" d="M4 26 50 0l46 26-13 8-33-19-33 19Z"/><path fill="#fff2" d="M4 26l13 8v34L4 76Z"/><path fill="#00245133" d="M17 34l33-19 33 19v34L50 87 17 68Z"/><path fill="none" stroke="white" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="'+(j>tier?'M34 47h32v24H34zM40 47V36a10 10 0 1 1 20 0v11':glyphs[j])+'"/></svg>'
 })
 add('h2',t('لیگ میرا','Mira League','Лига Миры'),box)
 const next=cuts[tier+1]
 const info=add('div',points+' Шаг'+(next?'　/　'+next:'　✓'),box,'meter82')
 info.dir='ltr'
 const track=add('div','',box,'track82')
 add('i','',track).style.width=(next?(points-cuts[tier])/(next-cuts[tier])*100:100)+'%'
 const end=new Date(key.slice(1)+'T00:00:00Z')
 if(index===0)end.setUTCDate(end.getUTCDate()+7)
 else end.setUTCMonth(end.getUTCMonth()+(index===1?1:12))
 const hours=Math.max(0,Math.ceil((end-Date.now()-10800000)/36e5))
 const when=add('span','',box,'timer82')
 when.innerHTML=icon('clock')
 when.append(hours>48?Math.ceil(hours/24)+' '+t('روز تا پایان','days left','дн. до конца'):hours+' '+t('ساعت تا پایان','hours left','ч. до конца'))
}
