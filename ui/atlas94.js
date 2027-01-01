// Coordinates belong to the whole season. Canvas windows only control raster memory.
function install(){
 const themes={
  'base63.s0':['روستاهای اسلاوی','Slavic settlements','VIII–IX','dawn','mist',[16,0,19,18]],
  'base63.s1':['راه آبی وارنگ‌ها','Varangian waterways','IX–X','day','wind',[18,19,16,1]],
  'pk.1A.S1':['روس باستان','Early Rus','X–XI','gold','sun',[1,18,3,16,19]],
  'pk.1A.S2':['سنگ سفید ولادیمیر','White stone of Vladimir','XII','cloud','rain',[3,21,20,1,18]],
  'pk.1A.S3':['دژهای نووگورود','Novgorod fortresses','XIII–XV','blue','snow',[20,21,18,3,1]],
  'pk.2A.S4':['مسکو و کازان','Moscow and Kazan','XVI','day','sun',[5,4,22,6,3,20]],
  'pk.2A.S5':['کاخ‌های چوبی','Timber palaces','XVII','gold','wind',[25,2,6,4,23,22]],
  'pk.2A.S6':['گنبدهای شمال','Northern domes','XVIII','dawn','mist',[23,2,24,22,6,25]],
  'pk.1B.S7':['باغ‌های امپراتوری','Imperial gardens','XVIII','day','wind',[8,26,27,24,25]],
  'pk.1B.S8':['شب‌های سفید','White nights','XIX · I','blue','mist',[9,11,26,8,27]],
  'pk.1B.S9':['عصر راه‌آهن','Railway age','XIX · II','cloud','rain',[10,28,29,11,9]],
  'pk.1B.S10':['شهرهای صنعتی','Industrial cities','1900–1930','gold','rain',[28,10,29,11]],
  'pk.1B.S11':['مترو و ستاره‌ها','Metro and spaceflight','1935–1990','night','snow',[30,12,13,29,10]],
  'pk.2B.S12':['روسیهٔ امروز','Russia today','XXI','night','moon',[14,15,31,7,30,12,4,13]],
  s1:['آبادی‌های شمالی','Northern villages','XI','dawn','snow',[18,16,0,1]],
  s2:['برج‌های سنگی','Stone towers','XIV','gold','mist',[20,3,21,18]],
  s3:['مسیر ولگا','Volga route','XVII','day','rain',[4,5,25,6,2]]
 }
 const tones={dawn:['#ffb566',.15,'#88a4a8'],day:['#ffdf82',.025,'#32b5cb'],gold:['#ff7626',.20,'#c9926e'],blue:['#305497',.32,'#69bae9'],night:['#0c2054',.54,'#416fba'],cloud:['#315995',.23,'#5fadc1']}
 const names={sun:['آفتابی','Sun'],wind:['نسیم','Breeze'],snow:['برف','Snow'],rain:['باران','Rain'],moon:['مهتاب','Moonlight'],mist:['مه','Mist']}
 const times={dawn:['سپیده‌دم','Dawn'],day:['روز','Day'],gold:['غروب','Sunset'],blue:['گرگ‌ومیش','Twilight'],night:['شب','Night'],cloud:['عصر','Afternoon']}
 const local=a=>a[lang==='fa'?0:1]
 function title(id){
  const t=themes[id]||themes.s1
  return '<div class="era94"><strong>'+local(t)+'</strong><bdi dir="ltr">'+t[2]+'</bdi><small>'+local(times[t[3]])+' · '+local(names[t[4]])+'</small></div>'
 }
 function cover(id){
  const t=themes[id]||themes.s1,k=t[5][0]
  return '<i class="art94" aria-hidden="true" style="--wash:'+tones[t[3]][0]+';--opacity:'+tones[t[3]][1]+'"><i style="background-image:url(ui/'+(k>15?'moreArt':'buildArt')+'94.webp);background-position:'+((k%4)*100/3)+'% '+(Math.floor(k%16/4)*100/3)+'%"></i></i>'
 }
 const symbol=x=>x.sub==='V'?14:x.sub==='S'||x.sub==='K'?13:['G','X','E'].includes(x.sub)?15:12
 const statue=x=>'<span class="base94" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="figure94 f'+symbol(x)+'" aria-hidden="true"></span>'
 let resources
 function art(){
  return resources??=Promise.all(['buildArt','moreArt','treeArt','grassArt'].map(name=>new Promise(resolve=>{
   const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>resolve(null);im.src='ui/'+name+'94.webp'
  })))
 }
 const rand=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 let active,dispose=()=>{}
 function mount(){
  const root=document.querySelector('.world94')
  if(root===active)return
  dispose();active=root
  if(!root)return
  const id=root.dataset.era,theme=themes[id]||themes.s1,[,,era,time,weather,landmarks]=theme
  const seed=[...id].reduce((a,c)=>Math.imul(a,31)+c.charCodeAt(0)|0,9)
  const buttons=[...root.querySelectorAll('[data-node68]')],N=buttons.length
  const layer=root.querySelector('.land94'),fx=root.querySelector('.air94'),reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const [wash,alpha,water]=tones[time],dark=time==='night'||time==='blue',winter=weather==='snow'
  let routeTable,W,H,step,A,mid,side,first,scale,observer,frame,images=[],blocks=[],dead=false
  const road=y=>mid+A*Math.cos((y-first)*Math.PI/(2*step))
  const nodeX=y=>road(y)+side
  const slope=y=>(road(y+1)-road(y-1))/2
  function layout(){
   if(dead||!root.clientWidth||!root.clientHeight||W===root.clientWidth&&H===root.clientHeight)return
   W=root.clientWidth;H=root.clientHeight;step=H/(N+1);first=step
   A=Math.min(W*(.135+(Math.abs(seed)%23)*.001),step*.63)*(seed%2?-1:1);side=Math.min(W*.165,step*.545);mid=W*.5-side*.47
   scale=Math.min(2.5,Math.max(1.5,devicePixelRatio),Math.sqrt(15000000/(W*H)))
   buttons.forEach((b,i)=>{
    const y=first+step*i,x=nodeX(y)
    b.style.setProperty('--px',x+'px');b.style.setProperty('--lx',x+'px')
    b.style.setProperty('--ly',y+'px');b.style.setProperty('--py',y+'px')
    b.classList.toggle('west94',x>W/2)
   })
   routeTable=null
   observer?.disconnect();layer.replaceChildren();blocks=[]
   const size=Math.max(360,Math.round(960/scale))
   const pending=blocks
   function render(c){
    if(c.width||!images.length)return
    paint(c)
   }
   observer=new IntersectionObserver(entries=>{
    if(dead||pending!==blocks)return
    for(const e of entries)if(e.isIntersecting)render(e.target)
   },{rootMargin:'1200px 0px'})
   for(let y=0;y<H;y+=size){
    const c=document.createElement('canvas'),h=Math.min(size,H-y)
    c.width=c.height=0;c.dataset.y=y;c.dataset.h=h;c.style.cssText='position:absolute;width:100%;left:0;top:'+y+'px;height:'+h+'px'
    layer.append(c);blocks.push(c);observer.observe(c)
   }
   // Retain every painted strip until unmount. Fill distant strips between frames.
   function warm(){
    if(dead||pending!==blocks||!images.length)return
    const y=-root.getBoundingClientRect().top+innerHeight/2
    const next=blocks.filter(b=>!b.width).sort((a,b)=>Math.abs(+a.dataset.y-y)-Math.abs(+b.dataset.y-y))[0]
    if(next){render(next);requestAnimationFrame(warm)}
   }
   warm()
  }

  function paint(canvas){
   const y0=+canvas.dataset.y,h=+canvas.dataset.h,y1=y0+h
   canvas.width=Math.round(W*scale);canvas.height=Math.round(h*scale)
   const c=canvas.getContext('2d',{alpha:false})
   c.setTransform(canvas.width/W,0,0,canvas.height/h,0,-y0*canvas.height/h)
   c.imageSmoothingQuality='high'
   function glow(x,y,w,b,col){
    c.save();c.translate(x,y);c.scale(w,b)
    const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,col);g.addColorStop(1,'transparent')
    c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
   }
   function stroke(p,color,w,dash=[]){
    c.lineJoin=c.lineCap='round';c.strokeStyle=color;c.lineWidth=w;c.setLineDash(dash);c.stroke(p);c.setLineDash([])
   }
   function path(f,a,b,inc=2){
    const p=new Path2D()
    for(let i=a;i<b;i+=inc)p.lineTo(...f(i))
    p.lineTo(...f(b));return p
   }
   function sprite(k,x,y,w,shade=true){
    const im=images[k>>4];if(!im)return
    const a=im.width/4,b=im.height/4
    if(shade)glow(x+w*.07,y-w*.09,w*.62,w*.19,'#192010a8')
    c.drawImage(im,(k%4)*a+2,((k>>2)%4)*b+2,a-4,b-4,x-w*.5,y-w,w,w)
   }
   c.fillStyle='#84934d';c.fillRect(0,y0,W,h)
   if(images[3]){
    const p=c.createPattern(images[3],'repeat'),s=step*4/images[3].width
    p.setTransform(new DOMMatrix().scale(s,s));c.fillStyle=p;c.fillRect(0,y0,W,h)
   }
   if(!winter){
    c.globalCompositeOperation='color'
    c.fillStyle=time==='gold'?'#b7ae2255':'#3fb33e59'
    c.fillRect(0,y0,W,h);c.globalCompositeOperation='source-over'
   }
   const lo=Math.max(-2,Math.floor(y0/step)-3),hi=Math.min(N+4,Math.ceil(y1/step)+4)
   const marks=[],trees=[],rivers=[]
   for(let j=lo;j<=hi;j++){
    const r=rand(seed+j*62113),y=j*step
    for(let k=0;k<8;k++)glow(W*r(),y+r()*step,step*(.5+r()),step*.58,k%2?'#f6db493d':'#065c3747')
    if((j+6)%6===3){
     const center=y+.56*step,offset=r()*6
     const ry=x=>center+step*(.085*Math.sin(x/step*2.7+offset)+.034*Math.sin(x/step*5))
     rivers.push({ry,center})
    }
    if(j>=1&&j<=N&&j%2===1){
     const left=road(y)>mid,w=Math.min(step*1.31,W*.323)
     const x=left?W*(.18+r()*.046):W*(.82-r()*.046)
     const i=(j-1)/2,k=landmarks[(i+Math.floor(i/landmarks.length))%landmarks.length]
     marks.push({j,x,y:y+Math.min(w*.26,step*(j%6===3?.15:.31)),w,k,left})
    }
   }
   if(winter){c.fillStyle='#e3eef1d9';c.fillRect(0,y0,W,h)}
   const rw=Math.min(step*.207,W*.064)
   for(const {ry,center} of rivers){
    const p=path(x=>[x,ry(x)],-10,W+10),w=step*.37
    for(const [color,d] of [['#263d2944',1.33],['#857353',1.17],['#d7c38d',1.08],['#497677',1],[water,.91]])stroke(p,color,w*d)
    let r=rand(seed+Math.floor(center/step)*43)
    for(let i=0;i<220;i++){
     let x=r()*W,y=ry(x)+(r()-.5)*w*.84
     c.fillStyle=i%4?'#ffffff49':'#12435031';c.fillRect(x,y,r()*rw*.55,.4+r()*.65)
    }
   }
   for(const {x,y,w} of marks){
    const p=new Path2D()
    p.moveTo(x,y-w*.09);p.bezierCurveTo(x,y+w*.035,road(y),y-w*.18,road(y),y-w*.06)
    stroke(p,'#775f42a6',rw*.5);stroke(p,'#ddc69b',rw*.4);stroke(p,'#c7ab82',rw*.31,[2,4])
    glow(x,y-w*.11,w*.72,w*.29,'#ffd07ad9')
   }
   // The road has one continuous centre line. The dash phase is tied to global height.
   const from=Math.max(-8,(lo-1)*step),to=Math.min(H+8,(hi+1)*step)
   const route=(a,b)=>path(y=>[road(y),y],a,b)
   const main=route(from,to)
   for(const [color,w] of [['#54483160',1.48],['#8e7758',1.27],['#ead9aa',1.15],['#aa9472',.98],['#dec89e',.9]])stroke(main,color,w*rw)
   for(let i=Math.floor(from/5);i<=to/5;i++){
    const y=i*5,x=road(y),a=Math.atan(slope(y)),cs=Math.cos(a),sn=Math.sin(a)
    for(let k=-2;k<=2;k++){
     const l=rw*(k-.5)*.242,r=l+.242*rw,d=(k%2)*2
     const p=new Path2D();p.moveTo(x+cs*l,y-sn*l+d);p.lineTo(x+cs*r,y-sn*r+d)
     stroke(p,'#65553855',.62)
    }
   }
   for(const {center,ry} of rivers){
    let cross=center
    for(let i=0;i<6;i++)cross=ry(road(cross))
    const start=cross-step*.30,end=cross+step*.30
    const bridge=route(start,end)
    c.lineCap='butt';c.lineWidth=1.39*rw;c.strokeStyle='#694831';c.stroke(bridge);c.lineWidth=1.15*rw;c.strokeStyle='#d5a967';c.stroke(bridge)
    for(let y=start;y<=end;y+=4){
     const p=new Path2D(),x=road(y),d=rw*.54/Math.hypot(1,slope(y))
     p.moveTo(x-d,y+d*slope(y));p.lineTo(x+d,y-d*slope(y));stroke(p,'#704530',1.1)
    }
    for(const sign of [-1,1]){
     const rail=y=>road(y)+sign*rw*.67*Math.hypot(1,slope(y))
     for(let i=0;i<=6;i++){
      const y=start+(end-start)*i/6;c.fillStyle='#523823';c.fillRect(rail(y)-1.4,y-8,3,10)
     }
     const bar=path(y=>[rail(y),y-8],start,end);stroke(bar,'#58321a',3.6);stroke(bar,'#f5cb86',1.6)
    }
   }
   for(let j=lo;j<=hi;j++){
    const r=rand(seed+j*25643)
    for(let i=0;i<Math.round(21*W/step);i++){
     const x=r()*W,y=(j+r())*step,edge=Math.min(x,W-x)/W
     let k=i%4===0?38+r()*2|0:r()<.5?32+r()*4|0:36+r()*2|0
     let w=step*(.14+r()*.32)*(k>=38?.35:1)
     if(edge<.105){w*=1.35;if(i%3===0)k=36}
     else if(i%18===1&&r()<.32){
      k=id==='pk.2B.S12'?[31,15,14,30][i%3+(j%2===0?0:1)]:id.startsWith('pk.1B.')?[29,28,40][i%3]:40+(j%2===0?0:1)
      w=step*(.39+r()*.17)
     }
     else if(k<38&&r()>.32)continue
     if(Math.abs(x-road(y-w*.36))<rw*1.17+w*.68||Math.abs(x-road(y))<w*.55+rw*.94)continue
     if(marks.some(m=>Math.abs(y-m.y)<.13*step&&x>Math.min(m.x,road(m.y))&&x<Math.max(m.x,road(m.y))))continue
     if(marks.some(m=>camp(m.j)&&Math.abs(m.x-x)<step*.4+w*.5&&Math.abs(y-w*.4-(m.j+.56)*step)<step*.32+w*.5))continue
     if(trees.some(m=>Math.abs(m.y-y)<.24*w&&Math.abs(m.x-x)<w*.5))continue
     if(marks.some(m=>Math.abs(m.x-x)<(m.w+w)*.52&&Math.abs(m.y-m.w*.42-y+w*.43)<(m.w+w)*.48))continue
     if(rivers.some(({ry})=>Math.abs(y-ry(x))<step*.235))continue
     const ny=step*Math.round(y/step)
     if(Math.hypot(x-nodeX(ny),y-w*.5-ny+step*.14)<w*.56+step*.45)continue
     trees.push({x,y,w,k})
    }
   }
   for(const m of [...trees,...marks].sort((a,b)=>a.y-b.y))sprite(m.k,m.x,m.y,m.w)
   if(winter){c.fillStyle='#cee8fa47';c.fillRect(0,y0,W,h)}
   c.globalAlpha=alpha;c.fillStyle=wash;c.fillRect(0,y0,W,h);c.globalAlpha=1
   const shade=c.createLinearGradient(0,0,W,0)
   shade.addColorStop(0,'#14312655');shade.addColorStop(.24,'#30453600');shade.addColorStop(.76,'#30453600');shade.addColorStop(1,'#11282057')
   c.fillStyle=shade;c.fillRect(0,y0,W,h)
   for(const {x,y,w,k} of marks)if(dark||time==='gold'){
    glow(x,y-w*.28,w*.48,w*.32,'#ffb04a60')
    if(dark&&[12,14,31].includes(k)){
     const r=rand(seed+Math.floor(y))
     for(let row=0;row<8;row++)for(let col=-3;col<=3;col++)if(r()>.63){
      const a=x+col*w*.048,b=y-w*(.21+row*.046)
      glow(a,b,6,5,'#ffb54366');c.fillStyle='#ffda8a';c.fillRect(a-1,b-1,2.4,1.7)
     }
    }
   }
   for(let i=lo;i<=hi;i++){
    const y=(i+.52)*step
    if(rivers.some(r=>Math.abs(r.center-y)<step*.4)||i%2===0||id.startsWith('base63.'))continue
    const x=road(y)-rw*1.11
    sprite(42,x,y,step*.26)
    if(dark||time==='gold')glow(x,y-step*.208,step*.22,step*.22,'#ffda7ccb')
   }
  }
  const age=({s1:2,s2:4,s3:6})[id]??Object.keys(themes).indexOf(id)
  const camp=j=>j%6!==3
  root.dataset.period=age<3?'timber':age<7?'stone':age<10?'imperial':age<13?'steel':'glass'
  const drive=new Image(),walk=new Image(),town=new Image()
  drive.src='ui/drive942.webp';walk.src='ui/walk942.webp'
  town.src='ui/town941.webp'
  function life(c,top,height,t){
   if(!town.naturalWidth||!step)return
   c.save();c.translate(0,-top);c.globalAlpha=1
   const u=Math.min(step,W*.34),rw=Math.min(step*.207,W*.064)
   function light(x,y,w,h,color){
    c.save();c.translate(x,y);c.scale(w,h)
    const g=c.createRadialGradient(0,0,0,0,0,1)
    g.addColorStop(0,color);g.addColorStop(1,'transparent')
    c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
   }
   function draw(k,x,y,w,angle=0,flip=false,source=town){
    const a=source.width/4,b=source.height/4
    c.save();c.translate(x,y);c.rotate(angle);if(flip)c.scale(-1,1)
    c.drawImage(source,k%4*a+2,Math.floor(k/4)*b+2,a-4,b-4,-w/2,-w/2,w,w)
    c.restore()
   }
   const end=top+height+step
   for(let j=1;j<=N&&j*step<end;j+=2){
    if(!camp(j))continue
    if((j+1)*step<top)continue
    const r=rand(seed+j*62113)
    for(let i=0;i<24;i++)r()
    const left=road(j*step)>mid,x=W*(left?.18+r()*.046:.82-r()*.046)
    const y=(j+.55)*step,w=.51*u,k=age<7?8:age<11?9:age===13&&j%12===1?11:10
    light(x,y+w*.22,w*.73,w*.34,'#25170fdf')
    if(j%6===5&&drive.naturalWidth){draw(age>=11?14:j%12===5?13:12,x,y,w,0,false,drive);continue}
    draw(k,x,y,w)
    if(k===11)continue
    const f=t+j,heat=.92+.09*Math.sin(f*21)+.06*Math.cos(f*13),base=y+w*.145
    c.save();c.globalCompositeOperation='lighter'
    light(x,base,w*.59*heat,w*.5*heat,dark?'#fd680577':'#f75a0040')
    for(let i=0;i<5;i++){
     const p=(f*1.32+i*.2)%1
     light(x+w*(.04*Math.sin(7*f+i)+p*.06),base-p*w*.24,w*.05*(1-p),w*.12*(1-p),'#ff9b13d9')
     c.fillStyle='#ffd483';c.fillRect(x+w*(.07*Math.sin(i*34+p*3)+p*.09),base-p*w*.48,1,1)
    }
    c.restore()
    for(let i=0;i<4;i++){
     const p=(f*.42+i*.25)%1
     light(x+w*p*(.15+.08*Math.sin(f+i)),base-w*(.19+p*.56),w*(.05+.16*p),w*(.09+.13*p),'rgba(239,235,221,'+(.23*(1-p))+')')
    }
   }
   // Parameterize the road by distance so speed stays steady through bends.
   if(!routeTable){
    let d=0
    routeTable=[0]
    for(let i=1;i<=Math.ceil(H);i++)routeTable.push(d+=Math.hypot(1,road(i)-road(i-1)))
   }
   function at(d){
    let a=0,b=routeTable.length-1
    while(b-a>1){let m=(a+b)>>1;if(routeTable[m]<d)a=m;else b=m}
    return a+(d-routeTable[a])/(routeTable[b]-routeTable[a])
   }
   const lo=routeTable[Math.max(0,Math.floor(top-step))],hi=routeTable[Math.min(Math.ceil(H),Math.ceil(end))]
   function stream(gap,shift,fn){
    for(let i=Math.ceil((lo-shift)/gap);i*gap+shift<hi;i++)fn(at(i*gap+shift),Math.abs(i))
   }
   const speed=u*(age<7?.33:age<11?.41:age<13?.62:.8)
   if(age>=2&&drive.naturalWidth)stream(step*(age<11?6.6:4.6),t*speed+step*1.9,(y,i)=>{
    const phase=Math.floor(t*speed/(u*.065))%4
    const k=age<7?phase:age<11?4+phase:age===11?8:age===12?9:10+i%2
    const w=rw*(k<8?1.39:1.04),a=-Math.atan((road(y+w*.4)-road(y-w*.4))/(w*.8))
    const x=road(y)+rw*.12
    light(x+1,y+2,w*.49,w*.58,'#291712aa')
    if(k>=8&&dark){
     c.save();c.translate(x,y);c.rotate(a)
     for(const s of [-1,1]){light(s*w*.17,w*.72,w*.26,w*.58,'#fff4b9ba');light(s*w*.18,-w*.41,3,3,'#ff4312')}
     c.restore()
    }
    draw(k,x,y,w,a,false,drive)
   })
   if(walk.naturalWidth)stream(step*2.35,t*u*.172+step*.74,(y,i)=>{
    const cycle=age>=11&&i%4===2&&drive.naturalWidth
    const v=slope(y),bank=Math.min(1,Math.max(0,(Math.abs(((y/step+5.44)%6)-3)-.44)*4))
    const x=road(y)-rw*(.39+bank*.29)*Math.hypot(1,v)
    const w=u*(cycle?.164:.129),k=(age>=11?8:0)+(i%2)*4+Math.floor(t*7.2+i)%4
    light(x+1,y+2,w*.43,w*.46,'#20171188')
    draw(cycle?15:k,x,y,w,-Math.atan(v),false,cycle?drive:walk)
   })

   c.restore()
  }

  let previous=0
  const gust=.78+Math.random()*.4,breeze=rand(seed+17+Math.floor(Math.random()*65535)),bits=Array.from({length:95},()=>[breeze(),breeze(),breeze(),breeze()])
  function weatherFrame(now){
   if(dead)return
   if(!root.isConnected){dispose();active=null;return}
   frame=requestAnimationFrame(weatherFrame)
   if(now-previous<40||document.hidden)return
   previous=now
   const rect=root.getBoundingClientRect()
   if(rect.bottom<=0||rect.top>=innerHeight)return
   const y=Math.floor(Math.max(0,-rect.top)),h=Math.min(H-y,innerHeight)
   if(h<=0)return
   const d=Math.min(2,scale),pw=Math.round(W*d),ph=Math.round(h*d)
   if(fx.width!==pw||fx.height!==ph){fx.width=pw;fx.height=ph;fx.style.height=h+'px'}
   fx.style.transform='translateY('+y+'px)'
   const c=fx.getContext('2d'),t=now*.001*gust
   c.setTransform(pw/W,0,0,ph/h,0,0);c.clearRect(0,0,W,h);life(c,y,h,reduced.matches?12:now*.001);if(reduced.matches)return;c.globalAlpha=.84+.14*Math.sin(t*.64)
   if(weather==='mist'||weather==='sun'||weather==='moon'){
    c.save();c.scale(1,.4)
    for(let i=0;i<4;i++){
     let x=W*(.5+.54*Math.cos(t*.095+i*2)),b=(i*371+122-y*.4)%(h+300)
     if(b<0)b+=h+300
     const g=c.createRadialGradient(x,(b-150)*2.5,0,x,(b-150)*2.5,W*.77)
     g.addColorStop(0,weather==='mist'?'#f7ffff32':weather==='sun'?'#ffdb6418':'#bbcaff27');g.addColorStop(1,'transparent')
     c.fillStyle=g;c.fillRect(0,0,W,h*2.5)
    }
    c.restore()
   }else for(const [a,b,d,f] of bits.slice(0,weather==='wind'?18:95)){
    const rain=weather==='rain',wind=weather==='wind'
    let speed=(rain?475:wind?19:31)*(1+d),v=(b*(h+30)+speed*t)%(h+30)-15
    const x=(a*W+(wind?68:rain?92:11)*t+15*Math.sin(t*.8+f*10))%(W+16)-8
    c.fillStyle=wind?'#ffcd68b8':'#ffffffae'
    if(rain){c.strokeStyle='#e7fcff66';c.beginPath();c.moveTo(x,v);c.lineTo(x+2,v+9+d*5);c.stroke()
     const ring=(t*1.6+f*10)%1
     if(ring<.26&&a>.45){c.strokeStyle='rgba(226,249,255,'+(.34-ring)+')';c.beginPath();c.ellipse(a*W,b*h,ring*18,ring*6,0,0,Math.PI*2);c.stroke()}}
    else{c.beginPath();c.ellipse(x,v,wind?3:.8+d,1+d,wind?t+f*7:0,0,Math.PI*2);c.fill()}
   }
  }
  const ro=new ResizeObserver(layout);ro.observe(root);layout()
  art().then(a=>{if(!dead){images=a;W=0;layout()}})
  frame=requestAnimationFrame(weatherFrame)
  dispose=()=>{dead=true;cancelAnimationFrame(frame);observer?.disconnect();ro.disconnect();blocks.forEach(b=>b.width=b.height=0)}
 }
 window.Atlas94={mount,title,statue,cover}
}
function companion(){
 const M=window.MIRA_EYES,el=M?._root()
 if(!el)return
 M.collapse(false);M.dock('free')
 const f=el.querySelector('.mxf'),rm=matchMedia('(prefers-reduced-motion: reduce)')
 el.classList.add('live','buddy942')
 f.insertAdjacentHTML('beforeend',`<svg class="rig942" viewBox="0 0 120 132" aria-hidden="true">
 <defs>
 <radialGradient id="shell942" cx=".35" cy=".2" r=".83"><stop stop-color="#fff"/><stop offset=".48" stop-color="#e7f2ff"/><stop offset=".78" stop-color="#97afcf"/><stop offset="1" stop-color="#405377"/></radialGradient>
 <linearGradient id="glass942" x2=".28" y2="1"><stop stop-color="#43698e"/><stop offset=".36" stop-color="#102946"/><stop offset="1" stop-color="#040c22"/></linearGradient>
 <radialGradient id="led942"><stop stop-color="#fff"/><stop offset=".65" stop-color="#7dfbff"/><stop offset="1" stop-color="#00b8ed"/></radialGradient></defs>
 <ellipse cx="60" cy="125" rx="33" ry="5" fill="#06183355"/>
 <g fill="url(#shell942)" stroke="#435878" stroke-width="1.3">
 <g class="footL"><rect x="41" y="98" width="13" height="22" rx="6" fill="#324867"/><rect x="32" y="111" width="24" height="14" rx="7"/></g>
 <g class="footR"><rect x="66" y="98" width="13" height="22" rx="6" fill="#324867"/><rect x="64" y="111" width="24" height="14" rx="7"/></g>
 <g class="body942">
 <g class="armL"><circle cx="34" cy="83" r="8" fill="#193659"/><rect x="19" y="78" width="16" height="28" rx="8" transform="rotate(22 27 92)"/></g>
 <g class="armR"><circle cx="86" cy="83" r="8" fill="#193659"/><rect x="85" y="78" width="16" height="28" rx="8" transform="rotate(-22 93 92)"/></g>
 <rect x="33" y="66" width="54" height="45" rx="21"/><path d="M47 89Q60 97 73 89" fill="none" stroke="#90a8be"/>
 <path d="M60 101L53 94Q53 87 60 91Q67 87 67 94Z" fill="#ff688a" stroke="#fff"/>
 <g class="head942"><path d="M60 23V10" stroke-width="4"/><circle cx="60" cy="8" r="6" fill="url(#led942)"/>
 <rect x="6" y="34" width="108" height="30" rx="13" fill="#efb657"/>
 <rect x="12" y="16" width="96" height="64" rx="29"/>
 <rect x="18" y="23" width="84" height="52" rx="23" fill="url(#glass942)" stroke="#6b88a6" stroke-width="2"/>
 <path d="M28 37Q37 23 73 28" stroke="#fff" stroke-opacity=".4" stroke-width="3" fill="none" stroke-linecap="round"/>
 <g class="gaze942" stroke="none" fill="url(#led942)"><ellipse cx="42" cy="48" rx="7" ry="11"/><ellipse cx="78" cy="48" rx="7" ry="11"/></g>
 <path class="joy942" d="M34 50Q42 35 50 50M70 50Q78 35 86 50" fill="none" stroke="#a1ffff" stroke-width="5" stroke-linecap="round"/>
 <path d="M54 61Q60 67 66 61" stroke="#8ff" stroke-width="2.8" fill="none" stroke-linecap="round"/>
 </g></g></g></svg>`)
 const fa=()=>document.documentElement.lang==='fa'
 let timer,walking=false
 function wave(){
  el.classList.remove('hello942');void f.offsetWidth;el.classList.add('hello942')
  clearTimeout(timer);timer=setTimeout(()=>el.classList.remove('hello942'),1550)
 }
 function go(x,y){
  if(el.matches('.drg,.drag942'))return
  const w=el.offsetWidth||60
  el.style.left=Math.max(4,Math.min(document.documentElement.clientWidth-w-5,x))+'px'
  el.style.top=Math.max(12,Math.min(innerHeight-w-10,y))+'px'
 }
 window.MIRA_LIFE={go,reset:()=>el.classList.remove('hello942')}
 go(innerWidth,innerHeight*.54)
 let start
 el.addEventListener('pointerdown',e=>{start=[e.clientX,e.clientY];el.classList.add('drag942')},true)
 for(const evt of ['pointerup','pointercancel'])window.addEventListener(evt,()=>el.classList.remove('drag942'),true)
 el.addEventListener('click',e=>{
  if(!e.target.closest('.mxf'))return
  el.classList.toggle('left942',el.getBoundingClientRect().left<innerWidth/2)
  if(e.detail&&start&&Math.hypot(e.clientX-start[0],e.clientY-start[1])>7){e.stopImmediatePropagation();return}
  wave()
  if(document.body.classList.contains('fl-on'))return
  const map=document.querySelector('.world94'),home=document.querySelector('.nh-hero')
  if(!map&&!home)return
  e.stopImmediatePropagation()
  const target=map?.querySelector('.mq-nd.cu')
  if(target)target.scrollIntoView({block:'center',behavior:rm.matches?'instant':'smooth'})
  const msg=map&&!target?(fa()?'شمارهٔ هر سکو رو لمس کن تا جزئیاتش رو ببینی.':'Tap a stage to see its details.'):map?(fa()?'سکوی روشن رو پیدا کن. اونجا با هم ادامه می‌دیم!':'Look for the glowing stage to continue!'):(fa()?'بزن روی نقشهٔ یادگیری. امروز یه قدم با هم بریم؟':'Tap the learning map. Ready for one step together?')
  M.say(msg,{ms:3900,mood:'happy'})
 },true)
 const react=M.react
 M.react=function(k){
  react.apply(this,arguments)
  if(el.classList.contains('off'))return
  if(['correct','finish','streak','recall-ok'].includes(k)){
   wave();if(fa())M.say(k==='finish'?'درس تموم شد! Молодец یعنی آفرین!':'Отлично! عالی پیش رفتی ⭐',{ms:2100})
  }else if(['wrong','recall-fail'].includes(k)&&fa())M.say('با هم دوباره امتحان کنیم؟ به آخر کلمه دقت کن.',{ms:2700})
 }
 function stroll(){
  if(rm.matches||document.hidden||el.matches('.sit,.off,.drg,.drag942')||document.activeElement?.matches('input,textarea')||!document.querySelector('.nh-hero'))return
  const r=el.getBoundingClientRect(),w=r.width
  walking=!walking
  const right=r.left>innerWidth/2
  const target=right?document.documentElement.clientWidth-w-6:6
  el.classList.add('walking942')
  go(target+(walking?(right?-1:1)*Math.min(96,innerWidth*.2):0),r.top)
  setTimeout(()=>el.classList.remove('walking942'),2200)
 }
 setInterval(stroll,9500)
 addEventListener('resize',()=>go(innerWidth,innerHeight*.54))
 setTimeout(wave,800)
}

