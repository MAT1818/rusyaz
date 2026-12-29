import {normalize} from './ui/deck.js'
import {forms} from './ui/forms.js'
// Reconcile independent lesson fields against the last acknowledged cloud copy.
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
const map=x=>x && typeof x==='object' && !Array.isArray(x)
function reconcile(base,local,remote,key,parent,root=key){
  if(root==='miraProgress62'&&parent==='best'&&typeof local==='number'&&typeof remote==='number')return Math.max(local,remote)
  if(same(local,base)) return remote
  if(same(remote,base)||same(local,remote)) return local
  if(root==='madiPackV1'){
    if(key==='round77'&&Number.isFinite(local)&&Number.isFinite(remote))return Math.max(local,remote)
    if(parent==='grammar77'&&map(local)&&map(remote)){
      // Preserve one coherent review interval. On a tie prefer the weaker result.
      return local.ts===remote.ts?(local.step<=remote.step?local:remote):(local.ts>remote.ts?local:remote)
    }
  }
  if(root==='madiLeitnerV1'&&parent==='w'&&map(local)&&map(remote)){
    // Concurrent reviews choose a coherent schedule. A later intentional reset still wins on its own.
    const rank=w=>[+!!w.done,w.plan67?w.last||0:0,w.box||0,w.last||0,w.due||0]
    const a=rank(local),b=rank(remote),i=a.findIndex((v,j)=>v!==b[j])
    const [winner,other]=i<0||a[i]>=b[i]?[local,remote]:[remote,local]
    const card={...other,...winner,m:winner.m||other.m||'',done:winner.done||0}
    for(const k of ['know','soso','forgot'])card[k]=Math.max(local[k]||0,remote[k]||0)
    return card
  }
  if(map(local)&&map(remote)){
    const out=Object.create(null)
    for(const k of new Set([...Object.keys(local),...Object.keys(remote)])){
      if(['__proto__','constructor','prototype'].includes(k)) continue
      out[k]=reconcile(base?.[k],local[k],remote[k],k,key,root)
    }
    return out
  }
  if(Array.isArray(local)&&Array.isArray(remote)&&
     ['phx-done','chx-done','madiMathTheoryV1','madiTabsSeen'].includes(key))
    return [...new Set([...remote,...local])]
  if(Array.isArray(local)&&Array.isArray(remote)&&['hist','seen','used'].includes(key)){
    const entries=[...new Map([...remote,...local].map(v=>[JSON.stringify(v),v])).values()]
    return entries.slice(-500)
  }
  if(key==='done'&&typeof local==='boolean'&&typeof remote==='boolean')return local||remote
  if(typeof local==='number'&&typeof remote==='number'&&(parent==='best'||/^(xp|best|score|gxqbest|streak|open|done|acc|passed|sec|ok|n)$/.test(key)))
    return Math.max(local,remote)
  return local===undefined && base===undefined ? remote : local
}
export function merge(key,base,local,remote){
  if(key==='welcomeV1'&&local&&remote){
    try{
      const a=JSON.parse(local).stage,b=JSON.parse(remote).stage
      if(a!==b)return a>b?local:remote
    }catch{return local}
  }
  if(local===base) return remote
  if(remote===base||local===remote) return local
  if(remote==null) return local
  try{const result=reconcile(JSON.parse(base),JSON.parse(local),JSON.parse(remote),key);return JSON.stringify(key==="madiLeitnerV1"?normalize(result,forms):result)}
  catch{return local}
}
