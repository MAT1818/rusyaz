import * as T from '../grand-mall-explorer/vendor/three/build/three.module.js'
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(x,b))
const poses={
 calm:{smile:.32},happy:{smile:.86,squint:.23,up:.19,raiseLip:.22,open:.09},
 sad:{sad:1.14,inner:.98,down:.1,pout:.3},angry:{down:.53,squint:.23,press:.8,raiseLip:.22},
 surprised:{wide:.76,up:.94,open:.21},tired:{blink:.34,sad:.42,inner:.42},
 proud:{smile:.65,press:.23,squint:.28,up:.18},worried:{inner:1.15,wide:.38,sad:.55,open:.13}
}
const views={all:[0,.55,19.65],face:[0,8.08,3.61],torso:[0,3.85,9.3],legs:[0,-4,10.5],hand:[2.98,.12,3.75],arm:[2.1,2.9,8.7],foot:[1.25,-7.42,3.8],back:[0,3.6,9.6]}
const tint=(hex)=>new T.Color(hex||'#fff')
export function surface(tex,name){
 const foliage=/hair|lashes|brows/.test(name)
 const skin=name==='skin',eye=name==='eyes',hair=name.startsWith('hair')
 const mat=new T.MeshStandardMaterial({map:tex,roughness:eye?.21:hair?.73:skin?.59:.77,
   side:skin?T.FrontSide:T.DoubleSide,alphaTest:eye?.48:foliage?.025:0,alphaToCoverage:false,transparent:foliage,forceSinglePass:true})
 const u={tone:{value:new T.Color()},toneB:{value:new T.Color()},gain:{value:0},gainB:{value:0},paint:{value:0},paintB:{value:0}}
 mat.userData=u
 mat.customProgramCacheKey=()=>name
 mat.onBeforeCompile=s=>{
  Object.assign(s.uniforms,u)
  s.vertexShader='attribute float panel; varying float lower; varying vec3 localP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlower=panel; localP=position;')
  const detail=skin?`
    vec3 pos=localP;
    pos.x=abs(pos.x);
    float face=smoothstep(6.96,7.36,pos.y)*smoothstep(.62,1.22,pos.z);
    float cheek=exp(-dot((pos.xy-vec2(.444,7.94))*vec2(4.,6.),(pos.xy-vec2(.444,7.94))*vec2(4.,6.)));
    float socket=length((pos.xy-vec2(.314,8.20))*vec2(4.5,9.));
    float beard=(1.-smoothstep(7.46,7.85,pos.y-pos.x*.36))*smoothstep(.0,.11,length((pos.xy-vec2(.0,7.55))*vec2(.33,1.)));
    float grain=fract(52.982*fract(dot(floor(vMapUv*5300.),vec2(.06711,.005837))));
    float pore=fract(52.982*fract(dot(floor(vMapUv*2400.),vec2(.06711,.005837))));
    diffuseColor.rgb*=mix(vec3(1.),vec3(1.02,.92,.89)+cheek*vec3(.11,-.06,-.04),face);
    diffuseColor.rgb*=1.-face*(.09*exp(-socket*socket)+beard*(.087+.205*step(.81,pore))+.075*(grain-.5));
    diffuseColor.rgb*=.71+.29*smoothstep(6.88,7.22,pos.y)+.29*(1.-smoothstep(5.8,6.65,pos.y));
  `:eye?`
    float iris=smoothstep(.018,.13,diffuseColor.g-diffuseColor.r);
    diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.39,1.34,1.31),tone*diffuseColor.g*2.75,iris);
    diffuseColor.rgb*=1.-.19*smoothstep(8.17,8.245,localP.y);
  `:`
    float amount=mix(gain,gainB,lower);
    float strength=mix(paint,paintB,lower);
    float shade=dot(diffuseColor.rgb,vec3(.26,.64,.10));
    vec3 dye=mix(tone,toneB,lower)*clamp(pow(shade,.86)*amount,.009,1.65);
    ${name==='outfit3'?'strength*=1.-smoothstep(.09,.32,shade)*(1.-lower);':''}
    ${name.startsWith('shoe')?'strength*=1.-smoothstep(.41,.72,shade);':''}
    diffuseColor.rgb=mix(diffuseColor.rgb,dye,strength);
    ${hair?'diffuseColor.rgb*=.78;':''}
    ${name==='lashes'?'diffuseColor.a*=.46;':''}
    ${name==='teeth'?'diffuseColor.rgb*=vec3(.70,.60,.51)*(1.-.62*smoothstep(.20,.30,abs(localP.x)));':''}
    ${name==='brows'?'diffuseColor.rgb+=vec3(.034,.017,.009);diffuseColor.a*=.83;':''}
  `
  s.fragmentShader='uniform vec3 tone,toneB;uniform float gain,gainB,paint,paintB; varying float lower; varying vec3 localP;\n'+s.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n'+detail)
  if(eye)s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 N=reflect(-normalize(vViewPosition),normal);
   float lightbox=pow(max(0.,dot(N,normalize(vec3(.48,.4,1.)))),160.);
   outgoingLight+=vec3(.99,.97,.88)*lightbox*2.;
   #include <opaque_fragment>`)
 }
 return mat
}
export async function load(signal){
 const res=await fetch(new URL('./alex.bin',import.meta.url),{signal})
 if(!res.ok)throw Error(res.status)
 const data=await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 const size=new DataView(data).getUint32(0,true)
 const meta=JSON.parse(new TextDecoder().decode(new Uint8Array(data,4,size)))
 const read=([p,n],A=Int16Array)=>new A(data,4+size+p,n/A.BYTES_PER_ELEMENT)
 return Promise.all(meta.map(async d=>{
  const img=new Image(),url=URL.createObjectURL(new Blob([read(d.tex,Uint8Array)],{type:'image/webp'}))
  img.src=url
  try{await img.decode()}finally{URL.revokeObjectURL(url)}
  const tex=new T.Texture(img);tex.colorSpace=T.SRGBColorSpace;tex.needsUpdate=true;tex.anisotropy=4
  const g=new T.BufferGeometry(),base=Float32Array.from(read(d.xyz),x=>x/3000)
  const tag=read(d.tag,Uint8Array),ix=read(d.ix,Uint16Array)
  g.setAttribute('position',new T.BufferAttribute(base.slice(),3))
  g.setAttribute('uv',new T.BufferAttribute(Float32Array.from(read(d.uv),v=>v/16384),2))
  g.setAttribute('panel',new T.BufferAttribute(Float32Array.from(tag,x=>x>>7),1))
  g.setIndex(new T.BufferAttribute(ix,1));g.computeVertexNormals()
  const mesh=new T.Mesh(g,surface(tex,d.name))
  mesh.name=d.name;mesh.frustumCulled=false
  mesh.userData={base,tag,ix,arm:read(d.arm,Uint8Array),m:Object.fromEntries(Object.entries(d.m).map(([k,b])=>[k,read(b)]))}
  return mesh
 }))
}
function part(name,x,y,z,arm){
 const a=Math.abs(x)
 if(name.startsWith('hair'))return 'hair'
 if(name==='hat')return 'head'
 if(name==='eyes')return 'eyes'
 if(name==='lashes')return 'lashes'
 if(name==='teeth')return 'teeth'
 if(name==='brows')return 'brows'
 if(name.startsWith('shoe'))return y> -7.5?'ankle':'foot'
 if(a>1.46&&y>=5.48&&y<6.45)return 'shoulder'
 if(arm||a>2.2&&y> -1.2&&y<5.7)return Math.abs(y-3.34)<.35?'elbow':Math.abs(y-.95)<.21?'wrist':y>.96?'arm':y>.12?'hand':'fingers'
 if(y>7){
  if(a>.68&&y<8.57)return 'ears'
  if(z<.9||y>8.85)return 'head'
  if(y>8.43)return 'forehead'
  if(y>8.265&&a>.1)return 'brows'
  if(y>8.02&&a>.14)return 'eyes'
  if(y<7.38)return 'chin'
  if(y<7.74&&a<.32)return y>7.47&&y<7.63?'lips':'mouth'
  if(a<.165&&y<8.24)return 'nose'
  return a>.24&&y>7.6?'cheeks':'face'
 }
 if(y>6.25&&a<.72)return 'neck'
 if(y>2&&z<0)return 'back'
 if(y>3.75)return 'chest'
 if(y>1.92)return 'belly'
 if(y>-.05)return 'pelvis'
 if(y< -7.05)return y> -7.72?'ankle':'foot'
 if(y> -2.35)return 'thigh'
 if(z<.1&&y< -3.8)return 'calf'
 return Math.abs(y+3.1)<.62?'knee':'leg'
}
function shape(mesh,s,mood){
 const {base,tag,m,ix,arm}=mesh.userData,g=mesh.geometry,p=g.attributes.position,q=p.array,n=mesh.name
 q.set(base)
 for(const [k,v] of Object.entries(m)){
  if(!mood[k])continue
  for(let i=0;i<v.length;i+=4)for(let j=0;j<3;j++)q[v[i]*3+j]+=v[i+j+1]*mood[k]/5000
 }
 const a=s.features
 for(let i=0;i<q.length;i+=3){
  let x=q[i],y=q[i+1],z=q[i+2],abs=Math.abs(x),weight=arm[i/3]/255
  const face=clamp((y-6.78)*2),torso=clamp((6.6-y)*1.8)*clamp((y+.4)*1.8)
  if(face){
   const f=clamp((z-.8)*2)
   const mask=(h,w,d)=>Math.exp(-1.7*(((y-h)/w)**2+(x/d)**2))*f
   const nose=mask(7.87,.4,.32)
   z+=nose*((a.ns-1)*.52+(a.nlen-1)*.52)
   x*=1+nose*(a.nwd-1)*1.9
   const mouth=mask(7.56,.23,.49)
   x*=1+mouth*(a.mw-1)*1.7
   y+=(y-7.56)*mouth*(a.lt-1)
   if(n==='brows'){
    y=8.3+(y-8.3)*(.45+.44*a.bth/3.2)+.028
    y+=((mood.inner||0)*.05-(mood.down||0)*.055)*clamp((.55-abs)*3)
    z+=.018
   }
   const ear=clamp((abs-.6)*6)*clamp(1-Math.abs(y-8)/.57)
   x+=Math.sign(x)*ear*((a.eas-1)*.27+a.stick*.13)
   const scale=1+clamp(a.hs-1,-.12,.14)*face
   x*=scale*(1+face*((({round:.095,square:.065,thin:-.11})[a.fshape]||0)+a.cheek*.05))
   y=7+(y-7)*scale;z=.4+(z-.4)*scale
   if(n.startsWith('hair')){x*=1+(a.hvol-1)*.22;y+=clamp(y-8)*(a.hvol-1)*.32}
  }
  // Blend from the rest mesh. Never infer arm membership from a posed vertex.
  const side=Math.sign(x),restY=y
  const soft=v=>{v=clamp(v);return v*v*(3-2*v)}
  const hips=soft((y+2.7)/3.4)*soft((4-y)/3)
  const chest=soft((y-1.6)/3.1)*soft((6.94-y)/1.2)
  const waist=soft((y-.35)/2)*soft((5.15-y)/2.45)
  const broad=({thin:-.085,slim:-.05,mus:.07,plump:.11})[a.build]||0
  const hipWidth=clamp(a.hw-1,-.18,.25)*.43
  const width=clamp(hips*(hipWidth+broad*.58)+chest*((a.cw-1)*.52+broad)+waist*(broad+.026*a.belly),-.16,.19)
  x*=1+width*(1-weight)
  z*=1+(clamp(waist*(.083*a.belly+broad)+chest*broad+hips*broad*.44,-.17,.23))*(1-weight)
  if(weight>0){
   const upper=soft((5.9-restY)/1.7)
   const palm=soft((1.15-restY)/.56)
   const center=2.28+.67*soft((5.6-restY)/4.3)
   const thick=upper*((a.at-1)*.46+.045*a.mus)+palm*(a.hsz-1)*.42
   const ax=abs+(abs-center)*thick
   const ay=restY+(restY-5.67)*(a.al-1)*.52*upper+(restY-1)*palm*((a.hsz-1)*.35+(a.finl-1)*.22)
   const angle=Math.max(a.armUp*1.9,x<0?a.liftAngle||0:0)
   const offset=clamp(broad+(a.cw-1)*.5,-.17,.2)*1.58
   const dx=ax-1.9,dy=ay-5.67
   x+=weight*(side*(1.9+offset+Math.cos(angle)*dx-Math.sin(angle)*dy)-x)
   y+=weight*(5.67+Math.sin(angle)*dx+Math.cos(angle)*dy-y)
   z+=weight*(z-.25)*thick
  }
  if(a.hunch)z+=.4*soft((restY-2.7)/4.8)
  const leg=soft((.65-restY)/2.9)*soft((restY+7.7)/2)
  x+=side*leg*.23*a.bow*(1-weight)
  z*=1+leg*(a.legt-1)*.49*(1-weight)
  z*=1+soft((-restY-6.75)/1.2)*(a.fs-1)*.58
  y+=clamp((restY+7.4)/7.6)*6.1*(a.ll-1)
  y+=clamp((y-6.15)*1.1)*.36*(a.nl-1)
  q[i]=x;q[i+1]=(y+8.28)*a.hgt-8.28;q[i+2]=z
 }
 if(n==='skin'){
  const mask=(1<<s.outfit)|(s.shoes<0?0:16<<s.shoes)
  if(mask!==mesh.userData.mask){
   const ids=[]
   for(let i=0;i<ix.length;i+=3)if(!(tag[ix[i]]&tag[ix[i+1]]&tag[ix[i+2]]&mask))ids.push(ix[i],ix[i+1],ix[i+2])
   g.setIndex(ids);mesh.userData.mask=mask
  }
 }
 p.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere()
}
export async function model(canvas,s,choose,signal){
 const meshes=await load(signal)
 if(signal.aborted)return
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'})
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(26,1,.05,110),group=new T.Group()
 scene.add(group);group.add(...meshes)
 scene.add(new T.HemisphereLight(0xfff4e3,0x849bc2,1.01))
 for(const [color,power,x,y,z] of [[0xfff1e7,2.25,6,4,5],[0xd3e7ff,1.04,-3,1,6],[0xbde3ff,3.4,-5,4,-3],[0xffde9f,1.45,4,4,-3]]){
  const light=new T.DirectionalLight(color,power);light.position.set(x,y,z);scene.add(light)
 }
 const glasses=new T.Group(),jewels=new T.Group()
 const rim=new T.MeshStandardMaterial({color:0x263346,roughness:.36,metalness:.3})
 const gold=new T.MeshStandardMaterial({color:0xffbb61,roughness:.25,metalness:.45})
 const glass=new T.MeshStandardMaterial({color:0xb6ebff,transparent:true,opacity:.13,depthWrite:false,roughness:.17})
 const tube=(points,r)=>new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),18,r,7,false),rim)
 glasses.add(tube([[-.1,8.18,1.58],[0,8.215,1.63],[.1,8.18,1.58]],.018))
 for(const sign of [-1,1]){
  const frame=new T.Mesh(new T.TorusGeometry(.23,.019,9,48),rim)
  frame.scale.y=.83;frame.position.set(.32*sign,8.17,1.565);frame.rotation.y=sign*.15
  const lens=new T.Mesh(new T.CircleGeometry(.227,48),glass)
  lens.scale.copy(frame.scale);lens.position.copy(frame.position);lens.rotation.copy(frame.rotation)
  glasses.add(frame,lens,tube([[.54*sign,8.2,1.52],[.69*sign,8.22,1.37],[.76*sign,8.2,.51],[.77*sign,8.04,.23]],.018))
  const hoop=new T.Mesh(new T.TorusGeometry(.082,.019,9,32),gold)
  hoop.position.set(.82*sign,7.77,.33);hoop.rotation.y=sign*.56;jewels.add(hoop)
 }
 group.add(glasses,jewels)
 const blends=[]
 function mixState(v){
  for(const [object,k,old,next] of blends){
   if(typeof old==='number')object[k]=old+(next-old)*v
   else object[k].lerpColors(old,next,v)
  }
  if(v>=1)blends.length=0
 }
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 let width,height,raf,angle=-.24,target=-.24,from,until,start,cam,goal,drag
 let shown,lastFeatures,current={},lastView,cache=''
 function render(){
  group.rotation.y=angle
  const [x,y,h]=cam
  camera.position.set(x,y,h/2/Math.tan(13*Math.PI/180)+.58)
  camera.lookAt(x,y,0);camera.updateMatrixWorld()
  renderer.render(scene,camera)
 }
 function frame(now){
  const t=clamp((now-start)/Math.max(1,until-start)),v=t*t*(3-2*t)
  angle=from.angle+(target-from.angle)*v
  cam=goal.map((g,i)=>from.cam[i]*(1-v)+g*v)
  mixState(v)
  if(from.features){
   const f={...from.next}
   for(const k of Object.keys(f))if(typeof f[k]==='number'&&typeof from.features[k]==='number') f[k]=from.features[k]*(1-v)+f[k]*v
   shown=f
   for(const mesh of meshes)if(mesh.visible)shape(mesh,{...s,features:f},current)
   if(t===1)from.features=null
  }
  if(from.mood){
   current=Object.fromEntries(Object.keys({...from.mood,...from.end}).map(k=>[k,(from.mood[k]||0)*(1-v)+(from.end[k]||0)*v]))
   meshes.forEach(m=>{if(m.visible&&Object.keys(m.userData.m).length)shape(m,s,current)})
  }
  render()
  if(t<1)raf=requestAnimationFrame(frame)
  else {from.mood=null;from.end=null}
 }
 function move(end,ms=430){
  cancelAnimationFrame(raf)
  from={angle,cam:cam||goal,features:from?.features?shown:null,next:lastFeatures,mood:end?current:null,end}
  start=performance.now();until=start+(motion.matches?0:ms)
  if(!cam||motion.matches||!ms)frame(until+1)
  else raf=requestAnimationFrame(frame)
 }
 function view(id,rotate=true){
  const [x,y,h]=views[id]||views.all
  const scale=s.features.hgt
  goal=[x,(y+8.28)*scale-8.28+clamp((y+7.4)/7.6)*6.1*(s.features.ll-1)*scale+(id==='face'?.36*(s.features.nl-1):0),h*(id==='all'?Math.max(1,scale)+Math.max(0,s.features.ll-1)*.44:1)*Math.max(1,(id==='all'?.42:.72)/camera.aspect)]
  if(id==='all'){
   goal[1]=9.05*scale-8.28+3.05*(s.features.ll-1)*scale
   goal[2]=Math.max(19.85*Math.max(1,scale)+Math.max(0,s.features.ll-1)*6.1,(s.features.armR||s.features.armUp?16.8:8.7)/camera.aspect)
  }
  if(rotate){
   const t=id==='back'?Math.PI:id==='hand'||id==='foot'?-.3:id==='face'?-.24:-.10
   target=angle+Math.atan2(Math.sin(t-angle),Math.cos(t-angle))
  }
  lastView=id
 }
 function update(instant=false){
  const a=s.features
  const reshape=shown&&!instant&&Object.keys(a).some(k=>typeof a[k]==='number'&&a[k]!==shown[k])
  lastFeatures={...a}
  if(!reshape)shown=lastFeatures
  blends.length=0
  glasses.visible=!!a.glasses;jewels.visible=!!a.earring
  for(const item of [glasses,jewels]){
   item.scale.set(a.hs,a.hgt*a.hs,a.hs)
   item.position.set(0,8.28*(a.hgt-1)+(7*(1-a.hs)+6.1*(a.ll-1)+.36*(a.nl-1))*a.hgt,.4*(1-a.hs))
  }
  const next={...poses[s.mood],...s.emote}
  if(next.open)next.open=Math.min(next.open,.24)
  const key=JSON.stringify(next),change=cache!==key
  for(const mesh of meshes){
   const n=mesh.name,m=mesh.material,u=m.userData
   const visible=mesh.visible
   mesh.visible=n.startsWith('hair')?n==='hair'+s.hair:n.startsWith('outfit')?n==='outfit'+s.outfit:n.startsWith('shoe')?n==='shoe'+s.shoes:n==='hat'?!!s.hat:true
   if(!mesh.visible)continue
   const hair=n.startsWith('hair'),clothes=n.startsWith('outfit')
   let color=hair?a.h:clothes?s.top:n.startsWith('shoe')?s.shoeColor:null
   const blend=(obj,key,value)=>{
    if(!instant&&visible&&cache)blends.push([obj,key,typeof value==='number'?obj[key]:obj[key].clone(),value])
    else obj[key]=value
   }
   blend(u.tone,'value',tint(n==='eyes'?a.i||'#59634a':color))
   u.gain.value=hair?8.2:clothes?[1.35,3.6,6.3,9][s.outfit]:3
   blend(u.paint,'value',color?1:0)
   blend(u.toneB,'value',tint(s.bottom));u.gainB.value=s.outfit===3?7.8:4.7
   blend(u.paintB,'value',s.bottom?1:0)
   if(n==='skin')blend(m,'color',tint(a.s).multiplyScalar(.97))

   if(n==='brows')m.color.copy(tint(a.brc||'#cda584'))
   if(n==='hat'){mesh.scale.set(1.18,1,1.18);mesh.position.y=.32}
   if(hair&&s.hat)mesh.scale.set(.98,.96,.98)
   else if(hair)mesh.scale.set(1,1,1)
   if(hair)mesh.position.y=s.hat?.29:0
   if(!reshape||!visible)shape(mesh,s,current)
  }
  view(s.view,lastView!==s.view)
  const duration=instant||!cache?0:340
  if(from)from.features=reshape?shown:null
  cache=key;move(change?next:from?.end,duration)
 }
 function finish(){
  cancelAnimationFrame(raf)
  if(from&&(from.features||from.mood||blends.length))frame(until+1)
 }
 function resize(){
  width=canvas.clientWidth;height=canvas.clientHeight
  if(!width||!height)return
  camera.aspect=width/height;camera.updateProjectionMatrix()
  renderer.setPixelRatio(Math.min(2,Math.max(1.35,devicePixelRatio)));renderer.setSize(width,height,false)
  update(true)
 }
 const obs=new ResizeObserver(resize);obs.observe(canvas);resize()
 function pick(e){
  const rect=canvas.getBoundingClientRect(),ray=new T.Raycaster()
  ray.setFromCamera(new T.Vector2((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2),camera)
  const hit=ray.intersectObjects(meshes.filter(m=>m.visible),false)[0]
  if(!hit)return
  const {base,tag}=hit.object.userData,j=hit.face.a
  const id=part(hit.object.name,...base.subarray(j*3,j*3+3),tag[j]&64)
  const dot=document.createElement('span')
  dot.className='st-focus';dot.style.left=(e.clientX-rect.left)+'px';dot.style.top=(e.clientY-rect.top+canvas.offsetTop)+'px'
  canvas.parentNode.append(dot);setTimeout(()=>dot.remove(),1200)
  choose(id,hit.object.name,!!(tag[j]&128))
 }
 canvas.onpointerdown=e=>{
  if(drag||e.button!==0)return
  drag={x:e.clientX,y:e.clientY,a:angle,id:e.pointerId,moved:false}
  canvas.setPointerCapture(e.pointerId)
 }
 canvas.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return
  const dx=e.clientX-drag.x
  if(Math.abs(dx)>5)drag.moved=true
  if(!drag.moved)return
  finish()
  angle=target=drag.a+dx*5/width;render()
 }
 canvas.onpointercancel=()=>drag=null
 canvas.onpointerup=e=>{if(drag?.id!==e.pointerId)return;const click=!drag.moved&&Math.abs(e.clientY-drag.y)<8;drag=null;if(click)pick(e)}
 // The scene sleeps between gestures. Blink only in close-up while the tab is visible.
 let blinkTimer,blinkFrame
 function rest(){
  blinkTimer=setTimeout(()=>{
   rest()
   if(motion.matches||document.hidden||drag||s.view!=='face'||performance.now()<until+550||current.blink>.55)return
   const begin=performance.now(),stamp=start
   const drawBlink=now=>{
    if(stamp!==start||drag){
     for(const mesh of meshes)if(mesh.userData.m.blink)shape(mesh,s,current)
     render();return
    }
    const t=clamp((now-begin)/225)
    const v=t<.38?t/.38:(1-t)/.62
    const pose={...current,blink:(current.blink||0)+(1-(current.blink||0))*v}
    for(const mesh of meshes)if(mesh.userData.m.blink)shape(mesh,s,pose)
    render()
    if(t<1)blinkFrame=requestAnimationFrame(drawBlink)
   }
   blinkFrame=requestAnimationFrame(drawBlink)
  },3700+Math.random()*3900)
 }
 if(!motion.matches)rest()
 signal.addEventListener('abort',()=>{
  clearTimeout(blinkTimer);cancelAnimationFrame(blinkFrame)
  cancelAnimationFrame(raf);obs.disconnect()
  for(const m of meshes){m.geometry.dispose();m.material.map.dispose();m.material.dispose()}
  for(const g of [glasses,jewels])g.children.forEach(o=>o.geometry.dispose())
  rim.dispose();glass.dispose();gold.dispose()
  renderer.dispose();renderer.forceContextLoss()
 },{once:true})
 return {update,turn(d){target=d?angle+d:0;move(from?.end)},view(id){s.view=id;view(id);move(from?.end)}}
}
