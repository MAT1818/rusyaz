import {guide,wire} from './mira.js?m5'
// Adapt the bundled lesson template before its scripts start.
export function scene(html){
  return wire(html)
    .replace(/<script id="rain-v3">[\s\S]*?<\/script>/,'')
    .replace(/<style id="mira-life">[\s\S]*?<\/body>/, '</body>')
    .replace(/<script id="eyes-feature">[\s\S]*?<\/script>/,()=>'<script>('+guide.toString()+')()</script>')
    .replace(/let _hxfx='';[\s\S]*?return _hxfx=.*?\n/, 'function hxFx(){return \'<div class="hx-fx"></div>\'}\n')
    .replace(/\.hx-ph\.(day|night)\{background-image:url\(data:image\/webp;base64,[^)]+\)/g,
      (_,mode)=>'.hx-ph.'+mode+'{background-image:url("./scenery/'+(mode==='day'?'rain':'snow')+'.webp")')
    .replace("['m1','n0','m2','n1','m3','n4','n2','n3','n5']","['b1','n0','b2','n1','b3','n4','n2','n3','n5']")
    .replace('<div class="nh-mx"><div class="hm-mx" data-mx></div></div>','')
    .replace(/<header class="nh-bar">([\s\S]*?)<\/header>/,'<div class="nh-bar">$1</div>')
    .replace('<span class="nh-nm">МИРА</span>','<span class="nh-nm">МИРА</span><div class="guide-slot" data-mx></div>')
    .replace('</head>','<link rel="stylesheet" href="./scenery/scene.css"></head>')
    .replace('</body>',()=>'<script>('+atmosphere.toString()+')();('+roads.toString()+')()</script></body>')
}

