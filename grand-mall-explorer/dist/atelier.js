import * as T from "three";
import {mergeGeometries} from "three/addons/utils/BufferGeometryUtils.js";

// One batch for each moving joint. Shared across all nearby people of the same style.
const fabric = new T.MeshStandardMaterial({vertexColors:true,roughness:.72});
const templates = new Map();
function pattern(style){
 if(templates.has(style)) return templates.get(style);
 const variant=style;style=style>6?4+(style-4)%3:style;
 const hero=style===0, uniform=style>0&&style<=3, bun=style===1||style===3||style===6;
 const ink=0x21182a,cream=0xfff4e3,blue=0x233663, gold=0xe7ad64;
 const skin=[0xf1ad82,0xffbb95,0xb87149,0xf6b997,0xd78e64,0xe5a77d,0xc17b55][style];
 const hair=[0x38211d,0x552619,0x241919,0x903d21,0x281917,0x875332,0x2a1815][style];
 const shirt=[cream,cream,0xe9efff,0x77ae9f,0x137964,0xba523b,0x465882,0x405b8a,0xd39844,0x784c71,0x4c3738,0x526848,0x917d69][variant];
 const pants=hero?0x38547c:0x242e48;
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
 // Face, graduated jaw, ears, eyelids, highlights, sculpted fringe.
 form(skin,0,.183,0,.94,[[0,-.157],[.063,-.147],[.112,-.104],[.145,-.038],[.151,.034],[.139,.093],[.086,.143],[0,.16]]);
 oval(skin,0,.028,0,.072,.088,.068);
 for(const side of [-1,1]){
  const x=.057*side;
  oval(skin,.145*side,.167,0,.029,.045,.025);
  oval(cream,x,.17,.126,.032,.024,.012);
  oval(0x56352a,x,.17,.136,.019,.023,.009);
  oval(ink,x,.171,.143,.012,.017,.005);
  oval(0xffffff,x-.005,.18,.148,.005,.006,.003);
  seam(hair,.006,[x-.029,.21,.122],[x,.219,.133],[x+.029,.21,.122]);
  seam(ink,.003,[x-.03,.172,.129],[x,.193,.14],[x+.03,.172,.129]);
  oval(hair,.134*side,.234,-.007,.03,.075,.09,side*.12);
 }
 oval(skin,0,.146,.135,.017,.02,.018);
 seam(0x963c37,.004,[-.032,.114,.117],[0,.106,.12],[.032,.114,.117]);
 oval(hair,0,.246,-.043,.171,.131,.159,0,0,20);
 oval(hair,0,.172,-.095,.148,.136,.087);
 for(let i=-3;i<=3;i++){
  const t=i/3;
  oval(i%2?hair:new T.Color(hair).multiplyScalar(1.35),.122*t,.302-.031*Math.abs(t),.082-.04*t*t,.046,.078,.057,bun?-t*.86:.7-.15*t);
 }
 if(bun){oval(hair,0,.362,-.104,.094,.084,.093);oval(gold,0,.308,-.108,.084,.018,.079)}
 else for(let j=0;j<9;j++)oval(hair,.105*Math.sin(j*2.4),.286+.02*Math.cos(j),-.104+.044*Math.cos(2.4*j),.055,.066,.059,.84);
 batch("HeadPivot");
 form(shirt,0,0,0,.67,[[0,-.046],[.18,-.045],[.203,.012],[.183,.156],[.21,.36],[.219,.415],[.165,.46],[.078,.485],[0,.483]]);
 oval(pants,0,-.044,0,.18,.093,.119);
 if(uniform){
  form(blue,0,0,.009,.717,[[.202,-.124],[.21,.016],[.19,.166],[.205,.327],[.19,.342]]);
  for(const s of [-1,1]) oval(blue,s*.123,.378,.1,.025,.104,.022,s*-.17);
  oval(cream,-.075,.28,.149,.046,.018,.006);
  seam(gold,.004,[-.09,.12,.133],[0,.116,.153],[.09,.12,.133]);
 }else{
  oval(shirt,0,.435,-.074,.211,.091,.147);
  for(const s of [-1,1])seam(cream,.006,[.062*s,.459,.089],[.055*s,.386,.144],[.069*s,.319,.144]);
 }
 if(hero){
  for(const s of [-1,1])seam(blue,.026,[s*.144,.11,-.17],[s*.165,.451,-.095],[s*.154,.461,.041],[s*.15,.327,.105],[s*.19,.112,-.054]);
  form(0x172842,0,0,-.192,.58,[[0,.013],[.126,.013],[.17,.052],[.169,.307],[.134,.383],[.068,.417],[0,.42]]);
  oval(0x2f4365,0,.126,-.281,.14,.097,.034);
  seam(gold,.004,[-.121,.158,-.295],[0,.177,-.312],[.121,.158,-.295]);
  paint(new T.BoxGeometry(.045,.044,.009),gold,0,.31,-.29,.785);
  seam(ink,.014,[-.059,.398,-.186],[0,.448,-.186],[.059,.398,-.186]);
 }
 batch("Torso");
 for(const side of ['Left','Right']){
  form(shirt,0,0,0,1,[[0,-.451],[.053,-.449],[.066,-.404],[.072,-.261],[.067,-.205],[.082,-.074],[.078,.017],[.047,.063],[0,.072]]);
  oval(skin,0,-.497,.012,.048,.077,.046,0,-.15);
  oval(skin,0,-.48,.052,.026,.046,.023,0,-.34);
  batch(side+'ArmPivot');
  form(pants,0,0,0,.99,[[0,-.425],[.073,-.421],[.082,-.33],[.099,-.125],[.096,-.01],[0,.024]]);
  batch(side+'LegPivot');
  form(pants,0,0,0,1,[[0,-.387],[.062,-.386],[.066,-.318],[.076,-.155],[.073,.016],[0,.059]]);
  oval(cream,0,-.398,.041,.079,.059,.148);
  oval(0xc1b8ae,0,-.432,.042,.08,.019,.15);
  for(let j=0;j<3;j++)oval(0x848fa6,0,-.347-j*.007,.052+j*.019,.046,.005,.006);
  batch(side+'Knee');
 }
 templates.set(variant,parts);return parts;
}
function dress(root,style){
 const parts=pattern(style), swap=[],knees=[];
 for(const [name,geo] of Object.entries(parts)){
  const knee=name.endsWith('Knee');
  const joint=root.getObjectByName(knee?name.replace('Knee','LegPivot'):name);
  if(!joint)continue;
  const mesh=new T.Mesh(geo,fabric);
  mesh.receiveShadow=true;mesh.castShadow=style===0;
  if(knee){mesh.position.y=-.408;knees.push([mesh,joint])}
  else for(const child of joint.children)if(child.isMesh&&child.visible)swap.push(child);
  joint.add(mesh);
 }
 const hips=root.getObjectByName('Hips'); if(hips)swap.push(hips);
 for(const m of swap)m.visible=false;
 return ()=>{for(const [k,j] of knees)k.rotation.x=Math.max(0,-j.rotation.x)*.54};
}
export function atelier(player,manager){
 const updateHero=dress(player.group,0);
 const people=manager?[...manager.shopkeepers.slice(0,22),...manager.shoppers]:[];
 const moving=new Map();
 let frame=0;
 return function(){
  updateHero();
  if(frame++%6===0){
   let budget=2;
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
