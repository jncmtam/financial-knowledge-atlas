/* Financial Knowledge Atlas — khởi động, điều hướng, tìm kiếm toàn cục, giao diện sáng/tối */
(function () {
  'use strict';
  const A = window.Atlas, V = A.views, h = A.esc, $ = A.$, $$ = A.$$;
  A.build();

  // ---------- giao diện sáng / tối ----------
  function applyTheme(t) { document.documentElement.setAttribute('data-theme', t); const b = $('#theme-btn'); if (b) b.textContent = t === 'dark' ? '☀︎' : '☾'; }
  const mql = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  applyTheme(A.store.setting('theme') || (mql && mql.matches ? 'dark' : 'light'));
  if (mql && mql.addEventListener) mql.addEventListener('change', (e) => { if (!A.store.setting('theme')) applyTheme(e.matches ? 'dark' : 'light'); });
  $('#theme-btn').onclick = () => { const t = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'; A.store.setting('theme', t); applyTheme(t); };

  // ---------- tiến độ ở thanh bên ----------
  A.refreshSide = function () {
    const ids = A.data.concepts.map((c) => c.id);
    const ok = ids.filter((id) => A.store.status(id) === 'understood').length;
    $('#side-progress').innerHTML = `<b>Tiến độ</b> · ${ok}/${ids.length} khái niệm đã hiểu${A.ui.bar(ids)}<a href="#/notes" class="small">Sổ tay & tiến độ →</a>`;
  };

  // ---------- điều hướng ----------
  const ROUTES = { map: V.map, library: V.library, domain: V.domain, concept: V.concept, vocab: V.vocab, world: V.world, cases: V.cases, case: V.case, lab: V.lab, cfa: V.cfa, notes: V.notes, about: V.about, search: V.search };
  const NAV = { map: 'map', library: 'library', domain: 'library', concept: 'library', vocab: 'vocab', world: 'world', cases: 'cases', case: 'cases', lab: 'lab', cfa: 'cfa', notes: 'notes', about: 'about' };
  function parse() {
    const raw = location.hash.replace(/^#\/?/, '');
    const qi = raw.indexOf('?'), path = qi >= 0 ? raw.slice(0, qi) : raw, qs = qi >= 0 ? raw.slice(qi + 1) : '';
    const parts = path.split('/').filter(Boolean).map(decodeURIComponent);
    const q = {}; new URLSearchParams(qs).forEach((val, key) => { q[key] = val; });
    return { name: parts[0] || 'map', arg: parts[1], q };
  }
  function route() {
    const r = parse(), fn = ROUTES[r.name] || V.notfound, view = $('#view');
    view.className = ''; view.innerHTML = '';
    A.currentGraph = null;
    document.title = 'Financial Knowledge Atlas';
    try { fn(view, r); } catch (e) { console.error(e); view.innerHTML = `<div class="page narrow"><h1>Có lỗi khi hiển thị trang</h1><pre class="formula" style="white-space:pre-wrap">${h(e.stack || e.message)}</pre></div>`; }
    if (r.name !== 'map') window.scrollTo(0, 0);
    $$('#nav a').forEach((a) => a.classList.toggle('active', a.dataset.r === NAV[r.name]));
    document.body.classList.remove('nav-open');
    A.refreshSide();
  }
  window.addEventListener('hashchange', route);

  // ---------- tìm kiếm toàn cục ----------
  const q = $('#gq'), drop = $('#gdrop');
  let kb = -1;
  function renderDrop() {
    const res = A.search(q.value, 10);
    kb = -1;
    drop.innerHTML = res.map((x) => `<a href="${x.href}"><span class="k">${A.KIND[x.kind]}</span><span>${h(x.title)}</span><span class="s">${h(x.sub)}</span></a>`).join('') + (q.value ? `<a href="#/search?q=${encodeURIComponent(q.value)}"><span class="k">Tất cả</span><span>Xem mọi kết quả cho “${h(q.value)}”</span></a>` : '');
    drop.classList.toggle('open', !!q.value);
  }
  q.addEventListener('input', renderDrop);
  q.addEventListener('focus', () => { if (q.value) renderDrop(); });
  q.addEventListener('keydown', (e) => {
    const items = $$('a', drop);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); kb = Math.max(0, Math.min(items.length - 1, kb + (e.key === 'ArrowDown' ? 1 : -1))); items.forEach((a, i) => a.classList.toggle('kb', i === kb)); }
    else if (e.key === 'Enter') {
      e.preventDefault(); if (!q.value.trim()) return;
      location.hash = kb >= 0 && items[kb] ? items[kb].getAttribute('href') : '#/search?q=' + encodeURIComponent(q.value);
      close();
    }
    else if (e.key === 'Escape') { close(); q.blur(); }
  });
  function close() { drop.classList.remove('open'); q.value = ''; }
  drop.addEventListener('click', () => setTimeout(close, 0));
  document.addEventListener('click', (e) => { if (!e.target.closest('#topbar .search-box')) drop.classList.remove('open'); });
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); }
  });
  $('#menu-btn').onclick = () => document.body.classList.toggle('nav-open');
  document.addEventListener('click', (e) => { if (document.body.classList.contains('nav-open') && !e.target.closest('#sidebar') && !e.target.closest('#menu-btn')) document.body.classList.remove('nav-open'); });

  route();
})();