function atmosphere(){
  let weather
  const key='moscow67'
  function apply(v){
    weather=v&&Date.now()-v.ts<2*3600000?v:null
    const code=weather?.weather_code??0
    document.documentElement.dataset.sky=weather?(code>=71&&code<=77||code===85||code===86?'snow':code>=51?'rain':code>=45?'fog':code>=2?'cloud':'clear'):'offline'
    const slot=document.querySelector('.nh-nm')
    if(!slot)return
    let a=document.getElementById('temp67')
    if(!weather){a?.remove();return}
    if(!a){a=document.createElement('a');a.id='temp67';a.dir='ltr';a.href='https://open-meteo.com/';a.rel='noopener noreferrer';a.target='_blank';slot.closest('.nh-bar').after(a)}
    const windy=weather.wind_speed_10m>=20
    const sky=document.documentElement.dataset.sky
    document.documentElement.dataset.wind=windy?'yes':'no'
    const names={clear:weather.is_day===1?['آفتابی','Sunny','Ясно']:['صاف','Clear','Ясно'],cloud:['ابری','Cloudy','Облачно'],rain:['باران','Rain','Дождь'],snow:['برف','Snow','Снег'],fog:['مه','Fog','Туман']}
    const k=window.miraRU?2:typeof lang!=='undefined'&&lang==='fa'?0:1
    const text='Москва · '+Math.round(weather.temperature_2m)+'° · \u2068'+(k===1?(window.miraText?.(names[sky][1]==='Clear'?'Clear sky':names[sky][1],names[sky][1])??names[sky][1]):names[sky][k])+'\u2069'+(windy?' · '+Math.round(weather.wind_speed_10m)+' km/h':'')
    if(a.textContent!==text)a.textContent=text
    a.title='Open-Meteo · '+weather.time.replace('T',' ')+' MSK'
  }
  async function forecast(force=false){
    if(document.hidden)return
    try{apply(JSON.parse(sessionStorage.getItem(key)))}catch{}
    if(force!==true&&weather&&Date.now()-weather.ts<900000)return
    try{
     const r=await fetch('https://api.open-meteo.com/v1/forecast?latitude=55.75&longitude=37.62&current=is_day,weather_code,temperature_2m,cloud_cover,wind_speed_10m&timezone=Europe%2FMoscow',{cache:'no-store',signal:AbortSignal.timeout(8500)})
     const v=(await r.json()).current
     if(!r.ok||!Number.isFinite(v?.temperature_2m)||!Number.isFinite(v.weather_code))return
     apply({...v,ts:Date.now()});sessionStorage.setItem(key,JSON.stringify(weather))
    }catch{apply(weather)}
  }
  addEventListener('online',()=>forecast(true));setTimeout(forecast,900);setInterval(forecast,900000);document.addEventListener('visibilitychange',forecast)
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  // Small tileable cloud field, generated once. Only the sky is composited.
  let mist,canvas,ctx,raf,observer,last=0,flakes=[],rings=[],width,height
  function clouds(){
    const c=document.createElement('canvas')
    c.width=512;c.height=128
    const g=c.getContext('2d')
    // Periodic turbulence produces coherent cloud banks without a frame-by-frame filter.
    const pixels=g.createImageData(512,128),data=pixels.data
    const noise=Array.from({length:6},(_,i)=>{
      const w=8<<i,h=3<<i,points=Float32Array.from({length:w*(h+1)},()=>Math.random())
      return (x,y)=>{
        x*=w;y*=h
        const u=Math.floor(x),v=Math.floor(y),f=x-u,r=y-v,k=f*f*(3-2*f),l=r*r*(3-2*r)
        const at=j=>points[j*w+u]*(1-k)+points[j*w+(u+1)%w]*k
        return at(v)*(1-l)+at(v+1)*l
      }
    })
    for(let y=0;y<128;y++)for(let x=0;x<512;x++){
      let m=0
      for(let o=0;o<noise.length;o++)m+=(noise[o](x/512,y/128)-.5)*Math.pow(.58,o)
      const i=(y*512+x)*4
      data[i]=m>0?203:9;data[i+1]=m>0?220:22;data[i+2]=m>0?241:48;data[i+3]=Math.min(159,Math.abs(m)*287)
    }
    g.putImageData(pixels,0,0)
    const fade=g.createLinearGradient(0,0,0,128)
    fade.addColorStop(0,'black');fade.addColorStop(.52,'black');fade.addColorStop(1,'transparent')
    g.globalCompositeOperation='destination-in';g.fillStyle=fade;g.fillRect(0,0,512,128)
    return c
  }
  function resize(){
    width=canvas.clientWidth;height=canvas.clientHeight
    const ratio=Math.min(2,devicePixelRatio,Math.sqrt(2300000/(width*height||1)))
    canvas.width=width*ratio;canvas.height=height*ratio
    ctx.setTransform(ratio,0,0,ratio,0,0)
    flakes=Array.from({length:Math.min(260,Math.max(58,Math.round(width*height/3900)))},()=>({
      x:Math.random()*width,y:Math.random()*height,z:Math.random()**2,phase:Math.random()*6.28,ground:Math.random()
    }))
    rings=[]
  }
  function frame(t){
    if(!canvas.isConnected||document.hidden||motion.matches||document.documentElement.classList.contains('mall-open')){last=raf=0;return}
    raf=requestAnimationFrame(frame)
    if(t-last<31||!width||!height)return
    const dt=Math.min(.05,(t-last)/1000);last=t
    const sky=document.documentElement.dataset.sky,snow=sky==='snow',wind=.035+Math.min(.21,(weather?.wind_speed_10m||8)*.008)+.055*Math.sin(t/5900)+.03*Math.sin(t/1800)
    ctx.clearRect(0,0,width,height)
    const w=Math.max(width,height*1.06)
    ctx.globalAlpha=.04+.007*(weather?.cloud_cover??30)
    for(let layer=0;layer<2;layer++){
      const x=t*(layer?.023:.009)*(1+Math.min(3,(weather?.wind_speed_10m||0)/18))%w
      for(const i of [x,x-w])ctx.drawImage(mist,i,-height*.04,w,height*(layer?.34:.24))
    }
    if(sky==='clear'&&weather?.is_day===1){
     const glow=ctx.createRadialGradient(width*.7,height*.19,0,width*.7,height*.19,width*.38)
     glow.addColorStop(0,'#fff9c5cc');glow.addColorStop(1,'#ffb15600')
     ctx.globalAlpha=.6;ctx.fillStyle=glow;ctx.fillRect(0,0,width,height*.68)
    }
    if(weather?.wind_speed_10m>=20){
     ctx.globalAlpha=.22;ctx.strokeStyle='#e3f9ff';ctx.lineWidth=1.5
     for(let i=0;i<8;i++){
      const x=(t*.22+i*217)%(width+220)-180,y=height*(.18+i*.068)+12*Math.sin(t*.002+i)
      ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+65,y-15,x+135,y);ctx.stroke()
     }
    }
    if(!snow&&sky!=='rain'){rings=[];return}
    ctx.lineCap='round'
    const aspect=width/height
    const floor=height*(aspect<=.8?.64:aspect>2.2?.72+.11*aspect/1.777:.835)
    for(const f of flakes){
      const z=f.z,sway=Math.sin(t*.0012+f.phase)
      const v=snow?21+z*57:420+z*540
      f.y+=dt*v;f.x+=dt*(snow?sway*(9+14*z)+v*(wind*4-.32):-wind*v)
      if(f.x<-8)f.x=width+7
      if(f.x>width+8)f.x=-7
      const contact=snow?height+14:floor+(height-floor)*f.ground
      if(f.y>=contact){
        if(!snow&&rings.length<125)rings.push({x:f.x,y:contact,age:0,z:f.ground,seed:f.phase})
        f.y=-18;f.x=Math.random()*width;f.ground=Math.random()
      }
      if(snow){
        ctx.fillStyle='#f6fbff';ctx.globalAlpha=(.28+.5*z)*(.89+.11*sway)
        const r=.56+1.6*z
        ctx.beginPath();ctx.arc(f.x,f.y,r,0,6.29);ctx.fill()
        if(z>.75){ctx.globalAlpha=.13;ctx.beginPath();ctx.arc(f.x,f.y,r*1.65,0,6.29);ctx.fill()}
      }else{
        const len=v*(.011+.011*z)
        ctx.globalAlpha=.19+.26*z
        ctx.strokeStyle='#e2f1ff';ctx.lineWidth=.55+.82*z
        ctx.beginPath();ctx.moveTo(f.x+len*wind,f.y-len);ctx.lineTo(f.x,f.y);ctx.stroke()
      }
    }
    if(!snow){
      rings=rings.filter(r=>(r.age+=dt)<.555)
      for(const r of rings){
        const life=r.age/.555,radius=(1+Math.sqrt(life)*(8+17*r.z))
        ctx.globalAlpha=.74*(1-life)**1.4;ctx.lineWidth=.82+r.z*.45
        ctx.strokeStyle=r.seed>3?'#ffe0ab':'#cfeaff'
        ctx.beginPath();ctx.ellipse(r.x,r.y,radius,radius*(.13+.09*r.z),0,0,6.29);ctx.stroke()
        if(r.age<.2){
          ctx.fillStyle='#ffedd9'
          for(let i=0;i<4;i++){
            const vx=Math.sin(r.seed+1.6*i)*42,vy=58+24*Math.cos(i+r.seed)
            const rise=vy*r.age-390*r.age*r.age
            if(rise>0)ctx.fillRect(r.x+vx*r.age,r.y-rise,1.3,1.7)
          }
        }
      }
    }
    ctx.globalAlpha=1
  }
  function init(){
    apply(weather)
    const box=document.querySelector('.nh .hx-fx')
    if(!box||motion.matches||document.hidden||document.documentElement.classList.contains('mall-open')){
      cancelAnimationFrame(raf);raf=0;observer?.disconnect();canvas?.remove();canvas=null;return
    }
    if(canvas?.parentNode!==box){
      observer?.disconnect()
      mist??=clouds()
      canvas=document.createElement('canvas');box.append(canvas)
      ctx=canvas.getContext('2d');resize()
      observer=new ResizeObserver(()=>{if(canvas)resize()});observer.observe(box)
    }
    if(!raf)raf=requestAnimationFrame(frame)
  }
  new MutationObserver(init).observe(document.documentElement,{attributes:true,attributeFilter:['class']})
  new MutationObserver(init).observe(document.getElementById('m'),{childList:true})
  document.addEventListener('visibilitychange',init)
  motion.addEventListener('change',init)
  init()
}

