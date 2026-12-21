import * as T from "three";
import {mergeGeometries} from "three/addons/utils/BufferGeometryUtils.js";
const bronze=0x9f7446,walnut=0x452619,metal=0x181e27,white=0xf5ebd7;
const palette=[0x90392d,0x195963,0x233d59,0xc49143,0xedd7b8,0x305949,0x5c3246];
const surfaces=new T.MeshStandardMaterial({vertexColors:true,metalness:.16,roughness:.43,side:T.DoubleSide});
const tint=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false,side:T.DoubleSide});
function assembly(){
 const geo=[];
 function add(g,c,x,y,z,rz=0,rx=0,ry=0){
  g.rotateX(rx);g.rotateZ(rz);g.rotateY(ry);g.translate(x,y,z);
  const a=g.attributes.position,col=new Float32Array(3*a.count),rgb=new T.Color(c);
  for(let i=0;i<a.count;i++)rgb.toArray(col,3*i);
  g.setAttribute("color",new T.BufferAttribute(col,3));geo.push(g)
 }
 const box=(c,x,y,z,w,h,d,r=0,a=0)=>add(new T.BoxGeometry(w,h,d),c,x,y,z,r,0,a);
 const round=(c,x,y,z,w,h,d,r=0,a=0)=>add(new T.SphereGeometry(1,12,8).scale(w,h,d),c,x,y,z,r,a);
 const tube=(c,x,y,z,t,b,h,n=12)=>add(new T.CylinderGeometry(t,b,h,n),c,x,y,z);
 function batch(mat=surfaces){
  const m=new T.Mesh(mergeGeometries(geo),mat);geo.length=0;return m
 }
 return {box,round,tube,add,batch}
}
function stock(k){
 const {add,box,round,tube,batch}=assembly();
 const pick=j=>palette[(j+k)%7];
 for(let j=0;j<5;j++){
  const x=(j-2)*.44,c=pick(j),h=.27+.038*(j%3);
  switch(k){
   case 13:{
    if(j===0||j===4){
     tube(bronze,x,.05,0,.1,.135,.06);tube(bronze,x,.17,0,.014,.014,.22);
     round(0x1e5368,x,.36,0,.176,.176,.176);
     for(let l=0;l<7;l++)round(l%2?0x9ba973:0xd9bb74,x+.11*Math.cos(l*4),.37+.1*Math.sin(l*2),.132,.039,.05,.024,l);
     add(new T.TorusGeometry(.205,.009,5,26),bronze,x,.36,0,0,.24);break
    }
    for(let i=0;i<5;i++){
     const a=.12*Math.sin(i*3+j),y=.04+i*.068;
     box(pick(i+j),x,y,0,.377,.067,.25,0,a);
     box(white,x,y,.005,.369,.049,.252,0,a);
     for(const side of [-1,1])box(bronze,x+side*.135,y,-.132,.009,.054,.009)
    }break
   }
   case 2:case 20:
    tube(white,x,.023,0,.196,.16,.036);
    if(k===20&&j%2){
     tube(white,x,.155,0,.132,.087,.23);tube(walnut,x,.27,0,.118,.118,.006);
     add(new T.TorusGeometry(.065,.017,6,16),white,x+.144,.17,0)
    }else{
     round(j%2?0xbf6823:0xdc913d,x,.121,0,.198,.107,.136);
     for(let n=-1;n<=1;n++)round(0xffd692,x+n*.076,.205,0,.014,.022,.094,-.5);
    }break;
   case 3:case 4:
    box(white,x,.052,0,.407,.066,.288);
    for(let n=0;n<3;n++)round(k===3?0xa74239:0x729299,x,.11+n*.04,0,.185,.049,.093,.05*n);
    break;
   case 5:case 16:case 19:{
    if(k===19)tube(0x69848a,x,.142,0,.115,.084,.28);
    const r=k===16?.166:.069;
    for(let n=0;n<(k===16?1:6);n++){
     const px=x+Math.sin(n*2.35)*.11,pz=Math.cos(n*2.35)*.078,y=k===19?.42+.05*Math.sin(n):r+.015+Math.floor(n/4)*.11;
     if(k===19)tube(0x36552c,px,.31,pz,.007,.007,.21);
     round(k===16?(j%2?white:0xc16124):[0xc74029,0xf2a125,0x81a93c,0xe86683,0xeda64d][j],px,y,pz,r,r,r);
     if(k===16)for(let l=0;l<3;l++)add(new T.TorusGeometry(.167,.005,4,22),metal,px,y,pz,l,1.3);
    }break
   }
   case 7:
    for(let i=0;i<4;i++){round(pick(i+j),x,.045+i*.08,0,.21,.062,.157);box(pick(i+j),x,.052+i*.08,0,.35,.078,.26)}
    break;
   case 8:
    round(c,x,.115,0,.195,.072,.097);round(c,x-.1,.178,0,.095,.089,.092);
    box(white,x,.05,0,.398,.047,.18);
    for(let i=0;i<4;i++)box(white,x-.075+i*.03,.212-i*.01,0,.012,.014,.156,-.18);break;
   case 11:case 12:
    box(metal,x,.051,0,.247,.067,.227);box(0x121623,x,.262,0,.221,.393,.042);
    box(c,x,.261,.023,.201,.361,.009);round(bronze,x,.329,.031,.062,.062,.003);break;
   case 14:
    tube(c,x,.166,0,.176,.15,.25);tube(metal,x,.306,0,.182,.182,.028);tube(bronze,x,.349,0,.036,.036,.064);break;
   case 15:
    box(c,x,.179,0,.363,.129,.253);box(c,x,.29,-.111,.363,.22,.07);
    for(const s of [-1,1])box(walnut,x+.139*s,.07,0,.03,.13,.177);break;
   case 17:case 18:
    round(c,x,.184,0,.125,.152,.1);round(c,x,.366,0,.145,.131,.119);
    for(const s of [-1,1]){
     round(c,x+s*.1,.465,0,.052,.059,.044);
     round(metal,x+s*.053,.378,.111,.014,.014,.012);
     round(c,x+s*.089,.073,.051,.067,.068,.084)
    }
    round(white,x,.317,.114,.051,.038,.023);break;
   case 21:
    box(c,x,.106,0,.395,.103,.188);box(0x263e53,x,.18,0,.19,.079,.173);
    for(const s of [-1,1])add(new T.CylinderGeometry(.047,.047,.202,12),metal,x+.13*s,.059,0,0,1.571);break;
   case 22:
    box(0xe59a25,x,.15,0,.094,.244,.09,.16);box(0xe59a25,x,.29,0,.264,.141,.129);box(metal,x+.15,.29,0,.126,.075,.075);box(metal,x,.045,0,.16,.07,.144);break;
   default:
    if(k===10)box(c,x,h/2,0,.234,h,.14);
    else tube(k===6?white:c,x,h/2,0,.092,.104,h);
    tube(bronze,x,h+.037,0,.055,.05,.08);box(white,x,h*.53,.098,.127,.1,.012);
    box(0x312932,x,h*.54,.106,.091,.012,.004)
  }
 }
 return batch()
}
function foliage(){
 const {add,tube,batch}=assembly();
 tube(0x303338,0,.308,0,.322,.24,.616,24);tube(bronze,0,.59,0,.331,.331,.036,24);
 tube(0x241815,0,.625,0,.294,.29,.02);
 for(let i=0;i<47;i++){
  const angle=i*2.4,len=.44+.91*(i%11)/11,reach=.24+.37*(i%7)/7;
  const g=new T.PlaneGeometry(1,1,2,7),p=g.attributes.position;
  for(let j=0;j<p.count;j++){
   const t=p.getY(j)+.5,x=p.getX(j);
   p.setXYZ(j,x*.18*Math.pow(Math.sin(Math.PI*t),.76),t*len+.25*Math.sin(t*Math.PI)-reach*t*t*.55,t*t*reach+.035*Math.abs(x))
  }
  g.computeVertexNormals();add(g,[0x2a5538,0x496c37,0x698646,0x1d4831][i%4],0,.62,0,0,0,angle)
 }
 return batch()
}
function softPatch(){
 const el=document.createElement("canvas");el.width=el.height=128;
 const p=el.getContext("2d"),grad=p.createRadialGradient(64,64,0,64,64,64);
 grad.addColorStop(0,"#fff");grad.addColorStop(.34,"#ffffff99");grad.addColorStop(1,"#ffffff00");
 p.fillStyle=grad;p.fillRect(0,0,128,128);return new T.CanvasTexture(el)
}
const soft=softPatch(),quad=new T.PlaneGeometry(1,1);
function glow(parent,x,y,z,w,h,color,amount,vertical=false){
 const m=new T.Mesh(quad,new T.MeshBasicMaterial({map:soft,color,opacity:amount,transparent:true,depthWrite:false,toneMapped:false,blending:T.AdditiveBlending}));
 m.scale.set(w,h,1);m.position.set(x,y,z);if(!vertical)m.rotation.x=-Math.PI/2;parent.add(m)
}
const greenery=foliage();
// Static, perspective-correct virtual shopfront behind the stone floor.
// Intersect the mirrored eye ray with a vertical storefront; no mirror render pass.
function sheen(group,def,map){
 const plane=new T.PlaneGeometry(def.width,6);
 const slot=(def.number-1)%12;
 const material=new T.ShaderMaterial({
  uniforms:{image:{value:map},cell:{value:new T.Vector2(slot%3,3-Math.floor(slot/3))},width:{value:def.width}},
  transparent:true,depthWrite:false,
  vertexShader:`varying vec2 p;varying vec3 eye;
  void main(){p=position.xy;eye=(vec4(cameraPosition-modelMatrix[3].xyz,0.)*modelMatrix).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 p;varying vec3 eye;uniform sampler2D image;uniform vec2 cell;uniform float width;
  void main(){
   float d=3.-p.y;float dy=p.y-eye.y;if(dy<.01)discard;
   float x=p.x+(p.x-eye.x)*d/dy;float h=abs(eye.z)*d/dy;
   float fade=(1.-smoothstep(.42,.50,abs(x)/width))*(1.-smoothstep(.2,5.9,d));
   float u=fract(x*.24+.5);vec2 st=vec2(u,clamp(h*.34,0.,1.));
   vec3 col=texture2D(image,(cell+.08+.84*st)/vec2(3.,4.),3.8).rgb;
   col+=vec3(.8,.42,.18)*exp(-abs(h-3.1)*6.);
   gl_FragColor=vec4(col,fade*.29*(1.-smoothstep(3.1,4.2,h)));
   #include <colorspace_fragment>
  }`
 });
 const floor=new T.Mesh(plane,material);floor.rotation.x=-Math.PI/2;floor.position.set(0,.028,def.depth/2+3);group.add(floor)
}
function showroom(def,tex){
 const g=new T.Group(),{box,batch}=assembly();
 const w=def.width,z=def.depth/2,door=def.doorWidth/2,span=w/2-door;
 const props=stock(def.number);
 millwork(g,def,tex);
 const roof=new T.Mesh(new T.PlaneGeometry(w-.25,def.depth-.14),new T.MeshBasicMaterial({color:0x754028,toneMapped:false}));
 roof.rotation.x=Math.PI/2;roof.position.y=3.31;g.add(roof);
 for(let j=0;j<4;j++)box(0xffdfae,0,3.285,def.depth*(.35-j*.236),w-.52,.03,.072);
 g.add(batch(tint));
 for(const side of [-1,1]){
  const cx=side*(door+span/2);
  const items=props.clone();items.scale.setScalar(Math.min(1.37,(span-.18)/2.35));
  items.position.set(cx,.57,z-.334);g.add(items);
  box(walnut,cx,.27,z+.008,span,.53,.071);
  box(bronze,cx,.49,z+.048,span,.024,.021);
  box(metal,cx,.565,z-.232,span,.07,.51);
  box(metal,side*(door+.073),1.71,z+.073,.15,3.41,.22);
  box(bronze,side*(door+.075),1.69,z+.19,.019,3.38,.014);
  for(let j=0;j<7;j++)box(j%2?walnut:0x684431,side*(w/2-.064-.069*j),1.53,z+.061,.048,3.04,.158);
  const plant=greenery.clone();plant.position.set(side*(door+.52),.013,z+.46);g.add(plant);
  glow(g,cx,.043,z+.36,span*1.72,4.3,0xff9137,.24);
  glow(g,side*door*.68,2.52,z-.58,1.24,.77,0xffaa57,.56,true);
  glow(g,side*door*.68,.043,z-.63,3.65,4.71,0xffad5c,.27);
 }
 box(metal,0,2.942,z+.14,w,.134,.57);
 box(bronze,0,4.057,z+.126,w,.07,.38);
 box(metal,0,4.205,z+.16,w,.24,.6);
 for(let j=0;j<10;j++)box(bronze,w*(j/10-.45),4.56,z+.352,.028,.66,.028);
 box(bronze,0,4.88,z+.35,w,.041,.045);
 g.add(batch());
 box(0xffe6ab,0,2.87,z+.392,w-.24,.034,.038);
 box(0xffe0b0,0,4.093,z+.43,w,.037,.04);g.add(batch(tint));
 sheen(g,def,tex);
 return g
}
export function arcade(stores,player,rig,facade,atlas){
 const gallery=new T.MeshBasicMaterial({map:facade,toneMapped:false});
 const upper=new T.PlaneGeometry(1,1);
 const shops=stores.map(({def,group})=>{
  const wall=new T.Mesh(upper,gallery);
  wall.scale.set(def.width,def.width*.31,1);wall.position.set(0,4.09+wall.scale.y/2,def.depth/2-.18);
  group.add(wall);return {def,group,wall}
 });
 let frame=0;
 return ()=>{
  if(frame++%4!==0)return;
  let budget=1;
  for(const s of shops){
   const {def,group,wall}=s;
   const d=Math.hypot(player.x-def.x,player.z-def.z)-def.depth/2;
   wall.visible=rig.distance<15&&d<45;
   const close=d<16&&rig.distance<15;
   if(close&&!s.set&&budget&&atlas[def.number>12?1:0]){
    s.set=showroom(def,atlas[def.number>12?1:0]);group.add(s.set);budget--;
   }
   if(s.set)s.set.visible=close
  }
 }
}
// Merchandise in front of the side walls plus recessed illuminated woodwork.
function millwork(g,def,tex){
 const {box,tube,batch}=assembly(),w=def.width/2,d=def.depth/2
 const lit=new T.MeshBasicMaterial({color:0xffe7bb,toneMapped:false})

 const book=def.number===13
 const slice=def.number-1-(def.number>12?12:0)
 const art=new T.MeshBasicMaterial({map:tex,toneMapped:false,color:0xdfdbd9})
 function bay(x,z,yaw,length){
  const plane=new T.PlaneGeometry(length,2.77),uv=plane.attributes.uv
  if(!book)for(let i=0;i<4;i++)uv.setXY(i,(slice%3+.025+.95*uv.getX(i))/3,(3-Math.floor(slice/3)+.04+.92*uv.getY(i))/4)
  const shelf=new T.Mesh(plane,art)
  shelf.rotation.y=yaw;shelf.position.set(x,1.54,z);g.add(shelf)
  const across=Math.abs(yaw)>1
  const depth=across?.24:length
  for(let n=0;n<=(book?5:1);n++){
   const y=.158+2.768*n/(book?5:1)
   box(0x4c2b1d,x,y,z,depth,.057,across?length:.24)
   box(0xb8874a,x,y+.012,z,depth+.012,.009,(across?length:.24)+.012)
  }
  for(const s of [-1,1])box(0x41291d,x+(across?0:s*length/2),1.54,z+(across?s*length/2:0),across?.27:.064,2.93,across?.064:.27)
 }
 for(const s of [-1,1]){
  const x=s*(w-.38),length=(2*d-1.42)/2
  for(const dir of [-1,1])bay(x,dir*length*.5,-s*Math.PI/2,length)
  for(let i=0;i<4;i++){
   const z=d*(.71-.48*i)
   tube(0x161b22,s*w*.62,3.171,z,.117,.117,.186,18)
   const spot=new T.Mesh(new T.CircleGeometry(.098,18),lit)
   spot.position.set(s*w*.62,3.073,z);spot.rotation.x=-Math.PI/2;g.add(spot)
   glow(g,s*w*.62,.034,z,2.85,3.3,0xffc991,.22)
  }
 }
 if(book){
  const width=(w-.46)
  for(const s of [-1,1])bay(s*width*.5,-d+.426,0,width)
  new T.TextureLoader().load('assets/books.webp',map=>{
   map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
   art.map=map;art.color.setHex(0xfaf5ef);art.needsUpdate=true
  })
 }
 for(let j=0;j<20;j++)box(j%3===0?0x4b2d1f:0x593427,0,3.312,(j-9.5)*d*.1,w*2-.25,.038,d*.095)
 g.add(batch())
}
