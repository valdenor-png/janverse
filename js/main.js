/* =========================================================
   JANVERSE — script compartilhado por todas as páginas.
   Cada bloco verifica se o elemento existe na página antes de agir,
   então o mesmo arquivo serve para Início, Games, Cinema, etc.
   Os dados (notícias, agenda, fontes) ficam em js/dados.js.
   ========================================================= */

/* ---------- HELPERS ---------- */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MES = { jan: '01', fev: '02', mar: '03', abr: '04', mai: '05', jun: '06', jul: '07', ago: '08', set: '09', out: '10', nov: '11', dez: '12' };
const iso = d => { const [a, m, y] = d.split(' '); return `${y}-${MES[m]}-${a.padStart(2, '0')}`; };
const time = n => `<time class="date" datetime="${iso(n.date)}"><svg class="i" style="width:12px;height:12px"><use href="#i-clock"/></svg>${n.date}</time>`;
const tag = n => `<span class="tag" data-cat="${n.cat}">${n.cat}</span>`;
const link = n => `href="${n.src[1]}" target="_blank" rel="noopener"`;
// srcset: o navegador escolhe o tamanho certo da imagem para cada tela
const img = (src, alt, eager, sizes = '(min-width: 860px) 370px, 92vw') => {
  const id = (src.match(/photo-([\w-]+)/) || [])[1];
  const set = id ? `srcset="${[400, 800, 1400].map(w => `${U(id, w)} ${w}w`).join(', ')}" sizes="${sizes}"` : '';
  return `<img src="${src}" ${set} alt="${alt}" width="800" height="500" loading="${eager ? 'eager' : 'lazy'}" ${eager ? 'fetchpriority="high"' : ''} decoding="async">`;
};

// imagem que falhar é trocada por outra: nunca fica bloco vazio
document.addEventListener('error', e => {
  const el = e.target;
  if (el.tagName !== 'IMG' || el.dataset.fb) return;
  el.dataset.fb = 1;
  el.src = `https://picsum.photos/seed/jv${(el.src.match(/photo-([\w-]+)/) || [])[1] || 'x'}/1200/750`;
}, true);

/* ---------- HERO EM MOSAICO (Início) ---------- */
const mosaic = $('.mosaic');
if (mosaic) mosaic.innerHTML = HERO.map((n, i) => `
  <a class="tile ${i === 0 ? 'tile-big' : ''} reveal" ${link(n)} data-cat="${n.cat}" data-tilt style="--d:${i * .1}s">
    ${img(i === 0 ? n.big : n.img, `Imagem ilustrativa: ${n.title}`, true, i === 0 ? '(min-width: 860px) 760px, 92vw' : '(min-width: 860px) 380px, 92vw')}
    <span class="tile-glare"></span>
    <span class="tile-num"><b>0${i + 1}</b> / 03</span>
    ${i === 0 ? `<span class="cube-wrap" aria-hidden="true"><span class="cube">
        <span><svg><use href="#c-pad"/></svg></span><span><svg><use href="#c-clap"/></svg></span>
        <span><svg><use href="#c-pop"/></svg></span><span><svg><use href="#c-play"/></svg></span><span></span><span></span>
      </span></span><span class="cube-caption" aria-hidden="true">Games × Cinema</span>` : ''}
    <span class="tile-body">
      <span class="tile-meta">${tag(n)}${time(n)}</span>
      ${i === 0 ? `<h2>${n.title}</h2><p class="lead">${n.sum}</p>` : `<h3>${n.title}</h3>`}
    </span>
  </a>`).join('');

/* ---------- LISTAS DE NOTÍCIAS (Início e páginas de categoria) ----------
   data-list="games|cinema|tec" escolhe a lista;
   data-limit="3" mostra só as primeiras (usado na página inicial). */
