/* Financial Knowledge Atlas — các màn hình */
(function () {
  'use strict';
  const A = window.Atlas, h = A.esc, md = A.md, inl = A.inline;
  const V = (A.views = {});
  const sourceList = (sources) => (sources || []).length
    ? '<ul class="sources">' + sources.map((s) => '<li>' + A.source(s) + '</li>').join('') + '</ul>'
    : '';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const CAUSAL = { causal: 1, conditional: 1 };
  const EFFECT = { '+': 'Cùng chiều: A tăng → B tăng', '-': 'Ngược chiều: A tăng → B giảm', '±': 'Chiều tác động phụ thuộc bối cảnh' };

  // ---------------- trợ giúp hiển thị ----------------
  const ui = (A.ui = {
    domChip(id) { const d = A.idx.domain[id]; return d ? `<span class="chip dom dom-${id}"><i></i><span>${id} · ${h(d.short)}</span></span>` : ''; },
    lvl(l) { const L = A.idx.level[l]; return `<span class="lvl" title="Cấp độ"><b>${'●'.repeat(l)}${'○'.repeat(3 - l)}</b> ${h(L ? L.label : '')}</span>`; },
    st(id) { const s = A.store.status(id); return `<span class="st st-${s}">${A.statusLabel(s)}</span>`; },
    cLink(id) { const c = A.idx.concept[id]; return c ? `<a class="clink" href="#/concept/${id}"><i class="dot ${c.domain}"></i>${h(c.vi)}</a>` : h(id); },
    cat(id) { const c = A.idx.category[id]; return c ? `<span class="tag" title="Nhóm thuật ngữ">${c.id}. ${h(c.name)}</span>` : ''; },
    cfa(code) { const a = A.cfaArea(code); return a ? `<span class="tag cfa" title="${h(a.name)}">CFA ${h(a.level)} · ${h(a.short || a.name)}</span>` : ''; },
    rtype(t) { const r = A.idx.relType[t]; return `<span class="rtype rt-${t}">${h(r ? r.label : t)}</span>`; },
    bar(ids) {
      const n = ids.length || 1; let ok = 0, le = 0, rv = 0;
      ids.forEach((id) => { const s = A.store.status(id); if (s === 'understood') ok++; else if (s === 'learning') le++; else if (s === 'review') rv++; });
      return `<div class="bar" title="${ok} đã hiểu · ${le} đang học · ${rv} cần ôn / ${ids.length}"><span class="b-ok" style="width:${ok / n * 100}%"></span><span class="b-learn" style="width:${le / n * 100}%"></span><span class="b-rev" style="width:${rv / n * 100}%"></span></div>`;
    },
    toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2200); },
    copy(text) {
      const done = () => ui.toast('Đã sao chép vào bộ nhớ tạm');
      const fallback = () => { const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) { ui.toast('Không sao chép được — hãy chọn và sao chép thủ công'); } ta.remove(); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
    },
    download(name, text) { const b = new Blob([text], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); },
    head(eyebrow, title, lead) { return `<header class="page-head"><div class="eyebrow">${eyebrow}</div><h1>${title}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}</header>`; },
    figures(list) {
      if (!list || !list.length) return '';
      return `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Chỉ tiêu</th><th>Giá trị</th><th>Thời điểm</th><th>Nguồn</th></tr></thead><tbody>${list.map((f) => `<tr><td>${inl(f.label)}</td><td><b>${inl(f.value)}</b></td><td>${inl(f.period || '')}</td><td class="small">${A.source(f.source)}</td></tr>`).join('')}</tbody></table></div>`;
    }
  });
  A.$ = $; A.$$ = $$;
  const conceptsOfDomain = (d) => A.data.concepts.filter((c) => c.domain === d);
  const casesFor = (id) => A.data.cases.filter((x) => (x.concepts || []).indexOf(id) >= 0);
  const scenariosFor = (id) => A.data.scenarios.filter((x) => (x.concepts || []).indexOf(id) >= 0);
  const otherEnd = (r, id) => (r.f === id ? r.t : r.f);

  // ================= 01. BẢN ĐỒ TRI THỨC =================
  V.map = function (v, r) {
    v.classList.add('full');
    const D = A.data;
    const chainOpts = D.chains.map((c) => `<option value="${c.id}">${h(c.title)}</option>`).join('');
    v.innerHTML = `
    <div class="map-wrap">
      <div class="map-stage">
        <div class="map-toolbar">
          <div class="tb-group map-search"><span class="muted small" style="padding-left:6px">⌕</span><input id="map-q" placeholder="Tìm trên bản đồ…" autocomplete="off" aria-label="Tìm khái niệm trên bản đồ"><div class="search-drop" id="map-drop"></div></div>
          <div class="tb-group"><select id="map-chain" aria-label="Lộ trình nhân quả"><option value="">▶ Lộ trình nhân quả…</option>${chainOpts}</select></div>
          <div class="tb-group"><button class="btn sm ghost" id="map-path">Tìm đường</button></div>
          <div class="tb-group"><button class="btn sm ghost" id="map-collapse">Thu gọn</button><button class="btn sm ghost" id="map-expand">Mở tất cả</button></div>
          <div class="tb-group map-filter-toggle"><button class="btn sm ghost" id="map-filters" aria-controls="map-legend" aria-expanded="false">Bộ lọc</button></div>
        </div>
        <div class="map-legend" id="map-legend"></div>
        <div class="zoom-ctl">
          <button class="btn icon" id="z-in" title="Phóng to">+</button>
          <button class="btn icon" id="z-out" title="Thu nhỏ">−</button>
          <button class="btn icon" id="z-fit" title="Vừa khung">⤢</button>
          <button class="btn icon" id="z-re" title="Sắp xếp lại bố cục">↻</button>
        </div>
        <div class="map-host"></div>
      </div>
      <aside class="map-panel" id="map-panel" aria-live="polite"></aside>
    </div>`;
    const panel = $('#map-panel', v);
    const g = new window.AtlasGraph($('.map-host', v), {
      collapsed: window.matchMedia('(max-width: 600px)').matches ? D.domains.map((domain) => domain.id) : [],
      status: (id) => A.store.status(id),
      onSelect: (sel) => { if (!sel) return g.chain ? panelChain() : panelDefault(); if (sel.kind === 'node') panelNode(sel.id); else panelEdge(g.edgeById(sel.id)); },
      onHub: (dom, collapsed) => { legend(); panelDomain(dom, collapsed); },
      onTypesChanged: () => legend()
    });
    A.currentGraph = g;
    let activeChain = null;

    // ---------- chú giải & bộ lọc ----------
    function legend() {
      const L = $('#map-legend', v);
      L.innerHTML =
        `<div class="lg-row"><span class="lg-t">Lĩnh vực</span>${D.domains.map((d) => `<button class="chip dom dom-${d.id} ${g.collapsed.has(d.id) ? 'off' : ''}" data-dom="${d.id}" title="Nhấp để ${g.collapsed.has(d.id) ? 'mở rộng' : 'thu gọn'}"><i></i><span>${d.id} · ${h(d.short)}</span></button>`).join('')}</div>` +
        `<div class="lg-row"><span class="lg-t">Quan hệ</span>${D.relTypes.map((t) => `<button class="chip ${g.types.has(t.id) ? 'on' : 'off'}" data-type="${t.id}" title="${h(t.desc)}"><span class="lg-line lg-${t.id}"></span>${h(t.label)}</button>`).join('')}</div>` +
        `<div class="lg-row"><span class="lg-t">Cấp độ</span>${D.levels.map((l) => `<button class="chip ${g.levels.has(l.id) ? 'on' : 'off'}" data-lvl="${l.id}">${'●'.repeat(l.id)} ${h(l.label)}</button>`).join('')}<span class="lg-t" style="margin-left:8px">Vòng</span><span class="st st-learning">đang học</span><span class="st st-understood">đã hiểu</span><span class="st st-review">cần ôn</span></div>`;
    }
    $('#map-legend', v).addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.dom) { g.toggleCollapse(b.dataset.dom); legend(); return; }
      if (b.dataset.type) { const s = new Set(g.types); s.has(b.dataset.type) ? s.delete(b.dataset.type) : s.add(b.dataset.type); g.setTypes(s); A.store.setting('mapTypes', Array.from(s)); legend(); return; }
      if (b.dataset.lvl) { const s = new Set(g.levels), n = +b.dataset.lvl; s.has(n) ? s.delete(n) : s.add(n); if (!s.size) s.add(n); g.setLevels(s); legend(); }
    });
    const savedTypes = A.store.setting('mapTypes');
    if (Array.isArray(savedTypes)) g.setTypes(savedTypes.filter((type) => A.idx.relType[type]));
    legend();

    // ---------- bảng chi tiết ----------
    function panelDefault() {
      const nRel = A.rels.filter((x) => x.type !== 'prereq').length;
      const cross = A.rels.filter((x) => x.type !== 'prereq' && A.idx.concept[x.f] && A.idx.concept[x.t] && A.idx.concept[x.f].domain !== A.idx.concept[x.t].domain).length;
      panel.innerHTML = `
        <h1>Bản đồ tri thức</h1>
        <p class="muted small">${D.concepts.length} khái niệm cốt lõi · ${nRel} quan hệ có giải thích (trong đó ${cross} quan hệ liên lĩnh vực) · ${D.chains.length} lộ trình nhân quả.</p>
        <div class="sec"><div class="sec-t">Cách dùng</div>
          <ul class="small">
            <li><b>Nhấp một nút</b> để xem tóm tắt, các quan hệ và mở bài học.</li>
            <li><b>Nhấp một cạnh</b> để biết <i>vì sao</i> hai khái niệm liên hệ với nhau.</li>
            <li><b>Nhấp tâm cụm</b> (chữ A–F) để thu gọn / mở rộng một lĩnh vực.</li>
            <li>Cuộn để phóng to, kéo nền để di chuyển, kéo nút để sắp xếp lại.</li>
            <li>Nét liền = nhân quả, nét đứt = có điều kiện, chấm = tương quan. Đừng đọc tương quan như nhân quả.</li>
          </ul></div>
        <div class="sec"><div class="sec-t">Lộ trình nhân quả</div>
          ${D.chains.map((c) => `<button class="rel-item" data-chain="${c.id}"><b>${h(c.title)}</b><span class="rl">${c.steps.length} bước · ${h(c.tagline || '')}</span></button>`).join('')}
        </div>`;
    }
    function relItem(rl, id) {
      const o = otherEnd(rl, id), c = A.idx.concept[o];
      return `<button class="rel-item" data-rel="${rl.id}">${ui.rtype(rl.type)}<b><i class="dot ${c.domain}"></i>${h(c.vi)}</b><span class="rl">${h(rl.label || '')}</span></button>`;
    }
    function panelNode(id) {
      const c = A.idx.concept[id]; if (!c) return;
      const out = A.out[id] || [], inn = A.inn[id] || [];
      const groups = [
        ['Tác động tới', out.filter((x) => CAUSAL[x.type])],
        ['Chịu tác động từ', inn.filter((x) => CAUSAL[x.type])],
        ['Tương quan · phân biệt · liên quan', out.concat(inn).filter((x) => /correlation|contrast|related/.test(x.type))],
        ['Cần học trước', inn.filter((x) => x.type === 'prereq')],
        ['Mở đường cho', out.filter((x) => x.type === 'prereq')]
      ];
      const st = A.store.status(id);
      panel.innerHTML = `
        <div class="row">${ui.domChip(c.domain)} ${ui.lvl(c.level)}</div>
        <h3>${h(c.vi)}</h3><div class="en">${h(c.en)}</div>
        <p>${inl(c.summary)}</p>
        <div class="row"><a class="btn primary sm" href="#/concept/${id}">Mở bài học →</a><button class="btn sm" data-act="out">Hệ quả lan tỏa</button><button class="btn sm" data-act="in">Nguyên nhân gốc</button><button class="btn sm" data-act="from">Tìm đường từ đây</button></div>
        <div class="sec"><div class="sec-t">Trạng thái học</div><div class="status-pick">${A.STATUS.map((s) => `<button class="${s.id} ${s.id === st ? 'on' : ''}" data-st="${s.id}">${s.label}</button>`).join('')}</div></div>
        ${groups.filter((gr) => gr[1].length).map((gr) => `<div class="sec"><div class="sec-t">${gr[0]} (${gr[1].length})</div>${gr[1].map((rl) => relItem(rl, id)).join('')}</div>`).join('')}`;
      panel.querySelector('.status-pick').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; A.store.setC(id, { status: b.dataset.st }); g.applyState(); panelNode(id); A.refreshSide && A.refreshSide(); });
      panel.querySelector('[data-act="out"]').onclick = () => panelSpread(id, 'out');
      panel.querySelector('[data-act="in"]').onclick = () => panelSpread(id, 'in');
      panel.querySelector('[data-act="from"]').onclick = () => panelPathForm(id);
    }
    function relDetail(rl) {
      const tp = A.idx.relType[rl.type] || {};
      const sym = /correlation|contrast|related/.test(rl.type) ? '↔' : '→';
      return `
        <div class="edge-head">${ui.cLink(rl.f)} <span class="arrow">${sym}</span> ${ui.cLink(rl.t)}</div>
        <div class="row">${ui.rtype(rl.type)}${rl.effect ? `<span class="small muted">${h(EFFECT[rl.effect] || '')}</span>` : ''}</div>
        ${rl.label ? `<p style="margin-top:10px"><b>${inl(rl.label)}</b></p>` : ''}
        <div class="sec"><div class="sec-t">Vì sao có quan hệ này?</div>${md(rl.why)}</div>
        ${rl.cond ? `<div class="sec"><div class="sec-t">Điều kiện · khi nào quan hệ yếu đi hoặc đảo chiều</div>${md(rl.cond)}</div>` : ''}
        <div class="type-box"><b>${h(tp.label || '')}:</b> ${h(tp.desc || '')}${tp.caution ? `<br><span class="muted">${h(tp.caution)}</span>` : ''}</div>`;
    }
    function panelEdge(e) {
      if (!e) return panelDefault();
      if (e.agg) {
        const fName = e.f.indexOf('hub:') === 0 ? A.idx.domain[e.f.slice(4)].name : A.idx.concept[e.f].vi;
        const tName = e.t.indexOf('hub:') === 0 ? A.idx.domain[e.t.slice(4)].name : A.idx.concept[e.t].vi;
        panel.innerHTML = `<div class="sec-t">Nhóm quan hệ (cụm đang thu gọn)</div><h3>${h(fName)} → ${h(tName)}</h3>
          <p class="muted small">${e.rels.length} quan hệ loại ${ui.rtype(e.type)}. Mở rộng cụm để xem từng cạnh trên bản đồ.</p>
          ${e.rels.map((rl) => `<details class="rel-item" style="cursor:default"><summary><b>${h(A.idx.concept[rl.f].vi)} → ${h(A.idx.concept[rl.t].vi)}</b><span class="rl">${h(rl.label || '')}</span></summary><div class="small" style="margin-top:6px">${md(rl.why)}</div></details>`).join('')}`;
        return;
      }
      const rl = e.rels[0];
      panel.innerHTML = `<div class="sec-t">Quan hệ</div>${relDetail(rl)}
        <div class="row" style="margin-top:12px"><button class="btn sm" data-go="${rl.f}">← ${h(A.idx.concept[rl.f].short || A.idx.concept[rl.f].vi)}</button><button class="btn sm" data-go="${rl.t}">${h(A.idx.concept[rl.t].short || A.idx.concept[rl.t].vi)} →</button></div>`;
    }
    function panelDomain(dom, collapsed) {
      const d = A.idx.domain[dom], cs = conceptsOfDomain(dom);
      panel.innerHTML = `<div class="row">${ui.domChip(dom)}</div><h3>${h(d.name)}</h3><div class="en">${h(d.en)}</div><p>${inl(d.desc)}</p>
        <p class="muted small">${collapsed ? 'Cụm đang thu gọn: các quan hệ được gộp về tâm cụm (độ dày cạnh = số quan hệ).' : 'Cụm đang mở. Nhấp lại tâm cụm để thu gọn.'}</p>
        <div class="row"><a class="btn primary sm" href="#/domain/${dom}">Lộ trình học lĩnh vực →</a></div>
        <div class="sec"><div class="sec-t">${cs.length} khái niệm</div>${cs.map((c) => `<button class="rel-item" data-go="${c.id}"><b>${h(c.vi)}</b><span class="rl">${h(c.en)}</span></button>`).join('')}</div>`;
    }
    function panelChain() {
      const ch = activeChain; if (!ch) return panelDefault();
      const step = g.chain ? g.chain.step : -1;
      panel.innerHTML = `<div class="sec-t">Lộ trình nhân quả</div><h3>${h(ch.title)}</h3><p class="small">${inl(ch.desc)}</p>
        <ol class="steps">${ch.steps.map((s, i) => `<li data-i="${i}" class="${step === i ? 'active' : ''}"><b>${h(A.idx.concept[s.id].vi)}</b><span>${inl(s.why)}</span></li>`).join('')}</ol>
        ${ch.caveat ? `<div class="type-box"><b>Lưu ý phản biện:</b> ${inl(ch.caveat)}</div>` : ''}
        <div class="row"><button class="btn sm" data-cs="-1">◀ Bước trước</button><button class="btn sm primary" data-cs="1">Bước tiếp ▶</button><button class="btn sm ghost" data-cs="x">Kết thúc</button></div>`;
    }
    function startChain(id) {
      const ch = A.idx.chain[id]; if (!ch) return;
      activeChain = ch; $('#map-chain', v).value = id;
      const ids = ch.steps.map((s) => s.id);
      const relations = ids.slice(1).map((target, i) => (A.out[ids[i]] || []).find((rel) => rel.t === target && rel.type !== 'prereq'));
      g.showChain(ids, 'chain', relations);
      legend(); panelChain();
    }
    function stopChain() { activeChain = null; $('#map-chain', v).value = ''; g.clearChain(); g.select(null, true); panelDefault(); }
    function chainStep(i) {
      if (!activeChain) return;
      const n = activeChain.steps.length; i = Math.max(0, Math.min(n - 1, i));
      g.setChainStep(i); g.centerOn(activeChain.steps[i].id, g.t.k); panelChain();
      const li = panel.querySelector(`.steps li[data-i="${i}"]`); if (li) li.scrollIntoView({ block: 'nearest' });
    }

    // ---------- hệ quả / nguyên nhân lan tỏa ----------
    function spread(id, dir, depth) {
      const seen = { [id]: 1 }, res = []; let frontier = [id];
      for (let d = 1; d <= depth; d++) {
        const next = [];
        frontier.forEach((u) => ((dir === 'out' ? A.out[u] : A.inn[u]) || []).forEach((rl) => {
          if (!CAUSAL[rl.type]) return;
          const w = dir === 'out' ? rl.t : rl.f; if (seen[w]) return;
          seen[w] = 1; next.push(w); res.push({ id: w, d, via: u, r: rl });
        }));
        frontier = next;
      }
      return res;
    }
    function panelSpread(id, dir) {
      const res = spread(id, dir, 3), c = A.idx.concept[id];
      if (activeChain) { activeChain = null; $('#map-chain', v).value = ''; }
      g.setHighlight([id].concat(res.map((x) => x.id)), res.map((x) => x.r.id));
      legend();
      const by = [1, 2, 3].map((d) => res.filter((x) => x.d === d));
      const lab = dir === 'out' ? ['Bậc 1 — hệ quả trực tiếp', 'Bậc 2 — hệ quả gián tiếp', 'Bậc 3 — lan tỏa xa'] : ['Bậc 1 — nguyên nhân trực tiếp', 'Bậc 2 — nguyên nhân sâu hơn', 'Bậc 3 — gốc rễ xa'];
      panel.innerHTML = `<div class="sec-t">${dir === 'out' ? 'Hệ quả lan tỏa' : 'Nguyên nhân gốc'}</div><h3>${h(c.vi)}</h3>
        <p class="small muted">Theo các quan hệ nhân quả và có điều kiện, tối đa 3 bậc. Càng xa, quan hệ càng phụ thuộc điều kiện — hãy đọc phần "vì sao" của từng mắt xích.</p>
        ${res.length ? '' : '<p class="empty">Chưa có quan hệ nhân quả theo hướng này.</p>'}
        ${by.map((list, i) => list.length ? `<div class="conseq-d">${lab[i]}</div>${list.map((x) => `<details class="rel-item" style="cursor:default"><summary>${ui.rtype(x.r.type)}<b><i class="dot ${A.idx.concept[x.id].domain}"></i>${h(A.idx.concept[x.id].vi)}</b><span class="rl">${x.d > 1 ? 'qua ' + h(A.idx.concept[x.via].vi) + ' · ' : ''}${h(x.r.label || '')}</span></summary><div class="small" style="margin-top:6px">${md(x.r.why)}${x.r.cond ? `<p class="muted"><b>Điều kiện:</b> ${inl(x.r.cond)}</p>` : ''}<button class="btn sm" data-go="${x.id}">Xem nút này</button></div></details>`).join('')}` : '').join('')}
        <div class="row" style="margin-top:12px"><button class="btn sm" data-go="${id}">← Quay lại ${h(c.short || c.vi)}</button></div>`;
    }

    // ---------- tìm đường ----------
    function findPath(a, b, directed) {
      const prev = { [a]: null }, q = [a];
      while (q.length) {
        const u = q.shift(); if (u === b) break;
        let nb = (A.out[u] || []).map((rl) => ({ w: rl.t, r: rl }));
        if (!directed) nb = nb.concat((A.inn[u] || []).map((rl) => ({ w: rl.f, r: rl })));
        nb.forEach((x) => {
          if (directed ? !CAUSAL[x.r.type] : x.r.type === 'prereq') return;
          if (x.w in prev) return; prev[x.w] = { u, r: x.r }; q.push(x.w);
        });
      }
      if (!(b in prev)) return null;
      const ids = [b], rels = []; let cur = b;
      while (prev[cur]) { rels.unshift(prev[cur].r); cur = prev[cur].u; ids.unshift(cur); }
      return { ids, rels };
    }
    const sortedConcepts = D.concepts.slice().sort((x, y) => x.vi.localeCompare(y.vi, 'vi'));
    function panelPathForm(from, to) {
      const opts = (sel) => sortedConcepts.map((c) => `<option value="${c.id}" ${c.id === sel ? 'selected' : ''}>${h(c.vi)}</option>`).join('');
      panel.innerHTML = `<div class="sec-t">Tìm đường giữa hai khái niệm</div><h3>A ảnh hưởng đến B như thế nào?</h3>
        <p class="small muted">Tìm chuỗi ngắn nhất. Chế độ "nhân quả" chỉ đi theo chiều mũi tên của quan hệ nhân quả/có điều kiện.</p>
        <label class="small" for="pf">Điểm xuất phát</label><select class="input" id="pf">${opts(from)}</select>
        <label class="small" for="pt" style="display:block;margin-top:8px">Điểm đích</label><select class="input" id="pt">${opts(to || (from === 'current-account' ? 'inflation' : 'current-account'))}</select>
        <div class="seg" style="margin-top:10px" id="pm"><button class="on" data-m="d">Chuỗi nhân quả</button><button data-m="u">Mọi liên kết</button></div>
        <div class="row" style="margin-top:12px"><button class="btn primary sm" id="pgo">Tìm đường</button><button class="btn sm ghost" id="pcancel">Hủy</button></div><div id="pres" style="margin-top:12px"></div>`;
      let mode = 'd';
      $('#pm', panel).onclick = (e) => { const b = e.target.closest('button'); if (!b) return; mode = b.dataset.m; $$('#pm button', panel).forEach((x) => x.classList.toggle('on', x === b)); };
      $('#pcancel', panel).onclick = () => { g.clearChain(); panelDefault(); };
      $('#pgo', panel).onclick = () => {
        const a = $('#pf', panel).value, b = $('#pt', panel).value;
        if (a === b) { $('#pres', panel).innerHTML = '<p class="muted">Hãy chọn hai khái niệm khác nhau.</p>'; return; }
        const p = findPath(a, b, mode === 'd');
        if (!p) { $('#pres', panel).innerHTML = `<p class="empty">Không có chuỗi ${mode === 'd' ? 'nhân quả có hướng' : 'liên kết'} từ A đến B trong bản đồ hiện tại.${mode === 'd' ? ' Thử chế độ "Mọi liên kết", hoặc đảo chiều A và B.' : ''}</p>`; return; }
        activeChain = null; $('#map-chain', v).value = '';
        g.showChain(p.ids, 'path', p.rels);
        legend();
        $('#pres', panel).innerHTML = `<div class="sec-t">Kết quả · ${p.rels.length} mắt xích</div><ol class="steps path">${p.ids.map((id, i) => {
          const rl = p.rels[i - 1];
          return `<li data-pi="${i}"><b>${h(A.idx.concept[id].vi)}</b>${rl ? `<span>${ui.rtype(rl.type)} ${h(rl.label || '')}${rl.f !== p.ids[i - 1] ? ' <i class="muted">(ngược chiều mũi tên)</i>' : ''}</span>` : '<span>Điểm xuất phát</span>'}</li>`;
        }).join('')}</ol><p class="small muted">Nhấp một bước để đọc giải thích của mắt xích đó. Chuỗi dài chỉ đúng khi mọi điều kiện trung gian cùng thỏa mãn.</p><div id="pwhy"></div>`;
        $('.steps.path', panel).onclick = (e) => {
          const li = e.target.closest('li'); if (!li) return;
          const i = +li.dataset.pi; g.setChainStep(i); g.centerOn(p.ids[i], g.t.k);
          $$('.steps.path li', panel).forEach((x) => x.classList.toggle('active', x === li));
          const rl = p.rels[i - 1]; $('#pwhy', panel).innerHTML = rl ? `<div class="card" style="margin-top:8px">${relDetail(rl)}</div>` : '';
        };
      };
    }

    // ---------- sự kiện chung của bảng ----------
    panel.addEventListener('click', (e) => {
      const b = e.target.closest('[data-rel],[data-go],[data-chain],[data-cs],.steps:not(.path) li');
      if (!b) return;
      if (b.dataset.rel) { g.selectEdgeForRel(b.dataset.rel); legend(); return; }
      if (b.dataset.go) { if (activeChain) stopChain(); g.focus(b.dataset.go); legend(); return; }
      if (b.dataset.chain) { startChain(b.dataset.chain); return; }
      if (b.dataset.cs) { if (b.dataset.cs === 'x') return stopChain(); chainStep((g.chain ? g.chain.step : -1) + (+b.dataset.cs)); return; }
      if (b.tagName === 'LI' && b.dataset.i != null) chainStep(+b.dataset.i);
    });

    // ---------- thanh công cụ ----------
    $('#map-chain', v).onchange = (e) => (e.target.value ? startChain(e.target.value) : stopChain());
    $('#map-filters', v).onclick = (e) => {
      const open = $('#map-legend', v).classList.toggle('is-open');
      e.currentTarget.setAttribute('aria-expanded', open);
    };
    $('#map-path', v).onclick = () => panelPathForm(g.selected && g.selected.kind === 'node' ? g.selected.id : 'policy-rate');
    $('#map-collapse', v).onclick = () => { activeChain = null; $('#map-chain', v).value = ''; g.collapseAll(); legend(); panelDefault(); };
    $('#map-expand', v).onclick = () => { g.expandAll(); legend(); };
    $('#z-in', v).onclick = () => g.zoomBy(1.25);
    $('#z-out', v).onclick = () => g.zoomBy(0.8);
    $('#z-fit', v).onclick = () => g.fit(g.chain ? g.chain.ids : null);
    $('#z-re', v).onclick = () => { g.relayout(); };
    const mq = $('#map-q', v), drop = $('#map-drop', v);
    mq.addEventListener('input', () => {
      const res = A.search(mq.value, 30).filter((x) => x.kind === 'concept').slice(0, 8);
      drop.innerHTML = res.map((x) => `<a href="javascript:void 0" data-id="${x.id}"><span>${h(x.title)}</span><span class="s">${h(x.sub)}</span></a>`).join('') || (mq.value ? '<a class="muted">Không tìm thấy</a>' : '');
      drop.classList.toggle('open', !!mq.value);
    });
    mq.addEventListener('keydown', (e) => { if (e.key === 'Enter') { const a = drop.querySelector('a[data-id]'); if (a) a.click(); } if (e.key === 'Escape') { mq.value = ''; drop.classList.remove('open'); } });
    drop.addEventListener('click', (e) => { const a = e.target.closest('a[data-id]'); if (!a) return; e.preventDefault(); drop.classList.remove('open'); mq.value = ''; if (activeChain) stopChain(); g.focus(a.dataset.id); legend(); });
    document.addEventListener('click', function off(e) { if (!v.contains(mq)) return document.removeEventListener('click', off); if (!e.target.closest('.map-search')) drop.classList.remove('open'); });
    // ---------- tham số URL ----------
    requestAnimationFrame(() => {
      if (A.currentGraph !== g || !v.contains(panel)) return; // người dùng đã rời bản đồ trước khi khung hình kế tiếp chạy
      if (r.q.chain && A.idx.chain[r.q.chain]) startChain(r.q.chain);
      else if (r.q.focus && A.idx.concept[r.q.focus]) { g.focus(r.q.focus); }
      else if (r.q.hl) {
        const ids = r.q.hl.split(',').filter((x) => A.idx.concept[x]);
        const set = new Set(ids), rels = A.rels.filter((x) => x.type !== 'prereq' && set.has(x.f) && set.has(x.t)).map((x) => x.id);
        g.setHighlight(ids, rels);
        const cs = r.q.case && A.idx.case[r.q.case];
        panel.innerHTML = `<div class="sec-t">${cs ? 'Tình huống' : 'Nhóm khái niệm'}</div><h3>${h(cs ? cs.title : 'Các khái niệm được chọn')}</h3><p class="small muted">${ids.length} khái niệm và ${rels.length} quan hệ giữa chúng được làm nổi bật.</p>${ids.map((id) => `<button class="rel-item" data-go="${id}"><b><i class="dot ${A.idx.concept[id].domain}"></i>${h(A.idx.concept[id].vi)}</b><span class="rl">${h(A.idx.concept[id].en)}</span></button>`).join('')}${cs ? `<div class="row" style="margin-top:10px"><a class="btn sm" href="#/case/${cs.id}">← Quay lại tình huống</a></div>` : ''}`;
      } else panelDefault();
    });
  };

  // ================= 02. THƯ VIỆN =================
  V.library = function (v) {
    const D = A.data;
    const path = A.learningPath();
    v.innerHTML = `<div class="page">
      ${ui.head('02 · Thư viện học tập', 'Giáo trình theo lĩnh vực', 'Sáu lĩnh vực liên thông. Mỗi bài học đi theo cùng một khung 9 bước: trực giác → cơ chế → góc nhìn chuyên gia → hệ quả tài chính → Việt Nam → quốc tế → kết nối hệ thống → phản biện → kiểm tra.')}
      <div class="grid g3">${D.domains.map((d) => { const cs = conceptsOfDomain(d.id); return `<a class="card dom-card" href="#/domain/${d.id}"><div class="letter dom-${d.id}">${d.id}</div><h3 style="margin-top:8px">${h(d.name)}</h3><div class="muted small" style="margin-bottom:6px">${h(d.en)}</div><p class="small" style="color:var(--ink-2)">${inl(d.desc)}</p><div class="meta"><span>${cs.length} khái niệm</span><span>${(d.outline || []).length} chủ đề trong đề cương</span></div>${ui.bar(cs.map((c) => c.id))}</a>`; }).join('')}</div>
      <h2 style="margin-top:38px">Lộ trình nhân quả</h2>
      <p class="muted">Những câu chuyện xuyên lĩnh vực: đi theo từng mắt xích trên bản đồ, mỗi bước có giải thích.</p>
      <div class="grid g2">${D.chains.map((c) => `<a class="card" href="#/map?chain=${c.id}"><h3>${h(c.title)}</h3><p class="small muted" style="margin:0 0 8px">${h(c.tagline || '')}</p><div class="small">${c.steps.map((s) => h(A.idx.concept[s.id].short || A.idx.concept[s.id].vi)).join(' → ')}</div></a>`).join('')}</div>
      <h2 style="margin-top:38px">Lộ trình đề xuất cho toàn bộ giáo trình</h2>
      <p class="muted">Sắp xếp tự động theo quan hệ tiên quyết và cấp độ: mỗi khái niệm chỉ xuất hiện sau những gì cần học trước nó.</p>
      ${pathList(path)}
    </div>`;
  };
  function pathList(list) {
    return `<ol class="path-list">${list.map((c) => `<li><div class="pt"><a href="#/concept/${c.id}"><i class="dot ${c.domain}"></i>${h(c.vi)}</a><span class="en">${h(c.en)}</span><p>${inl(c.summary)}</p></div><div class="pm">${ui.st(c.id)}${ui.lvl(c.level)}</div></li>`).join('')}</ol>`;
  }

  V.domain = function (v, r) {
    const d = A.idx.domain[r.arg]; if (!d) return V.notfound(v);
    const cs = conceptsOfDomain(d.id), ids = new Set(cs.map((c) => c.id));
    const path = A.learningPath((c) => c.domain === d.id);
    const cross = {};
    A.rels.forEach((rl) => {
      if (rl.type === 'prereq') return;
      const a = A.idx.concept[rl.f], b = A.idx.concept[rl.t]; if (!a || !b) return;
      if (ids.has(rl.f) && b.domain !== d.id) (cross[b.domain] = cross[b.domain] || []).push(rl);
      else if (ids.has(rl.t) && a.domain !== d.id) (cross[a.domain] = cross[a.domain] || []).push(rl);
    });
    const cases = A.data.cases.filter((x) => (x.concepts || []).some((id) => ids.has(id)));
    v.innerHTML = `<div class="page">
      <div class="row" style="margin-bottom:10px"><a href="#/library" class="small">← Thư viện</a></div>
      ${ui.head('Lĩnh vực ' + d.id + ' · ' + h(d.en), h(d.name), inl(d.desc))}
      ${d.why ? `<div class="callout">${md(d.why)}</div>` : ''}
      <div class="row" style="margin:6px 0 24px"><a class="btn primary" href="#/concept/${path[0] ? path[0].id : ''}">Bắt đầu từ bài đầu tiên</a><a class="btn" href="#/map?hl=${cs.map((c) => c.id).join(',')}">Xem cụm này trên bản đồ</a></div>
      <h2>Lộ trình học (${cs.length} khái niệm)</h2>${pathList(path)}
      ${(d.outline || []).length ? `<h2 style="margin-top:36px">Đề cương lĩnh vực</h2><p class="muted small">Toàn bộ chủ đề của lĩnh vực theo thiết kế giáo trình. Chủ đề đã có bài được liên kết; chủ đề chưa có là hướng mở rộng tiếp theo.</p>
      <ul class="outline">${d.outline.map((o) => `<li>${h(o.t)}${o.c && o.c.length ? `<span class="cov">${o.c.map((id) => ui.cLink(id)).join(' · ')}</span>` : '<span class="todo"> — chưa có bài, sẽ mở rộng</span>'}</li>`).join('')}</ul>` : ''}
      <h2 style="margin-top:36px">Kết nối sang lĩnh vực khác</h2>
      <div class="grid g2">${Object.keys(cross).sort().map((k) => `<div class="card"><div class="row" style="margin-bottom:8px">${ui.domChip(k)}<span class="muted small">${cross[k].length} quan hệ</span></div>${cross[k].slice(0, 6).map((rl) => `<div class="small" style="padding:3px 0">${ui.rtype(rl.type)} ${ui.cLink(rl.f)} → ${ui.cLink(rl.t)}</div>`).join('')}</div>`).join('') || '<p class="muted">Chưa có.</p>'}</div>
      ${cases.length ? `<h2 style="margin-top:36px">Tình huống liên quan</h2><div class="grid g2">${cases.map(caseCard).join('')}</div>` : ''}
    </div>`;
  };

  // ================= TRANG KHÁI NIỆM =================
  V.concept = function (v, r) {
    const c = A.idx.concept[r.arg]; if (!c) return V.notfound(v);
    A.store.visit(c.id);
    document.title = c.vi + ' · Financial Knowledge Atlas';
    const path = A.learningPath((x) => x.domain === c.domain), pi = path.indexOf(c);
    const prev = path[pi - 1], next = path[pi + 1];
    const phrases = (c.phrases || []).length ? `<div class="phrases-t">Chuyên gia nói thế nào</div><ul class="phrases">${c.phrases.map((p) => { const m = String(p).match(/^(“[^”]+”)\s*[—–-]\s*(.*)$/); return `<li>${m ? `<span class="q">${inl(m[1])}</span> — ${inl(m[2])}` : inl(p)}</li>`; }).join('')}</ul>` : '';
    const secs = [
      ['intuition', '1', 'Trực giác — một tình huống quen thuộc', md(c.intuition)],
      ['mechanism', '2', 'Cơ chế cốt lõi', md(c.mechanism)],
      ['professional', '3', 'Góc nhìn chuyên gia', md(c.professional) + phrases],
      ['implications', '4', 'Hệ quả tài chính', md(c.implications)],
      ['corporate', '', 'Ví dụ doanh nghiệp / ngân hàng', md(c.corporate)],
      ['vietnam', '5', 'Tình huống Việt Nam', md(c.vietnam)],
      ['global', '6', 'Đối chiếu quốc tế', md(c.global)],
      ['connections', '7', 'Kết nối hệ thống', connectionsHTML(c.id)],
      ['distinctions', '', 'Phân biệt & dễ nhầm lẫn', md(c.distinctions)],
      ['critical', '8', 'Tư duy phản biện', md(c.critical)],
      ['check', '9', 'Kiểm tra hiểu biết', questionsHTML(c)],
      ['sources', '', 'Nguồn & đọc thêm', sourceList(c.sources)]
    ].filter((s) => s[3]);
    const cases = casesFor(c.id), labs = scenariosFor(c.id);
    const jar = A.data.jargon.filter((j) => (j.rel || []).indexOf(c.id) >= 0);
    const st = A.store.c(c.id);
    v.innerHTML = `<div class="page">
      <div class="row small" style="margin-bottom:12px"><a href="#/domain/${c.domain}">← ${h(A.idx.domain[c.domain].name)}</a><span class="muted">· Bài ${pi + 1}/${path.length}</span></div>
      <div class="concept-layout">
        <article>
          <div class="concept-head">
            <div class="titles"><h1>${h(c.vi)}</h1><div class="en-title">${h(c.en)}</div></div>
            <div class="row">${ui.domChip(c.domain)}${ui.lvl(c.level)}${ui.cat(c.cat)}${(c.cfa || []).map(ui.cfa).join('')}</div>
          </div>
          <div class="core-box"><div class="lab">Điều cốt lõi cần hiểu</div><p class="sum">${inl(c.summary)}</p><div class="lab" style="margin-top:12px">Định nghĩa chính xác</div><div class="def">${md(c.definition)}</div></div>
          ${secs.map((s) => `<section class="csec" id="s-${s[0]}"><h2>${s[1] ? `<span class="num">${s[1]}</span>` : ''}${s[2]}</h2><div class="body">${s[3]}</div></section>`).join('')}
          <div class="prevnext">${prev ? `<a class="card" href="#/concept/${prev.id}"><div class="muted small">← Bài trước</div><b>${h(prev.vi)}</b></a>` : '<span></span>'}${next ? `<a class="card nx" href="#/concept/${next.id}"><div class="muted small">Bài tiếp →</div><b>${h(next.vi)}</b></a>` : ''}</div>
        </article>
        <aside class="c-aside">
          <div class="card"><h4>Trạng thái học</h4><div class="status-pick">${A.STATUS.map((s) => `<button class="${s.id} ${s.id === st.status ? 'on' : ''}" data-st="${s.id}">${s.label}</button>`).join('')}</div>
            <div class="row" style="margin-top:10px"><a class="btn sm" href="#/map?focus=${c.id}">◎ Xem trên bản đồ</a></div></div>
          <div class="card"><h4>Ghi chú của tôi</h4><textarea class="input" id="c-note" placeholder="Tự diễn đạt lại bằng lời của bạn, ghi câu hỏi còn vướng, liên hệ với tin tức bạn đọc…">${h(st.note || '')}</textarea><div class="saved" id="c-saved"></div></div>
          <div class="card toc-card"><h4>Mục lục</h4><nav class="toc">${secs.map((s) => `<a href="javascript:void 0" data-to="s-${s[0]}">${s[1] ? s[1] + '. ' : ''}${s[2]}</a>`).join('')}</nav></div>
          ${cases.length || labs.length ? `<div class="card"><h4>Áp dụng</h4>${cases.map((x) => `<div class="small" style="padding:3px 0">📁 <a href="#/case/${x.id}">${h(x.title)}</a></div>`).join('')}${labs.map((x) => `<div class="small" style="padding:3px 0">🧭 <a href="#/lab/${x.id}">${h(x.title)}</a></div>`).join('')}</div>` : ''}
          ${jar.length ? `<div class="card"><h4>Biệt ngữ liên quan</h4>${jar.map((j) => `<div class="small" style="padding:2px 0"><a href="#/vocab?j=${j.id}">${h(j.en)}</a> <span class="muted">· ${h(j.vi)}</span></div>`).join('')}</div>` : ''}
        </aside>
      </div></div>`;
    $('.status-pick', v).onclick = (e) => { const b = e.target.closest('button'); if (!b) return; A.store.setC(c.id, { status: b.dataset.st }); $$('.status-pick button', v).forEach((x) => x.classList.toggle('on', x === b)); A.refreshSide && A.refreshSide(); };
    const note = $('#c-note', v), saved = $('#c-saved', v);
    note.addEventListener('input', () => { A.store.setC(c.id, { note: note.value }); saved.textContent = 'Đã lưu ' + new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }); });
    $$('.toc a', v).forEach((a) => (a.onclick = () => { const t = document.getElementById(a.dataset.to); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
    bindQuestions(v, c);
  };
  function connectionsHTML(id) {
    const out = A.out[id] || [], inn = A.inn[id] || [];
    const box = (title, list, other) => list.length ? `<div class="conn-box"><h4>${title} (${list.length})</h4>${list.map((rl) => `<details><summary>${ui.rtype(rl.type)} ${ui.cLink(other(rl))}<span class="lab">${h(rl.label || '')} — nhấp để xem vì sao</span></summary><div class="why">${md(rl.why)}${rl.cond ? `<p><b>Điều kiện:</b> ${inl(rl.cond)}</p>` : ''}</div></details>`).join('')}</div>` : '';
    const html = [
      box('Dẫn tới (hệ quả)', out.filter((x) => CAUSAL[x.type]), (x) => x.t),
      box('Bắt nguồn từ (nguyên nhân)', inn.filter((x) => CAUSAL[x.type]), (x) => x.f),
      box('Tương quan · phân biệt · liên quan', out.concat(inn).filter((x) => /correlation|contrast|related/.test(x.type)), (x) => otherEnd(x, id)),
      box('Thứ tự học', inn.filter((x) => x.type === 'prereq').concat(out.filter((x) => x.type === 'prereq')), (x) => otherEnd(x, id))
    ].join('');
    return html ? `<p class="muted small">Mọi quan hệ đều có giải thích. Lưu ý phân biệt <b>nhân quả</b>, <b>có điều kiện</b> và <b>tương quan</b>.</p><div class="conn-grid">${html}</div><p style="margin-top:12px"><a class="btn sm" href="#/map?focus=${id}">Khám phá trên bản đồ: hệ quả trực tiếp và gián tiếp →</a></p>` : '';
  }
  function questionsHTML(c) {
    if (!(c.questions || []).length) return '';
    return `<p class="muted small">Viết câu trả lời của bạn trước, sau đó mới xem gợi ý. Câu trả lời được lưu tự động.</p>` + c.questions.map((q, i) => `<div class="q-item"><div class="qq">${inl(q.q)}</div><textarea class="input" data-qk="${c.id}#${i}" placeholder="Lập luận của bạn…">${h(A.store.answer(c.id + '#' + i))}</textarea><div class="row" style="margin-top:8px"><button class="btn sm" data-reveal="${i}">Xem gợi ý đáp án</button></div><div class="ans" id="ans-${i}" hidden>${md(q.a)}</div></div>`).join('');
  }
  function bindQuestions(v, c) {
    $$('textarea[data-qk]', v).forEach((t) => t.addEventListener('input', () => A.store.setAnswer(t.dataset.qk, t.value)));
    $$('[data-reveal]', v).forEach((b) => (b.onclick = () => {
      const box = $('#ans-' + b.dataset.reveal, v), ta = $(`textarea[data-qk="${c.id}#${b.dataset.reveal}"]`, v);
      if (box.hidden && ta && ta.value.trim().length < 40 && !confirm('Bạn chưa viết (hoặc mới viết rất ít). Tự lập luận trước giúp ghi nhớ sâu hơn nhiều. Vẫn xem gợi ý?')) return;
      box.hidden = !box.hidden; b.textContent = box.hidden ? 'Xem gợi ý đáp án' : 'Ẩn gợi ý';
    }));
  }

  // ================= 03. TỪ ĐIỂN =================
  V.vocab = function (v, r) {
    const D = A.data;
    const st = { tab: ['all', 'core', 'jargon'].includes(r.q.tab) ? r.q.tab : 'all', q: r.q.q || '', cat: A.idx.category[r.q.cat] ? +r.q.cat : 0, lvl: 0, domain: '' };
    const items = D.concepts.map((c) => ({ kind: 'core', id: c.id, en: c.en, vi: c.vi, cat: c.cat, level: c.level, domain: c.domain, domains: [c.domain], text: c.summary, s: A.norm(c.en + ' ' + c.vi + ' ' + A.plain(c.summary) + ' ' + A.plain(c.definition)) }))
      .concat(D.jargon.map((j) => ({ kind: 'jargon', id: j.id, en: j.en, vi: j.vi, cat: j.cat, level: j.level || 1, domains: (j.rel || []).map((id) => A.idx.concept[id]?.domain).filter(Boolean), text: j.def, j, s: A.norm(j.en + ' ' + j.vi + ' ' + A.plain(j.def) + ' ' + A.plain(j.use || '')) })));
    v.innerHTML = `<div class="page">
      ${ui.head('03 · Từ điển chuyên gia', 'Bách khoa thuật ngữ & tư duy chuyên gia', 'Không chỉ là định nghĩa: mỗi khái niệm cốt lõi giải thích cơ chế, cách người trong nghề dùng nó để đọc tình huống, và ví dụ Việt Nam – quốc tế. Biệt ngữ là những cách nói tắt bạn sẽ gặp trong phòng họp, báo cáo phân tích và bản tin thị trường.')}
      <div class="vocab-layout">
        <aside class="vcats" id="vcats"></aside>
        <section>
          <div class="filters">
            <div class="seg" id="vtab"><button data-t="all">Tất cả</button><button data-t="core">Khái niệm cốt lõi</button><button data-t="jargon">Biệt ngữ & viết tắt</button></div>
            <input class="input" id="vq" type="search" aria-label="Tìm thuật ngữ" placeholder="Tìm thuật ngữ bằng tiếng Việt hoặc tiếng Anh" value="${h(st.q)}">
            <select class="input" id="vdom" aria-label="Lĩnh vực"><option value="">Mọi lĩnh vực</option>${D.domains.map((d) => `<option value="${d.id}">${h(d.short)}</option>`).join('')}</select>
            <div class="seg" id="vlvl"><button data-l="0">Mọi cấp độ</button>${D.levels.map((l) => `<button data-l="${l.id}">${h(l.label)}</button>`).join('')}</div>
            <button class="btn" id="vflash">⟲ Ôn nhanh bằng thẻ</button>
          </div>
          <div class="muted small" id="vcount" style="margin-bottom:10px"></div>
          <div id="vlist"></div>
        </section>
      </div></div>`;
    function filtered(ignoreCat) {
      const toks = A.norm(st.q).split(/\s+/).filter(Boolean);
      return items.filter((x) => (st.tab === 'all' || x.kind === st.tab) && (ignoreCat || !st.cat || x.cat === st.cat) && (!st.lvl || x.level === st.lvl) && (!st.domain || x.domains.includes(st.domain)) && toks.every((t) => x.s.indexOf(t) >= 0));
    }
    function renderCats() {
      const base = filtered(true);
      $('#vcats', v).innerHTML = `<button data-c="0" class="${!st.cat ? 'on' : ''}"><span>Tất cả 14 nhóm</span><span class="ct">${base.length}</span></button>` + D.categories.map((c) => `<button data-c="${c.id}" class="${st.cat === c.id ? 'on' : ''}"><span>${c.id}. ${h(c.name)}</span><span class="ct">${base.filter((x) => x.cat === c.id).length}</span></button>`).join('');
    }
    function row(x) {
      const meta = `<div class="vm"><span class="kind ${x.kind}">${x.kind === 'core' ? 'Khái niệm cốt lõi' : 'Biệt ngữ'}</span>${ui.cat(x.cat)}${ui.lvl(x.level)}${x.kind === 'core' ? ui.domChip(x.domain) + ui.st(x.id) : ''}</div>`;
      if (x.kind === 'core') return `<a class="vrow" href="#/concept/${x.id}"><div class="vt"><b>${h(x.en)}</b><span class="vi">${h(x.vi)}</span></div><div class="vs">${inl(x.text)}</div>${meta}</a>`;
      const j = x.j;
      return `<details class="vrow" id="j-${j.id}"><summary><div class="vt"><b>${h(j.en)}</b><span class="vi">${h(j.vi)}</span></div><div class="vs">${inl(j.def)}</div>${meta}</summary><div class="jbody">${j.use ? `<div class="small muted">Người trong nghề nói:</div><div class="use">${md(j.use)}</div>` : ''}${j.note ? md(j.note) : ''}${(j.rel || []).length ? `<div class="small"><b>Khái niệm liên quan:</b> ${j.rel.map((id) => { const rr = A.resolve(id); return rr ? `<a href="${rr.href}">${h(rr.label)}</a>` : ''; }).join(' · ')}</div>` : ''}</div></details>`;
    }
    function render() {
      $$('#vtab button', v).forEach((b) => b.classList.toggle('on', b.dataset.t === st.tab));
      $$('#vlvl button', v).forEach((b) => b.classList.toggle('on', +b.dataset.l === st.lvl));
      renderCats();
      const list = filtered().sort((a, b) => (a.cat - b.cat) || (a.kind === b.kind ? 0 : a.kind === 'core' ? -1 : 1) || (a.level - b.level) || a.en.localeCompare(b.en));
      $('#vcount', v).textContent = `${list.length} mục` + (st.cat ? ` trong nhóm “${A.idx.category[st.cat].name}”` : '');
      $('#vlist', v).innerHTML = list.length ? list.map(row).join('') : '<div class="empty">Không có mục phù hợp. Thử bỏ bớt bộ lọc.</div>';
    }
    $('#vtab', v).onclick = (e) => { const b = e.target.closest('button'); if (b) { st.tab = b.dataset.t; render(); } };
    $('#vlvl', v).onclick = (e) => { const b = e.target.closest('button'); if (b) { st.lvl = +b.dataset.l; render(); } };
    $('#vcats', v).onclick = (e) => { const b = e.target.closest('button'); if (b) { st.cat = +b.dataset.c; render(); } };
    $('#vdom', v).onchange = (e) => { st.domain = e.target.value; render(); };
    $('#vq', v).oninput = (e) => { st.q = e.target.value; render(); };
    $('#vflash', v).onclick = () => flashcards(filtered());
    render();
    if (r.q.j) { const el = document.getElementById('j-' + r.q.j); if (el) { el.open = true; setTimeout(() => el.scrollIntoView({ block: 'center' }), 30); } }
  };
  function flashcards(list) {
    if (!list.length) return ui.toast('Không có mục nào để ôn');
    const deck = list.slice().sort(() => Math.random() - 0.5);
    let i = 0, flipped = false;
    const ov = document.createElement('div'); ov.className = 'flash-overlay';
    document.body.appendChild(ov);
    function close() { ov.remove(); document.removeEventListener('keydown', key); }
    function draw() {
      const x = deck[i], c = x.kind === 'core' ? A.idx.concept[x.id] : null;
      ov.innerHTML = `<div class="flash" role="dialog" aria-label="Thẻ ôn tập"><div class="row" style="justify-content:space-between"><span class="muted small">Thẻ ${i + 1}/${deck.length} · ${ui.cat(x.cat)}</span><button class="btn sm ghost" data-a="close">Đóng ✕</button></div>
        <div class="front">${h(x.en)}</div><p class="muted" style="text-align:center">Hãy tự giải thích: nó là gì, cơ chế ra sao, chuyên gia dùng nó để đọc tình huống thế nào?</p>
        ${flipped ? `<div class="back"><h3>${h(x.vi)}</h3>${md(x.text)}${c && c.questions && c.questions[0] ? `<p class="small"><b>Câu hỏi thử:</b> ${inl(c.questions[0].q)}</p>` : ''}${c ? `<a href="#/concept/${c.id}" data-a="close">Mở bài học đầy đủ →</a>` : ''}</div>` : ''}
        <div class="ctr"><button class="btn" data-a="prev">← Trước</button>${flipped ? (c ? `<button class="btn" data-a="review">Đánh dấu cần ôn</button>` : '') : '<button class="btn primary" data-a="flip">Lật thẻ (Space)</button>'}<button class="btn" data-a="next">Tiếp →</button></div></div>`;
    }
    function act(a) {
      if (a === 'close') return close();
      if (a === 'flip') flipped = true;
      if (a === 'next') { i = (i + 1) % deck.length; flipped = false; }
      if (a === 'prev') { i = (i - 1 + deck.length) % deck.length; flipped = false; }
      if (a === 'review') { A.store.setC(deck[i].id, { status: 'review' }); ui.toast('Đã đánh dấu “Cần ôn lại”'); }
      draw();
    }
    function key(e) { if (e.key === 'Escape') close(); else if (e.key === ' ') { e.preventDefault(); act(flipped ? 'next' : 'flip'); } else if (e.key === 'ArrowRight') act('next'); else if (e.key === 'ArrowLeft') act('prev'); }
    ov.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (b) act(b.dataset.a); else if (e.target === ov) close(); });
    document.addEventListener('keydown', key);
    draw();
  }

  // ================= 04. VIỆT NAM & THẾ GIỚI =================
  V.world = function (v, r) {
    const D = A.data;
    const saved = A.store.setting('worldSel');
    let sel = Array.isArray(saved) ? [...new Set(saved)].filter((id) => A.idx.country[id]).slice(0, 4) : [];
    if (!sel.length) sel = ['vn', 'us', 'cn'];
    if (r.q.c && A.idx.country[r.q.c] && sel.indexOf(r.q.c) < 0) { sel.push(r.q.c); if (sel.length > 4) sel.splice(sel[0] === 'vn' ? 1 : 0, 1); }
    v.innerHTML = `<div class="page">
      ${ui.head('04 · Việt Nam & Thế giới', 'Cùng một cơ chế, kết quả khác nhau', 'Lãi suất, tỷ giá, tín dụng hay thị trường vốn vận hành khác nhau giữa các quốc gia vì thể chế, giai đoạn phát triển, chế độ tiền tệ, khung pháp lý và cấu trúc kinh tế khác nhau. Trang này giúp bạn so sánh có hệ thống.')}
      <h2>Năm lý do khiến cơ chế vận hành khác nhau</h2>
      <div class="factor-grid">${D.worldFactors.map((f) => `<div class="card"><h4>${h(f.title)}</h4><p>${inl(f.body)}</p></div>`).join('')}</div>
      <h2>Ma trận nhanh</h2>
      <div class="tbl-wrap"><table class="tbl quick-matrix"><thead><tr><th>Nền kinh tế</th><th>Chế độ tỷ giá</th><th>Độc lập NHTW</th><th>Cấu trúc tài chính</th><th>Tài khoản vốn</th></tr></thead><tbody>
      ${D.countries.map((x) => `<tr><td><a href="javascript:void 0" data-add="${x.id}">${x.flag || ''} ${h(x.name)}</a></td><td>${h(x.quick.fx)}</td><td>${h(x.quick.cbi)}</td><td>${h(x.quick.structure)}</td><td>${h(x.quick.capital)}</td></tr>`).join('')}
      </tbody></table></div>
      <p class="small muted">Phân loại khái quát theo khung chính sách. Đọc nguồn ở từng hồ sơ để thấy phạm vi và ngoại lệ.</p>
      <h2 style="margin-top:30px">So sánh chi tiết</h2>
      <p class="muted small">Chọn tối đa 4 nền kinh tế.</p>
      <div class="country-chips" id="wchips"></div>
      <div id="wcmp"></div>
      <div id="wprof"></div>
    </div>`;
    function render() {
      A.store.setting('worldSel', sel);
      $('#wchips', v).innerHTML = D.countries.map((x) => `<button class="chip ${sel.indexOf(x.id) >= 0 ? 'on' : ''}" data-c="${x.id}">${x.flag || ''} ${h(x.name)}</button>`).join('');
      const cs = sel.map((id) => A.idx.country[id]);
      $('#wcmp', v).innerHTML = `<div class="tbl-wrap"><table class="tbl cmp-table"><thead><tr><th>Khía cạnh</th>${cs.map((x) => `<th>${x.flag || ''} ${h(x.name)}</th>`).join('')}</tr></thead><tbody>${D.countryDims.map((d) => `<tr><td>${h(d.label)}<div class="muted small" style="font-weight:400">${h(d.hint || '')}</div></td>${cs.map((x) => `<td>${md(x.dims[d.id] || '—')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      $('#wprof', v).innerHTML = cs.map((x) => `<div class="card profile" id="c-${x.id}"><div class="row" style="justify-content:space-between"><h3>${x.flag || ''} ${h(x.name)} <span class="muted small" style="font-family:var(--sans);font-weight:400">${h(x.en)}</span></h3></div>${md(x.summary)}${ui.figures(x.figures)}${sourceList(x.sources)}${(x.concepts || []).length ? `<div class="small"><b>Khái niệm then chốt:</b> ${x.concepts.map((id) => ui.cLink(id)).join(' · ')}</div>` : ''}${(x.cases || []).length ? `<div class="small" style="margin-top:4px"><b>Tình huống:</b> ${x.cases.map((id) => A.idx.case[id] ? `<a href="#/case/${id}">${h(A.idx.case[id].title)}</a>` : '').join(' · ')}</div>` : ''}</div>`).join('');
    }
    $('.page', v).addEventListener('click', (e) => {
      const b = e.target.closest('[data-c],[data-add]'); if (!b) return;
      const id = b.dataset.c || b.dataset.add, i = sel.indexOf(id);
      if (b.dataset.add) { if (i < 0) { sel.push(id); if (sel.length > 4) sel.shift(); } render(); const el = document.getElementById('c-' + id); if (el) el.scrollIntoView({ behavior: 'smooth' }); return; }
      if (i >= 0) { if (sel.length > 1) sel.splice(i, 1); } else { sel.push(id); if (sel.length > 4) sel.shift(); }
      render();
    });
    render();
    if (r.q.c) setTimeout(() => { const el = document.getElementById('c-' + r.q.c); if (el) el.scrollIntoView({ behavior: 'smooth' }); }, 50);
  };

  // ================= 05. TÌNH HUỐNG =================
  function caseCard(x) {
    return `<a class="card case-card" href="#/case/${x.id}"><div class="row" style="justify-content:space-between"><span class="period">${h(x.period)}</span><span class="tag">${x.region === 'vn' ? '🇻🇳 Việt Nam' : '🌐 Quốc tế'}</span></div><h3>${h(x.title)}</h3><p>${inl(x.summary)}</p><div class="row">${(x.concepts || []).slice(0, 5).map((id) => `<span class="tag"><i class="dot ${A.idx.concept[id].domain}"></i>${h(A.idx.concept[id].short || A.idx.concept[id].vi)}</span>`).join('')}</div></a>`;
  }
  V.cases = function (v, r) {
    let f = r.q.f || 'all';
    v.innerHTML = `<div class="page">${ui.head('05 · Tình huống thực tế', 'Thư viện tình huống', 'Mỗi tình huống được mổ xẻ theo cùng một khung: bối cảnh → cơ chế → các bên liên quan và động cơ → hệ quả tài chính → tác động kinh tế rộng hơn → bài học. Số liệu luôn kèm nguồn và thời điểm.')}
      <div class="filters-bar" id="cf"><button class="chip" data-f="all">Tất cả</button><button class="chip" data-f="vn">🇻🇳 Việt Nam</button><button class="chip" data-f="global">🌐 Quốc tế</button></div><div class="grid g2" id="cl"></div></div>`;
    function render() {
      $$('#cf button', v).forEach((b) => b.classList.toggle('on', b.dataset.f === f));
      $('#cl', v).innerHTML = A.data.cases.filter((x) => f === 'all' || x.region === f).map(caseCard).join('');
    }
    $('#cf', v).onclick = (e) => { const b = e.target.closest('button'); if (b) { f = b.dataset.f; render(); } };
    render();
  };
  V.case = function (v, r) {
    const x = A.idx.case[r.arg]; if (!x) return V.notfound(v);
    document.title = x.title + ' · Financial Knowledge Atlas';
    const secs = [
      ['Bối cảnh', x.background], ['Cơ chế vận hành', x.mechanism], ['Các bên liên quan', x.stakeholders], ['Động cơ và xung đột lợi ích', x.incentives],
      ['Hệ quả tài chính', x.consequences], ['Tác động kinh tế rộng hơn', x.broader], ['Bài học', x.lessons]
    ].filter((s) => s[1]);
    v.innerHTML = `<div class="page narrow">
      <div class="row small" style="margin-bottom:12px"><a href="#/cases">← Thư viện tình huống</a></div>
      ${ui.head(h(x.period) + ' · ' + (x.region === 'vn' ? 'Việt Nam' : 'Quốc tế'), h(x.title), inl(x.summary))}
      <div class="row" style="margin-bottom:20px">${(x.concepts || []).map((id) => ui.cLink(id)).join('<span class="muted">·</span>')}</div>
      <div class="row" style="margin-bottom:10px"><a class="btn" href="#/map?hl=${(x.concepts || []).join(',')}&case=${x.id}">◎ Xem các khái niệm của tình huống trên bản đồ</a>${x.chain ? `<a class="btn" href="#/map?chain=${x.chain}">▶ Chạy lộ trình nhân quả</a>` : ''}</div>
      ${secs.map((s) => `<section class="case-sec"><h2>${s[0]}</h2><div class="body">${md(s[1])}</div></section>`).join('')}
      ${(x.figures || []).length ? `<section class="case-sec"><h2>Số liệu then chốt</h2>${ui.figures(x.figures)}</section>` : ''}
      ${(x.questions || []).length ? `<section class="case-sec"><h2>Câu hỏi suy ngẫm</h2>${x.questions.map((q, i) => `<div class="q-item"><div class="qq">${inl(q.q)}</div><textarea class="input" data-qk="${x.id}#${i}" placeholder="Lập luận của bạn…">${h(A.store.answer(x.id + '#' + i))}</textarea><div class="row" style="margin-top:8px"><button class="btn sm" data-reveal="${i}">Xem gợi ý</button></div><div class="ans" id="ans-${i}" hidden>${md(q.a)}</div></div>`).join('')}</section>` : ''}
      ${(x.sources || []).length ? `<section class="case-sec"><h2>Nguồn</h2>${sourceList(x.sources)}</section>` : ''}
    </div>`;
    bindQuestions(v, x);
  };

  // ================= 06. TƯ DUY NHƯ CHUYÊN GIA =================
  const RUBRIC = [
    { id: 'depth', label: 'Độ sâu' },
    { id: 'logic', label: 'Logic' },
    { id: 'accuracy', label: 'Chính xác kinh tế' },
    { id: 'complete', label: 'Độ đầy đủ' }
  ];
  const SCALE = ['', 'Sơ khai', 'Đang hình thành', 'Vững', 'Chuyên gia'];
  V.lab = function (v, r) {
    if (r.arg) return V.scenario(v, r);
    v.innerHTML = `<div class="page">${ui.head('06 · Tư duy như chuyên gia', 'Phòng luyện phán đoán', 'Mỗi tình huống đặt bạn vào vai một người ra quyết định. Hãy tự viết phân tích trước. Sau đó, đối chiếu với các ý chính, đọc góc nhìn chuyên gia, rồi tự chấm theo bốn tiêu chí. Không có đáp án “đúng tuyệt đối” — chỉ có đánh đổi được lập luận tốt hay kém.')}
      <div class="grid g2">${A.data.scenarios.map((x) => { const n = A.store.labs(x.id).length; return `<a class="card lab-card" href="#/lab/${x.id}"><div class="row" style="justify-content:space-between"><span class="role">🧭 ${h(x.role)}</span>${ui.lvl(x.level || 2)}</div><h3 style="margin-top:6px">${h(x.title)}</h3><p class="small" style="color:var(--ink-2)">${inl(x.teaser || '')}</p><div class="row small muted">${n ? `Đã làm ${n} lần` : 'Chưa làm'}</div></a>`; }).join('')}</div></div>`;
  };
  V.scenario = function (v, r) {
    const x = A.idx.scenario[r.arg]; if (!x) return V.notfound(v);
    document.title = x.title + ' · Financial Knowledge Atlas';
    const key = 'lab:' + x.id;
    const attempts = A.store.labs(x.id);
    v.innerHTML = `<div class="page narrow">
      <div class="row small" style="margin-bottom:12px"><a href="#/lab">← Tư duy như chuyên gia</a></div>
      ${ui.head('Vai trò: ' + h(x.role), h(x.title), '')}
      <div class="scenario-box"><h3>Bối cảnh</h3>${md(x.context)}</div>
      ${x.data ? `<div class="scenario-box"><h3>Dữ liệu tình huống</h3>${md(x.data)}</div>` : ''}
      <div class="scenario-box"><h3>Nhiệm vụ của bạn</h3>${md(x.task)}</div>
      <div class="answer-area"><h3 style="font-family:var(--sans);font-size:1.05rem">Phân tích của bạn</h3>
        <textarea class="input" id="lab-ans" placeholder="Hãy nêu: chẩn đoán vấn đề → các phương án → đánh đổi của từng phương án → khuyến nghị và điều kiện để thay đổi khuyến nghị → rủi ro / hệ quả ngoài ý muốn…">${h(A.store.draft(key))}</textarea>
        <div class="row" style="justify-content:space-between;margin-top:8px"><span class="muted small" id="lab-cnt"></span><div class="row"><button class="btn primary" id="lab-go">Nộp và xem góc nhìn chuyên gia</button></div></div>
      </div>
      <div id="lab-res"></div>
      ${attempts.length ? `<section class="case-sec"><h2>Lịch sử làm bài (${attempts.length})</h2>${attempts.slice().reverse().map((a) => `<div class="attempt"><div class="row" style="justify-content:space-between"><b>${A.fmtDate(a.ts)}</b><span class="small muted">${RUBRIC.map((rb) => rb.label + ': ' + (a.scores && a.scores[rb.id] ? a.scores[rb.id] + '/4' : '—')).join(' · ')} · chạm ${a.hits || 0}/${(x.keypoints || []).length} ý</span></div><details><summary class="small">Xem bài viết</summary><pre style="white-space:pre-wrap;font:inherit;font-size:14px">${h(a.text)}</pre></details></div>`).join('')}</section>` : ''}
    </div>`;
    const ta = $('#lab-ans', v), cnt = $('#lab-cnt', v);
    const submit = $('#lab-go', v);
    const count = () => {
      const text = ta.value.trim();
      submit.disabled = !text;
      cnt.textContent = text ? text.split(/\s+/).length + ' từ' : 'Viết phân tích của bạn để mở phần đối chiếu.';
    };
    ta.addEventListener('input', () => { A.store.setDraft(key, ta.value); count(); }); count();
    submit.onclick = () => { if (ta.value.trim()) showResult(ta.value.trim()); };
    function showResult(text) {
      const readable = (s) => ' ' + A.norm(s).replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
      const nt = readable(text);
      const cov = (x.keypoints || []).map((k) => ({ k, hit: (k.kw || []).some((w) => nt.includes(readable(w))) }));
      const hits = cov.filter((c) => c.hit).length;
      const scores = {};
      const res = $('#lab-res', v);
      res.innerHTML = `
        <section class="case-sec"><h2>Đối chiếu ý chính <span class="muted small" style="font-family:var(--sans);font-weight:400">— tự động theo từ khóa, chỉ mang tính gợi ý</span></h2>
          <p class="small muted">Tìm thấy từ khóa ở ${hits}/${cov.length} ý. Đọc từng tiêu chí bên dưới để đánh giá chiều tác động, chứng cứ và cách bạn xử lý đánh đổi.</p>
          <ul class="cov-list">${cov.map((c) => `<li class="${c.hit ? 'hit' : 'miss'}"><span class="mk">${c.hit ? '✓' : '○'}</span><div><b>${inl(c.k.label)}</b>${c.k.hint ? `<div class="small muted">${inl(c.k.hint)}</div>` : ''}</div></li>`).join('')}</ul></section>
        <div class="reveal"><h2>Góc nhìn chuyên gia</h2>${md(x.expert)}
          ${x.tradeoffs ? `<h3 style="margin-top:16px">Các đánh đổi cốt lõi</h3>${md(x.tradeoffs)}` : ''}
          ${x.unintended ? `<h3 style="margin-top:16px">Hệ quả ngoài ý muốn cần lường trước</h3>${md(x.unintended)}` : ''}
          ${(x.concepts || []).length ? `<p class="small" style="margin-top:12px"><b>Ôn lại khái niệm:</b> ${x.concepts.map((id) => ui.cLink(id)).join(' · ')}</p>` : ''}</div>
        <section class="case-sec"><h2>Tự chấm theo 4 tiêu chí</h2>
          <div class="rubric">${RUBRIC.map((rb) => `<div class="rb"><b>${rb.label}</b><div class="desc">${h(x.assessment[rb.id])}</div><div class="opts" data-rb="${rb.id}" role="group" aria-label="${h(rb.label)}">${[1, 2, 3, 4].map((n) => `<button data-n="${n}" aria-pressed="false">${n} · ${SCALE[n]}</button>`).join('')}</div></div>`).join('')}</div>
          <div class="row" style="margin-top:14px"><button class="btn primary" id="lab-save">Lưu lần làm bài</button><button class="btn" id="lab-copy">Sao chép prompt để nhờ trợ lý AI chấm</button></div>
          <p class="small muted" style="margin-top:8px">Tùy chọn: dán prompt vào bất kỳ trợ lý AI nào bạn dùng để nhận nhận xét chi tiết. Ứng dụng không gửi dữ liệu đi đâu cả.</p></section>`;
      $$('.opts', res).forEach((o) => (o.onclick = (e) => {
        const b = e.target.closest('button'); if (!b) return;
        scores[o.dataset.rb] = +b.dataset.n;
        $$('button', o).forEach((q) => { q.classList.toggle('on', q === b); q.setAttribute('aria-pressed', q === b); });
      }));
      $('#lab-save', res).onclick = () => {
        const draftChanged = ta.value.trim() !== text;
        A.store.addLab(x.id, { ts: Date.now(), text, scores, hits }, draftChanged ? null : key);
        ui.toast('Đã lưu lần làm bài');
        V.scenario(v, r);
      };
      $('#lab-copy', res).onclick = () => ui.copy(aiPrompt(x, text));
      res.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  function aiPrompt(x, text) {
    return [
      'Bạn là một chuyên gia kinh tế – tài chính giàu kinh nghiệm (ngân hàng, đầu tư, chính sách) đồng thời là người hướng dẫn CFA. Hãy đánh giá phân tích dưới đây của tôi.',
      '', 'Tiêu chí (chấm 1–4 cho mỗi tiêu chí, giải thích lý do):',
      RUBRIC.map((r) => '- ' + r.label + ': ' + x.assessment[r.id]).join('\n'),
      '', 'Yêu cầu: chỉ ra lỗ hổng lập luận, đánh đổi bị bỏ qua, hệ quả ngoài ý muốn chưa lường trước, chỗ dùng sai khái niệm hoặc sai chiều tác động; gợi ý cách một chuyên gia sẽ cấu trúc lại câu trả lời. Không chỉ khen. Trả lời bằng tiếng Việt.',
      '', '=== TÌNH HUỐNG: ' + x.title + ' (vai trò: ' + x.role + ') ===', A.plain(x.context), '', '=== DỮ LIỆU ===', A.plain(x.data || ''), '', '=== NHIỆM VỤ ===', A.plain(x.task),
      '', '=== PHÂN TÍCH CỦA TÔI ===', text
    ].join('\n');
  }

  // ================= CFA =================
  V.cfa = function (v) {
    const C = A.data.cfa;
    const conceptsFor = (code) => A.data.concepts.filter((c) => (c.cfa || []).indexOf(code) >= 0);
    const col = (lv) => {
      const areas = C.areas.filter((a) => a.level === lv);
      const groups = {}; areas.forEach((a) => { (groups[a.group || ''] = groups[a.group || ''] || []).push(a); });
      const areaCard = (a) => {
        const links = conceptsFor(a.code).map((c) => c.id).concat(a.links || []);
        return `<div class="cfa-area"><h4>${h(a.vi)} <span class="muted small">· ${h(a.name)}</span></h4>
          <div class="cl">${links.map((id) => { const item = A.resolve(id); return item ? `<a class="tag" href="${item.href}">${h(item.label)}</a>` : ''; }).join('')}</div></div>`;
      };
      return `<div><h2>Cấp ${lv}</h2><p class="small muted">${h(C.levels[lv] || '')}</p>${Object.keys(groups).map((group) =>
        `${group ? `<div class="eyebrow" style="margin-top:14px">${h(group)}</div>` : ''}${groups[group].map(areaCard).join('')}`).join('')}</div>`;
    };
    v.innerHTML = `<div class="page">${ui.head('Liên kết CFA', 'Bản đồ năng lực theo chương trình CFA', 'CFA là thước đo chuẩn mực nghề nghiệp bổ trợ — không phải mục tiêu chính của giáo trình. Bảng dưới cho thấy mỗi khái niệm của Atlas đóng góp vào lĩnh vực nào của chương trình CFA.')}
      <div class="callout">${md(C.note)}${sourceList(C.sources)}</div>
      <div class="cfa-cols">${['I', 'II', 'III'].map(col).join('')}</div>
      <h2 style="margin-top:36px">Chuẩn mực đạo đức nghề nghiệp (Code & Standards)</h2>
      <p class="muted">Đạo đức là phần được chấm nặng ở cả ba cấp độ. Nhiều tình huống trong Atlas thực chất là thất bại về đạo đức và quản trị — đây là cầu nối giữa lý thuyết chuẩn mực và thực tế.</p>
      <div class="grid g2">${C.standards.map((s) => `<div class="card"><h3>Standard ${h(s.code)} — ${h(s.name)}</h3><p class="small" style="color:var(--ink-2)">${inl(s.desc)}</p>${(s.links || []).length ? `<div class="small"><b>Liên hệ:</b> ${s.links.map((id) => { const rr = A.resolve(id); return rr ? `<a href="${rr.href}">${h(rr.label)}</a>` : ''; }).join(' · ')}</div>` : ''}</div>`).join('')}</div>
    </div>`;
  };

  // ================= SỔ TAY & TIẾN ĐỘ =================
  V.notes = function (v) {
    const D = A.data, S = A.store.s;
    const cs = D.concepts;
    const by = (st) => cs.filter((c) => A.store.status(c.id) === st);
    const notes = cs.filter((c) => (S.concepts[c.id] || {}).note);
    const nAns = Object.keys(S.answers).filter((k) => (S.answers[k].text || '').trim()).length;
    const labs = [];
    Object.keys(S.labs).forEach((id) => (S.labs[id] || []).forEach((a) => labs.push(Object.assign({ sid: id }, a))));
    labs.sort((a, b) => b.ts - a.ts);
    const stale = cs.filter((c) => { const s = S.concepts[c.id]; return s && s.status === 'understood' && s.visited && Date.now() - s.visited > 21 * 864e5; });
    const list = (arr) => arr.length ? arr.map((c) => `<div class="small" style="padding:3px 0">${ui.cLink(c.id)} <span class="muted">· ${h(c.en)}</span></div>`).join('') : '<p class="muted small">Không có.</p>';
    v.innerHTML = `<div class="page">${ui.head('Sổ tay & tiến độ', 'Hành trình học của bạn', 'Mọi dữ liệu (trạng thái, ghi chú, câu trả lời, bài làm) được lưu ngay trong trình duyệt này. Hãy xuất bản sao lưu định kỳ.')}
      ${A.store.ok ? '' : '<div class="callout" style="border-color:var(--bad);background:var(--bad-soft)">Trình duyệt đang chặn lưu trữ cục bộ — dữ liệu sẽ mất khi đóng trang. Hãy mở ứng dụng ở cửa sổ thường (không ẩn danh) hoặc qua <code>http://localhost</code>.</div>'}
      <div class="stat-row"><div class="stat"><b>${by('understood').length}<span style="font-size:1rem">/${cs.length}</span></b><span>khái niệm đã hiểu</span></div><div class="stat"><b>${by('learning').length}</b><span>đang học</span></div><div class="stat"><b>${by('review').length}</b><span>cần ôn lại</span></div><div class="stat"><b>${nAns + labs.length}</b><span>câu trả lời & bài phân tích</span></div></div>
      <div class="grid g3">${D.domains.map((d) => { const ids = conceptsOfDomain(d.id).map((c) => c.id); return `<a class="card" href="#/domain/${d.id}"><div class="row">${ui.domChip(d.id)}<span class="muted small">${ids.filter((id) => A.store.status(id) === 'understood').length}/${ids.length}</span></div>${ui.bar(ids)}</a>`; }).join('')}</div>
      <div class="grid g3" style="margin-top:22px">
        <div class="card"><h3>Cần ôn lại</h3>${list(by('review'))}</div>
        <div class="card"><h3>Đang học</h3>${list(by('learning'))}</div>
        <div class="card"><h3>Đã hiểu nhưng lâu chưa xem lại</h3><p class="muted small">Hơn 21 ngày — ôn lại để chuyển vào trí nhớ dài hạn.</p>${list(stale)}</div>
      </div>
      <h2 style="margin-top:34px">Sổ tay tự do</h2>
      <p class="muted small">Ghi lại suy nghĩ khi đọc tin tức, báo cáo; tự liên kết bằng cú pháp <code>[[id-khái-niệm]]</code>, ví dụ <code>[[policy-rate]]</code>.</p>
      <div class="card"><input class="input" id="jt" placeholder="Tiêu đề (ví dụ: Đọc biên bản họp FOMC tháng này)"><textarea class="input" id="jb" style="margin-top:8px" placeholder="Nội dung…"></textarea><div class="row" style="margin-top:8px"><button class="btn primary" id="jadd">Thêm ghi chép</button></div></div>
      <div id="jlist" style="margin-top:12px"></div>
      <h2 style="margin-top:34px">Ghi chú theo khái niệm (${notes.length})</h2>
      ${notes.length ? notes.map((c) => `<div class="note-item"><div class="nt">${ui.cLink(c.id)}<span class="muted small">${A.fmtDate(S.concepts[c.id].ts)}</span></div><pre>${h(S.concepts[c.id].note)}</pre></div>`).join('') : '<p class="muted">Chưa có ghi chú. Mở một bài học và dùng ô “Ghi chú của tôi”.</p>'}
      <h2 style="margin-top:34px">Bài phân tích tình huống (${labs.length})</h2>
      ${labs.length ? labs.map((a) => `<div class="note-item"><div class="nt"><a href="#/lab/${a.sid}"><b>${h((A.idx.scenario[a.sid] || {}).title || a.sid)}</b></a><span class="muted small">${A.fmtDate(a.ts)}</span></div><div class="small muted">${RUBRIC.map((rb) => rb.label + ' ' + (a.scores && a.scores[rb.id] ? a.scores[rb.id] : '—')).join(' · ')}</div></div>`).join('') : '<p class="muted">Chưa có.</p>'}
      <h2 style="margin-top:34px">Sao lưu & khôi phục</h2>
      <div class="row"><button class="btn primary" id="exp">Xuất dữ liệu (JSON)</button><label class="btn">Nhập từ tệp…<input type="file" id="imp" accept="application/json,.json" hidden></label><button class="btn danger" id="rst">Xóa toàn bộ tiến độ</button></div>
      <p class="small muted" style="margin-top:8px">Lưu ý: dữ liệu gắn với cách bạn mở ứng dụng. Mở bằng tệp trực tiếp (file://) và qua localhost là hai kho lưu trữ khác nhau — dùng Xuất/Nhập để chuyển.</p>
    </div>`;
    function renderJournal() {
      const J = A.store.s.journal;
      $('#jlist', v).innerHTML = J.length ? J.slice().reverse().map((j) => `<div class="note-item"><div class="nt"><b>${h(j.title || 'Không tiêu đề')}</b><span class="row"><span class="muted small">${A.fmtDate(j.ts)}</span><button class="btn sm ghost danger" data-del="${h(j.id)}">Xóa</button></span></div><div class="small" style="margin-top:6px">${md(j.body)}</div></div>`).join('') : '<p class="muted small">Chưa có ghi chép.</p>';
    }
    renderJournal();
    $('#jadd', v).onclick = () => { const t = $('#jt', v).value.trim(), b = $('#jb', v).value.trim(); if (!t && !b) return; A.store.s.journal.push({ id: 'j' + Date.now(), title: t, body: b, ts: Date.now() }); A.store.save(); $('#jt', v).value = ''; $('#jb', v).value = ''; renderJournal(); };
    $('#jlist', v).onclick = (e) => { const b = e.target.closest('[data-del]'); if (!b) return; if (!confirm('Xóa ghi chép này? Không thể hoàn tác.')) return; A.store.s.journal = A.store.s.journal.filter((j) => j.id !== b.dataset.del); A.store.save(); renderJournal(); };
    $('#exp', v).onclick = () => ui.download('atlas-sao-luu-' + new Date().toISOString().slice(0, 10) + '.json', A.store.exportJSON());
    $('#imp', v).onchange = (e) => {
      const f = e.target.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => { try { if (!confirm('Nhập sẽ THAY THẾ toàn bộ tiến độ hiện tại bằng nội dung tệp. Tiếp tục?')) return; A.store.importJSON(rd.result); ui.toast('Đã khôi phục dữ liệu'); V.notes(v); A.refreshSide && A.refreshSide(); } catch (err) { alert('Không nhập được: ' + err.message); } };
      rd.readAsText(f);
    };
    $('#rst', v).onclick = () => { if (confirm('Xóa toàn bộ trạng thái học, ghi chú, câu trả lời và bài làm? Hãy xuất sao lưu trước nếu cần. Không thể hoàn tác.')) { A.store.reset(); V.notes(v); A.refreshSide && A.refreshSide(); } };
  };

  // ================= GIỚI THIỆU & PHƯƠNG PHÁP =================
  V.about = function (v) {
    const D = A.data;
    v.innerHTML = `<div class="page narrow">${ui.head('Phương pháp & hướng dẫn', 'Cách học với Atlas', 'Một giáo trình sống: đọc sâu, nối các mắt xích, rồi tự lập luận như người trong nghề.')}
      <h2>Mục tiêu</h2>
      <ol><li><b>Hiểu sâu</b> nền tảng kinh tế, tài chính, ngân hàng, chứng khoán và kinh tế chính trị.</li><li><b>Kết nối</b> quan hệ nhân quả giữa các khái niệm, các chủ thể và các nền kinh tế.</li><li><b>Thấm nhuần</b> thuật ngữ, cơ chế và cách tư duy của chuyên gia; vận dụng vào tình huống thực tế.</li></ol>
      <h2>Khung 9 bước của mỗi bài học</h2>
      <ol><li>Trực giác — một tình huống đời thường</li><li>Cơ chế cốt lõi — điều gì xảy ra bên dưới</li><li>Góc nhìn chuyên gia — nhà kinh tế, ngân hàng, nhà đầu tư, lãnh đạo doanh nghiệp diễn giải ra sao</li><li>Hệ quả tài chính — tiền, vốn, lợi nhuận, thanh khoản, rủi ro, giá tài sản</li><li>Tình huống Việt Nam</li><li>Đối chiếu quốc tế</li><li>Kết nối hệ thống — các quan hệ trên bản đồ</li><li>Tư duy phản biện — cách hiểu cạnh tranh, giới hạn, ngoại lệ</li><li>Kiểm tra hiểu biết — câu hỏi đòi hỏi lập luận</li></ol>
      <p>Cách học hiệu quả: đọc bài → tự viết lại ý chính vào “Ghi chú của tôi” → trả lời câu hỏi trước khi xem gợi ý → mở bản đồ để xem khái niệm đó “chảy” đi đâu → làm một tình huống trong phần Tư duy như chuyên gia.</p>
      <h2>Đọc bản đồ: các loại quan hệ</h2>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Loại</th><th>Ý nghĩa</th></tr></thead><tbody>${D.relTypes.map((t) => `<tr><td><span class="lg-line lg-${t.id}"></span> <b>${h(t.label)}</b></td><td>${h(t.desc)}${t.caution ? `<div class="muted small">${h(t.caution)}</div>` : ''}</td></tr>`).join('')}</tbody></table></div>
      <h2>Chính sách số liệu</h2>
      <ul><li>Số liệu thực tế luôn ghi <b>nguồn, đơn vị, tiền tệ và thời điểm</b>.</li><li>Số liệu minh họa được ghi rõ là <b>giả định</b> và chỉ dùng để giải thích cơ chế.</li><li>Nội dung biên soạn tháng 11/2026; số liệu có thể đã thay đổi — hãy kiểm tra nguồn gốc (NHNN, Cục Thống kê, IMF, World Bank, BIS, báo cáo doanh nghiệp) trước khi dùng cho quyết định thực tế.</li><li>Atlas là công cụ học tập, <b>không phải lời khuyên đầu tư</b>.</li></ul>
      <h2>Mở rộng nội dung</h2>
      <p>Toàn bộ nội dung nằm trong thư mục <code>content/</code> dưới dạng tệp JavaScript dễ đọc. Thêm một khái niệm = thêm một đối tượng vào <code>Atlas.add('concepts', [...])</code>; thêm một quan hệ = thêm một dòng vào <code>content/relations.js</code>. Xem <code>README.md</code> để biết cấu trúc đầy đủ và chạy <code>node tools/validate.js</code> để kiểm tra liên kết.</p>
      <p class="small muted">Kiểm tra nội dung lúc khởi động: ${A.issues.length ? `<b style="color:var(--bad)">${A.issues.length} vấn đề</b> (xem Console của trình duyệt).` : 'không phát hiện liên kết hỏng.'}</p>
      <h2>Phím tắt</h2>
      <ul><li><kbd>/</kbd> — tìm kiếm toàn cục</li><li>Trong thẻ ôn tập: <kbd>Space</kbd> lật / tiếp, <kbd>←</kbd> <kbd>→</kbd> chuyển thẻ, <kbd>Esc</kbd> đóng</li></ul>
    </div>`;
  };

  // ================= TÌM KIẾM =================
  const KIND = { concept: 'Khái niệm', jargon: 'Biệt ngữ', case: 'Tình huống', scenario: 'Tư duy', country: 'Quốc gia' };
  A.KIND = KIND;
  V.search = function (v, r) {
    const q = r.q.q || '', res = A.search(q);
    const groups = {}; res.forEach((x) => (groups[x.kind] = groups[x.kind] || []).push(x));
    v.innerHTML = `<div class="page narrow">${ui.head('Tìm kiếm', 'Kết quả cho “' + h(q) + '”', res.length + ' kết quả')}
      ${Object.keys(KIND).filter((k) => groups[k]).map((k) => `<h2>${KIND[k]} (${groups[k].length})</h2>${groups[k].map((x) => `<a class="vrow" href="${x.href}"><div class="vt"><b>${h(x.title)}</b><span class="vi">${h(x.sub)}</span></div></a>`).join('')}`).join('') || '<div class="empty">Không tìm thấy. Thử từ khóa khác hoặc tiếng Anh.</div>'}</div>`;
  };
  V.notfound = function (v) { v.innerHTML = `<div class="page narrow">${ui.head('404', 'Không tìm thấy trang', 'Liên kết có thể đã thay đổi.')}<a class="btn" href="#/map">Về bản đồ tri thức</a></div>`; };
})();
