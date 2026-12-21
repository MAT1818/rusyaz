import * as T from 'three'
import {load,surface} from '../../studio/model.js?cast=1'
// MakeHuman coordinates are decimetres. Bind in local space, before parenting to the simulation.
const soft=(v,a,b)=>T.MathUtils.smoothstep(v,a,b)
function weight(source,mask,profile){
 const g=source.geometry.clone(),p=g.attributes.position
 const {arm,tag,ix,m}=source.userData
 if(mask){
  const indices=[]
  for(let i=0;i<ix.length;i+=3)if(!(tag[ix[i]]&tag[ix[i+1]]&tag[ix[i+2]]&mask))indices.push(ix[i],ix[i+1],ix[i+2])
  g.setIndex(indices)
 }
 // Apply the same rest-pose deformation to eyes, lids, lips and teeth to preserve alignment.
 if(profile){
  for(let i=0;i<p.count;i++){
   let x=p.getX(i),y=p.getY(i),z=p.getZ(i)
   if(y<6.85)continue
   const face=soft(z,.42,1.14),jaw=soft(y,6.85,7.23)*(1-soft(y,7.4,8.05))*face
   const spot=(h,w,d)=>face*Math.exp(-(((y-h)/w)**2+(x/d)**2))
   const lips=spot(7.56,.16,.34),nose=spot(7.87,.25,.2)
   if(profile<=2){
    x*=1-jaw*.145-nose*.09+lips*.065
    z+=.032*lips-.06*nose-.043*jaw
    y+=.048*jaw+(y-7.56)*lips*.23
    if(source.name==='brows')y+=.035
   }
   x*=1+(profile===2?.046:profile===3?.07:0)*soft(y,6.88,7.7)
   p.setXYZ(i,x,y,z)
  }
  g.computeVertexNormals()
 }
 const ids=new Uint16Array(p.count*4),w=new Float32Array(p.count*4)
 for(let i=0;i<p.count;i++){
  const y=p.getY(i),x=p.getX(i),k=i*4,s=x<0?0:2
  const head=soft(y,6.45,7.16)
  const chest=soft(y,.4,4.7),hand=arm[i]/255
  const upper=1-soft(y,-.9,.65),right=soft(x,-.25,.25)
  if(y>6.45||/^(hair|eyes|lashes|brows|teeth)/.test(source.name)){
   const h=source.name==='skin'||source.name.startsWith('outfit')||source.name==='hair3'?head:1
   ids.set([2,1],k);w.set([h,1-h],k)
  }else if(hand>0){
   const f=1-soft(y,2.38,3.55)
   ids.set([3+s,4+s,1,0],k)
   w.set([hand*(1-f),hand*f,(1-hand)*chest,(1-hand)*(1-chest)],k)
  }else if(y<.65){
   const f=1-soft(y,-4.08,-2.62)
   if(f>0){ids.set([7+s,8+s],k);w.set([1-f,f],k)}
   else {ids.set([7,9,0],k);w.set([(1-right)*upper,right*upper,1-upper],k)}
  }else{ids.set([1,0],k);w.set([chest,1-chest],k)}
 }
 g.setAttribute('skinIndex',new T.BufferAttribute(ids,4));g.setAttribute('skinWeight',new T.BufferAttribute(w,4))
 if(Object.keys(m).length){
  g.morphTargetsRelative=true
  g.morphAttributes.position=['blink','open','smile'].map(name=>{
   const out=new Float32Array(p.count*3),v=m[name]||[]
   for(let i=0;i<v.length;i+=4)for(let j=0;j<3;j++)out[v[i]*3+j]=v[i+j+1]/5000
   return new T.BufferAttribute(out,3)
  })
 }
 return g
}
const wardrobe=[0x395271,0x263346,0x89553c,0x3f584e,0x703b44,0x948169,0x292a34,0x604735]
function bind(group){
 const bones=[]
 function joint(parent,x,y,z){
  const b=new T.Bone()
  b.position.set(x,y,z);parent.add(b);bones.push(b);return b
 }
 const root=joint(group,0,0,0),chest=joint(root,0,2.4,.4)
 joint(chest,0,4.55,.02)
 for(const s of [-1,1])joint(joint(chest,s*1.98,3.23,.03),s*.62,-2.81,-.38)
 for(const s of [-1,1])joint(joint(root,s*.9,.05,.38),s*.19,-3.47,.24)
 group.updateMatrixWorld(true)
 return new T.Skeleton(bones)
}
export async function actors(signal){
 const source=await load(signal)
 const models=new Map(source.map(s=>[s.name,s])),geometries=new Map()
 function build(parent,id,hero){
  const female=!hero&&[1,3,6,8].includes(id%10)
  const outfit=hero?1:[3,2,1,0][id%4],shoe=id%2
  const hair=female?3:[0,1,4,0][id%4]
  const group=new T.Group(),skeleton=bind(group),bones=skeleton.bones
  group.name='Mira • Character'
  const talking=[]
  for(const name of ['skin','eyes','brows','lashes','teeth','hair'+hair,'outfit'+outfit,'shoe'+shoe]){
   const src=models.get(name),mask=name==='skin'?(1<<outfit)|(16<<shoe):0,profile=/^(outfit|shoe)/.test(name)?0:female?1+(id%3===0?1:0):id%3===0?3:0,key=name+':'+mask+':'+profile
   if(!geometries.has(key))geometries.set(key,weight(src,mask,profile))
   const mat=surface(src.material.map,name),u=mat.userData
   if(name.startsWith('outfit')){
    u.tone.value.set(wardrobe[id%8]);u.gain.value=[1.35,3.6,6.3,9][outfit];u.paint.value=.83
    u.toneB.value.set(id%3?0x202838:0x303b4f);u.gainB.value=outfit===3?7.8:4.7;u.paintB.value=.88
    mat.roughness=.84
   }
   if(name==='skin'){
    mat.color.set([0xffdfce,0xffe6da,0xecc0a5,0xfffaff,0xb27659][id%5])
    if(female){
     const shade=mat.onBeforeCompile
     mat.customProgramCacheKey=()=> 'skin-w'
     mat.onBeforeCompile=s=>{shade(s);s.fragmentShader=s.fragmentShader.replace('beard*(.087','0.*(.087').replace('vec3(1.02,.92,.89)','vec3(.93,.99,1.04)').replace('float grain=',`
      vec2 mouth=(pos.xy-vec2(0.,7.57))*vec2(4.4,13.);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.94,.48,.6),face*(1.-smoothstep(.42,1.17,length(mouth))));
      float grain=`)}
    }
   }
   if(name.startsWith('hair')){
    u.tone.value.set([0x362218,0x593426,0x211c1c,0x996c49][id%4]);u.gain.value=7;u.paint.value=.75
   }
   if(name==='eyes')u.tone.value.set([0x50362a,0x566251,0x49627a][id%3])
   const mesh=new T.SkinnedMesh(geometries.get(key),mat)
   mesh.bind(skeleton,new T.Matrix4());mesh.frustumCulled=false
   mesh.castShadow=hero&&/^(skin|hair|outfit|shoe)/.test(name)
   mesh.receiveShadow=true
   if(mesh.morphTargetInfluences)talking.push(mesh.morphTargetInfluences)
   group.add(mesh)
  }
  if(hero)backpack(bones[1])
  group.scale.set(female?.091:.101,.101,.101);group.position.set(0,.842,-.061)
  const old=parent.children.filter(o=>o.getObjectByName('Pelvis'))
  const joint=n=>parent.getObjectByName(n)
  const head=joint('HeadPivot'),legs=['Left','Right'].map(n=>joint(n+'LegPivot')),arms=['Left','Right'].map(n=>joint(n+'ArmPivot'))
  parent.add(group)
  let time=id*.41,open=0,previous=[0,0],active=false
  return (dt,speaking,enabled)=>{
   if(active!==enabled){
    active=enabled
    for(const obj of old)if(obj.isGroup||obj.isMesh||obj.isObject3D)obj.visible=!active
   }
   group.visible=enabled
   if(!enabled)return
   time+=dt
   const walk=Math.abs(legs[0]?.rotation.x||0)
   bones[0].position.y=.045*Math.sin(time*2.7)-walk*.23
   bones[1].rotation.set(.019+walk*.085,.15*(legs[0]?.rotation.x||0),.014*Math.sin(time*1.56))
   bones[2].rotation.set(.045*Math.sin(time*1.8)+(speaking?.06*Math.sin(time*9):0),head?.rotation.y||0,.029*Math.sin(time*2))
   bones[2].scale.set(female?.997:1+(id%4-2)*.025,1,1)
   open=T.MathUtils.lerp(open,speaking?.22+.17*Math.sin(time*20):0,1-Math.exp(-dt*20))
   const blink=Math.exp(-(((time%3.73)-2.5)**2)/.0036)
   for(const a of talking){a[0]=blink;a[1]=open;a[2]=hero?.08:.53+.15*Math.sin(time*1.37)}
   for(let j=0;j<2;j++){
    const s=j?1:-1,k=2*j,r=legs[j]?.rotation.x||0
    const lift=T.MathUtils.clamp((previous[j]-r)/Math.max(.01,dt)*.24,0,.8)
    previous[j]=r
    const knee=bones[8+k]
    knee.rotation.x=T.MathUtils.damp(knee.rotation.x,.035+lift*.78,18,dt)
    bones[7+k].rotation.x=r*.78-knee.rotation.x*.37
    bones[3+k].rotation.set((arms[j]?.rotation.x||0)*.8+.08,s*.024,-s*.079)
    bones[4+k].rotation.x=-.19-walk*.35-(speaking&&j?.38+.15*Math.sin(time*4):0)
   }
  }
 }
 return build
}
function backpack(spine){
 const leather=new T.MeshStandardMaterial({color:0x172437,roughness:.65})
 const pocket=new T.MeshStandardMaterial({color:0x344961,roughness:.77})
 const brass=new T.MeshStandardMaterial({color:0xe1b875,roughness:.29,metalness:.65})
 function attach(g,m,x=0,y=0,z=0){
  const piece=new T.Mesh(g,m);piece.position.set(x,y,z);piece.castShadow=true;spine.add(piece)
 }
 const zip=(r,material,...points)=>attach(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(x=>new T.Vector3(...x))),22,r,6,false),material)
 function pad(w,h,d,x,y,z,material){
  const shape=new T.Shape()
  shape.moveTo(-w/2+.38,0);shape.lineTo(w/2-.38,0)
  shape.quadraticCurveTo(w/2,0,w/2,.45);shape.lineTo(w/2,h-.95)
  shape.quadraticCurveTo(w/2,h,0,h);shape.quadraticCurveTo(-w/2,h,-w/2,h-.95)
  shape.lineTo(-w/2,.45);shape.quadraticCurveTo(-w/2,0,-w/2+.38,0)
  attach(new T.ExtrudeGeometry(shape,{depth:d,bevelSize:.14,bevelThickness:.14,bevelSegments:4,curveSegments:8}),material,x,y,z)
 }
 pad(2.84,4.08,1.22,0,-1.7,-2.36,leather)
 pad(2.48,1.78,.42,0,-1.57,-2.89,pocket)
 zip(.09,leather,[-.42,2.1,-1.6],[0,2.89,-1.6],[.42,2.1,-1.6])
 for(const s of [-1,1]){
  zip(.19,leather,[1.34*s,-1.26,-1.55],[1.84*s,-.2,.35],[1.49*s,2.1,1.02],[1.33*s,3.83,.42],[1.24*s,3.82,-.56],[1.08*s,1.93,-1.49])
  zip(.038,pocket,[1.48*s,-.5,-2.27],[1.48*s,1.43,-2.27],[1.23*s,2.09,-2.27],[0,2.47,-2.27])
 }
 zip(.027,brass,[-1.16,-.51,-3.04],[0,-.4,-3.04],[1.16,-.51,-3.04])
 attach(new T.BoxGeometry(.12,.38,.07),brass,-.84,-.64,-3.06)
 const badge=new T.BoxGeometry(.36,.36,.065);badge.rotateZ(Math.PI/4);attach(badge,brass,0,1.36,-2.53)
}
