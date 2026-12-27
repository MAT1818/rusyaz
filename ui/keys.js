export function keys(){
 let target,pad,shift=false,num=false
 const selector='input[lang=ru],textarea[lang=ru],#pxin,#fl-in,#stq,#plinp,#find62,#circle65 input[dir=ltr]'
 function matches(el){return el?.matches?.(selector)&&!el.disabled&&!el.readOnly&&matchMedia('(pointer:coarse),(max-width:760px)').matches}
 function close(){
  pad?.remove();pad=null;target=null;document.documentElement.classList.remove('typing66')
 }
 function draw(){
  const rows=num?['1234567890','-:()«»…!?','⇧,.—⌫']:['йцукенгшщзхъ','фывапролджэ','⇧ячсмитьбюё⌫']
  pad.innerHTML=rows.concat(['№,␣.?!✓⌄']).map(r=>'<div>'+Array.from(r,c=>'<button type="button" tabindex="-1" data-key="'+c+'">'+(c==='␣'?'пробел':c==='№'?(num?'АБВ':'123'):shift?c.toUpperCase():c)+'</button>').join('')+'</div>').join('')
 }
 function press(k){
  if(k==='⌄'||k==='✓'){const x=target;close();x.blur();if(k==='✓'){if(x.form)x.form.requestSubmit();else x.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))}return}
  if(k==='№'){num=!num;draw();return}
  if(k==='⇧'){shift=!shift;num=false;draw();return}
  let a=target.selectionStart,b=target.selectionEnd
  if(k==='⌫'&&a===b)a=Math.max(0,a-1)
  if(k!=='⌫'&&target.maxLength>=0&&target.value.length-(b-a)>=target.maxLength)return
  target.setRangeText(k==='⌫'?'':k==='␣'?' ':shift?k.toUpperCase():k,a,b,'end')
  target.dispatchEvent(new Event('input',{bubbles:true}))
  if(shift){shift=false;draw()}
 }
 document.addEventListener('pointerdown',e=>{
  if(pad?.contains(e.target)){e.preventDefault();return}
  if(matches(e.target))e.target.inputMode='none'
  else if(target)close()
 },true)
 document.addEventListener('focusin',e=>{
  if(!matches(e.target))return
  close();target=e.target;target.inputMode='none';num=shift=false
  pad=document.createElement('section');pad.id='pad66';pad.dir='ltr';pad.setAttribute('translate','no')
  pad.onclick=e=>{const k=e.target.closest('button')?.dataset.key;if(k)press(k)}
  ;(target.closest('dialog[open]')||document.body).append(pad);draw()
  document.documentElement.classList.add('typing66')
  requestAnimationFrame(()=>target?.scrollIntoView({block:'center'}))
 },true)
 new MutationObserver(()=>{if(target&&!target.isConnected)close()}).observe(document.documentElement,{childList:true,subtree:true})
 window.keys66=close
}
