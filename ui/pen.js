// Compare trajectories at equal distances, independent of sampling rate and pen speed.
export function gradePen(ref,raw){
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
 if(!raw.length||!ref.length||raw.length>4096)return false
 const path=[raw[0]],lengths=[0]
 let len=0
 for(const p of raw.slice(1)){
  const d=dist(path.at(-1),p)
  if(d<.6)continue
  path.push(p);lengths.push(len+=d)
 }
 if(ref.length<6)return len<10&&path.every(p=>dist(p,ref[0])<6)
 if(len<(ref.length-1)*.72||len>ref.length*1.52||dist(path[0],ref[0])>12||dist(path.at(-1),ref.at(-1))>12)return false
 let error=0,j=1,bad=0
 for(let i=0;i<ref.length;i++){
  const s=i*len/(ref.length-1)
  while(j<path.length-1&&lengths[j]<s)j++
  const a=path[j-1],b=path[j],u=(s-lengths[j-1])/(lengths[j]-lengths[j-1])
  const p={x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u}
  let best=Infinity
  for(let k=Math.max(0,i-8);k<=Math.min(ref.length-1,i+8);k++)
   best=Math.min(best,dist(p,ref[k])+.15*Math.abs(i-k))
  if(best>15)return false
  error+=best
  if(best>9)bad++
 }
 return error/ref.length<=7.3&&bad/ref.length<=.22
}