const VISIBLE = 6;
const card = (n, i, hide) => `
  <article class="card reveal" data-cat="${n.cat}" data-n="${String(i + 1).padStart(2, '0')}" data-tilt style="--d:${(i % 3) * .1}s"${hide ? ' hidden' : ''}>
    <a class="card-img" ${link(n)} tabindex="-1" aria-hidden="true">${img(n.img, `Imagem ilustrativa: ${n.title}`)}${tag(n)}</a>
    ${time(n)}
    <h3><a ${link(n)}>${n.title}</a></h3>
    <p class="sum">${n.sum}</p>
    <p class="src">Por ${n.author} · Fonte: <a ${link(n)}>${n.src[0]}</a></p>
  </article>`;
const row = (n, i, hide) => `
  <article class="row reveal" data-cat="${n.cat}" style="--d:${(i % 2) * .1}s"${hide ? ' hidden' : ''}>
    <a class="row-img" ${link(n)} tabindex="-1" aria-hidden="true">${img(n.img, `Imagem ilustrativa: ${n.title}`, false, '120px')}</a>
    <div>
      <h3><a ${link(n)}>${n.title}</a></h3>
      <p class="sum">${n.sum}</p>
      <p class="byline"><b>${n.author}</b> | ${n.date} | Fonte: <a class="src-link" ${link(n)}>${n.src[0]}</a></p>
    </div>
  </article>`;

const CAT = { games: 'Games', cinema: 'Cinema', tec: 'Tecnologia' };
$$('[data-list]').forEach(list => {
  const key = list.dataset.list, limit = +list.dataset.limit || 0;
  // na página da categoria entram também as notícias que estão no destaque da capa
  const items = limit ? LISTS[key] : [...LISTS[key], ...NEWS.filter(n => n.cat === CAT[key] && !LISTS[key].includes(n))];
  const tpl = list.dataset.list === 'tec' ? row : card;
  const shown = limit ? items.slice(0, limit) : items;
  list.innerHTML = shown.map((n, i) => tpl(n, i, !limit && i >= VISIBLE)).join('');

  // Botão "Ver mais": abre as notícias escondidas
  if (limit || items.length <= VISIBLE) return;
  const btn = document.createElement('button');
  btn.className = 'more-btn';
  btn.type = 'button';
  btn.innerHTML = `Ver mais ${items.length - VISIBLE} notícias <svg><use href="#i-arrow"/></svg>`;
  list.after(btn);
  btn.addEventListener('click', () => {
    $$('[hidden]', list).forEach(el => { el.hidden = false; el.classList.add('is-in'); });
    btn.remove();
  });
});

// contadores no topo das páginas de categoria
$$('[data-total]').forEach(el => { el.textContent = NEWS.filter(n => n.cat === el.dataset.total).length; });

/* ---------- AGENDA DE LANÇAMENTOS ---------- */
const DIA = 864e5;
const hoje0 = new Date(); hoje0.setHours(0, 0, 0, 0);
const faltaDias = a => Math.round((new Date(a.date + 'T00:00:00') - hoje0) / DIA);

