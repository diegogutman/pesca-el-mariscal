{
  // Número de WhatsApp (formato internacional, sin + ni espacios). No se muestra en la página.
  const WA = '5491167271080';
  const waLink = msg => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
  const $ = id => document.getElementById(id);

  // ---------- Datos ----------

  const ICON = {
    rod: '<path d="M6 27L25 4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="10" cy="22" r="3.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M25 4q4 9 1 16a3 3 0 1 1-4-1.5" fill="none" stroke="#e63323" stroke-width="2"/>',
    bait: '<path d="M3 16c6-7 15-8 22-1-7 7-16 6-22 1z" fill="#e63323"/><path d="M25 15l5-4v9z" fill="#e63323"/><circle cx="9" cy="15" r="1.6" fill="#fff"/>',
    guide: '<circle cx="16" cy="10" r="5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M6 29c1.5-7 5.5-10 10-10s8.5 3 10 10" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M10 7h12" stroke="#e63323" stroke-width="2.2"/>',
    safe: '<path d="M16 3l10 4v8c0 7-4.5 11.5-10 13-5.5-1.5-10-6-10-13V7z" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M11 15.5l3.5 3.5 6.5-7" fill="none" stroke="#e63323" stroke-width="2.2"/>',
    cool: '<rect x="5" y="5" width="22" height="5" rx="1.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M7.5 10h17l-1.8 16.2a2.2 2.2 0 0 1-2.2 1.8h-9a2.2 2.2 0 0 1-2.2-1.8z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M11 15.5h10M11.6 20.5h8.8" stroke="#e63323" stroke-width="2.2" stroke-linecap="round"/>',
    group: '<circle cx="10" cy="11" r="4" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="22" cy="11" r="4" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M3 27c1-6 3.5-9 7-9s6 3 7 9M15 27c1-6 3.5-9 7-9s6 3 7 9" fill="none" stroke="currentColor" stroke-width="2.2"/>'
  };

  const INC = [
    ['rod', 'Equipo de pesca completo', 'Cañas, reeles, líneas, anzuelos y plomadas preparados para cada pesquero.', true],
    ['bait', 'Carnada fresca', 'Lista y cortada a bordo, según lo que pida el pique del día.', true],
    ['guide', 'Patrón y guía', 'Patrón al timón y un guía que te ayuda a encarnar, tirar y sacar.'],
    ['safe', 'Seguridad a bordo', 'Chalecos salvavidas para todos los pescadores.'],
    ['cool', 'Tachos para tu pesca', 'Lo que sacás vuelve con vos a casa.'],
    ['group', 'Hasta 8 pescadores', 'Lugar para pescar cómodo, solo o con tu grupo.']
  ];


  // Fotos de capturas (se abren en el visor)
  const PHOTOS = [
    ['media/fotos/n07.jpg', 'Pescador con campera naranja levantando un tiburón a bordo del semirrígido'],
    ['media/fotos/n21.jpg', 'Pescador con sombrero mostrando un pequeño tiburón en la cubierta del bote'],
    ['media/fotos/n11.jpg', 'Pescadora con sombrero y chaleco salvavidas mostrando una corvina a bordo'],
    ['media/fotos/n16.jpg', 'Pescador con chaleco salvavidas sosteniendo un pescado grande de lomo manchado'],
    ['media/fotos/n04.jpg', 'Pescador mostrando una raya en la proa del semirrígido, con el mar de fondo'],
    ['media/f2.jpg', 'Pescador mostrando un pez limón amarillo y plateado a bordo'],
    ['media/fotos/n03.jpg', 'Pescador con gorra levantando un pescado junto al tacho lleno de la pesca del día'],
    ['media/fotos/n17.jpg', 'Tres chicos en la playa junto al bote, cada uno con su pescado, uno de ellos una raya'],
    ['media/fotos/n10.jpg', 'Dos pescadores a bordo, uno sostiene una raya grande con forma de guitarra'],
    ['media/fotos/n13.jpg', 'Grupo de pescadores en el semirrígido alrededor de un tacho lleno de pescados'],
    ['media/fotos/n20.jpg', 'Pescador joven con chaleco salvavidas mostrando un pescado plateado'],
    ['media/fotos/n05.jpg', 'Pescador con chaleco salvavidas sosteniendo un pez limón junto a la caña'],
    ['media/fotos/n22.jpg', 'Pescador con chaleco salvavidas mostrando varios pescados en cada mano, mar abierto de fondo'],
    ['media/fotos/n06.jpg', 'Pescador con gorra y lentes mostrando un pescado grande de color oscuro'],
    ['media/fotos/n12.jpg', 'Pescador con campera camuflada mostrando un pescado plateado a bordo'],
    ['media/fotos/n01.jpg', 'Pescador con buzo celeste levantando una corvina y festejando con el puño en alto'],
    ['media/f1.jpg', 'Pescador mostrando un pequeño tiburón en el semirrígido, con otros pescadores atrás'],
    ['media/fotos/n18.jpg', 'Pescador con campera oscura mostrando una corvina en la cubierta del bote'],
    ['media/fotos/n19.jpg', 'Pescador sentado en el semirrígido mostrando un pescado plateado y la caña'],
    ['media/fotos/n15.jpg', 'Pescador con lentes levantando un pescado chato y haciendo pulgar arriba'],
    ['media/fotos/n02.jpg', 'Tres pescadores con sombreros y chalecos sosteniendo juntos un tiburón a bordo'],
    ['media/fotos/n08.jpg', 'Pescador con campera de lluvia amarilla sacando una raya del agua'],
    ['media/fotos/n14.jpg', 'Pescador con gorra mostrando un pescado a bordo, con el mar de fondo'],
    ['media/v15.jpg', 'Pescador sentado en el semirrígido junto a un tacho lleno de pescados'],
    ['media/v05.jpg', 'Tacho azul lleno de pescados de la jornada, a bordo del semirrígido']
  ];
  const SHOW = 12;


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
    { id: 'v10', cap: 'Amanecer en la escollera', d: 27 },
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
    `<div class="it${key ? ' key' : ''} rv" role="listitem"><span class="ic"><svg viewBox="0 0 32 32" aria-hidden="true">${ICON[ic]}</svg></span><h3>${t}</h3><p>${d}</p></div>`).join('');

  $('catch').innerHTML = PHOTOS.map(([src, alt], i) =>
    `<button type="button" data-i="${i}"${i >= SHOW ? ' class="hide"' : ''} aria-label="Ampliar foto ${i + 1} de ${PHOTOS.length}: ${alt}"><img src="${src}" alt="" loading="lazy"></button>`).join('');
  $('more').textContent = `Ver todas las fotos (${PHOTOS.length})`;
  $('more').addEventListener('click', () => {
    document.querySelectorAll('#catch .hide').forEach(b => b.classList.remove('hide'));
    $('more').parentElement.remove();
    const next = document.querySelector(`#catch [data-i="${SHOW}"]`);
    if (next) next.focus();
  });

  $('vids').innerHTML = VIDS.map(v => `
    <div role="listitem" class="vcard${v.big ? ' big' : ''}${v.fit ? ' fit' : ''}" data-v="${v.id}"${v.cut ? ` style="--cut:${v.cut}"` : ''}${v.zoom ? ` style="--zoom:${v.zoom}"` : ''}>
      ${v.fit ? `<img class="vbg" src="media/${v.id}.jpg" alt="" aria-hidden="true" loading="lazy">` : ''}
      <video src="media/${v.id}.mp4" poster="media/${v.id}.jpg" preload="none" playsinline aria-hidden="true"></video>
      <span class="dur" aria-hidden="true">${mmss(v.d)}</span>
      <button class="play" type="button" data-cap="${v.cap} (${v.d} segundos)" aria-label="Reproducir video con sonido: ${v.cap} (${v.d} segundos)">${playIcon}</button>
      ${v.cut ? '' : `<span class="cap" aria-hidden="true">${v.cap}</span>`}
    </div>`).join('');

  $('faq').innerHTML = FAQ.map(([q, a]) => `<div><h3>${q}</h3><p>${a}</p></div>`).join('');

  // Enlaces de WhatsApp con mensaje precargado
  document.querySelectorAll('.js-wa').forEach(a => { a.href = waLink(a.dataset.msg || 'Hola, quiero consultar por una salida de pesca.'); });

  // Aviso para lectores de pantalla en los enlaces que abren otra pestaña o app
  document.querySelectorAll('a[target="_blank"]').forEach(a => {
    const note = a.classList.contains('js-wa') ? ' (abre WhatsApp en una pestaña nueva)' : ' (se abre en una pestaña nueva)';
    if (a.hasAttribute('aria-label')) a.setAttribute('aria-label', a.getAttribute('aria-label') + note);
    else a.insertAdjacentHTML('beforeend', `<span class="sr-only">${note}</span>`);
  });

  // ---------- Videos: tocar para reproducir con sonido ----------
  const cards = document.querySelectorAll('.vcard');
  const setState = (card, on) => {
    card.classList.toggle('on', on);
    const b = card.querySelector('.play');
    const cap = b.dataset.cap || b.getAttribute('aria-label').replace(/^(Reproducir|Pausar) video con sonido: /, '');
    b.dataset.cap = cap;
    b.setAttribute('aria-label', `${on ? 'Pausar' : 'Reproducir'} video con sonido: ${cap}`);
  };
  const stopAll = except => cards.forEach(c => {
    if (c === except) return;
    const v = c.querySelector('video');
    if (!v.paused) v.pause();
    setState(c, false);
  });
  cards.forEach(card => {
    const v = card.querySelector('video');
    card.addEventListener('click', () => {
      if (v.paused) {
        stopAll(card);
        v.muted = false;
        v.play().then(() => setState(card, true)).catch(() => setState(card, false));
      } else {
        v.pause();
        setState(card, false);
      }
    });
    v.addEventListener('ended', () => setState(card, false));
  });

  // Video de portada: sin movimiento si el usuario lo pidió
  const hero = document.querySelector('.hero-vid');
  const heroBtn = $('heroPause');
  const heroState = paused => {
    heroBtn.setAttribute('aria-pressed', String(paused));
    heroBtn.setAttribute('aria-label', paused ? 'Reproducir el video de portada' : 'Pausar el video de portada');
    heroBtn.classList.toggle('paused', paused);
  };
  if (hero && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { hero.removeAttribute('autoplay'); hero.pause(); heroState(true); }
  heroBtn.addEventListener('click', () => {
    if (hero.paused) { hero.play(); heroState(false); } else { hero.pause(); heroState(true); }
  });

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
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { closeMenu(); burger.focus(); } });

  // ---------- Visor de fotos ----------
  const lb = $('lb'), lbimg = $('lbimg'), lbcap = $('lbcap');
  let cur = 0, lastFocus = null;
  const show = i => {
    cur = (i + PHOTOS.length) % PHOTOS.length;
    const [src, alt] = PHOTOS[cur];
    lbimg.src = src; lbimg.alt = alt;
    lbcap.innerHTML = `<span class="sr-only">Foto </span>${cur + 1}<span aria-hidden="true"> / </span><span class="sr-only"> de </span>${PHOTOS.length}<span class="sr-only">: ${alt}</span>`;
  };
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
    if (e.key === 'Tab') {
      // mantener el foco dentro del visor
      const f = [...lb.querySelectorAll('button')];
      const i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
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
