// Patch panel: plug the cable into a problem to see the matching experience
const patch=document.getElementById('patch');
if(patch){
  const ports=[...patch.querySelectorAll('.port')],answers=patch.querySelector('.answers'),
    paths=patch.querySelectorAll('.cable path'),cable=patch.querySelector('.cable'),
    still=matchMedia('(prefers-reduced-motion: reduce)'),areas=['support','ops','sec','auto'];
  const mid=el=>{const p=patch.getBoundingClientRect(),r=el.getBoundingClientRect();return[r.left-p.left+r.width/2,r.top-p.top+r.height/2]};

  function draw(animate){
    const port=ports.find(p=>p.getAttribute('aria-selected')==='true');
    const[x1,y1]=mid(port.querySelector('.sock')),[x2,y2]=mid(answers.querySelector('.in'));
    let d;
    if(matchMedia('(max-width:820px)').matches){
      const g=2; // runs down the left edge
      d=`M${x1} ${y1} C${g+4} ${y1} ${g} ${y1+8} ${g} ${y1+34} L${g} ${y2-26} C${g} ${y2-6} ${g+4} ${y2} ${x2} ${y2}`;
    }else{
      const s=(x2-x1)*.5; // hangs a little, like a real cable
      d=`M${x1} ${y1} C${x1+s} ${y1+46} ${x2-s} ${y2+72} ${x2} ${y2}`;
    }
    paths.forEach(p=>{
      p.setAttribute('d',d);
      if(animate&&!still.matches&&p.animate){
        const n=p.getTotalLength();
        p.animate([{strokeDasharray:`${n} ${n}`,strokeDashoffset:n},{strokeDasharray:`${n} ${n}`,strokeDashoffset:0}],{duration:420,easing:'cubic-bezier(.3,.7,.2,1)'});
      }
    });
  }
  function plugIn(port,animate){
    const area=areas.find(a=>port.classList.contains(a));
    ports.forEach(p=>{const on=p===port;p.setAttribute('aria-selected',on);p.tabIndex=on?0:-1;document.getElementById(p.getAttribute('aria-controls')).classList.toggle('on',on)});
    [answers,cable].forEach(el=>{el.classList.remove(...areas);el.classList.add(area)});
    draw(animate);
  }
  ports.forEach((p,i)=>{
    p.addEventListener('click',()=>plugIn(p,true));
    p.addEventListener('keydown',e=>{
      const n={ArrowDown:i+1,ArrowRight:i+1,ArrowUp:i-1,ArrowLeft:i-1,Home:0,End:ports.length-1}[e.key];
      if(n===undefined)return;
      e.preventDefault();const t=ports[(n+ports.length)%ports.length];t.focus();plugIn(t,true);
    });
  });
  plugIn(ports[0],false);
  new ResizeObserver(()=>draw(false)).observe(patch);
  if(document.fonts)document.fonts.ready.then(()=>draw(false));
}

document.querySelectorAll('.yr').forEach(e=>e.textContent=new Date().getFullYear());

// Contact form: opens the visitor's email app (GitHub Pages has no server to send mail)
const form=document.getElementById('cf');
if(form){
  if(new URLSearchParams(location.search).get('topic')==='resume'){
    document.getElementById('t2').checked=true;
    const m=document.getElementById('msg');
    if(!m.value)m.value="Please send me your resume. The role I'm hiring for is: ";
  }
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const d=new FormData(form),body=`Hi Aditya,\n\n${d.get('msg')}\n\n${d.get('name')}\n${d.get('email')}`;
    location.href=`mailto:adirajpara@gmail.com?subject=${encodeURIComponent(d.get('topic')+' from '+d.get('name'))}&body=${encodeURIComponent(body)}`;
    document.getElementById('ok').textContent='Your email app should now be open with the message. If it isn\'t, write to adirajpara@gmail.com.';
  });
}
