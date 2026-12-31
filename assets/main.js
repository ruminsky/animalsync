// AnimalSync — nagłówek, menu mobilne, animacje przy przewijaniu. Bez bibliotek.
const header = document.querySelector('.site-header');
const hero = document.querySelector('.hero');
const onScroll = () => header.classList.toggle('solid', !hero || scrollY > 40);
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

// formularz otwiera pocztę klienta z gotową wiadomością
// shortcut: bez załącznika i zależnie od programu pocztowego (FormSubmit zniknął 30.12.2026); wymienić po wyborze usługi formularzy
const form = document.querySelector('.form');
if (form) {
  const po = form.querySelector('.form-po');
  let tresc = '';
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    tresc = [...new FormData(form)].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\r\n');
    location.href = `${form.action}?subject=${encodeURIComponent(form.dataset.temat)}&body=${encodeURIComponent(tresc)}`;
    po.hidden = false;
  });
  po.querySelector('button').addEventListener('click', async (e) => {
    const b = e.currentTarget;
    await navigator.clipboard.writeText(tresc);
    b.textContent = b.dataset.ok;
  });
}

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

// Facebook i Instagram: zakładki przy lewej krawędzi na każdej podstronie
document.body.insertAdjacentHTML('beforeend', `<div class="social">
  <a href="https://www.facebook.com/profile.php?id=61597943396806" rel="me" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8.5V6.6c0-.9.2-1.3 1.4-1.3H17V2h-2.6C11.200 2 10 3.600 10 6.200v2.300H7.500V12H10v10h4V12h2.700l.4-3.500z"/></svg><span>Facebook</span></a>
  <a href="https://www.instagram.com/animal.sync/" rel="me" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.200" cy="6.800" r=".6" fill="currentColor"/></svg><span>Instagram</span></a>
</div>`);