export function atlas94(html){
 const patch=(a,b)=>{if(!html.includes(a))throw Error('Missing atlas hook '+a);html=html.replace(a,()=>b)}
 patch("function place(){if(!root)return;", "function place(){if(!root)return;if(root.classList.contains('buddy942')&&st.dock==='free'){if(root.parentNode!==document.body)document.body.appendChild(root);return}")
 const life=html.indexOf('<style id="mira-life">'),mode=html.indexOf('<style id="mira-mode">',life)
 if(life<0||mode<life)throw Error('Missing companion')
 html=html.slice(0,life)+'<script>('+companion+')()</script>'+html.slice(mode)
 const legs=html.indexOf("el.querySelector('.sp3').insertAdjacentHTML",life),prefs=html.indexOf('let off=false',legs)
 const flee=html.indexOf('// run away from the mouse',prefs),finish=html.indexOf('mode();\n})();',flee)
 if(legs<0||prefs<0||flee<0||finish<0)throw Error('Missing mode hooks')
 html=html.slice(0,legs)+html.slice(prefs,flee)+html.slice(finish)
 const tag='<script id="app-changelog">'
 patch(tag,'<link rel="stylesheet" href="ui/atlas94.css"><script>('+install+')()</script>'+tag)
 const a=html.indexOf(" const K=matchMedia('(min-width:960px)').matches?4:5,scenes="),b=html.indexOf(' const all=lessons.map',a)
 if(a<0||b<a)throw Error('Missing scenes')
 html=html.slice(0,a)+html.slice(b)
 const start=html.indexOf('  const band=z=>',a),body=html.indexOf('const x=z.x,n=z.gi',start),end=html.indexOf('  return (si&&scenes',body),tail=html.indexOf(' const MQT=',end)
 if(start<0||body<0||end<0||tail<0)throw Error('Missing stages')
 let nodes=html.slice(body,end).replace('const a=spots()[0][k],b=spots()[1][k];','const a=[.5,(k+1)/(vis.length+1)],b=a;')
 const icon=nodes.indexOf('${["S","V","K"]'),num=nodes.indexOf('<i class="mq-no">',icon)
 if(icon<0||num<0)throw Error('Missing badges')
 nodes=nodes.slice(0,icon)+'${Atlas94.statue(x)}'+nodes.slice(num)
 html=html.slice(0,start)+'  const nodes=vis.map((z,k)=>{'+nodes+
 ' const html=Atlas94.title(openSe.id)+`<section class="world94" data-era="${esc(openSe.id)}" style="--count:${vis.length+1}"><div class="land94" aria-hidden="true"></div><canvas class="air94" aria-hidden="true"></canvas>${nodes}</section>`;\n'+html.slice(tail)
 patch('window.homeInit=()=>{nhInit();','window.homeInit=()=>{nhInit();Atlas94.mount();')
 const preview=html.match(/<i aria-hidden="true" class="v6-art mq-.*?<\/i>/)?.[0]
 if(preview)patch(preview,'${Atlas94.cover(se.id)}')
 const soon=html.match(/\$\{after\.length\?'':`<section class="mq-sc mq-n0 nb-soon".*?<\/section>`\}/)?.[0]
 if(soon)patch(soon,'')
 return html
}