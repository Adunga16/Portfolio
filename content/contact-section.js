/* Contact section only. Apply with scripts/update-contact.py. */
function ContactPanel({discipline}) {
  const h=_.createElement;
  return h('div',{className:'contact-panel'},
    h('div',{className:'contact-panel-copy'},
      h(_e,null,'10 / NEXT MOVE'),
      h('h2',null,'Have something',h('br'),h('em',null,'in mind?')),
      h('p',{className:'contact-panel-description'},"Let's talk about designing something thoughtful, useful and memorable."),
      h('div',{className:'contact-actions'},
        h(ve,{href:'mailto:kingaduns16@gmail.com?body=Hello%20Dominic%2C%0A%0AI%20want%20us%20to%20work%20on.....%0A%0A'},"Let's Discuss Your Idea"),
        h(ve,{href:'https://calendly.com/book-a-discovery-call-with-dominic/30min',external:true,secondary:true},'Book a Discovery Call'))),
    h(ContactDesignerCard,{discipline}));
}
function ContactDesignerCard({discipline}) {
  const h=_.createElement,ref=_.useRef(null),drag=_.useRef(null);
  const reset=()=>{if(ref.current){ref.current.style.setProperty('--card-x','0deg');ref.current.style.setProperty('--card-y','0deg')}drag.current=null;};
  const move=e=>{if(!drag.current)return;const x=Math.max(-16,Math.min(16,(e.clientX-drag.current.x)/7)),y=Math.max(-12,Math.min(12,(e.clientY-drag.current.y)/9));ref.current.style.setProperty('--card-x',x+'deg');ref.current.style.setProperty('--card-y',-y+'deg')};
  return h('div',{className:'contact-card-stage'},h('p',{className:'eyebrow'},'GOOD WORK STARTS WITH A CONVERSATION'),h('button',{type:'button',ref,className:'contact-designer-card','aria-label':'Interactive designer card. Drag to tilt, or use arrow keys. Escape resets.',onPointerDown:e=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;drag.current={x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId)},onPointerMove:move,onPointerUp:reset,onPointerCancel:reset,onLostPointerCapture:reset,onBlur:reset,onKeyDown:e=>{if(e.key==='Escape'){reset();return}if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;ref.current.style.setProperty('--card-x',e.key==='ArrowLeft'?'-12deg':e.key==='ArrowRight'?'12deg':'0deg');ref.current.style.setProperty('--card-y',e.key==='ArrowUp'?'12deg':e.key==='ArrowDown'?'-12deg':'0deg')}}},h('div',{className:'contact-card-top'},h('span',null,'DOMINIC / DESIGN'),h('span',{'aria-hidden':true},'✳')),h('img',{src:'/dominic-portrait.png',alt:'',width:140,height:140,loading:'lazy'}),h('strong',null,'Dominic',h('br'),'Onuminya'),h('span',null,discipline==='graphic'?'Brand & Graphic Designer':'Product & UI/UX Designer'),h('div',{className:'contact-card-bottom'},h('span',null,'THOUGHTFUL BY DESIGN'),h('span',{'aria-hidden':true},'↗'))),h('small',{className:'contact-card-hint'},'Drag to tilt. Let go to reset.'));
}
