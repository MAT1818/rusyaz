import * as T from "three";
import {mergeGeometries} from "three/addons/utils/BufferGeometryUtils.js";

// One batch for each moving joint. Shared across all nearby people of the same style.
const fabric = new T.MeshStandardMaterial({vertexColors:true,roughness:.72});
const complexion=new T.MeshBasicMaterial({color:0xe9a782,vertexColors:true,toneMapped:false});
export function faces(map){complexion.map=map;complexion.color.set(0xffffff);complexion.needsUpdate=true}
const templates = new Map();
function pattern(style){
 if(templates.has(style)) return templates.get(style);
 const variant=style;style=style>6?4+(style-4)%3:style;
 const hero=style===0, uniform=style>0&&style<=3, bun=style===1||style===3||style===6;
 const ink=0x21182a,cream=0xfff4e3,blue=0x233663, gold=0xe7ad64;
 const skin=[0xf1ad82,0xffbb95,0xb87149,0xf6b997,0xd78e64,0xe5a77d,0xc17b55][style];
 const hair=[0x38211d,0x4a2e22,0x241919,0x903d21,0x281917,0x875332,0x2a1815][style];
 const shirt=[cream,cream,0xe9efff,0x77ae9f,0x2d594d,0x7d4232,0x394659,0x405b8a,0xd39844,0x784c71,0x4c3738,0x526848,0x917d69][variant];
 const pants=hero?0x243b51:0x192331;
 const parts={};
 let pieces=[];
 function paint(g,c,x,y,z,rz=0,rx=0){
  g.rotateX(rx);g.rotateZ(rz);g.translate(x,y,z);
  const a=g.attributes.position, rgb=new Float32Array(a.count*3),color=new T.Color(c);
  for(let i=0;i<a.count;i++)color.toArray(rgb,i*3);
  g.setAttribute('color',new T.BufferAttribute(rgb,3));pieces.push(g);
 }
 function oval(c,x,y,z,w,h,d,rz=0,rx=0,n=12){
  paint(new T.SphereGeometry(1,n,Math.max(6,n/2)).scale(w,h,d),c,x,y,z,rz,rx);
 }
 function form(c,x,y,z,depth,profile,angle=0){
  paint(new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),16).scale(1,1,depth),c,x,y,z,angle);
 }
 function seam(c,r,...pts){
  paint(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),10,r,5,false),c,0,0,0);
 }
 function batch(name){parts[name]=mergeGeometries(pieces);pieces=[]}
 // Map each portrait to a contoured face. The outer cheeks blend into the skin
 // tone instead of extending the portrait texture around the ears and neck.
 const type=[0,1,2,3,4,5,6,7,8,2,0,3,4][variant];
 const female=[1,3,6,7].includes(type);
 const baseSkin=[0xdca489,0xf2bb98,0x985e3e,0xeeb897,0xbe805b,0xe6b494,0x8e5139,0xe5ae91,0xdeac8c][type];
 const outline=[[.029,.009,.041],[.035,.037,.081],[.048,.052,.09],[.069,.069,.094],[.098,.080,.098],[.127,.091,.099],[.15,.095,.098],[.176,.094,.103],[.207,.094,.098],[.236,.091,.082],[.26,.072,.062],[.281,.019,.016],[.286,.001,.001]];
 const eyeY=[.158,.157,.157,.156,.159,.156,.151,.154,.155][type];
 const lipY=[.079,.077,.077,.078,.079,.08,.079,.076,.076][type];
 const head=new T.PlaneGeometry(1,1,64,56),pos=head.attributes.position,uv=head.attributes.uv;
 const blink=new Float32Array(pos.count*3),speak=new Float32Array(pos.count*3),colors=new Float32Array(3*pos.count);
 const bell=(a,w)=>Math.exp(-a*a/(w*w));
 const tone=new T.Color(baseSkin);
 for(let j=0;j<pos.count;j++){
  const t=uv.getX(j),v=uv.getY(j),a=(t-.5)*Math.PI*2,y=.029+.257*v;
  const n=Math.max(1,outline.findIndex(q=>q[0]>=y-.0001)),lo=outline[n-1],hi=outline[n],f=(y-lo[0])/(hi[0]-lo[0]);
  const x=(lo[1]*(1-f)+hi[1]*f)*Math.sin(a)*(female ? .943 : 1)*(female&&y<.113 ? .91+.09*y/.113:1);
  const ax=Math.abs(x),front=Math.max(0,Math.cos(a));
  const z=(lo[2]*(1-f)+hi[2]*f)*Math.cos(a);
  const bridge=.015*bell(x,.012)*bell(y-.140,.034);
  const nose=(female ? .021:.025)*bell(x,.012)*bell(y-.114,.015)+.009*bell(ax-.011,.008)*bell(y-.11,.008);
  const cheek=.011*bell(ax-.044,.027)*bell(y-.129,.023);
  const orbit=bell(ax-.037,.023)*bell(y-eyeY,.013);
  const brow=.005*bell(ax-.034,.023)*bell(y-.178,.009);
  const mouth=bell(x,.027)*bell(y-lipY,.016);
  const jaw=.008*bell(y-.051,.016)*bell(x,.03);
  pos.setXYZ(j,x,y,z+front*(bridge+nose+cheek-orbit*.006+brow+mouth*.006+jaw));
  const u=T.MathUtils.clamp(.50+a*.57,.013,.987);
  const coord=(y-lipY)*6.81+.224;
  const h=T.MathUtils.clamp(coord>.89 ? .89+.10*Math.tanh((coord-.89)*7):coord,.009,.991);
  uv.setXY(j,(type%3+u)/3,(2-Math.floor(type/3)+h)/3);
  const shade=(.53+.47*front)*(.87+.13*Math.cos(a+.45))*(1-.18*bell(y-.038,.02)-.15*bell(y-.21,.026)+.09*bell(y-.14,.063));
  colors.set([shade,shade,shade],3*j);
  const eyelid=bell(ax-.036,.022)*bell(y-eyeY,.019)*front;
  blink[j*3+1]=-(y-eyeY+.002)*eyelid*1.12;
  speak[j*3+1]=-.007*front*bell(x,.034)*bell(y-lipY+.011,.016);
  speak[j*3+2]=.003*mouth*front;
 }
 head.setAttribute("color",new T.BufferAttribute(colors,3));
 head.morphTargetsRelative=true;
 head.morphAttributes.position=[new T.BufferAttribute(blink,3),new T.BufferAttribute(speak,3)];
 head.computeVertexNormals();parts.Face=head;
 form(tone.clone().multiplyScalar(.64),0,0,-.013,.92,[[.064,-.048],[.047,.001],[.045,.04],[.059,.077]]);
 for(const side of [-1,1]){
  oval(tone.clone().multiplyScalar(.74),.087*side,.135,-.004,.013,.029,.016,side*.1);
  oval(tone.clone().multiplyScalar(.62),.1*side,.136,.001,.004,.016,.009);
  oval(hair,.089*side,.187,-.004,.009,.042,.035,side*.13);
  if(female)oval(gold,.096*side,.109,.003,.005,.006,.005);
 }
 // Tapered ribbons swept back from an asymmetric part. The dark underlayer
 // keeps the fine highlights continuous in profile.
 const long=female&&!bun;
 const cap=new T.PlaneGeometry(1,1,80,20),p=cap.attributes.position;
 function curl(a,l){
  const front=(1+Math.cos(a))*.5,edge=long ? .006 : .081;
  const base=edge+(.214-edge)*Math.pow(front,1.18)+.005*Math.sin(a*4+type)*front+.004*Math.sin(a*9+1);
  const ang=a+Math.sin(l*Math.PI)*(.25+.035*Math.sin(a*5));
  const lat=l*Math.PI/2;
  const rad=(.105+.002*Math.cos(a*11+3*l)+.006*Math.sin(l*Math.PI))*Math.cos(lat);
  return new T.Vector3(rad*Math.sin(ang),base+(.288-base)*Math.sin(lat),rad*1.14*Math.cos(ang)-.016)
 }
 for(let j=0;j<p.count;j++){
   const v=curl(cap.attributes.uv.getX(j)*Math.PI*2,cap.attributes.uv.getY(j));
   p.setXYZ(j,v.x,v.y,v.z)
 }
 cap.computeVertexNormals();
 paint(cap,new T.Color(hair).multiplyScalar(.57),0,0,0);
 const streak=new T.PlaneGeometry(1,1,144,14),aPos=streak.attributes.position;
 for(let j=0;j<aPos.count;j++){
  const t=streak.attributes.uv.getX(j),l=streak.attributes.uv.getY(j);
  const a=t*Math.PI*2;
  const v=curl(a,l);
  const r=1.008+.032*(j%145%2)+.012*Math.sin(a*35-l*3);
  aPos.setXYZ(j,r*v.x,v.y+.003*Math.sin(33*a)*(1-l),r*v.z)
 }
 streak.computeVertexNormals();paint(streak,hair,0,0,0);
 const shades=streak.attributes.color;
 for(let j=0;j<shades.count;j++){
  const t=j%145,l=streak.attributes.uv.getY(j);
  const c=new T.Color(hair).multiplyScalar((.54+.35*Math.cos(t*9.3)+.24*Math.sin(t*5.2))*(1+.62*Math.sin(l*3.14)));
  shades.setXYZ(j,c.r,c.g,c.b)
 }
 if(bun){
   oval(hair,0,.289,-.10,.066,.059,.067);
   for(let j=0;j<11;j++)oval(new T.Color(hair).multiplyScalar(.58+j*.06),.039*Math.sin(j*2.4),.296+.025*Math.cos(j*2.4),-.117,.022,.041,.039,j*.42);
   for(const side of [-1,1]){
    for(let i=0;i<4;i++){
     const x=side*(.077+i*.003);
     seam(new T.Color(hair).multiplyScalar(.6+.2*i),.0017,[x*.63,.244,.092],[x,.211,.075],[x*.98,.155,.066],[x*1.1,.11+.008*i,.054]);
    }
   }
 }else if(!long){
   for(let j=0;j<17;j++){
    const x=(j-8)*.009;
    const curve=new T.CatmullRomCurve3([new T.Vector3(x*.79,.272,.028),new T.Vector3(x,.253,.086),new T.Vector3(x+.015,.224+.01*Math.sin(j*.55),.102),new T.Vector3(x+.028,.207+.011*Math.sin(j*.55),.098)]);
    const lock=new T.TubeGeometry(curve,8,.01,5,false);
    const attr=lock.attributes.position;
    for(let i=0;i<attr.count;i++){
     const t=Math.floor(i/6)/8,c=curve.getPointAt(t);
     const v=new T.Vector3().fromBufferAttribute(attr,i).lerp(c,t*t);
     attr.setXYZ(i,v.x,v.y,v.z);
    }
    paint(lock,new T.Color(hair).multiplyScalar(.7+(j%5)*.11),0,0,0);
   }
 }
 batch("HeadPivot");
 form(shirt,0,0,0,.67,[[0,-.046],[.167,-.045],[.171,-.02],[.191,.012],[.18,.03],[.193,.047],[.176,.105],[.168,.147],[.171,.177],[.197,.29],[.201,.35],[.207,.392],[.184,.426],[.136,.456],[.078,.481],[0,.483]]);
 oval(pants,0,-.044,0,.18,.093,.119);
 if(uniform){
  for(const s of [-1,1]){

    const collar=new T.BufferGeometry();
    collar.setAttribute('position',new T.Float32BufferAttribute([s*.006,.454,.113,s*.054,.502,.047,s*.102,.466,.069,s*.084,.404,.119],3));
    collar.setIndex(s>0?[0,3,2,2,1,0]:[0,1,2,2,3,0]);
    collar.setAttribute('uv',new T.BufferAttribute(new Float32Array(8),2));collar.computeVertexNormals();
    paint(collar,0xf5ebd7,0,0,0);
    seam(0xc2b6a4,.0016,[s*.006,.454,.114],[s*.047,.428,.117],[s*.084,.404,.121]);
  }
  for(let i=0;i<3;i++)oval(0x88755e,0,.423-i*.035,.143,.005,.005,.003);
  form(blue,0,0,.009,.717,[[.202,-.124],[.21,.016],[.19,.166],[.211,.327],[.19,.342]]);
  for(const s of [-1,1]){
    seam(blue,.018,[s*.113,.321,.135],[s*.136,.407,.111],[s*.137,.458,.046],[s*.13,.456,-.068]);
    oval(gold,s*.116,.326,.153,.008,.008,.004)
  }
  paint(new T.BoxGeometry(.091,.036,.006),gold,-.066,.281,.154);
  for(let i=0;i<2;i++)paint(new T.BoxGeometry(.057-i*.024,.003,.003),blue,-.066,.286-i*.011,.158);
  seam(gold,.004,[-.09,.12,.133],[0,.116,.153],[.09,.12,.133]);
 }else{
  oval(shirt,0,.435,-.074,.19,.085,.136);
  for(let i=0;i<3;i++)seam(new T.Color(shirt).multiplyScalar(.71),.008,[-.149,.433+i*.015,-.144],[0,.388+i*.019,-.21],[.149,.433+i*.015,-.144]);
  for(const s of [-1,1])seam(cream,.006,[.062*s,.459,.089],[.055*s,.386,.144],[.069*s,.319,.144]);
 }
 if(hero){
  for(const s of [-1,1])seam(blue,.026,[s*.144,.11,-.17],[s*.165,.451,-.095],[s*.154,.461,.041],[s*.15,.327,.105],[s*.19,.112,-.054]);
  form(0x18232e,0,0,-.192,.58,[[0,.013],[.126,.013],[.17,.052],[.169,.307],[.134,.383],[.068,.417],[0,.42]]);
  form(0x293848,0,0,-.279,.28,[[0,.039],[.117,.04],[.139,.067],[.139,.171],[.127,.192],[0,.194]]);
  for(const s of [-1,1]){
   seam(0x526378,.004,[s*.144,.06,-.245],[s*.14,.25,-.252],[s*.107,.358,-.249],[0,.399,-.221]);
   paint(new T.BoxGeometry(.016,.049,.008),0xa58554,s*.12,.167,-.31,s*.14);
   oval(0x111927,s*.161,.135,-.19,.042,.092,.057)
  }
  seam(gold,.004,[-.121,.158,-.295],[0,.177,-.312],[.121,.158,-.295]);
  paint(new T.BoxGeometry(.045,.044,.009),gold,0,.31,-.29,.785);
  seam(ink,.014,[-.059,.398,-.186],[0,.448,-.186],[.059,.398,-.186]);
 }
 batch("Torso");
 for(const side of ['Left','Right']){
  form(shirt,0,0,0,1,[[0,-.302],[.057,-.287],[.069,-.261],[.064,-.238],[.07,-.222],[.071,-.074],[.074,.017],[.047,.05],[0,.06]]);
  batch(side+'ArmPivot');
  form(shirt,0,0,0,1,[[0,-.471],[.048,-.469],[.049,-.424],[.061,-.414],[.054,-.402],[.068,-.329],[.061,-.292],[.068,-.261],[.062,-.228],[0,-.218]]);
  oval(skin,0,-.51,.012,.037,.067,.043,0,-.15);
  for(let f=0;f<4;f++)oval(skin,0,-.562,.04-f*.017,.019,.036,.009,0,-.19);
  oval(skin,0,-.48,.052,.026,.046,.023,0,-.34);
  batch(side+'Elbow');
  parts[side+'Elbow'].translate(0,.26,0);
  form(pants,0,0,0,.99,[[0,-.425],[.073,-.421],[.082,-.33],[.091,-.125],[.096,-.01],[0,.024]]);
  batch(side+'LegPivot');
  form(pants,0,0,0,1,[[0,-.387],[.062,-.386],[.066,-.318],[.071,-.155],[.071,.016],[0,.059]]);
  oval(cream,0,-.398,.041,.079,.059,.148);
  oval(0xc1b8ae,0,-.432,.042,.08,.019,.15);
  for(let j=0;j<3;j++)oval(0x848fa6,0,-.347-j*.007,.052+j*.019,.046,.005,.006);
  batch(side+'Knee');
 }
 templates.set(variant,parts);return parts;
}
function dress(root,style){
 let face;
 const parts=pattern(style), swap=[],knees=[],elbows=[];
 for(const [name,geo] of Object.entries(parts)){
  const knee=name.endsWith('Knee');
  const elbow=name.endsWith('Elbow');
  const joint=root.getObjectByName(elbow?name.replace('Elbow','ArmPivot'):name==='Face'?'HeadPivot':knee?name.replace('Knee','LegPivot'):name);
  if(!joint)continue;
  if(name.endsWith("ArmPivot")){
    joint.position.x*=.855;
    joint.position.y-=.043;
    joint.scale.set(.84,1,.84)
  }
  if(name==="Torso"&&[1,3,6,7,11].includes(style))joint.scale.x=.89;
  if(name==="HeadPivot"&&[1,3,6,7,11].includes(style))joint.scale.x=1.145;
  const mesh=new T.Mesh(geo,name==='Face'?complexion:fabric);
  if(name==="Face")face=mesh;
  mesh.receiveShadow=true;mesh.castShadow=style===0;
  if(elbow){
   mesh.position.y=-.26;elbows.push([mesh,joint]);
   for(const c of [...joint.children])if(c.isGroup&&c.position.y<-.4){
    c.position.y+=.26;mesh.add(c)
   }
  }else if(knee){mesh.position.y=-.408;knees.push([mesh,joint])}
  else for(const child of joint.children)if(child.isMesh&&child.visible&&!child.userData.tailored)swap.push(child);
  mesh.userData.tailored=true;
  joint.add(mesh);
 }
 const hips=root.getObjectByName('Hips'); if(hips)swap.push(hips);
 for(const m of swap)m.visible=false;
 const arms=['Left','Right'].map(n=>root.getObjectByName(n+'ArmPivot'));
 let previous=[0,0],phase=Math.random()*3,blinkAt=phase+1.4+Math.random()*2;
 return (dt,talking)=>{
  phase+=dt;
  if(face){
   if(phase>blinkAt+.16)blinkAt=phase+2.6+Math.random()*3.4;
   face.morphTargetInfluences[0]=Math.exp(-(((phase-blinkAt)/.058)**2));
   const target=talking ? .55+.26*Math.sin(phase*18)+.16*Math.sin(phase*34):0;
   face.morphTargetInfluences[1]+=Math.min(1,dt*22)*(target-face.morphTargetInfluences[1]);
  }
  for(const [forearm,shoulder] of elbows){
    const bend=.105+Math.max(0,-shoulder.rotation.x)*.46;
    forearm.rotation.x+=( -bend-forearm.rotation.x)*.34
  }
  for(let i=0;i<knees.length;i++){
   const [k,j]=knees[i],r=j.rotation.x;
   const lift=Math.min(1,Math.max(0,(r-previous[i])*12));
   previous[i]=r;
   k.rotation.x+=(Math.max(0,-r)*.52+lift*.27-k.rotation.x)*.42;
   if(arms[i]) arms[i].rotation.z=(i===0?-1:1)*(.081+Math.abs(r)*.12+.011*Math.sin(phase));
  }
 };
}
export function atelier(player,manager){
 const updateHero=dress(player.group,0);
 const stop=new AbortController()
 window.addEventListener('pagehide',()=>stop.abort(),{once:true})
 let build,hero
 import('./cast.js?v=1').then(m=>m.actors(stop.signal)).then(make=>{
  hero=make(player.group,0,true);build=make
 }).catch(e=>console.warn('Standard characters',e))
 const people=manager?[...manager.shopkeepers.slice(0,22),...manager.shoppers]:[];
 const moving=new Map();
 let frame=0;
 return function(dt,speaker){
  updateHero(dt,false);hero?.(dt,false,true);
  if(frame++%2===0){
   let budget=1;
   for(const [i,p] of people.entries()){
    const root=p.rig.root;
    if(!root.visible || moving.has(root)||root.position.distanceToSquared(player.group.position)>144)continue;

    moving.set(root,{update:dress(root,i<22?1+i%3:4+i%9),id:p.storeId,style:i+1});
    if(!--budget)break;
   }
  }
  let budget=frame%3===0?1:0,limit=matchMedia('(pointer:coarse)').matches?4:7
  const nearby=[]
  for(const [root,actor] of moving)if(root.visible){
   actor.distance=root.position.distanceToSquared(player.group.position)
   nearby.push([root,actor])
  }
  nearby.sort((a,b)=>a[1].distance-b[1].distance)
  for(const [root,a] of nearby){
   const speaking=!!speaker&&speaker===a.id
   const high=!!build&&(speaking||a.distance<(a.hd?100:75)&&limit-->0)
   if(high&&!a.hd&&budget>0){
    budget--
    a.hd=build(root,a.style,false)
   }
   if(!high||!a.hd)a.update(dt,speaking)
   a.hd?.(dt,speaking,high)
  }
 };
}
