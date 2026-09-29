/* =========================================================
   JANVERSE — renderização e interações
   ========================================================= */
(() => {
  'use strict';

  const D = window.JV;
  if (!D) return;

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  const G = window.gsap;
  const ST = window.ScrollTrigger;
  if (G && ST) G.registerPlugin(ST);

  /* ---------- Utilidades ---------- */
  const MONTHS = { jan: '01', fev: '02', mar: '03', abr: '04', mai: '05', jun: '06', jul: '07', ago: '08', set: '09', out: '10', nov: '11', dez: '12' };
  const iso = d => { const [dd, mm, yy] = d.split(' '); return `${yy}-${MONTHS[mm]}-${dd.padStart(2, '0')}`; };
  const pic = (src, alt, eager = false) =>
    `<img src="${src}" alt="${alt}" loading="${eager ? 'eager' : 'lazy'}" decoding="async" draggable="false">`;

  // imagem que falhar vira uma foto alternativa: nunca bloco vazio
  document.addEventListener('error', e => {
    const img = e.target;
    if (img.tagName !== 'IMG' || img.dataset.fb) return;
    img.dataset.fb = '1';
    const seed = (img.src.match(/photo-([\w-]+)/) || [])[1] || 'jv';
    img.src = `https://picsum.photos/seed/jv-${seed}/1280/720.webp`;
  }, true);

  /* ---------- Card de notícia ---------- */
  const meta = n => `<p class="meta"><span class="cat cat--${n.cat}">${n.cat}</span><time datetime="${iso(n.date)}">${n.date}</time><span class="sep" aria-hidden="true"></span><span class="rt">${n.read} min de leitura</span></p>`;
  const sources = n => `<p class="src">Fonte: ${n.src.map(s => `<a href="${s.url}" target="_blank" rel="noopener">${s.name}</a>`).join(', ')}</p>`;
  const title = (n, tag = 'h3') => `<${tag} class="card-title"><a href="${n.src[0].url}" target="_blank" rel="noopener">${n.title}</a></${tag}>`;
  const alt = n => `Imagem ilustrativa: ${n.title}`;

  function card(n, cls = '', eager = false) {
    return `<article class="card ${cls} reveal" data-cat="${n.cat}">
      <div class="media">${pic(n.img, alt(n), eager)}</div>
      <div class="card-body">${meta(n)}${title(n)}<p class="excerpt">${n.excerpt}</p>${sources(n)}</div>
    </article>`;
  }

  /* =========================================================
     RENDER
     ========================================================= */
  function renderAll() {
    // ticker (duplicado para loop contínuo)
    const tick = D.ticker.map(n => `<a href="${n.src[0].url}" target="_blank" rel="noopener"><b>${n.cat}</b>${n.title}</a>`).join('');
    $('.ticker-track').innerHTML = tick + tick.replace(/<a /g, '<a tabindex="-1" aria-hidden="true" ');

    // hero (fallback mobile) e newsletter
    $('.hero-fallback img').src = D.heroFallback;
    $('.nl-bg img').src = D.newsletterBg;

    // destaques: 1 grande + 2 médias + 1 faixa
    const F = D.featured;
    $('.feat').innerHTML =
      card(F.big, 'feat-big', true) +
      F.mid.map(n => card(n, 'feat-mid')).join('') +
      `<article class="card feat-strip reveal" data-cat="${F.strip.cat}">
        <div class="media">${pic(F.strip.img, alt(F.strip))}<span class="badge-num">Recorde</span></div>
        <div class="strip-body">${meta(F.strip)}${title(F.strip)}<p class="excerpt">${F.strip.excerpt}</p>${sources(F.strip)}</div>
        <a class="more strip-cta" href="${F.strip.src[0].url}" target="_blank" rel="noopener" style="position:relative;z-index:2">Ler na fonte <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
      </article>`;

    // últimas: layouts alternados (um card largo a cada 5)
    $('.latest').innerHTML = D.latest.map((n, i) => card(n, i % 5 === 0 ? 'card--wide' : '')).join('');

    // ícones (pôsteres)
    $('.posters').innerHTML = D.icons.map(p => `
      <article class="poster" data-medium="${p.medium}">
        ${pic(p.img, `Imagem ilustrativa para ${p.name}`)}
        <span class="poster-year">${p.year}</span>
        <span class="poster-medium">${p.medium}</span>
        <div class="poster-body">
          <h3 class="poster-name">${p.name}</h3>
          <p class="poster-origin">${p.origin}</p>
          <p class="poster-line">${p.line}</p>
        </div>
      </article>`).join('');

    // memórias
    $('.timeline').insertAdjacentHTML('beforeend', D.memories.map(m => `
      <li class="mem">
        <span class="mem-decade" aria-hidden="true">${m.decade}</span>
        <div class="mem-card reveal">
          <div class="mem-photo">${pic(m.img, `Imagem ilustrativa em preto e branco: ${m.title}`)}<span class="mem-year">${m.year}</span></div>
          <div class="mem-body"><span class="mem-cat">${m.cat} · anos ${m.decade === 'Hoje' ? '2020' : m.decade}</span><h3>${m.title}</h3><p>${m.text}</p></div>
        </div>
      </li>`).join(''));

    // tecnologia (bento)
    $('.bento').innerHTML = D.tech.map(t => t.size === 'big'
      ? `<article class="tile tile--big reveal">
          <div class="tile-img">${pic(t.img, `Imagem ilustrativa: ${t.title}`)}</div>
          <div class="tile-content">
            <svg class="ticon" aria-hidden="true"><use href="#t-${t.key}"/></svg>
            <div><h3>${t.title}</h3><p>${t.text}</p></div>
            <div class="tile-foot"><span>Técnica</span><b>${t.read} min de leitura</b></div>
          </div>
        </article>`
      : `<article class="tile reveal">
          <svg class="ticon" aria-hidden="true"><use href="#t-${t.key}"/></svg>
          <div><h3>${t.title}</h3><p>${t.text}</p></div>
          <div class="tile-foot"><span>Técnica</span><b>${t.read} min</b></div>
        </article>`).join('');

    // guia numerado
    $('.guide-list').innerHTML = D.guide.map(g => `
      <li class="guide-item reveal">
        <h3><a href="#setup">${g.title}</a></h3>
        <p>${g.text}</p>
        <span class="rt">${g.read} min</span>
      </li>`).join('');

    // vídeos (abrem a busca do YouTube)
    $('.vstrip').innerHTML = D.videos.map(v => `
      <article class="vcard card reveal">
        <div class="media">${pic(v.img, `Miniatura do vídeo: ${v.title}`)}<span class="play" aria-hidden="true"><svg><use href="#i-play"/></svg></span><span class="vdur">${v.dur}</span></div>
        <p>${v.meta}</p>
        <h3><a href="https://www.youtube.com/results?search_query=${encodeURIComponent(v.q)}" target="_blank" rel="noopener">${v.title}<span class="sr-only"> (abre o YouTube)</span></a></h3>
      </article>`).join('');
  }

  /* =========================================================
     LENIS (scroll suave) + âncoras
     ========================================================= */
  let lenis = null;
  function initScroll() {
    if (window.Lenis && !reduce) {
      lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
      if (G && ST) {
        lenis.on('scroll', ST.update);
        G.ticker.add(t => lenis.raf(t * 1000));
        G.ticker.lagSmoothing(0);
      } else {
        const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
        requestAnimationFrame(raf);
      }
    }
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href');
      const el = id.length > 1 ? $(id) : null;
      if (!el && id !== '#inicio') return;
      e.preventDefault();
      closeMenu();
      const top = id === '#inicio' ? 0 : el;
      if (lenis) lenis.scrollTo(top, { offset: -70, duration: 1.4 });
      else scrollTo({ top: top === 0 ? 0 : el.getBoundingClientRect().top + scrollY - 70, behavior: reduce ? 'auto' : 'smooth' });
      if (a.dataset.filter) setFilter(a.dataset.filter);
    });
  }

  /* =========================================================
     HEADER: estado, indicador, scrollspy, menu, busca
     ========================================================= */
  let closeMenu = () => {};
  function initHeader() {
    const body = document.body;
    const onScroll = () => {
      body.classList.toggle('is-scrolled', scrollY > 40);
      const max = document.documentElement.scrollHeight - innerHeight;
      $('.speedline i').style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // indicador vermelho animado
    const nav = $('.nav'), ind = $('.nav-ind'), links = $$('.nav a');
    const place = a => { if (!a) return; ind.style.width = `${a.offsetWidth}px`; ind.style.transform = `translateX(${a.offsetLeft}px)`; };
    const active = () => links.find(l => l.classList.contains('is-active'));
    links.forEach(l => l.addEventListener('mouseenter', () => place(l)));
    nav.addEventListener('mouseleave', () => place(active()));
    addEventListener('resize', () => place(active()));
    if (document.fonts) document.fonts.ready.then(() => place(active()));
    place(active());

    // scrollspy
    const map = links.map(l => [l, $(l.getAttribute('href'))]).filter(([, s]) => s);
    const spy = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const pair = map.find(([, s]) => s === en.target);
        if (!pair) return;
        links.forEach(l => { l.classList.toggle('is-active', l === pair[0]); l.toggleAttribute('aria-current', l === pair[0]); });
        place(pair[0]);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    map.forEach(([, s]) => spy.observe(s));

    // menu mobile
    const burger = $('.burger'), menu = $('#menu-mobile');
    const setMenu = open => {
      body.classList.toggle('menu-open', open);
      body.classList.toggle('lock', open);
      burger.setAttribute('aria-expanded', open);
      burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      menu.setAttribute('aria-hidden', !open);
      if (lenis) open ? lenis.stop() : lenis.start();
    };
    closeMenu = () => setMenu(false);
    burger.addEventListener('click', () => setMenu(!body.classList.contains('menu-open')));
    addEventListener('resize', () => { if (innerWidth >= 1180) setMenu(false); });

    // busca
    const panel = $('#busca'), input = $('#q'), results = $('.search-results'), opener = $('.search-open');
    const all = D.news;
    const render = q => {
      const t = q.trim().toLowerCase();
      if (!t) { results.innerHTML = ''; return; }
      const found = all.filter(n => (n.title + ' ' + n.excerpt + ' ' + n.cat).toLowerCase().includes(t));
      results.innerHTML = found.length
        ? found.map(n => `<li><a href="${n.src[0].url}" target="_blank" rel="noopener">${meta(n)}<h3>${n.title}</h3></a></li>`).join('')
        : `<li class="empty">Nada encontrado para “${q.replace(/[<>&]/g, '')}”.</li>`;
    };
    const openSearch = () => {
      panel.hidden = false; opener.setAttribute('aria-expanded', 'true'); body.classList.add('lock');
      if (lenis) lenis.stop();
      setTimeout(() => input.focus(), 50);
    };
    const closeSearch = () => {
      panel.hidden = true; opener.setAttribute('aria-expanded', 'false'); body.classList.remove('lock');
      if (lenis) lenis.start();
      opener.focus();
    };
    opener.addEventListener('click', openSearch);
    $('.search-close').addEventListener('click', closeSearch);
    panel.addEventListener('click', e => { if (e.target === panel) closeSearch(); });
    input.addEventListener('input', () => render(input.value));
    addEventListener('keydown', e => {
      if (e.key === 'Escape') { if (!panel.hidden) closeSearch(); setMenu(false); }
      if (e.key === '/' && panel.hidden && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
    });
  }

  /* =========================================================
     FILTROS DAS ÚLTIMAS
     ========================================================= */
  let setFilter = () => {};
  function initFilters() {
    const btns = $$('.filters button');
    setFilter = f => {
      btns.forEach(b => { const on = b.dataset.f === f; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on); });
      const cards = $$('.latest .card');
      const apply = () => {
        cards.forEach(c => c.classList.toggle('is-hidden', f !== 'all' && c.dataset.cat !== f));
        const vis = cards.filter(c => !c.classList.contains('is-hidden'));
        if (G && !reduce) G.fromTo(vis, { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.05, ease: 'expo.out', overwrite: true });
        else vis.forEach(c => { c.style.opacity = 1; c.style.visibility = 'visible'; c.style.transform = 'none'; });
        if (ST) ST.refresh();
      };
      if (G && !reduce) G.to(cards, { autoAlpha: 0, y: 10, duration: 0.2, onComplete: apply, overwrite: true });
      else apply();
    };
    btns.forEach(b => b.addEventListener('click', () => setFilter(b.dataset.f)));
  }

  /* =========================================================
     CARROSSEL ARRASTÁVEL (pôsteres)
     ========================================================= */
  function initDrag(track, prev, next) {
    let down = false, sx = 0, sl = 0, moved = 0, vx = 0, lx = 0, lt = 0, raf = 0;
    track.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true; moved = 0; sx = lx = e.clientX; sl = track.scrollLeft; lt = performance.now(); vx = 0;
      cancelAnimationFrame(raf);
    });
    addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - sx;
      moved = Math.max(moved, Math.abs(dx));
      if (moved > 5) track.classList.add('is-drag');
      track.scrollLeft = sl - dx;
      const now = performance.now();
      vx = (e.clientX - lx) / Math.max(1, now - lt); lx = e.clientX; lt = now;
    });
    addEventListener('pointerup', () => {
      if (!down) return;
      down = false; track.classList.remove('is-drag');
      let v = -vx * 16;
      const glide = () => { if (Math.abs(v) < 0.4) return; track.scrollLeft += v; v *= 0.94; raf = requestAnimationFrame(glide); };
      glide();
    });
    track.addEventListener('click', e => { if (moved > 5) { e.preventDefault(); e.stopPropagation(); } }, true);
    track.addEventListener('dragstart', e => e.preventDefault());
    track.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); next.click(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); prev.click(); }
    });
    const step = () => (track.firstElementChild ? track.firstElementChild.offsetWidth + 18 : 300);
    prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }));
    next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }));
  }

  /* =========================================================
     NEWSLETTER
     ========================================================= */
  function initNewsletter() {
    const form = $('.nl-form'), input = $('#nl-email'), msg = $('.nl-msg');
    form.addEventListener('submit', e => {
      e.preventDefault();
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
      msg.className = `nl-msg ${ok ? 'ok' : 'err'}`;
      msg.textContent = ok ? 'Pronto! Sua inscrição foi confirmada. Até sexta.' : 'Esse e-mail não parece válido. Confere para a gente?';
      input.setAttribute('aria-invalid', !ok);
      if (ok) input.value = '';
    });
  }

  /* =========================================================
     CURSOR DISCRETO
     ========================================================= */
  function initCursor() {
    if (!fine || reduce) return;
    document.documentElement.classList.add('has-cursor');
    const c = $('.cursor'), dot = $('.cursor-dot'), ring = $('.cursor-ring');
    let x = -100, y = -100, rx = x, ry = y;
    addEventListener('pointermove', e => {
      x = e.clientX; y = e.clientY;
      dot.style.transform = `translate(${x}px, ${y}px)`;
      c.classList.remove('is-hidden');
    }, { passive: true });
    (function loop() {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      requestAnimationFrame(loop);
    })();
    document.addEventListener('pointerover', e => {
      const t = e.target;
      c.classList.toggle('is-drag', !!t.closest('.posters'));
      c.classList.toggle('is-link', !t.closest('.posters') && !!t.closest('a, button, input, label'));
    });
    document.addEventListener('mouseleave', () => c.classList.add('is-hidden'));
  }

  /* =========================================================
     ANIMAÇÕES (GSAP + ScrollTrigger)
     ========================================================= */
  function onView(els, play, margin = '0px 0px -10% 0px') {
    const io = new IntersectionObserver(entries => {
      const vis = entries.filter(e => e.isIntersecting).map(e => e.target);
      if (!vis.length) return;
      vis.forEach(el => io.unobserve(el));
      play(vis);
    }, { rootMargin: margin });
    els.forEach(el => io.observe(el));
  }

  function initMotion() {
    if (!G || reduce) {
      $$('.sec-rule').forEach(r => r.style.setProperty('--p', 1));
      return;
    }

    // hero: entrada
    G.from('.hero-title .ln > *', { yPercent: 110, skewX: -8, duration: 1.2, ease: 'expo.out', stagger: 0.1, delay: 0.15 });
    G.from(['.eyebrow', '.hero-sub', '.hero-cta'], { y: 24, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.1, delay: 0.5 });

    // títulos: revelação por máscara
    $$('.sec-title .mask').forEach(m => {
      m.innerHTML = `<span>${m.innerHTML}</span>`;
      const inner = m.firstElementChild;
      G.set(inner, { yPercent: 105 });
      onView([m], () => G.to(inner, { yPercent: 0, duration: 1.1, ease: 'expo.out' }));
    });
    G.set('.sec-kicker', { autoAlpha: 0, x: -16 });
    onView($$('.sec-kicker'), v => G.to(v, { autoAlpha: 1, x: 0, duration: 0.8, ease: 'expo.out' }));

    // cards sobem em cascata
    const reveals = $$('.reveal');
    G.set(reveals, { y: 56, autoAlpha: 0 });
    onView(reveals, v => G.to(v, { y: 0, autoAlpha: 1, duration: 1, ease: 'expo.out', stagger: 0.09, overwrite: true }));

    // pôsteres entram deslizando
    const posters = $$('.poster');
    G.set(posters, { x: 120, autoAlpha: 0, rotate: 2 });
    onView(posters, v => G.to(v, { x: 0, autoAlpha: 1, rotate: 0, duration: 1.1, ease: 'expo.out', stagger: 0.07 }), '0px');

    if (!ST) return;

    // linhas vermelhas "de velocidade" crescendo no scroll
    $$('.sec-rule').forEach(r => {
      ST.create({ trigger: r, start: 'top 95%', end: 'top 45%', scrub: 0.6, onUpdate: s => r.style.setProperty('--p', s.progress.toFixed(3)) });
    });
    const rail = $('.tl-rail');
    ST.create({ trigger: '.timeline', start: 'top 70%', end: 'bottom 60%', scrub: 0.4, onUpdate: s => rail.style.setProperty('--p', s.progress.toFixed(3)) });

    // parallax: newsletter (fundo de pista) e hero
    G.to('.nl-bg', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.newsletter', start: 'top bottom', end: 'bottom top', scrub: true } });
    G.to('.hero-in', { y: -80, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    G.to('.hero-fallback img', { yPercent: 10, scale: 1.08, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    // memórias: década desliza em sentido oposto
    $$('.mem-decade').forEach(d => {
      G.fromTo(d, { y: 40 }, { y: -40, ease: 'none', scrollTrigger: { trigger: d.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  }

  /* ---------- Boot ---------- */
  renderAll();
  initScroll();
  initHeader();
  initFilters();
  initDrag($('.posters'), $('.ic-prev'), $('.ic-next'));
  initNewsletter();
  initCursor();
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  fontsReady.then(() => { initMotion(); if (ST) ST.refresh(); });
  addEventListener('load', () => ST && ST.refresh());
})();
