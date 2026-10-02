const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
// particle "data flow" network
const c=document.getElementById('bg'),x=c.getContext('2d');let W,H,P=[],m={x:-999,y:-999};
function rs(){const r=devicePixelRatio||1;W=innerWidth;H=innerHeight;c.width=W*r;c.height=H*r;x.setTransform(r,0,0,r,0,0);P=Array.from({length:Math.min(80,W/18|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3}))}
addEventListener('resize',rs);addEventListener('mousemove',e=>{m.x=e.clientX;m.y=e.clientY});rs();
(function d(){x.clearRect(0,0,W,H);for(const p of P){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
const dm=Math.hypot(p.x-m.x,p.y-m.y);if(dm<150){p.x+=(p.x-m.x)*.01;p.y+=(p.y-m.y)*.01}
x.fillStyle='rgba(34,211,238,.65)';x.beginPath();x.arc(p.x,p.y,1.4,0,7);x.fill()}
for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],b=P[j],k=Math.hypot(a.x-b.x,a.y-b.y);if(k<125){x.strokeStyle=`rgba(139,92,246,${.2*(1-k/125)})`;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}
if(!RM)requestAnimationFrame(d)})();

// header: scrolled state, progress bar, active link
const hd=document.querySelector('header.top'),pg=document.getElementById('prog'),navA=[...document.querySelectorAll('.links a[href^="#"]')];
function onScroll(){const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;hd.classList.toggle('sc',y>20);if(pg)pg.style.width=(h>0?y/h*100:0)+'%';
let cur='';navA.forEach(a=>{const s=document.querySelector(a.getAttribute('href'));if(s&&s.offsetTop-140<=y)cur=a});navA.forEach(a=>a.classList.toggle('on',a===cur))}
addEventListener('scroll',onScroll,{passive:true});onScroll();
// mobile menu
const bg=document.querySelector('.burger'),mn=document.querySelector('.mnav');
if(bg)bg.addEventListener('click',()=>{const o=mn.classList.toggle('open');bg.textContent=o?'✕':'☰';bg.setAttribute('aria-expanded',o)});
if(mn)mn.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mn.classList.remove('open');bg.textContent='☰'}));

// typewriter
const t=document.getElementById('type');
if(t){const w=['build trustworthy data pipelines.','model star-schema warehouses.','stream real-time with Kafka & Spark.','turn raw data into decisions.','ship Power BI & SSRS reporting.'];let i=0,j=0,del=0;
(function tick(){const s=w[i];t.textContent=s.slice(0,j);if(!del&&j++==s.length){del=1;return setTimeout(tick,1700)}if(del&&j--==0){del=0;i=(i+1)%w.length}setTimeout(tick,del?26:55)})()}

// terminal: simulated pipeline run (loops)
const tb=document.getElementById('tbody');
if(tb){const L=[
'<span class="dim">$</span> <span class="cy">airflow</span> dags trigger <span class="pk">medallion_daily</span>',
'<span class="dim">[ingest]</span> 10 sources connected <span class="s">✓</span>',
'<span class="dim">[bronze]</span> rows landed <span class="bar"><i style="width:100%"></i></span><span class="s">50.2M</span>',
'<span class="dim">[silver]</span> dedupe + SCD2 merge <span class="bar"><i style="width:100%"></i></span><span class="s">done</span>',
'<span class="dim">[quality]</span> great_expectations: <span class="s">142 passed</span>, <span class="w">3 warn</span>',
'<span class="dim">[gold]</span> fact_claims, dim_policy refreshed <span class="s">✓</span>',
'<span class="dim">[stream]</span> kafka lag <span class="cy">0.4s</span> · spark batch <span class="cy">#18842</span>',
'<span class="dim">[bi]</span> power_bi dataset refresh <span class="s">✓</span>',
'<span class="k">✔ pipeline succeeded</span> <span class="dim">in 4m 52s · latency −40%</span>'];
let n=0;const run=()=>{if(n===0)tb.innerHTML='';if(n<L.length){const d=document.createElement('div');d.innerHTML=L[n++];tb.appendChild(d);setTimeout(run,n===1?900:650)}else{n=0;setTimeout(run,4200)}};
if(RM)tb.innerHTML=L.map(l=>'<div>'+l+'</div>').join('');else run()}

// reveal + count up
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');e.target.querySelectorAll('[data-n]').forEach(n=>{const T=+n.dataset.n,s=n.dataset.s||'',f=performance.now();(function u(t){const p=Math.min((t-f)/1500,1);n.textContent=Math.round(T*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(u)})(f)});io.unobserve(e.target)}),{threshold:.12});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));

// card spotlight + 3D tilt
document.querySelectorAll('.card').forEach(el=>el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--mx',e.clientX-r.left+'px');el.style.setProperty('--my',e.clientY-r.top+'px')}));
if(!RM&&matchMedia('(hover:hover)').matches)document.querySelectorAll('.tilt').forEach(el=>{el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(900px) rotateY(${px*6}deg) rotateX(${-py*6}deg) translateY(-4px)`});el.addEventListener('mouseleave',()=>el.style.transform='')});

// project filters
const fb=document.querySelectorAll('.filters button');
fb.forEach(b=>b.addEventListener('click',()=>{fb.forEach(o=>o.classList.toggle('on',o===b));const f=b.dataset.f;document.querySelectorAll('.proj').forEach(p=>p.classList.toggle('hide',f!=='all'&&!p.dataset.t.includes(f)))}));

// footer year
document.querySelectorAll('.yr').forEach(e=>e.textContent=new Date().getFullYear());

// contact form -> opens mail client (no backend needed on GitHub Pages)
const f=document.getElementById('cf');
if(f)f.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(f),b=`Hi Aditya,\n\n${d.get('msg')}\n\n— ${d.get('name')} (${d.get('email')})`;
location.href=`mailto:adirajpara@gmail.com?subject=${encodeURIComponent('['+d.get('topic')+'] from '+d.get('name'))}&body=${encodeURIComponent(b)}`;document.getElementById('ok').style.display='block'});