function roads(){
  const wide=matchMedia('(min-width:960px)')
  const smooth=t=>(t=Math.min(1,Math.max(0,t)),t*t*(3-2*t))
  // Match each road on its actual image plane before blending the terrain.
  function center(path,y){
    for(let i=1;i<path.length;i++){
      const [x0,y0]=path[i-1],[x1,y1]=path[i]
      if(y0>=y&&y1<=y)return x0+(x1-x0)*(y0-y)/(y0-y1)
    }
    return path[0][0]
  }
  function strip(a,b,c,landscape,last,id){
    const path=landscape?MQ_PATH.l:MQ_PATH.p
    const W=c.width=b.naturalWidth,H=b.naturalHeight
    // Anchors measured on the 200 x 356 portrait artwork, by landscape.
    const bottom=[
      [78,77,82,94,105],[71,70,75,87,99],[71,70,75,87,99],[71,70,75,87,99],
      [96,77,72,72,74],[69,69,71,79,85],[81,72,70,72,76],[94,76,71,71,72],
      [82,70,69,73,81],[80,69,68,71,75]
    ]
    const top=[
      [99,88,80,76,76],[100,88,82,80,82],[100,88,82,80,82],[105,93,86,83,84],
      [124,117,107,96,90],[115,104,93,87,85],[104,94,87,84,86],[118,108,97,90,88],
      [124,114,107,101,99],[115,106,94,83,79]
    ]
    const sample=(points,q)=>{
      const x=Math.min(3.999,Math.max(0,q*4)),i=Math.floor(x)
      return (points[i]+(points[i+1]-points[i])*(x-i))/200
    }
    const lead=landscape?.04:.06,end=landscape?.201:id===9?.292:.211
    const rows=c.height=Math.ceil(H*(lead+end))
    const ctx=c.getContext('2d',{alpha:false})
    c.style.height=(100*rows/H)+'%'
    c.style.top=(-lead*100)+'%'
    for(let j=0;j<rows;j++){
      const v=j/H-lead
      const t=(v+lead)/(lead+end)
      const ya=landscape?.88+.118*t:.84+.158*t
      const yb=landscape?.197+(v-.197)*.46:end-.082*(1-t)*2.12
      const ca=landscape?center(path,ya):sample(bottom[last],t)
      const cb=landscape?.444+Math.pow(Math.max(0,.196-yb),2)*13:sample(top[id],(yb-end+.084)/.084)
      const mix=smooth((t-.085)/.81)
      const target=landscape?ca*(1-mix)+.444*mix:ca*(1-mix)+cb*mix
      const fade=smooth((t-.53)/.435)
      function row(img,sy,old,scale,opacity){
        const src=img.naturalWidth,iy=sy*img.naturalHeight
        const L=.076,from=[0,.14,old-L,old+L,.81,1],to=[0,.14,target-L*scale,target+L*scale,.81,1]
        ctx.globalAlpha=opacity
        for(let i=0;i<5;i++){
          const x=Math.round(to[i]*W),end=Math.round(to[i+1]*W)
          ctx.drawImage(img,from[i]*src,iy,(from[i+1]-from[i])*src,img.naturalHeight/H,x,j,end-x,1)
        }
      }
      if(fade<1)row(a,ya,ca,1-(landscape?.32:.47)*mix,1)
      if(fade>0)row(b,yb,cb,1+.36*(1-smooth((t-.55)/.4)),fade)
    }
  }
  async function connect(slot,prev,landscape){
    const load=el=>{
      const img=new Image()
      img.src=getComputedStyle(el).backgroundImage.slice(5,-2)
      return img
    }
    const a=load(prev),b=load(slot)
    try{
      await Promise.all([a.decode(),b.decode()])
      if(!slot.isConnected||wide.matches!==landscape)return
      const c=document.createElement('canvas')
      c.className='join';c.setAttribute('aria-hidden','true')
      const code=el=>['b0','b1','b2','b3','n0','n1','n2','n3','n4','n5'].findIndex(k=>el.classList.contains('mq-'+k))
      strip(a,b,c,landscape,code(prev),code(slot))
      slot.prepend(c)
      slot.classList.add('joined')
      const first=slot.querySelector('.mq-nd')
      if(first&&landscape){
        first.style.setProperty('--lx','44.6%')
        first.style.setProperty('--ly','18.6%')
      }
      if(first&&!landscape){
        first.style.setProperty('--px',['46%','43%','43%','44%','50%','46%','45%','48%','49%','45%'][code(slot)])
        first.style.setProperty('--py','10.5%')
      }
    }catch(error){console.warn('Map seam unavailable',error)}
  }
  let wrap
  function mount(){
    const next=document.querySelector('.mq-wrap')
    if(next===wrap)return
    wrap=next
    if(!wrap)return
    wrap.querySelectorAll('.mq-sc+.mq-sc').forEach(slot=>connect(slot,slot.previousElementSibling,wide.matches))
  }
  new MutationObserver(mount).observe(document.getElementById('m'),{childList:true})
  wide.addEventListener('change',()=>{if(document.querySelector('.mq-wrap')){draw();mount()}})
  mount()
}
