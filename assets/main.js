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

// przycisk „Umów rozmowę” na telefonie: widoczny po pierwszym ekranie, schowany przy formularzu
const sticky = document.querySelector('.sticky-cta');
const contact = document.querySelector('.kontakt');
if (sticky && hero && contact) {
  let pastHero = false, atContact = false;
  const update = () => sticky.classList.toggle('show', pastHero && !atContact);
  new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; update(); }).observe(hero);
  new IntersectionObserver(([e]) => { atContact = e.isIntersecting; update(); }).observe(contact);
}

// zdjęcie w formularzu: limit rozmiaru z komunikatem w języku strony
document.querySelectorAll('input[type="file"][data-max]').forEach((input) => input.addEventListener('change', () => {
  const tooBig = [...input.files].some((f) => f.size > input.dataset.max * 1048576);
  input.setCustomValidity(tooBig ? input.dataset.msg : '');
}));

// delikatne światło podążające za kursorem na kartach
document.querySelectorAll('.card').forEach((c) => c.addEventListener('pointermove', (e) => {
  const r = c.getBoundingClientRect();
  c.style.setProperty('--x', `${e.clientX - r.left}px`);
  c.style.setProperty('--y', `${e.clientY - r.top}px`);
}));

// przycisk przy usłudze lub bonie od razu wybiera ją w formularzu
document.querySelectorAll('[data-sesja]').forEach((a) => a.addEventListener('click', () => {
  const s = document.querySelector('.form select'); if (s) s.value = a.dataset.sesja;
}));

// podstrony usług: ?sesja=… wybiera sesję w formularzu
const qs = new URLSearchParams(location.search).get('sesja');
if (qs) { const s = document.querySelector('.form select'); if (s) s.value = qs; }

// Tło kroków „Jak to działa”: film ładuje się dopiero przy przewinięciu, bez ruchu przy „ogranicz animacje”
const bgv = document.querySelector('.steps-bg');
if (bgv) {
  const pion = matchMedia('(max-width: 900px)').matches;
  if (pion) bgv.poster = bgv.dataset.posterPion;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    new IntersectionObserver(([e], o) => {
      if (!e.isIntersecting) return;
      bgv.src = pion ? bgv.dataset.srcPion : bgv.dataset.src;
      bgv.play().catch(() => {});
      o.disconnect();
    }, { rootMargin: '300px' }).observe(bgv);
  }
}
