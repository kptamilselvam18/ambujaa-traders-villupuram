document.addEventListener('DOMContentLoaded',()=>{
  const menuButton=document.querySelector('.menu-btn');
  const mobileNav=document.querySelector('.mobile-nav');
  if(menuButton&&mobileNav){
    const setMenu=(open)=>{
      menuButton.setAttribute('aria-expanded',String(open));
      mobileNav.hidden=!open;
      mobileNav.classList.toggle('is-open',open);
      document.body.classList.toggle('menu-open',open);
    };
    setMenu(false);
    menuButton.addEventListener('click',()=>setMenu(menuButton.getAttribute('aria-expanded')!=='true'));
    mobileNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
  }
  const items=document.querySelectorAll('.section-top,.range-item,.story-mark,.story-grid>div,.statement-inner,.contact-grid>div,.details>div');
  items.forEach((item,i)=>{item.classList.add('reveal');item.style.setProperty('--delay',(i%4)*100+'ms')});
  const observer='IntersectionObserver' in window?new IntersectionObserver((entries,obs)=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');obs.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -35px'}):null;
  items.forEach(item=>observer?observer.observe(item):item.classList.add('is-visible'));
  document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const target=document.querySelector(a.getAttribute('href'));if(target){e.preventDefault();target.scrollIntoView({behavior:'smooth',block:'start'})}}));
  const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
});
