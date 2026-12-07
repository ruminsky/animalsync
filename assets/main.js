// AnimalSync — nagłówek, menu mobilne, animacje przy przewijaniu. Bez bibliotek.
const header = document.querySelector('.site-header');
const hero = document.querySelector('.hero');
const onScroll = () => header.classList.toggle('solid', !hero || scrollY > innerHeight * 0.5);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

const btn = document.querySelector('.menu-btn');
const setMenu = (open) => {
  header.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', open);
  btn.textContent = open ? btn.dataset.close : btn.dataset.open;
};
btn.addEventListener('click', () => setMenu(!header.classList.contains('open')));
document.querySelectorAll('.nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

// cytaty pojawiają się słowo po słowie
document.querySelectorAll('.words').forEach((el) => {
  el.innerHTML = el.textContent.trim().split(/\s+/)
    .map((w, i) => `<span class="w" style="--i:${i}">${w}</span>`).join(' ');
});

const io = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
document.querySelectorAll('.reveal, .words').forEach((el) => io.observe(el));

// delikatne światło podążające za kursorem na kartach
document.querySelectorAll('.card').forEach((c) => c.addEventListener('pointermove', (e) => {
  const r = c.getBoundingClientRect();
  c.style.setProperty('--x', `${e.clientX - r.left}px`);
  c.style.setProperty('--y', `${e.clientY - r.top}px`);
}));
