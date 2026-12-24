(()=>{
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=window.matchMedia('(pointer:fine)').matches;
const bar=document.createElement('div');bar.className='scroll-progress';document.body.append(bar);
const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;bar.style.width=(max>0?scrollY/max*100:0)+'%'};addEventListener('scroll',update,{passive:true});update();
if(!reduce){
 const canvas=document.createElement('canvas');canvas.className='motion-canvas';document.body.prepend(canvas);
 const ctx=canvas.getContext('2d');let w=0,h=0,dpr=1,points=[],raf=0,mouse={x:-1000,y:-1000};
 const resize=()=>{dpr=Math.min(devicePixelRatio||1,1.6);w=innerWidth;h=innerHeight;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);const count=Math.min(75,Math.max(28,Math.floor(w*h/19000)));points=Array.from({length:count},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.24,vy:(Math.random()-.5)*.24,r:Math.random()*1.5+.5,phase:Math.random()*6}));};
 const draw=()=>{ctx.clearRect(0,0,w,h);for(let i=0;i<points.length;i++){const p=points[i];p.x+=p.vx;p.y+=p.vy;p.phase+=.012;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;const dx=p.x-mouse.x,dy=p.y-mouse.y,dist=Math.hypot(dx,dy);if(fine&&dist<150){p.x+=dx/(dist||1)*.22;p.y+=dy/(dist||1)*.22;}const alpha=.3+Math.sin(p.phase)*.18;ctx.beginPath();ctx.arc(p.x,p.y,p.r+Math.sin(p.phase)*.35,0,Math.PI*2);ctx.fillStyle='rgba(155,233,233,'+alpha+')';ctx.fill();for(let j=i+1;j<points.length;j++){const q=points[j],dd=Math.hypot(p.x-q.x,p.y-q.y);if(dd<115){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle='rgba(155,233,233,'+((1-dd/115)*.13)+')';ctx.lineWidth=.7;ctx.stroke();}}}raf=requestAnimationFrame(draw);};
 resize();draw();addEventListener('resize',resize);
 if(fine){const glow=document.createElement('div');glow.className='cursor-glow';document.body.append(glow);let gx=0,gy=0;addEventListener('pointermove',e=>{mouse.x=e.clientX;mouse.y=e.clientY;gx=e.clientX;gy=e.clientY;glow.style.transform='translate('+gx+'px,'+gy+'px) translate(-50%,-50%)'},{passive:true});}
}
const intro=document.querySelector('.intro-band');
if(intro&&!document.querySelector('.motion-marquee')){const band=document.createElement('div');band.className='motion-marquee';band.innerHTML='<div class="motion-marquee-track">'+Array(2).fill('<span>STRATEGY <b>✳</b> DESIGN <b>✳</b> MOTION <b>✳</b> DIGITAL EXPERIENCES <b>✳</b> MAKE IT MATTER <b>✳</b> </span>').join('')+'</div>';intro.after(band);}
if(!reduce&&fine){document.querySelectorAll('.feature-visual,.poster-image').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform='perspective(1000px) rotateX('+(-y*2.2)+'deg) rotateY('+(x*2.2)+'deg) translateY(-3px)'});el.addEventListener('pointerleave',()=>{el.style.transform=''});});}
const items=document.querySelectorAll('.feature-project,.poster,.capability,.about-layout,.section-top,.design-intro');
if('IntersectionObserver'in window&&!reduce){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});items.forEach(el=>{el.classList.add('reveal');observer.observe(el)});}
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{const target=document.querySelector(a.getAttribute('href'));if(target)target.scrollIntoView({behavior:reduce?'auto':'smooth'});}));
})();