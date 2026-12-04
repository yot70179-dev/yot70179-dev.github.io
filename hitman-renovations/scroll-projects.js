const projectScenes=[...document.querySelectorAll('[data-project]')];
let ticking=false;
function paintProjects(){
  const vh=window.innerHeight;
  const doc=document.documentElement;
  const pageProgress=Math.max(0,Math.min(1,scrollY/(doc.scrollHeight-vh)));
  document.querySelector('.page-progress i').style.width=`${pageProgress*100}%`;
  const hero=document.querySelector('.parallax-media');
  if(hero) hero.style.transform=`scale(1.03) translateY(${Math.min(scrollY*.12,90)}px)`;
  for(const scene of projectScenes){
    const rect=scene.getBoundingClientRect();
    const distance=rect.height-vh;
    const progress=Math.max(0,Math.min(1,-rect.top/distance));
    const pct=(progress*100).toFixed(2);
    const before=scene.querySelector('.before');
    const after=scene.querySelector('.after');
    after.style.clipPath=`inset(0 0 0 ${100-pct}%)`;
    before.style.transform=`scale(${1.04+progress*.055}) translateX(${progress*-1.2}%)`;
    after.style.transform=`scale(${1.095-progress*.055}) translateX(${(1-progress)*1.2}%)`;
    scene.querySelector('.wipe-line').style.left=`${pct}%`;
    scene.querySelector('.scroll-progress i').style.width=`${pct}%`;
    const copy=scene.querySelector('.project-copy');
    const fade=Math.max(.25,1-Math.max(0,(progress-.68)/.25));
    copy.style.opacity=fade;
    copy.style.transform=`translateY(${progress*18}px)`;
  }
  ticking=false;
}
function requestPaint(){if(!ticking){requestAnimationFrame(paintProjects);ticking=true}}
addEventListener('scroll',requestPaint,{passive:true});
addEventListener('resize',requestPaint,{passive:true});
paintProjects();
const aura=document.querySelector('.cursor-aura');
addEventListener('pointermove',e=>{aura.style.left=e.clientX+'px';aura.style.top=e.clientY+'px';aura.classList.add('active')},{passive:true});
addEventListener('pointerleave',()=>aura.classList.remove('active'));
addEventListener('load',()=>setTimeout(()=>document.querySelector('.site-loader').classList.add('done'),500));
setTimeout(()=>document.querySelector('.site-loader').classList.add('done'),2400);
