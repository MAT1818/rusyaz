// Reconcile independent lesson fields against the last acknowledged cloud copy.
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
const map=x=>x && typeof x==='object' && !Array.isArray(x)
function reconcile(base,local,remote,key){
  if(same(local,base)) return remote
  if(same(remote,base)||same(local,remote)) return local
  if(map(local)&&map(remote)){
    const out=Object.create(null)
    for(const k of new Set([...Object.keys(local),...Object.keys(remote)])){
      if(['__proto__','constructor','prototype'].includes(k)) continue
      out[k]=reconcile(base?.[k],local[k],remote[k],k)
    }
    return out
  }
  if(Array.isArray(local)&&Array.isArray(remote)&&
     ['phx-done','chx-done','madiMathTheoryV1','madiTabsSeen'].includes(key))
    return [...new Set([...remote,...local])]
  if(typeof local==='number'&&typeof remote==='number'&&/^(xp|best|score|gxqbest|streak|open|done)$/.test(key))
    return Math.max(local,remote)
  return local===undefined && base===undefined ? remote : local
}
export function merge(key,base,local,remote){
  if(local===base) return remote
  if(remote===base||local===remote) return local
  if(remote==null) return local
  try{return JSON.stringify(reconcile(JSON.parse(base),JSON.parse(local),JSON.parse(remote),key))}
  catch{return local}
}
