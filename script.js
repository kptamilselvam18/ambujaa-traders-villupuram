const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  mobileMenu.hidden = isOpen;
  document.body.classList.toggle('menu-open', !isOpen);
});
document.querySelectorAll('.mobile-menu a').forEach((link) => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false'); mobileMenu.hidden = true; document.body.classList.remove('menu-open');
}));

const animated = document.querySelectorAll('.heritage-grid > div, .range-card, .contact-grid > div, .precision-grid > div');
animated.forEach((item, index) => { item.classList.add('reveal'); item.style.setProperty('--delay', `${(index % 4) * 90}ms`); });
const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); obs.unobserve(entry.target); } });
}, { threshold: 0.14, rootMargin: '0px 0px -40px' });
animated.forEach((item) => observer.observe(item));

document.querySelectorAll('a[href^="#"]').forEach((link) => link.addEventListener('click', (event) => {
  const target = document.querySelector(link.getAttribute('href'));
  if (target) { event.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
}));

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
