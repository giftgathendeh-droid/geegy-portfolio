(()=>{
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const bar=document.createElement('div');bar.className='scroll-progress';document.body.append(bar);
const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;bar.style.width=(max>0?scrollY/max*100:0)+'%'};addEventListener('scroll',update,{passive:true});update();
const intro=document.querySelector('.intro-band');
if(intro&&!document.querySelector('.motion-marquee')){const band=document.createElement('div');band.className='motion-marquee';band.innerHTML='<div class="motion-marquee-track">'+Array(2).fill('<span>FRAGMENTS OF A MOMENT <b>✳</b> SOMEWHERE IN BETWEEN <b>✳</b> NOTHING STAYS STILL <b>✳</b> MADE OF MEMORY <b>✳</b> </span>').join('')+'</div>';intro.after(band);}
const items=document.querySelectorAll('.feature-project,.poster,.capability,.about-layout,.section-top,.design-intro');
if('IntersectionObserver'in window&&!reduce){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});items.forEach(el=>{el.classList.add('reveal');observer.observe(el)});}
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{const target=document.querySelector(a.getAttribute('href'));if(target)target.scrollIntoView({behavior:reduce?'auto':'smooth'});}));
})();