const agendaEl = $('.agenda');
if (agendaEl) {
  const fmtDia = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short' });
  const fmtSem = new Intl.DateTimeFormat('pt-BR', { weekday: 'short' });
  const limit = +agendaEl.dataset.limit || 0;
  // na página inicial: os próximos lançamentos (ou os últimos, se todos já passaram)
  let lista = AGENDA.map((a, i) => ({ ...a, i }));
  if (limit) {
    const futuros = lista.filter(a => faltaDias(a) >= 0);
    lista = futuros.length ? futuros.slice(0, limit) : lista.slice(-limit);
  }
  agendaEl.innerHTML = lista.map((a, k) => {
    const d = new Date(a.date + 'T00:00:00');
    const falta = faltaDias(a);
    const quando = falta < 0 ? 'Já disponível' : falta === 0 ? 'Hoje' : falta === 1 ? 'Amanhã' : `Faltam ${falta} dias`;
    const [dia, mes] = fmtDia.format(d).replace('.', '').split(' de ');
    return `
    <li class="ag reveal${falta < 0 ? ' is-past' : ''}" data-cat="${a.cat}" style="--d:${(k % 4) * .06}s">
      <time class="ag-date" datetime="${a.date}"><b>${dia}</b>${mes}<small>${fmtSem.format(d).replace('.', '')}</small></time>
      <div class="ag-body">
        <span class="tag" data-cat="${a.cat}">${a.cat}</span>
        <h3><a href="${SRC[a.src][1]}" target="_blank" rel="noopener">${a.title}</a></h3>
        <p>${a.note} · <span class="ag-left">${quando}</span></p>
      </div>
      ${falta >= 0 ? `<button class="ag-ics" data-ics="${a.i}" aria-label="Adicionar ${a.title} ao calendário"><svg><use href="#i-cal"/></svg></button>` : ''}
    </li>`;
  }).join('');

  agendaEl.addEventListener('click', e => {
    const b = e.target.closest('[data-ics]');
    if (!b) return;
    const a = AGENDA[b.dataset.ics];
    ics(a.title, a.date, SRC[a.src][1]);
    b.classList.add('is-done');
  });
}

// Filtro da agenda: categoria (chips) + esconder o que já saiu
const agFilter = $('#agenda-filtro');
if (agFilter && agendaEl) {
  const chips = $$('.chip', agFilter), past = $('#ocultar-passados'), empty = $('#agenda-vazia');
  let cat = 'todos';
  const apply = () => {
    let visiveis = 0;
    $$('.ag', agendaEl).forEach(li => {
      const show = (cat === 'todos' || li.dataset.cat === cat) && !(past.checked && li.classList.contains('is-past'));
      li.hidden = !show;
      if (show) visiveis++;
    });
    empty.hidden = visiveis > 0;
  };
  chips.forEach(c => c.addEventListener('click', () => {
    cat = c.dataset.filter;
    chips.forEach(x => x.setAttribute('aria-pressed', x === c));
    apply();
  }));
  past.addEventListener('change', apply);
}

