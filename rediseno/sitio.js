(() => {
  const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];

  // Menú móvil
  const nav = $('#rd-menu'), burger = $('.burger');
  const setMenu = (open) => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
  burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a,button')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // Carrusel principal
  const slides = $$('.slide'), dots = $$('.dots button'), hero = $('.hero');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = 0, paused = false, timer;
  const show = (i) => {
    current = (i + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle('on', k === current));
    dots.forEach((d, k) => d.toggleAttribute('aria-current', k === current));
    clearInterval(timer);
    if (!calm) timer = setInterval(() => { if (!paused) show(current + 1); }, 6000);
  };
  dots.forEach((d, i) => d.addEventListener('click', () => show(i)));
  $('.prev')?.addEventListener('click', () => show(current - 1));
  $('.next')?.addEventListener('click', () => show(current + 1));
  hero?.addEventListener('mouseenter', () => paused = true);
  hero?.addEventListener('mouseleave', () => paused = false);
  if (hero) show(0);

  // Aparición al hacer scroll, encabezado y selector de curso
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    const io = new IntersectionObserver((list) => list.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    $$('.reveal').forEach((el) => io.observe(el));
  }
  addEventListener('scroll', () => $('.rd-top, .top').classList.toggle('small', scrollY > 40), { passive: true });
  $('#pick')?.addEventListener('change', (e) => $$('[data-course]').forEach((c) => c.hidden = c.dataset.course !== e.target.value));

  // Pestañas de servicios
  const tabs = $$('[role=tab]');
  const select = (tab) => tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', (e) => {
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      const next = tabs[(i + step + tabs.length) % tabs.length];
      select(next); next.focus();
    });
  });

  // Formulario de contacto
  const modal = $('#rd-modal'), form = $('#rd-form'), interest = $('#rd-interestedIn');
  $$('[data-contact]').forEach((b) => b.addEventListener('click', () => {
    const wanted = b.dataset.contact;
    if (wanted) {
      if (![...interest.options].some((o) => o.text === wanted)) interest.add(new Option(wanted));
      interest.value = wanted;
    }
    modal.showModal();
  }));
  $$('[data-close]').forEach((b) => b.addEventListener('click', () => modal.close()));
  $('#rd-phone_wa').addEventListener('input', (e) => e.target.value = e.target.value.replace(/\D/g, ''));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form), sector = $('#rd-sector').selectedOptions[0].text;
    const text = `Hola, soy ${d.get('name')} ${d.get('full_name')}. Me interesa: ${d.get('interestedIn')}.\nSector: ${sector}\nCorreo: ${d.get('email')}\nWhatsApp: ${d.get('phone_wa')}`;
    window.open('https://wa.me/5212224448598?text=' + encodeURIComponent(text), '_blank', 'noopener');
    modal.close(); form.reset();
  });
})();

// Cierra la pantalla de carga en la portada (las páginas interiores usan su script original)
(() => {
  const s = document.querySelector('.spinner[role="status"]');
  if (!s) return;
  const hide = () => s.style.display = 'none';
  addEventListener('load', () => setTimeout(hide, 500));
  setTimeout(hide, 4000);
})();

// Deslizar el carrusel con el dedo
(() => {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  let x = null;
  hero.addEventListener('touchstart', (e) => x = e.touches[0].clientX, { passive: true });
  hero.addEventListener('touchend', (e) => {
    const d = e.changedTouches[0].clientX - x;
    if (Math.abs(d) > 50) hero.querySelector(d < 0 ? '.next' : '.prev').click();
  }, { passive: true });
})();
