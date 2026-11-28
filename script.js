const menuButton=document.querySelector('.menu-btn');const mobileNav=document.querySelector('.mobile-nav');
menuButton?.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')==='true';menuButton.setAttribute('aria-expanded',String(!open));mobileNav.hidden=open;document.body.classList.toggle('menu-open',!open)});
document.querySelectorAll('.mobile-nav a').forEach(a=>a.addEventListener('click',()=>{menuButton.setAttribute('aria-expanded','false');mobileNav.hidden=true;document.body.classList.remove('menu-open')}));
const items=document.querySelectorAll('.section-top,.range-item,.story-mark,.story-grid>div,.statement-inner,.contact-grid>div,.details>div');items.forEach((item,i)=>{item.classList.add('reveal');item.style.setProperty('--delay',`${(i%4)*100}ms`)});
const observer=new IntersectionObserver((entries,obs)=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');obs.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -35px'});items.forEach(item=>observer.observe(item));
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const target=document.querySelector(a.getAttribute('href'));if(target){e.preventDefault();target.scrollIntoView({behavior:'smooth',block:'start'})}}));
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
