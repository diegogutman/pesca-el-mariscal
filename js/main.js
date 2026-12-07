{
  // Número de WhatsApp (formato internacional, sin + ni espacios). No se muestra en la página.
  const WA = '5491167271080';
  const waLink = msg => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
  const $ = id => document.getElementById(id);
  const fmt = n => '$ ' + n.toLocaleString('es-AR');

  // ---------- Datos ----------
  const TRIPS = [
    { h: 4, name: 'Media jornada', img: 'img/muelle-panoramica.jpg', desc: 'Ideal para la primera vez o para ir con chicos.', items: ['Pesqueros cercanos a la costa', 'Pesca de fondo y variada', 'Equipo y carnada incluidos'], p: 65000 },
    { h: 5, name: 'Jornada clásica', img: 'img/playa.jpg', desc: 'La más elegida: tiempo para probar dos o tres pesqueros.', items: ['Pesqueros intermedios', 'Cambio de zona según el pique', 'Equipo, carnada y hielo incluidos'], p: 78000, star: true },
    { h: 6, name: 'Jornada completa', img: 'img/muelle.jpg', desc: 'Para ir más lejos y buscar piezas grandes.', items: ['Pesqueros de afuera', 'Más horas sobre el pique', 'Equipo, carnada, hielo y fileteado'], p: 92000 }
  ];

  const ICON = {
    rod: '<path d="M6 27L25 4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="10" cy="22" r="3.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M25 4q4 9 1 16a3 3 0 1 1-4-1.5" fill="none" stroke="#ff6a3d" stroke-width="2"/>',
    bait: '<path d="M3 16c6-7 15-8 22-1-7 7-16 6-22 1z" fill="#ff6a3d"/><path d="M25 15l5-4v9z" fill="#ff6a3d"/><circle cx="9" cy="15" r="1.6" fill="currentColor"/>',
    guide: '<circle cx="16" cy="10" r="5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M6 29c1.5-7 5.5-10 10-10s8.5 3 10 10" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M10 7h12" stroke="#ff6a3d" stroke-width="2.2"/>',
    safe: '<path d="M16 3l10 4v8c0 7-4.5 11.5-10 13-5.5-1.5-10-6-10-13V7z" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M11 15.5l3.5 3.5 6.5-7" fill="none" stroke="#ff6a3d" stroke-width="2.2"/>',
    cool: '<rect x="4" y="10" width="24" height="17" rx="3" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M4 16h24M11 10V7h10v3" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M13 21.5h6" stroke="#ff6a3d" stroke-width="2.2"/>',
    group: '<circle cx="10" cy="11" r="4" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="22" cy="11" r="4" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M3 27c1-6 3.5-9 7-9s6 3 7 9M15 27c1-6 3.5-9 7-9s6 3 7 9" fill="none" stroke="currentColor" stroke-width="2.2"/>'
  };

  const INC = [
    ['rod', 'Equipo de pesca completo', 'Cañas, reeles, líneas, anzuelos y plomadas preparados para cada pesquero.', true],
    ['bait', 'Carnada fresca', 'Calamar, langostino y lo que pida el pique del día, ya cortada.', true],
    ['guide', 'Patrón y guía', 'Patrón habilitado al timón y un guía que te ayuda a encarnar, tirar y sacar.'],
    ['safe', 'Seguridad a bordo', 'Chalecos salvavidas para todos, radio VHF y botiquín.'],
    ['cool', 'Conservadora con hielo', 'Tu pesca vuelve fresca y te la llevás a casa.'],
    ['group', 'Grupos chicos', 'Hasta 4 pescadores por bote, con lugar para tirar cómodo.']
  ];

  const SCHED = [
    ['06:30', 'Encuentro en la costa', 'Charla de seguridad, chalecos y presentación del guía.'],
    ['06:50', 'Salida', 'Pasamos la rompiente y navegamos hasta el primer pesquero.'],
    ['07:20', 'Primeras bajadas', 'Equipos armados y carnada lista: el guía te muestra cómo encarnar y tirar.'],
    ['09:00', 'Cambio de pesquero', 'Si el pique afloja, buscamos otra zona.'],
    ['10:45', 'Últimos tiros', 'Guardamos equipos y la pesca va a la conservadora con hielo.'],
    ['11:30', 'Regreso', 'Volvés a la costa con tu pesca y las fotos del día.']
  ];

  const FISH = [
    ['Corvina', 'Primavera y verano', 1.2, '#9aa9a4'],
    ['Pescadilla', 'Casi todo el año', .9, '#c3cfcb'],
    ['Brótola', 'Otoño e invierno', 1, '#a88a6a'],
    ['Pejerrey', 'Invierno', .75, '#b9c9cc']
  ];

  const FAQ = [
    ['¿Necesito saber pescar?', 'No. El guía te enseña a encarnar, tirar y sacar el pescado. Es una salida pensada tanto para principiantes como para pescadores con experiencia.'],
    ['¿Qué pasa si hay mal tiempo?', 'La seguridad va primero: si el viento o el mar no acompañan, reprogramamos la salida sin costo.'],
    ['¿Puedo llevar mi propio equipo?', 'Sí, podés traer tus cañas y señuelos. Igual tenés el equipo del bote a disposición.'],
    ['¿Pueden venir chicos?', 'Sí, acompañados por un adulto. Tenemos chalecos de distintas tallas; consultanos la edad antes de reservar.'],
    ['¿Me llevo lo que pesco?', 'Sí. Respetamos las medidas mínimas y los cupos; el resto vuelve con vos en la conservadora.'],
    ['¿Cómo se reserva?', 'Escribinos por WhatsApp con la fecha, la duración y cuántos son, y te confirmamos disponibilidad y horario.']
  ];

  // Fotos de Wikimedia Commons (licencia CC BY-SA 4.0: requiere citar autor y licencia)
  const PHOTOS = [
    { src: 'img/playa.jpg', cap: 'Playa y escolleras de Santa Clara del Mar', by: 'Ezarate', url: 'https://commons.wikimedia.org/wiki/File:PlayaenSantaClaradelMar-mar2016.jpg' },
    { src: 'img/muelle-panoramica.jpg', cap: 'Escollera y mar abierto', by: 'Ezarate', url: 'https://commons.wikimedia.org/wiki/File:MuelleenSantaClaradelMar1-mar2016.jpg' },
    { src: 'img/muelle.jpg', cap: 'La escollera de piedra', by: 'Ezarate', url: 'https://commons.wikimedia.org/wiki/File:MuelleenSantaClaradelMar-mar2016.jpg' },
    { src: 'img/atardecer.jpg', cap: 'Atardecer en la playa', by: 'Ayi.funes', url: 'https://commons.wikimedia.org/wiki/File:Santa_Clara_del_Mar.JPG' }
  ];
  const LIC = 'https://creativecommons.org/licenses/by-sa/4.0/deed.es';

  // ---------- Render ----------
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

  $('sched').innerHTML = SCHED.map(([h, t, d]) =>
    `<li><time>${h}</time><div><b>${t}</b><span>${d}</span></div></li>`).join('');

  $('fish').innerHTML = FISH.map(([n, s, k, c]) => `
    <figure class="rv"><svg viewBox="-70 -35 140 70" aria-hidden="true"><g transform="scale(${k})">
      <path d="M-50 0c20-22 62-24 84-4l16-14-4 18 4 18-16-14C-12 24-30 22-50 0z" fill="${c}"/>
      <path d="M-50 0c20-22 62-24 84-4C-2-2-30 4-50 0z" fill="#fff" opacity=".35"/>
      <circle cx="-36" cy="-4" r="3" fill="#0b2530"/></g></svg>
      <figcaption><b>${n}</b><span>${s}</span></figcaption></figure>`).join('');

  $('faq').innerHTML = FAQ.map(([q, a]) => `<div><h3>${q}</h3><p>${a}</p></div>`).join('');

  $('gal').innerHTML = PHOTOS.map((p, i) =>
    `<button class="g${i}" type="button" data-i="${i}" aria-label="Ver foto: ${p.cap}"><img src="${p.src}" alt="${p.cap}" loading="lazy"><span>${p.cap}</span></button>`).join('');

  $('credits').innerHTML = 'Fotos de Santa Clara del Mar: ' + PHOTOS.map(p =>
    `<a href="${p.url}" target="_blank" rel="noopener">${p.by}</a>`).join(', ') +
    `, vía Wikimedia Commons, licencia <a href="${LIC}" target="_blank" rel="noopener">CC BY-SA 4.0</a>.`;

  // Enlaces de WhatsApp con mensaje precargado
  document.querySelectorAll('.js-wa').forEach(a => { a.href = waLink(a.dataset.msg || 'Hola, quiero consultar por una salida de pesca.'); });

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
  const show = i => {
    cur = (i + PHOTOS.length) % PHOTOS.length;
    const p = PHOTOS[cur];
    lbimg.src = p.src; lbimg.alt = p.cap;
    lbcap.textContent = `${p.cap} · Foto: ${p.by} (CC BY-SA 4.0)`;
  };
  const openLb = i => { lastFocus = document.activeElement; show(i); lb.hidden = false; document.body.style.overflow = 'hidden'; $('lbx').focus(); };
  const closeLb = () => { lb.hidden = true; document.body.style.overflow = ''; lastFocus && lastFocus.focus(); };
  $('gal').addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) openLb(+b.dataset.i); });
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
    // seguridad: si algo no se activó, mostrarlo igual
    setTimeout(() => els.forEach(el => el.classList.add('in')), 2500);
  } else {
    els.forEach(el => el.classList.add('in'));
  }
}
