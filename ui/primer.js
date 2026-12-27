export function primer(){
 const letters='АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ'
 const names='а бэ вэ гэ дэ е ё жэ зэ и и-краткое ка эль эм эн о пэ эр эс тэ у эф ха цэ че ша ща твёрдый-знак ы мягкий-знак э ю я'.split(' ')
 const words='арбуз банк вода город дом еда ёлка жук зонт игра йогурт кот лампа мама нос окно парк рыба сок торт утро фото хлеб цвет чай школа щука подъезд сыр день экран юг яблоко'.split(' ')
 const groups=['АОМКТ','ВНСРХ','БГДЛП','ЗИУФЫЭ','ЕЁЙЮЯ','ЖЦЧШЩ','ЪЬ']
 function open(){
  if(document.getElementById('a0'))return
  const d=document.createElement('dialog')
  d.id='a0';document.body.append(d)
  const get=()=>JSON.parse(parent.lessonStore.getItem('miraFocus6')||'{}')
  const done=()=>get().alphabet||{}
  let n=Math.max(0,groups.findIndex((g,i)=>!done()[i])),i=0,q=-1
  const extra={
   'Next lesson':'Leçon suivante|الدرس التالي|Bài tiếp|下一课|Próxima aula|Lección siguiente|Sonraki ders',
   'Choose the match':'Choisissez la paire|اختر المطابق|Chọn cặp đúng|选择配对|Escolha o par|Elige la pareja|Eşini seç',
   'Listen':'Écouter|استمع|Nghe|听|Ouvir|Escuchar|Dinle',
   'Trace the letter and listen':'Tracez la lettre et écoutez|تتبع الحرف واستمع|Tô chữ và nghe|描写字母并听发音|Trace a letra e ouça|Traza la letra y escucha|Harfi çiz ve dinle',
   '5 exercises':'5 exercices|٥ تمارين|5 bài tập|5 道练习|5 exercícios|5 ejercicios|5 alıştırma',
   'Next letter':'Lettre suivante|الحرف التالي|Chữ tiếp|下个字母|Próxima letra|Letra siguiente|Sonraki harf',
   'Try again':'Réessayez|حاول مجددًا|Thử lại|再试一次|Tente novamente|Otra vez|Tekrar dene'
  }
  const txt=(a,b,c)=>window.miraRU?c:lang==='fa'?a:extra[b]?.split('|')[['fr','ar','vi','zh','pt','es','tr'].indexOf(lang)]||b
  const say=t=>{if(typeof speechSynthesis==='undefined')return;const u=new SpeechSynthesisUtterance(t);u.lang='ru-RU';u.rate=.8;speechSynthesis.cancel();speechSynthesis.speak(u)}
  function show(){
   const group=groups[n],letter=group[(q<0?i:q)%group.length],idx=letters.indexOf(letter),word=words[idx],name=names[idx].replace('-',' ')
   const header='<div class="a0head"><b>A0 · '+M6.label('abc')+'</b><button data-x aria-label="×">×</button></div><nav dir="ltr">'+groups.map((g,j)=>'<button data-unit="'+j+'" aria-pressed="'+(j===n)+'">'+(done()[j]?'✓ ': '')+(j+1)+'</button>').join('')+'</nav>'
   if(q===5){
    G62.record("alphabet",n);const prefs=get();parent.lessonStore.setItem('miraFocus6',JSON.stringify({...prefs,alphabet:{...prefs.alphabet,[n]:true}}))
    const link=document.querySelector('[data-abc]')
    if(link)link.lastChild.textContent=' '+M6.label('abc')+' · '+Object.keys(done()).length+'/7'
    d.innerHTML=header+'<h2>✓ 5 / 5</h2><p dir="ltr">'+[...group].map(l=>words[letters.indexOf(l)]).join(' · ')+'</p><button class="gold" data-unit="'+(n+1)+'">'+(n===6?M6.label('path'):txt('درس بعدی','Next lesson','Следующий урок'))+' →</button>'
    return
   }
   if(q>=0){
    const options=[letter,...[1,6].map(k=>letters[(idx+k)%33])].sort(()=>Math.random()-.5)
    const prompt=[letter,word.replace(letter.toLowerCase(),'＿'),letter.toLowerCase(),name,word][q]
    const choices=options.map(l=>q===0?l.toLowerCase():q===4?words[letters.indexOf(l)].replace(l.toLowerCase(),'＿'):l)
    d.innerHTML=header+'<p>'+txt('گزینهٔ درست رو انتخاب کن','Choose the match','Найдите пару')+' · '+(q+1)+'/5</p><h2 lang="ru">'+prompt+'</h2><button data-audio>▷ '+txt('شنیدن','Listen','Слушать')+'</button><section dir="ltr">'+choices.map((l,j)=>'<button data-match="'+(options[j]===letter)+'">'+l+'</button>').join('')+'</section><p role="status"></p>'
    d.querySelector('[data-audio]').onclick=()=>say(q===1||q===4?word:name)
    return
   }
   d.innerHTML=header+'<section dir="ltr">'+[...group].map((l,j)=>'<button data-letter="'+j+'" aria-pressed="'+(j===i)+'">'+l+'</button>').join('')+'</section><p>'+txt('روی حرف بنویس و تلفظ رو بشنو','Trace the letter and listen','Обведите букву и послушайте')+'</p><div class="trace" dir="ltr"><b>'+letter+letter.toLowerCase()+'</b><canvas width="840" height="360"></canvas></div><section><button data-audio lang="ru">▷ '+name+'</button><button data-word lang="ru">▷ '+word+'</button><button data-clear>↺</button></section><button class="gold" data-next>'+ (i===group.length-1?txt('۵ تمرین','5 exercises','5 заданий'):txt('حرف بعدی','Next letter','Следующая буква'))+' →</button>'
   d.querySelector('[data-audio]').onclick=()=>say(name)
   d.querySelector('[data-word]').onclick=()=>say(word)
   const canvas=d.querySelector('canvas'),ctx=canvas.getContext('2d')
   ctx.strokeStyle='#ffcb6b';ctx.lineWidth=13;ctx.lineCap='round'
   d.querySelector('[data-clear]').onclick=()=>ctx.clearRect(0,0,840,360)
   function point(e){return [e.offsetX*840/canvas.clientWidth,e.offsetY*360/canvas.clientHeight]}
   canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);ctx.beginPath();ctx.moveTo(...point(e))}
   canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId)){ctx.lineTo(...point(e));ctx.stroke()}}
  }
  d.onclick=e=>{
   const b=e.target.closest('button')?.dataset
   if(!b)return
   if('x' in b||+b.unit===7)return d.close()
   if('unit' in b){n=+b.unit;i=0;q=-1}
   else if('letter' in b)i=+b.letter
   else if('next' in b){if(++i===groups[n].length)q=0}
   else if('match' in b){if(b.match==='false'){d.querySelector('[role=status]').textContent=txt('یک بار دیگه امتحان کن','Try again','Ещё раз');return}q++}
   else return
   show()
  }
  d.onclose=()=>{d.remove();const link=document.querySelector('[data-abc]');if(link)link.lastChild.textContent=' '+M6.label('abc')+' · '+Object.keys(done()).length+'/7';document.removeEventListener('mira-ui',show)}
  document.addEventListener('mira-ui',show)
  show();d.showModal()
 }
 document.addEventListener('click',e=>{if(e.target.closest('[data-abc]'))open()})
}
