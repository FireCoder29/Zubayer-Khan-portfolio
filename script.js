(() => {
  const loader = document.querySelector('.loader');
  window.addEventListener('load', () => setTimeout(() => loader.classList.add('done'), 850));
  setTimeout(() => loader.classList.add('done'), 2200);
  const dot = document.querySelector('.cursor-dot'), ring = document.querySelector('.cursor-ring');
  let mx = innerWidth/2, my = innerHeight/2, rx = mx, ry = my;
  if (matchMedia('(pointer:fine)').matches) {
    document.addEventListener('mousemove', e => { mx=e.clientX; my=e.clientY; dot.style.opacity=ring.style.opacity=1; dot.style.left=mx+'px'; dot.style.top=my+'px'; });
    const follow=()=>{rx+=(mx-rx)*.16; ry+=(my-ry)*.16; ring.style.left=rx+'px'; ring.style.top=ry+'px'; requestAnimationFrame(follow)}; follow();
    document.querySelectorAll('a,button,.project-art,.capability-card').forEach(el=>{el.addEventListener('mouseenter',()=>ring.classList.add('hover'));el.addEventListener('mouseleave',()=>ring.classList.remove('hover'))});
  }
  const progress=document.querySelector('.scroll-progress');
  const onScroll=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max?scrollY/max*100:0)+'%'};
  addEventListener('scroll',onScroll,{passive:true}); onScroll();
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible')}else{entry.target.classList.remove('visible')}}),{threshold:.14,rootMargin:'0px 0px -5% 0px'});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
  // Stable-width character-by-character typewriter. The reserved CSS width
  // prevents the hero layout from moving as characters are added or removed.
  const roles=['EDUCATION','COMMUNICATION','TECHNOLOGY','CREATIVE WORK'];
  const roleEl=document.querySelector('.role-changing');
  if(roleEl){
    let roleIndex=0,charIndex=roles[0].length,deleting=true;
    roleEl.classList.add('typewriter');
    roleEl.setAttribute('aria-label',roles[0]);
    const typeNext=()=>{
      const word=roles[roleIndex];
      if(deleting){
        charIndex=Math.max(0,charIndex-1);
        roleEl.textContent=word.slice(0,charIndex);
        if(charIndex===0){
          deleting=false;
          roleIndex=(roleIndex+1)%roles.length;
          setTimeout(typeNext,320);
          return;
        }
      }else{
        const next=roles[roleIndex];
        charIndex=Math.min(next.length,charIndex+1);
        roleEl.textContent=next.slice(0,charIndex);
        if(charIndex===next.length){
          deleting=true;
          setTimeout(typeNext,1450);
          return;
        }
      }
      setTimeout(typeNext,deleting?55:95);
    };
    setTimeout(typeNext,1550);
  }
  // Persist the visitor's theme preference.
  const themeButton=document.querySelector('.theme-toggle');
  const setTheme=theme=>{document.body.dataset.theme=theme;document.documentElement.dataset.theme=theme;const dark=theme==='dark';themeButton.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');themeButton.querySelector('.theme-label').textContent=dark?'LIGHT MODE':'DARK MODE';themeButton.querySelector('.theme-icon').textContent=dark?'☼':'◐';document.querySelector('meta[name="theme-color"]').content=dark?'#141514':'#f4f3ef'};
  let savedTheme='dark';try{savedTheme=localStorage.getItem('zk-theme')||'dark'}catch(e){}setTheme(savedTheme);
 let themeTransitionTimer;

themeButton.addEventListener('click', () => {
  const next = document.body.dataset.theme === 'dark' ? 'light' : 'dark';

  clearTimeout(themeTransitionTimer);

  document.documentElement.classList.add('theme-transition');

  setTheme(next);

  try {
    localStorage.setItem('zk-theme', next);
  } catch (e) {}

  themeTransitionTimer = setTimeout(() => {
    document.documentElement.classList.remove('theme-transition');
  }, 650);
});
  const tabs=document.querySelectorAll('.tab');tabs.forEach(tab=>tab.addEventListener('click',()=>{tabs.forEach(t=>{t.classList.remove('active');t.setAttribute('aria-selected','false')});tab.classList.add('active');tab.setAttribute('aria-selected','true');document.querySelector('#work-panel').classList.toggle('hidden',tab.dataset.tab!=='work');document.querySelector('#education-panel').classList.toggle('hidden',tab.dataset.tab!=='education');document.querySelectorAll('.timeline:not(.hidden) .reveal').forEach(el=>{el.classList.remove('visible');requestAnimationFrame(()=>el.classList.add('visible'))})}));
  const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.main-nav');menu.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
  const stage=document.querySelector('#portrait-stage'),portrait=document.querySelector('.portrait');if(matchMedia('(pointer:fine)').matches){stage.addEventListener('mousemove',e=>{const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;portrait.style.transform=`translate(${x*12}px,${y*8+14}px)`});stage.addEventListener('mouseleave',()=>portrait.style.transform='translateY(14px)')}
  document.querySelectorAll('.magnetic').forEach(el=>{el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.08}px,${(e.clientY-r.top-r.height/2)*.12}px)`});el.addEventListener('mouseleave',()=>el.style.transform='translate(0,0)')});
})();
