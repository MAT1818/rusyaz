import * as T from "three";
import {mergeGeometries} from "three/addons/utils/BufferGeometryUtils.js";

// One batch for each moving joint. Shared across all nearby people of the same style.
const fabric = new T.MeshStandardMaterial({vertexColors:true,roughness:.72});
const complexion=new T.MeshStandardMaterial({color:0xe9a782,roughness:.72});
export function faces(map){complexion.map=map;complexion.color.set(0xffffff);complexion.needsUpdate=true}
const templates = new Map();
function pattern(style){
 if(templates.has(style)) return templates.get(style);
 const variant=style;style=style>6?4+(style-4)%3:style;
 const hero=style===0, uniform=style>0&&style<=3, bun=style===1||style===3||style===6;
 const ink=0x21182a,cream=0xfff4e3,blue=0x233663, gold=0xe7ad64;
 const skin=[0xf1ad82,0xffbb95,0xb87149,0xf6b997,0xd78e64,0xe5a77d,0xc17b55][style];
 const hair=[0x38211d,0x552619,0x241919,0x903d21,0x281917,0x875332,0x2a1815][style];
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
 // Continuous jaw, cheeks, recessed orbits and bridge. UVs follow the cheek arc.
 const type=hero?0:bun?(style===1?1:3):style===2||style===4?2:0;
 const chin=.042;
 const outline=[[.036,.025,.066],[.056,.058,.081],[.087,.078,.09],[.127,.09,.099],[.161,.094,.1],[.191,.094,.101],[.231,.093,.092],[.267,.067,.067],[.285,.004,.012]];
 const head=new T.PlaneGeometry(1,1,32,28),pos=head.attributes.position,uv=head.attributes.uv;
 const bell=(a,w)=>Math.exp(-a*a/(w*w));
 for(let j=0;j<pos.count;j++){
  const t=uv.getX(j),v=uv.getY(j),a=(t-.5)*Math.PI*2,y=.036+.249*v;
  const n=Math.max(1,outline.findIndex(q=>q[0]>=y-.0001)),lo=outline[n-1],hi=outline[n],f=(y-lo[0])/(hi[0]-lo[0]);
  const x=(lo[1]*(1-f)+hi[1]*f)*Math.sin(a),z=(lo[2]*(1-f)+hi[2]*f)*Math.cos(a);
  const nose=.029*bell(x,.014)*bell(y-.113,.028)+.013*bell(x,.011)*bell(y-.14,.043);
  const eyes=.009*bell(Math.abs(x)-.037,.019)*bell(y-.158,.014);
  const lips=.006*bell(x,.034)*bell(y-.081,.009);
  pos.setXYZ(j,x,y,z+(z>0?nose-eyes+lips+.012*bell(y-.06,.04):0));
  const u=T.MathUtils.clamp(.5+a*.54,.008,.992),h=T.MathUtils.clamp((y-chin)/.158,.006,.994);
  uv.setXY(j,(type%2+u)*.5,(1-Math.floor(type/2)+h)*.5)
 }
 head.computeVertexNormals();parts.Face=head;
 oval(skin,0,.022,0,.059,.089,.059);
 for(const side of [-1,1]){
  oval(skin,.091*side,.138,-.001,.014,.026,.016);
  oval(hair,.089*side,.196,-.005,.012,.05,.043,side*.12)
 }
 // Combed hair cap with a tapered nape and individually swept locks.
 const cap=new T.SphereGeometry(1,28,18);
 const p=cap.attributes.position;
 for(let j=0;j<p.count;j++){
  const x=p.getX(j),y=p.getY(j),z=p.getZ(j),l=.5*(y+1),angle=Math.atan2(x,z);
  const base=.096+.127*Math.pow(Math.max(0,(Math.cos(angle)+1)*.5),2);
  const ripple=.004*Math.sin(30*angle+l*6)+.003*Math.cos(23*angle-8*l);
  const rad=Math.sqrt(Math.max(0,1-l*l))*(.107+ripple);
  p.setXYZ(j,Math.sin(angle)*rad,base+(.297-base)*l,Math.cos(angle)*rad*1.12-.015)
 }
 cap.computeVertexNormals();paint(cap,hair,0,0,0);
 for(let i=0;i<24;i++){
  const a=i*2.3999,side=Math.sin(a),z=Math.cos(a);
  const lock=new T.Color(hair).multiplyScalar(.68+(i%6)*.16);
  oval(lock,.079*side,.24+.022*z+.008*Math.cos(3*a),.075*z-.012,.023,.058,.029,bun?-.65*side:.9+.27*side,-.58*z,10)
 }
 if(bun){oval(hair,0,.279,-.107,.065,.063,.071);oval(gold,0,.256,-.081,.058,.012,.056)}
 else for(let j=0;j<13;j++){
  const a=(j-6)*.012;
  oval(hair,a,.248-.18*a,.081,.015,.047,.021,-.99+a*2,.24)
 }
 batch("HeadPivot");
 form(shirt,0,0,0,.67,[[0,-.046],[.167,-.045],[.171,-.02],[.191,.012],[.18,.03],[.193,.047],[.176,.105],[.168,.147],[.171,.177],[.197,.29],[.201,.35],[.206,.405],[.164,.454],[.078,.481],[0,.483]]);
 oval(pants,0,-.044,0,.18,.093,.119);
 if(uniform){
  form(blue,0,0,.009,.717,[[.202,-.124],[.21,.016],[.19,.166],[.205,.327],[.19,.342]]);
  for(const s of [-1,1]) oval(blue,s*.123,.378,.1,.025,.104,.022,s*-.17);
  oval(cream,-.075,.28,.149,.046,.018,.006);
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
 const parts=pattern(style), swap=[],knees=[],elbows=[];
 for(const [name,geo] of Object.entries(parts)){
  const knee=name.endsWith('Knee');
  const elbow=name.endsWith('Elbow');
  const joint=root.getObjectByName(elbow?name.replace('Elbow','ArmPivot'):name==='Face'?'HeadPivot':knee?name.replace('Knee','LegPivot'):name);
  if(!joint)continue;
  const mesh=new T.Mesh(geo,name==='Face'?complexion:fabric);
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
 let previous=[0,0],phase=0;
 return ()=>{
  phase+=.05;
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
 const people=manager?[...manager.shopkeepers.slice(0,22),...manager.shoppers]:[];
 const moving=new Map();
 let frame=0;
 return function(){
  updateHero();
  if(frame++%2===0){
   let budget=1;
   for(const [i,p] of people.entries()){
    const root=p.rig.root;
    if(!root.visible || moving.has(root)||root.position.distanceToSquared(player.group.position)>144)continue;

    moving.set(root,dress(root,i<22?1+i%3:4+i%9));
    if(!--budget)break;
   }
  }
  for(const [root,update] of moving)if(root.visible)update();
 };
}
