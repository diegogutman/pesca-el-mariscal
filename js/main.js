{
  // Número de WhatsApp (formato internacional, sin + ni espacios). No se muestra en la página.
  const WA = '5491167271080';
  const waLink = msg => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
  const $ = id => document.getElementById(id);
  const fmt = n => '$ ' + n.toLocaleString('es-AR');

  // ---------- Datos ----------
  const TRIPS = [
    { h: 4, name: 'Media jornada', img: 'media/v13.jpg', desc: 'Ideal para la primera vez o para ir con chicos.', items: ['Pesqueros cercanos a la costa', 'Pesca de fondo y variada', 'Equipo y carnada incluidos'], p: 65000 },
    { h: 5, name: 'Jornada clásica', img: 'media/v14.jpg', desc: 'La más elegida: tiempo para probar dos o tres pesqueros.', items: ['Pesqueros intermedios', 'Cambio de zona según el pique', 'Equipo, carnada y hielo incluidos'], p: 78000, star: true },
    { h: 6, name: 'Jornada completa', img: 'media/f2.jpg', desc: 'Para ir más lejos y buscar piezas grandes.', items: ['Pesqueros de afuera', 'Más horas sobre el pique', 'Equipo, carnada, hielo y fileteado'], p: 92000 }
  ];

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
    ['group', 'Grupos chicos', 'Hasta 4 pescadores por bote, con lugar para tirar cómodo.']
  ];

  const SCHED = [
    ['06:30', 'Encuentro en la playa', 'Charla de seguridad, chalecos y presentación del guía.'],
    ['06:50', 'Salida', 'El semirrígido entra al agua, pasamos la rompiente y vamos al primer pesquero.'],
    ['07:20', 'Primeras bajadas', 'Equipos armados y carnada lista: el guía te muestra cómo encarnar y tirar.'],
    ['09:00', 'Cambio de pesquero', 'Si el pique afloja, buscamos otra zona.'],
    ['10:45', 'Últimos tiros', 'Guardamos equipos y la pesca va a los bidones.'],
    ['11:30', 'Regreso', 'Volvés a la playa con tu pesca y las fotos del día.']
  ];

  // Fotos de capturas (se abren en el visor)
  const PHOTOS = [
    { src: 'media/f2.jpg', cap: 'Pez limón a bordo' },
    { src: 'media/f1.jpg', cap: 'Un tiburón para la foto' },
    { src: 'media/v15.jpg', cap: 'El balde lleno' },
    { src: 'media/v05.jpg', cap: 'Pesca del día en el bidón' }
  ];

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
    ['¿Me llevo lo que pesco?', 'Sí. Respetamos las medidas mínimas y los cupos; el resto vuelve con vos.'],
    ['¿Cómo se reserva?', 'Escribinos por WhatsApp con la fecha, la duración y cuántos son, y te confirmamos disponibilidad y horario.']
  ];

  // ---------- Render ----------
  const mmss = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
  const playIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';

  $('inc').innerHTML = INC.map(([ic, t, d, key]) =>
    `<div class="it${key ? ' key' : ''} rv"><span class="ic"><svg viewBox="0 0 32 32" aria-hidden="true">${ICON[ic]}</svg></span><h3>${t}</h3><p>${d}</p></div>`).join('');

  $('trips').innerHTML = TRIPS.map(t => `
    <article class="trip${t.star ? ' star' : ''} rv">
      <div class="pic"><img src="${t.img}" alt="" loading="lazy">${t.star ? '<span class="tag">La más elegida</span>' : ''}<span class="hrs">${t.h}<small>horas</small></span></div>
      <div class="body">
        <h3>${t.name}</h3>
        <p>${t.desc}</p>
        <ul>${t.items.map(i => `<li>${i}</li>`).join('')}</ul>
        <div class="price"><b>${fmt(t.p)}</b><span>por persona</span></div>
        <a class="btn ${t.star ? 'wa' : 'acc'}" href="${waLink(`Hola, quiero reservar la salida de ${t.h} horas (${t.name}).`)}" target="_blank" rel="noopener">Consultar ${t.h} horas</a>
      </div>
    </article>`).join('');

  $('catch').innerHTML = PHOTOS.map((p, i) =>
    `<button type="button" class="rv" data-i="${i}" aria-label="Ver foto: ${p.cap}"><img src="${p.src}" alt="${p.cap}" loading="lazy"><span>${p.cap}</span></button>`).join('');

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

  $('sched').innerHTML = SCHED.map(([h, t, d]) =>
    `<li><time>${h}</time><div><b>${t}</b><span>${d}</span></div></li>`).join('');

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
  const show = i => { cur = (i + PHOTOS.length) % PHOTOS.length; lbimg.src = PHOTOS[cur].src; lbimg.alt = PHOTOS[cur].cap; lbcap.textContent = PHOTOS[cur].cap; };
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
