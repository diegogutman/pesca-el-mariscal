{
  // Número de WhatsApp (formato internacional, sin + ni espacios). No se muestra en la página.
  const WA = '5491167271080';
  const waLink = msg => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
  const $ = id => document.getElementById(id);
  const fmt = n => '$ ' + n.toLocaleString('es-AR');

  // ---------- Datos ----------

  const ICON = {
    rod: '<path d="M6 27L25 4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="10" cy="22" r="3.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M25 4q4 9 1 16a3 3 0 1 1-4-1.5" fill="none" stroke="#e63323" stroke-width="2"/>',
    bait: '<path d="M3 16c6-7 15-8 22-1-7 7-16 6-22 1z" fill="#e63323"/><path d="M25 15l5-4v9z" fill="#e63323"/><circle cx="9" cy="15" r="1.6" fill="#fff"/>',
    guide: '<circle cx="16" cy="10" r="5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M6 29c1.5-7 5.5-10 10-10s8.5 3 10 10" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M10 7h12" stroke="#e63323" stroke-width="2.2"/>',
    safe: '<path d="M16 3l10 4v8c0 7-4.5 11.5-10 13-5.5-1.5-10-6-10-13V7z" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M11 15.5l3.5 3.5 6.5-7" fill="none" stroke="#e63323" stroke-width="2.2"/>',
    cool: '<rect x="4" y="10" width="24" height="17" rx="3" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M4 16h24M11 10V7h10v3" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M13 21.5h6" stroke="#e63323" stroke-width="2.2"/>',
    group: '<circle cx="10" cy="11" r="4" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="22" cy="11" r="4" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M3 27c1-6 3.5-9 7-9s6 3 7 9M15 27c1-6 3.5-9 7-9s6 3 7 9" fill="none" stroke="currentColor" stroke-width="2.2"/>'
  };

  const INC = [
    ['rod', 'Equipo de pesca completo', 'Cañas, reeles, líneas, anzuelos y plomadas preparados para cada pesquero.', true],
    ['bait', 'Carnada fresca', 'Lista y cortada a bordo, según lo que pida el pique del día.', true],
    ['guide', 'Patrón y guía', 'Patrón al timón y un guía que te ayuda a encarnar, tirar y sacar.'],
    ['safe', 'Seguridad a bordo', 'Chalecos salvavidas para todos los pescadores.'],
    ['cool', 'Bidones para tu pesca', 'Lo que sacás vuelve con vos a casa.'],
    ['group', 'Hasta 8 pescadores', 'Lugar para tirar cómodo, solo o con tu grupo.']
  ];


  // Fotos de capturas (se abren en el visor)
  const PHOTOS = [
    'media/fotos/n09.jpg',
    'media/fotos/n07.jpg',
    'media/fotos/n21.jpg',
    'media/fotos/n11.jpg',
    'media/fotos/n16.jpg',
    'media/fotos/n04.jpg',
    'media/f2.jpg',
    'media/fotos/n03.jpg',
    'media/fotos/n17.jpg',
    'media/fotos/n10.jpg',
    'media/fotos/n13.jpg',
    'media/fotos/n20.jpg',
    'media/fotos/n05.jpg',
    'media/fotos/n22.jpg',
    'media/fotos/n06.jpg',
    'media/fotos/n12.jpg',
    'media/fotos/n01.jpg',
    'media/f1.jpg',
    'media/fotos/n18.jpg',
    'media/fotos/n19.jpg',
    'media/fotos/n15.jpg',
    'media/fotos/n02.jpg',
    'media/fotos/n08.jpg',
    'media/fotos/n14.jpg',
    'media/v15.jpg',
    'media/v05.jpg'
  ];
  const SHOW = 12;

  // Comentarios reales que publicaron clientes (sin nombres)
  const QUOTES = [
    ['Maxi capo, excelente. Todos pescamos hasta cansarnos.', 'Cliente, en sus redes'],
    ['¡Qué pesca metimos con El Mariscal del amigo Maxi!', 'Cliente, en sus redes'],
    ['Casi me llevo a dar unas vueltas ese loco, jajaja.', 'Cliente, sobre un pique fuerte']
  ];

  // Videos de las salidas. cut = recorte superior para ocultar encabezados de historias.
  const VIDS = [
    { id: 'v14', cap: 'Pesca embarcada en grupo', d: 34, big: true },
    { id: 'v02', cap: 'Un pique que casi se lo lleva', d: 53, cut: '7%' },
    { id: 'v03', cap: 'En pleno pique', d: 26, cut: '7%' },
    { id: 'v09', cap: 'Sacando una pieza', d: 11 },
    { id: 'v15', cap: 'El balde lleno', d: 29 },
    { id: 'v04', cap: 'La pesca del día', d: 15, cut: '7%' },
    { id: 'v05', cap: 'El bidón cargado', d: 15 },
    { id: 'v11', cap: 'Rumbo al pesquero', d: 14 },
    { id: 'v12', cap: 'Pescando a la deriva', d: 8, fit: true },
    { id: 'v01', cap: 'Listos para salir desde la playa', d: 71 },
    { id: 'v07', cap: 'Visita en el pesquero', d: 12, zoom: 1.24 },
    { id: 'v10', cap: 'Atardecer en la escollera', d: 27 },
    { id: 'v13', cap: 'Caña en mano', d: 3, fit: true }
  ];

  const FAQ = [
    ['¿Necesito saber pescar?', 'No. El guía te enseña a encarnar, tirar y sacar el pescado. Es una salida pensada tanto para principiantes como para pescadores con experiencia.'],
    ['¿Qué pasa si hay mal tiempo?', 'La seguridad va primero: si el viento o el mar no acompañan, reprogramamos la salida sin costo.'],
    ['¿Puedo llevar mi propio equipo?', 'Sí, podés traer tus cañas y señuelos. Igual tenés el equipo del bote a disposición.'],
    ['¿Pueden venir chicos?', 'Sí, acompañados por un adulto. Consultanos la edad antes de reservar.'],
    ['¿Me llevo lo que pesco?', 'Sí. Respetamos las medidas mínimas y las especies protegidas.'],
    ['¿Cómo se reserva?', 'Escribinos por WhatsApp con la fecha, la duración y cuántos son, y te confirmamos disponibilidad y horario.']
  ];

  // ---------- Render ----------
  const mmss = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
  const playIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';

  $('inc').innerHTML = INC.map(([ic, t, d, key]) =>
    `<div class="it${key ? ' key' : ''} rv"><span class="ic"><svg viewBox="0 0 32 32" aria-hidden="true">${ICON[ic]}</svg></span><h3>${t}</h3><p>${d}</p></div>`).join('');

  $('catch').innerHTML = PHOTOS.map((src, i) =>
    `<button type="button" data-i="${i}"${i >= SHOW ? ' class="hide"' : ''} aria-label="Ver foto ${i + 1} de ${PHOTOS.length}"><img src="${src}" alt="Captura a bordo del semirrígido El Mariscal" loading="lazy"></button>`).join('');
  $('more').textContent = `Ver todas las fotos (${PHOTOS.length})`;
  $('more').addEventListener('click', () => {
    document.querySelectorAll('#catch .hide').forEach(b => b.classList.remove('hide'));
    $('more').parentElement.remove();
  });

  $('quotes').innerHTML = QUOTES.map(([q, who]) =>
    `<figure class="quote rv"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 26v-8c0-6 3-10 9-12l1 3c-3 1.5-5 4-5 7h4v10zm14 0v-8c0-6 3-10 9-12l1 3c-3 1.5-5 4-5 7h4v10z" fill="currentColor"/></svg><blockquote>${q}</blockquote><figcaption>${who}</figcaption></figure>`).join('');

  $('vids').innerHTML = VIDS.map(v => `
    <div class="vcard${v.big ? ' big' : ''}${v.fit ? ' fit' : ''}" data-v="${v.id}"${v.cut ? ` style="--cut:${v.cut}"` : ''}${v.zoom ? ` style="--zoom:${v.zoom}"` : ''}>
      ${v.fit ? `<img class="vbg" src="media/${v.id}.jpg" alt="" loading="lazy">` : ''}
      <video src="media/${v.id}.mp4" poster="media/${v.id}.jpg" preload="none" playsinline></video>
      <span class="dur">${mmss(v.d)}</span>
      <button class="play" type="button" aria-label="Reproducir: ${v.cap}">${playIcon}</button>
      ${v.cut ? '' : `<span class="cap">${v.cap}</span>`}
    </div>`).join('');

  $('faq').innerHTML = FAQ.map(([q, a]) => `<div><h3>${q}</h3><p>${a}</p></div>`).join('');

  // Enlaces de WhatsApp con mensaje precargado
  document.querySelectorAll('.js-wa').forEach(a => { a.href = waLink(a.dataset.msg || 'Hola, quiero consultar por una salida de pesca.'); });

  // ---------- Videos: tocar para reproducir con sonido ----------
  const cards = document.querySelectorAll('.vcard');
  const stopAll = except => cards.forEach(c => {
    if (c === except) return;
    const v = c.querySelector('video');
    if (!v.paused) v.pause();
    c.classList.remove('on');
  });
  cards.forEach(card => {
    const v = card.querySelector('video');
    card.addEventListener('click', () => {
      if (v.paused) {
        stopAll(card);
        v.muted = false;
        v.play().then(() => card.classList.add('on')).catch(() => card.classList.remove('on'));
      } else {
        v.pause();
        card.classList.remove('on');
      }
    });
    v.addEventListener('ended', () => card.classList.remove('on'));
  });

  // Video de portada: sin movimiento si el usuario lo pidió
  const hero = document.querySelector('.hero-vid');
  if (hero && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { hero.removeAttribute('autoplay'); hero.pause(); }

  // ---------- Parallax de las fotos de Santa Clara ----------
  const pxImgs = [...document.querySelectorAll('.px-img')];
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let ticking = false;
    const parallax = () => {
      ticking = false;
      const vh = window.innerHeight;
      pxImgs.forEach(im => {
        const r = im.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
        im.style.transform = `translate3d(0,${(-p * r.height * 0.12).toFixed(1)}px,0)`;
      });
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(parallax); } }, { passive: true });
    window.addEventListener('resize', parallax);
    parallax();
  }

  // ---------- Navegación ----------
  const nav = $('nav'), burger = $('burger'), menu = $('menu');
  const onScroll = () => nav.classList.toggle('solid', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  const closeMenu = () => { menu.classList.remove('open'); nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Abrir menú'); };
  burger.addEventListener('click', () => {
    const open = !menu.classList.contains('open');
    menu.classList.toggle('open', open); nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open)); burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

  // ---------- Visor de fotos ----------
  const lb = $('lb'), lbimg = $('lbimg'), lbcap = $('lbcap');
  let cur = 0, lastFocus = null;
  const show = i => { cur = (i + PHOTOS.length) % PHOTOS.length; lbimg.src = PHOTOS[cur]; lbimg.alt = 'Captura a bordo del semirrígido El Mariscal'; lbcap.textContent = `${cur + 1} / ${PHOTOS.length}`; };
  const openLb = i => { lastFocus = document.activeElement; show(i); lb.hidden = false; document.body.style.overflow = 'hidden'; $('lbx').focus(); };
  const closeLb = () => { lb.hidden = true; document.body.style.overflow = ''; lastFocus && lastFocus.focus(); };
  $('catch').addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) openLb(+b.dataset.i); });
  $('lbx').addEventListener('click', closeLb);
  $('lbp').addEventListener('click', () => show(cur - 1));
  $('lbn').addEventListener('click', () => show(cur + 1));
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });

  // ---------- Aparición suave al hacer scroll ----------
  const els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach(el => io.observe(el));
    setTimeout(() => els.forEach(el => el.classList.add('in')), 2500);
  } else {
    els.forEach(el => el.classList.add('in'));
  }
}
