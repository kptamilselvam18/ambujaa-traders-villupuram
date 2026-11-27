const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  mobileMenu.hidden = isOpen;
});
document.querySelectorAll('.mobile-menu a').forEach((link) => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false'); mobileMenu.hidden = true;
}));

const status = document.getElementById('open-status');
const now = new Date();
const day = now.getDay();
const minutes = now.getHours() * 60 + now.getMinutes();
const opening = day === 0 ? 600 : 580;
const closing = day === 0 ? 750 : 1200;
if (status) status.textContent = minutes >= opening && minutes <= closing ? '· Open now' : '· Call for today’s availability';
document.getElementById('year').textContent = new Date().getFullYear();
