/* CONTENIDO DE PRUEBA. Solo se activa al abrir el archivo en la computadora (file://) o con ?demo.
   En el servidor no se ejecuta. Para retirarlo, borra la línea <script ... demo.js> de cada página. */
(() => {
  if (location.protocol !== 'file:' && !location.search.includes('demo')) return;
  const root = document.currentScript.src.replace(/rediseno\/demo\.js.*/, '');
  const img = (n) => root + 'images/' + n;
  const pics = ['cabos no.jpeg', 'Contador en coparmex.jpg', 'Publicar 5.jpeg'].map((n) => encodeURI(img(n)));
  const q = (s) => document.querySelector(s);
  const cards = (list, btn) => '<p class="demo-tag">Contenido de ejemplo</p><div class="demo-grid">' + list.map(([t, d], i) =>
    `<article class="demo-card"><img src="${pics[i % 3]}" alt=""><div><h3>${t}</h3><p>${d}</p>${btn ? `<button type="button" class="demo-btn" data-demo>${btn}</button>` : ''}</div></article>`).join('') + '</div>';
  const services = [['Consultoría fiscal', 'Revisamos tus obligaciones y proponemos un plan de trabajo.'], ['Planeación financiera', 'Ordena tus recursos y proyecta el crecimiento de tu negocio.'], ['Prevención de lavado de dinero', 'Diagnóstico y acompañamiento para cumplir la normativa.'], ['Coaching de equipos', 'Fortalece el liderazgo y la comunicación interna.'], ['Contabilidad', 'Información clara y oportuna para decidir mejor.'], ['Apertura de negocio', 'Te guiamos en cada trámite desde el inicio.']];
  const courses = [['Curso de ejemplo: actualización fiscal', 'Fecha por confirmar · Virtual · $0.00 MXN'], ['Curso de ejemplo: nóminas', 'Fecha por confirmar · Presencial · $0.00 MXN'], ['Curso de ejemplo: liderazgo', 'Fecha por confirmar · Virtual · $0.00 MXN']];
  const news = [['Claves para organizar el cierre fiscal', 'Texto de prueba para la noticia.'], ['Cómo preparar tu presupuesto anual', 'Texto de prueba para la noticia.'], ['Liderazgo en la empresa familiar', 'Texto de prueba para la noticia.']];
  const fill = (sel, html) => { const e = q(sel); if (e && !e.textContent.trim()) e.innerHTML = html; };
  const run = () => {
    fill('#contentCardsServices', cards(services, 'Me interesa'));
    fill('#contentServices', cards(services.slice(0, 3), 'Me interesa'));
    fill('#contentProducts', cards(courses, 'Pedir informes'));
    fill('.notices-info', cards(news));
    fill('#swiperContent .swiper-wrapper', cards(news));
    fill('#titleCourse', 'Curso de ejemplo: actualización fiscal');
    fill('#dateCourse', 'Por confirmar');
    fill('#durationTime', '3 horas');
    fill('#costPayment', '$0.00 MXN');
    fill('#modalityType', 'Virtual');
    fill('#descriptCourse', '<p>Texto de ejemplo: repaso de los cambios más relevantes y casos prácticos.</p>');
    fill('#objCourse', '<p>Texto de ejemplo: que cada participante aplique lo aprendido en su empresa.</p>');
    fill('.name-teacher-course', 'Instructor por confirmar');
    document.querySelectorAll('main img').forEach((el, i) => {
      const swap = () => { el.onerror = null; el.removeAttribute('srcset'); el.src = pics[i % 3]; el.classList.add('demo-photo'); };
      if (!el.getAttribute('src') || (el.complete && !el.naturalWidth)) swap(); else el.onerror = swap;
    });
  };
  document.addEventListener('click', (e) => { if (e.target.closest('[data-demo]')) q('#rd-modal')?.showModal(); });
  addEventListener('load', () => setTimeout(run, 1200));
})();

// En la vista de prueba se ocultan los selectores sin datos y la imagen de certificado vacía
if (location.protocol === 'file:' || location.search.includes('demo')) addEventListener('load', () => setTimeout(() => {
  document.querySelectorAll('select[multiple], #contentSelect select').forEach((s) => { if (/opcion 1/.test(s.textContent)) s.style.display = 'none'; });
  const cert = document.querySelector('.content-certify img');
  if (cert && cert.classList.contains('demo-photo')) cert.style.display = 'none';
}, 1400));