/* ---------- LEMBRETE: gera um evento .ics que abre no calendário do aparelho ---------- */
function ics(title, date, url) {
  const d = date.replace(/-/g, '');
  const next = new Date(new Date(date + 'T00:00:00Z').getTime() + DIA).toISOString().slice(0, 10).replace(/-/g, '');
  const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//JANVERSE//Agenda//PT', 'BEGIN:VEVENT',
    `UID:${d}-${title.replace(/\W+/g, '').toLowerCase()}@janverse`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`,
    `DTSTART;VALUE=DATE:${d}`, `DTEND;VALUE=DATE:${next}`, `SUMMARY:${title} (JANVERSE)`, `URL:${url}`,
    'BEGIN:VALARM', 'TRIGGER:-PT12H', 'ACTION:DISPLAY', `DESCRIPTION:${title}`, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar' }));
  a.download = `${title.replace(/[^\w]+/g, '-').toLowerCase()}.ics`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/* ---------- FAIXA DE DESTAQUES (Início) ---------- */
const duo = $('.duo');
if (duo) duo.innerHTML = DUO.map((n, i) => `
  <a class="tile reveal" ${link(n)} data-cat="${n.cat}" data-tilt style="--d:${i * .12}s">
    ${img(n.big, `Imagem ilustrativa: ${n.title}`, false, '(min-width: 640px) 570px, 92vw')}
    <span class="tile-glare"></span>
    <span class="tile-body"><span class="tile-meta">${tag(n)}${time(n)}</span><h3>${n.title}</h3></span>
  </a>`).join('');

/* ---------- RODAPÉ: posts recentes + contagem por categoria ---------- */
const recentEl = $('.f-recent');
if (recentEl) {
  const recent = [...NEWS].sort((a, b) => iso(b.date).localeCompare(iso(a.date))).slice(0, 3);
  recentEl.innerHTML = recent.map(n => `
    <a class="f-post" ${link(n)}>${img(n.img, '', false, '70px')}<span><strong>${n.title}</strong>${time(n)}</span></a>`).join('');
}
$$('[data-count]').forEach(s => { s.textContent = NEWS.filter(n => n.cat === s.dataset.count).length; });

/* ---------- REDAÇÃO (Quem somos): autores e quantas matérias assinam ---------- */
const autores = {};
NEWS.forEach(n => { const a = (autores[n.author] ||= { cats: new Set(), n: 0 }); a.cats.add(n.cat); a.n++; });
const teamEl = $('.team');
if (teamEl) teamEl.innerHTML = Object.entries(autores).sort((a, b) => b[1].n - a[1].n).map(([nome, a]) =>
  `<li><span class="team-av" aria-hidden="true">${nome.split(' ').map(p => p[0]).join('')}</span><span><b>${nome}</b>${[...a.cats].join(' · ')} · ${a.n} matérias</span></li>`).join('');

/* ---------- NÚMEROS ANIMADOS (Quem somos): contam de 0 até o valor ---------- */
const STATS = {
  news: NEWS.length,
  autores: Object.keys(autores).length,
  fontes: new Set(Object.values(SRC).map(s => s[0])).size,
  agenda: AGENDA.length,
};
$$('[data-stat]').forEach(el => {
  const alvo = STATS[el.dataset.stat];
  if (reduce || !('IntersectionObserver' in window)) { el.textContent = alvo; return; }
  el.textContent = '0';
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    const t0 = performance.now(), dur = 1200;
    const step = t => {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(alvo * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
  io.observe(el);
});

/* ---------- DATA DE HOJE NO MENU ---------- */
const todayEl = $('#today');
if (todayEl) todayEl.textContent = new Intl.DateTimeFormat('pt-BR', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).format(new Date()).replace(/\./g, '');

/* ---------- TICKER (manchetes que trocam sozinhas) ---------- */
(() => {
  const box = $('.ticker');
  if (!box) return;
  box.innerHTML = TICKER.map(n => `<a ${link(n)}><time datetime="${iso(n.date)}">${n.date}</time><span>${n.title}</span></a>`).join('');
  const items = $$('a', box);
  let i = 0, timer;
  const show = k => {
    items[i].classList.remove('is-on'); items[i].classList.add('is-out');
    const old = items[i]; setTimeout(() => old.classList.remove('is-out'), 500);
    i = (k + items.length) % items.length;
    items[i].classList.add('is-on');
  };
  items[0].classList.add('is-on');
  const play = () => { clearInterval(timer); timer = setInterval(() => { if (!document.hidden) show(i + 1); }, 4500); };
  $('.t-next').addEventListener('click', () => { show(i + 1); play(); });
  $('.t-prev').addEventListener('click', () => { show(i - 1); play(); });
  box.addEventListener('mouseenter', () => clearInterval(timer));
  box.addEventListener('mouseleave', play);
  play();
})();

/* ---------- BUSCA (procura em todas as notícias, de qualquer página) ---------- */
(() => {
  const input = $('#q'), out = $('.search-results');
  if (!input) return;
  const norm = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const idx = NEWS.map(n => norm([n.title, n.sum, n.cat, n.author, n.src[0]].join(' ')));
  input.addEventListener('input', () => {
    const q = norm(input.value.trim());
    if (q.length < 2) { out.hidden = true; return; }
    const words = q.split(/\s+/);
    const hits = NEWS.filter((n, i) => words.every(w => idx[i].includes(w))).slice(0, 6);
    out.innerHTML = hits.length
      ? hits.map(n => `<a ${link(n)}><span>${tag(n)}</span><strong>${n.title}</strong></a>`).join('')
      : '<p>Nenhuma notícia encontrada.</p>';
    out.hidden = false;
  });
  document.addEventListener('click', e => { if (!e.target.closest('.search')) out.hidden = true; });
  input.addEventListener('keydown', e => {
    if (e.key === 'Escape') { out.hidden = true; input.blur(); }
    const a = !out.hidden && $('a', out);
    if (a && e.key === 'ArrowDown') { e.preventDefault(); a.focus(); }
    if (a && e.key === 'Enter') { e.preventDefault(); a.click(); }
  });
  out.addEventListener('keydown', e => {
    const a = e.target.closest('a'); if (!a) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); (a.nextElementSibling || a).focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); (a.previousElementSibling || input).focus(); }
    if (e.key === 'Escape') { out.hidden = true; input.focus(); }
  });
})();

/* ---------- MENU: fixo no topo, hambúrguer no celular, botão voltar ao topo ---------- */
(() => {
  const menu = $('.menu');
  const burger = $('.burger'), mob = $('#mobile-nav');
  const setOpen = open => {
    document.body.classList.toggle('menu-open', open);
    document.body.classList.toggle('lock', open);
    burger.setAttribute('aria-expanded', open);
    mob.setAttribute('aria-hidden', !open);
  };
  burger.addEventListener('click', () => setOpen(true));
  $('.mobile-close').addEventListener('click', () => setOpen(false));
  $$('a', mob).forEach(a => a.addEventListener('click', () => setOpen(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });

  const toTop = $('.to-top');
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    menu.classList.toggle('is-stuck', scrollY > 240);
    toTop.classList.toggle('is-on', scrollY > 700);
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
})();

// cubo 3D só gira quando está visível
(() => {
  const cube = $('.cube');
  if (!cube) return;
  new IntersectionObserver(([e]) => cube.classList.toggle('is-paused', !e.isIntersecting)).observe(cube);
})();

/* ---------- CONTAGEM REGRESSIVA — GTA 6 (19/11/2026, 00:00 de Brasília) ---------- */
(() => {
  const box = $('.countdown');
  if (!box) return;
  const target = new Date('2026-11-19T00:00:00-03:00').getTime();
  const promo = box.closest('.promo-box');
  // depois da data, o banner deixa de ser contagem e vira "já disponível"
  if (Date.now() >= target) {
    $('.promo-kicker', promo).textContent = 'Já disponível';
    $('#t-promo').textContent = 'GTA 6 já está nas lojas';
    $('.promo-text', promo).textContent = 'Grand Theft Auto VI chegou em 19 de novembro de 2026 para PS5 e Xbox Series X|S. Veja as próximas estreias de games e cinema na nossa agenda.';
    $('#remind').hidden = true;
    box.innerHTML = '<div><b>19</b><small>nov</small></div><div><b>26</b><small>2026</small></div>';
    box.setAttribute('aria-label', 'Lançado em 19 de novembro de 2026');
    return;
  }
  const out = { d: $('[data-cd="d"]'), h: $('[data-cd="h"]'), m: $('[data-cd="m"]'), s: $('[data-cd="s"]') };
  const pad = v => String(v).padStart(2, '0');
  const tick = () => {
    let t = Math.max(0, target - Date.now()) / 1000;
    out.d.textContent = pad(Math.floor(t / 86400)); t %= 86400;
    out.h.textContent = pad(Math.floor(t / 3600)); t %= 3600;
    out.m.textContent = pad(Math.floor(t / 60));
    out.s.textContent = pad(Math.floor(t % 60));
  };
  tick();
  let iv = 0;
  new IntersectionObserver(([e]) => { clearInterval(iv); if (e.isIntersecting) { tick(); iv = setInterval(tick, 1000); } }).observe(box);
  $('#remind').addEventListener('click', () => {
    ics('Grand Theft Auto VI', '2026-11-19', SRC.gta[1]);
    $('.promo-msg').textContent = 'Pronto! Abra o arquivo baixado para salvar o lembrete no seu calendário.';
  });
})();

/* ---------- FORMULÁRIO DE CONTATO (validação em JavaScript) ---------- */
(() => {
  const form = $('#form-contato');
  if (!form) return;
  const ok = $('.form-ok', form);
  const msg = $('#f-mensagem'), cont = $('#f-contador');
  const MAX = +msg.getAttribute('maxlength');

  // contador de caracteres da mensagem
  const conta = () => { cont.textContent = `${msg.value.length}/${MAX}`; };
  msg.addEventListener('input', conta);
  conta();

  // regras de cada campo: devolvem a mensagem de erro, ou '' se estiver certo
  const regras = {
    nome: v => v.trim().length < 3 ? 'Digite seu nome (pelo menos 3 letras).' : '',
    email: v => !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? 'Digite um e-mail válido, como nome@exemplo.com.' : '',
    assunto: v => !v ? 'Escolha um assunto.' : '',
    mensagem: v => v.trim().length < 15 ? 'Escreva uma mensagem com pelo menos 15 caracteres.' : '',
    aceite: (v, el) => !el.checked ? 'Marque esta opção para enviar.' : '',
  };
  const valida = el => {
    const erro = regras[el.name](el.value, el);
    const campo = el.closest('.field, .check-wrap');
    campo.classList.toggle('is-error', !!erro);
    $('.field-msg', campo).textContent = erro;
    el.setAttribute('aria-invalid', !!erro);
    return !erro;
  };
  const campos = Object.keys(regras).map(n => form.elements[n]);
  // valida ao sair do campo e, depois do primeiro erro, enquanto digita
  campos.forEach(el => {
    el.addEventListener('blur', () => valida(el));
    el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') valida(el); });
    el.addEventListener('change', () => valida(el));
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    ok.hidden = true;
    const erros = campos.filter(el => !valida(el));
    if (erros.length) { erros[0].focus(); return; }
    // site estático: não há servidor, então a mensagem é confirmada só na tela
    const nome = form.elements.nome.value.trim().split(' ')[0];
    ok.textContent = `Obrigado, ${nome}! Recebemos sua mensagem e responderemos no e-mail informado em até 2 dias úteis.`;
    ok.hidden = false;
    form.reset();
    conta();
    campos.forEach(el => el.removeAttribute('aria-invalid'));
  });
})();

/* ---------- SUMÁRIO DA DOCUMENTAÇÃO: destaca a seção que está na tela ---------- */
(() => {
  const toc = $$('.toc a');
  if (!toc.length) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) toc.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-30% 0px -60% 0px' });
  $$('.doc-sec').forEach(s => io.observe(s));
})();

/* ---------- ANIMAÇÃO DE ENTRADA (fade + subida, em sequência) ---------- */
(() => {
  const els = $$('.reveal');
  if (reduce || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('is-in')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  els.forEach(e => io.observe(e));
})();

/* ---------- TILT 3D NOS CARDS + reflexo seguindo o mouse ---------- */
(() => {
  if (reduce || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  $$('[data-tilt]').forEach(el => {
    const max = el.classList.contains('tile-big') ? 4 : 7;
    let r = null, raf = 0, ex = 0, ey = 0;
    const apply = () => {
      raf = 0;
      const x = (ex - r.left) / r.width, y = (ey - r.top) / r.height;
      el.style.transform = `perspective(900px) rotateY(${(x - .5) * max}deg) rotateX(${(.5 - y) * max}deg)`;
      el.style.setProperty('--gx', `${x * 100}%`);
      el.style.setProperty('--gy', `${y * 100}%`);
    };
    el.addEventListener('pointerenter', () => { r = el.getBoundingClientRect(); el.style.transition = 'transform .12s linear'; });
    el.addEventListener('pointermove', e => {
      if (!r) r = el.getBoundingClientRect();
      ex = e.clientX; ey = e.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    });
    el.addEventListener('pointerleave', () => { cancelAnimationFrame(raf); raf = 0; r = null; el.style.transition = ''; el.style.transform = ''; });
  });
})();
