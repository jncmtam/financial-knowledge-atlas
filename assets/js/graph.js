/* Financial Knowledge Atlas — bản đồ tri thức: mô phỏng lực + SVG, không phụ thuộc thư viện ngoài */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  function mk(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    if (attrs) for (var k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function rng(seed) { var s = seed >>> 0; return function () { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }
  var ARROW = { causal: 1, conditional: 1, prereq: 1 };

  /* Mô phỏng lực kiểu d3-force (liên kết, đẩy, hút cụm, va chạm). */
  function simulate(nodes, links, centers, o) {
    var R = rng(11);
    nodes.forEach(function (n) {
      var c = centers[n.domain];
      if (n.x == null) { n.x = c.x + (R() - 0.5) * 260; n.y = c.y + (R() - 0.5) * 260; }
      n.vx = 0; n.vy = 0;
    });
    var byId = {}; nodes.forEach(function (n) { byId[n.id] = n; });
    var L = links.map(function (l) { return { s: byId[l.s], t: byId[l.t], d: l.d, k: l.k }; }).filter(function (l) { return l.s && l.t && l.s !== l.t; });
    var cnt = {}; L.forEach(function (l) { cnt[l.s.id] = (cnt[l.s.id] || 0) + 1; cnt[l.t.id] = (cnt[l.t.id] || 0) + 1; });
    L.forEach(function (l) { l.bias = cnt[l.s.id] / (cnt[l.s.id] + cnt[l.t.id]); });
    var ticks = o.ticks, alpha = 1, decay = 1 - Math.pow(0.001, 1 / ticks), vDecay = 0.58;
    for (var tick = 0; tick < ticks; tick++) {
      alpha += -alpha * decay;
      L.forEach(function (l) {
        var x = l.t.x + l.t.vx - l.s.x - l.s.vx, y = l.t.y + l.t.vy - l.s.y - l.s.vy;
        var d = Math.sqrt(x * x + y * y) || 1e-6; d = (d - l.d) / d * alpha * l.k;
        x *= d; y *= d;
        l.t.vx -= x * l.bias; l.t.vy -= y * l.bias; l.s.vx += x * (1 - l.bias); l.s.vy += y * (1 - l.bias);
      });
      var i, j, a, b, x, y, l2, w;
      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        for (j = i + 1; j < nodes.length; j++) {
          b = nodes[j]; x = b.x - a.x; y = b.y - a.y; l2 = x * x + y * y;
          if (l2 < 1) { x = R() - 0.5; y = R() - 0.5; l2 = x * x + y * y + 0.01; }
          if (l2 > o.chargeMax2) continue;
          w = o.charge * alpha / l2;
          a.vx += x * w; a.vy += y * w; b.vx -= x * w; b.vy -= y * w;
        }
      }
      nodes.forEach(function (n) { var c = centers[n.domain]; n.vx += (c.x - n.x) * o.gravity * alpha; n.vy += (c.y - n.y) * o.gravity * alpha; });
      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        for (j = i + 1; j < nodes.length; j++) {
          b = nodes[j];
          var r = a.cr + b.cr;
          x = (b.x + b.vx) - (a.x + a.vx); y = ((b.y + b.vy) - (a.y + a.vy)) * 1.9; // nhãn rộng theo chiều ngang
          l2 = x * x + y * y;
          if (l2 < r * r) {
            var l = Math.sqrt(l2) || 1e-3, m = (r - l) / l * 0.5; x *= m; y *= m / 1.9;
            if (!a.fixed) { a.vx -= x; a.vy -= y; } if (!b.fixed) { b.vx += x; b.vy += y; }
          }
        }
      }
      nodes.forEach(function (n) { if (n.fixed) { n.vx = n.vy = 0; return; } n.x += (n.vx *= vDecay); n.y += (n.vy *= vDecay); });
    }
  }

  function wrapLabel(s, max) {
    if (s.length <= max) return [s];
    var w = s.split(' '), best = [s], bestLen = Infinity;
    for (var i = 1; i < w.length; i++) {
      var a = w.slice(0, i).join(' '), b = w.slice(i).join(' '), m = Math.max(a.length, b.length);
      if (m < bestLen) { bestLen = m; best = [a, b]; }
    }
    return best;
  }

  function AtlasGraph(host, opt) {
    this.A = window.Atlas;
    this.host = host;
    this.opt = opt || {};
    this.t = { x: 0, y: 0, k: 1 };
    this.collapsed = new Set(this.opt.collapsed || []);
    this.types = new Set(this.opt.types || ['causal', 'conditional', 'correlation', 'contrast', 'related']);
    this.levels = new Set([1, 2, 3]);
    this.selected = null;
    this.highlight = null;
    this.chain = null;
    this.ensureLayout();
    this.buildDom();
    this.render();
    var self = this;
    requestAnimationFrame(function () { self.fit(); });
  }
  AtlasGraph.layout = null;

  AtlasGraph.prototype.ensureLayout = function (force) {
    if (AtlasGraph.layout && !force) return;
    var A = this.A, D = A.data, nodes = [], links = [], centers = {};
    var n = D.domains.length;
    D.domains.forEach(function (d, i) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / n;
      centers[d.id] = { x: Math.cos(a) * 720, y: Math.sin(a) * 470 };
      nodes.push({ id: 'hub:' + d.id, domain: d.id, hub: true, x: centers[d.id].x, y: centers[d.id].y, fixed: true, cr: 62 });
    });
    D.concepts.forEach(function (c) { nodes.push({ id: c.id, domain: c.domain, cr: 46 }); links.push({ s: 'hub:' + c.domain, t: c.id, d: 150, k: 0.22 }); });
    A.rels.forEach(function (r) {
      if (r.type === 'prereq') return;
      var cf = A.idx.concept[r.f], ct = A.idx.concept[r.t]; if (!cf || !ct) return;
      var same = cf.domain === ct.domain;
      links.push({ s: r.f, t: r.t, d: same ? 130 : 300, k: same ? 0.12 : 0.02 });
    });
    simulate(nodes, links, centers, { charge: -2600, chargeMax2: 600 * 600, gravity: 0.045, ticks: 480 });
    AtlasGraph.layout = {};
    nodes.forEach(function (nd) { AtlasGraph.layout[nd.id] = { x: nd.x, y: nd.y }; });
  };
  AtlasGraph.prototype.pos = function (id) { return AtlasGraph.layout[id] || { x: 0, y: 0 }; };
  AtlasGraph.prototype.radius = function (id) {
    if (id.indexOf('hub:') === 0) return 30;
    var c = this.A.idx.concept[id];
    return 9 + Math.min(9, (c ? c._deg : 0) * 0.65);
  };
  AtlasGraph.prototype.domainOf = function (id) { return id.indexOf('hub:') === 0 ? id.slice(4) : (this.A.idx.concept[id] || {}).domain; };

  AtlasGraph.prototype.buildDom = function () {
    this.host.innerHTML = '';
    var svg = (this.svg = mk('svg', { class: 'graph-svg', role: 'application', 'aria-label': 'Bản đồ tri thức tương tác' }, this.host));
    var defs = mk('defs', null, svg);
    ['causal', 'conditional', 'prereq', 'chain', 'path'].forEach(function (tp) {
      var big = tp === 'chain' || tp === 'path';
      var m = mk('marker', { id: 'arr-' + tp, viewBox: '0 0 10 10', refX: 8.6, refY: 5, markerWidth: big ? 15 : 10, markerHeight: big ? 15 : 10, markerUnits: 'userSpaceOnUse', orient: 'auto' }, defs);
      mk('path', { d: 'M0,0.6 L10,5 L0,9.4 z', class: 'ah ah-' + tp }, m);
    });
    this.vp = mk('g', { class: 'viewport' }, svg);
    this.gHub = mk('g', { class: 'hub-links' }, this.vp);
    this.gEdges = mk('g', { class: 'edges' }, this.vp);
    this.gChain = mk('g', { class: 'chain-layer' }, this.vp);
    this.gNodes = mk('g', { class: 'nodes' }, this.vp);
    this.gBadges = mk('g', { class: 'badges' }, this.vp);
    this.bindEvents();
  };

  /* ---------- kết xuất ---------- */
  AtlasGraph.prototype.render = function () {
    var self = this, A = this.A;
    this.gNodes.innerHTML = ''; this.gEdges.innerHTML = ''; this.gHub.innerHTML = '';
    this.nodeEls = {}; this.edgeEls = {}; this.hubLines = [];
    var vis = (this.vis = new Set());
    A.data.domains.forEach(function (d) { vis.add('hub:' + d.id); });
    A.data.concepts.forEach(function (c) { if (!self.collapsed.has(c.domain) && self.levels.has(c.level)) vis.add(c.id); });
    var agg = {};
    A.rels.forEach(function (r) {
      if (!self.types.has(r.type)) return;
      var cf = A.idx.concept[r.f], ct = A.idx.concept[r.t]; if (!cf || !ct) return;
      var f = self.collapsed.has(cf.domain) ? 'hub:' + cf.domain : r.f;
      var t = self.collapsed.has(ct.domain) ? 'hub:' + ct.domain : r.t;
      if (!vis.has(f) || !vis.has(t) || f === t) return;
      var isAgg = f.indexOf('hub:') === 0 || t.indexOf('hub:') === 0;
      var key = isAgg ? 'agg:' + f + '>' + t + ':' + r.type : r.id;
      (agg[key] = agg[key] || { id: key, f: f, t: t, type: r.type, rels: [], agg: isAgg }).rels.push(r);
    });
    this.edges = Object.keys(agg).map(function (k) { return agg[k]; });
    var pairCount = {};
    this.edges.forEach(function (e) {
      var pk = e.f < e.t ? e.f + '|' + e.t : e.t + '|' + e.f;
      var idx = pairCount[pk] = (pairCount[pk] || 0) + 1;
      e._curv = 0.1 + (idx - 1) * 0.12;
    });
    A.data.concepts.forEach(function (c) {
      if (!vis.has(c.id)) return;
      var ln = mk('line', { class: 'hub-link hl-' + c.domain }, self.gHub);
      self.hubLines.push({ el: ln, id: c.id, hub: 'hub:' + c.domain });
    });
    this.edges.forEach(function (e) { self.drawEdge(e); });
    vis.forEach(function (id) { self.drawNode(id); });
    this.updatePositions();
    this.applyState();
    if (this.chain) this.drawChain();
  };

  AtlasGraph.prototype.drawEdge = function (e) {
    var g = mk('g', { class: 'edge-g et-' + e.type + (e.agg ? ' agg' : ''), 'data-id': e.id }, this.gEdges);
    var p = mk('path', { class: 'edge', 'marker-end': ARROW[e.type] ? 'url(#arr-' + e.type + ')' : null }, g);
    if (e.agg && e.rels.length > 1) p.style.strokeWidth = Math.min(7, 1.4 + e.rels.length * 0.7);
    var hit = mk('path', { class: 'edge-hit' }, g);
    var r0 = e.rels[0], A = this.A;
    var tt = mk('title', null, g);
    tt.textContent = e.agg ? e.rels.length + ' quan hệ (' + (A.idx.relType[e.type] || {}).label + ')' : (A.idx.concept[r0.f].vi + ' → ' + A.idx.concept[r0.t].vi + ': ' + (r0.label || ''));
    var lab = null;
    if (e.agg && e.rels.length > 1) { lab = mk('text', { class: 'edge-count' }, g); lab.textContent = e.rels.length; }
    this.edgeEls[e.id] = { g: g, p: p, hit: hit, lab: lab, e: e };
  };

  AtlasGraph.prototype.drawNode = function (id) {
    var A = this.A, isHub = id.indexOf('hub:') === 0, dom = this.domainOf(id), r = this.radius(id);
    var g = mk('g', { class: 'node ' + (isHub ? 'hub' : 'concept') + ' nd-' + dom, 'data-id': id, tabindex: 0, role: 'button' }, this.gNodes);
    var title = mk('title', null, g);
    if (isHub) {
      var d = A.idx.domain[dom];
      var cnt = A.data.concepts.filter(function (c) { return c.domain === dom; }).length;
      var collapsed = this.collapsed.has(dom);
      g.classList.toggle('is-collapsed', collapsed);
      g.setAttribute('aria-expanded', !collapsed);
      g.setAttribute('aria-label', d.name);
      mk('circle', { r: r + 7, class: 'hub-halo' }, g);
      mk('circle', { r: r, class: 'node-c' }, g);
      var lt = mk('text', { class: 'hub-letter', dy: '0.36em' }, g); lt.textContent = dom;
      var lines = wrapLabel(d.short, 18);
      var tx = mk('text', { class: 'hub-label', y: r + 22 }, g);
      lines.forEach(function (s, i) { var ts = mk('tspan', { x: 0, dy: i ? '1.15em' : 0 }, tx); ts.textContent = s; });
      if (collapsed) { var ct = mk('text', { class: 'hub-count', y: r + 22 + lines.length * 17 + 2 }, g); ct.textContent = '+' + cnt + ' khái niệm · nhấp để mở'; }
      title.textContent = d.name + (collapsed ? ' — đang thu gọn' : ' — nhấp để thu gọn');
    } else {
      var c = A.idx.concept[id];
      g.setAttribute('aria-label', c.vi);
      mk('circle', { r: r + 4.5, class: 'ring' }, g);
      mk('circle', { r: r, class: 'node-c' }, g);
      var tx2 = mk('text', { class: 'node-label', y: r + 15 }, g);
      wrapLabel(c.short || c.vi, 17).forEach(function (s, i) { var ts = mk('tspan', { x: 0, dy: i ? '1.12em' : 0 }, tx2); ts.textContent = s; });
      title.textContent = c.vi + ' — ' + c.en;
    }
    this.nodeEls[id] = g;
  };

  AtlasGraph.prototype.edgePath = function (e) {
    var a = this.pos(e.f), b = this.pos(e.t);
    var dx = b.x - a.x, dy = b.y - a.y;
    var cx = (a.x + b.x) / 2 - dy * e._curv, cy = (a.y + b.y) / 2 + dx * e._curv;
    var s = shorten(a, cx, cy, this.radius(e.f) + 3), t = shorten(b, cx, cy, this.radius(e.t) + (ARROW[e.type] ? 7 : 3));
    return { d: 'M' + s.x.toFixed(1) + ',' + s.y.toFixed(1) + ' Q' + cx.toFixed(1) + ',' + cy.toFixed(1) + ' ' + t.x.toFixed(1) + ',' + t.y.toFixed(1), mx: 0.25 * s.x + 0.5 * cx + 0.25 * t.x, my: 0.25 * s.y + 0.5 * cy + 0.25 * t.y };
  };
  function shorten(p, cx, cy, r) { var dx = cx - p.x, dy = cy - p.y, l = Math.sqrt(dx * dx + dy * dy) || 1; return { x: p.x + dx / l * r, y: p.y + dy / l * r }; }

  AtlasGraph.prototype.updatePositions = function () {
    var self = this;
    Object.keys(this.nodeEls).forEach(function (id) { var p = self.pos(id); self.nodeEls[id].setAttribute('transform', 'translate(' + p.x.toFixed(1) + ',' + p.y.toFixed(1) + ')'); });
    Object.keys(this.edgeEls).forEach(function (id) {
      var o = self.edgeEls[id], ep = self.edgePath(o.e);
      o.p.setAttribute('d', ep.d); o.hit.setAttribute('d', ep.d);
      if (o.lab) { o.lab.setAttribute('x', ep.mx.toFixed(1)); o.lab.setAttribute('y', (ep.my + 4).toFixed(1)); }
    });
    this.hubLines.forEach(function (h) { var a = self.pos(h.hub), b = self.pos(h.id); h.el.setAttribute('x1', a.x); h.el.setAttribute('y1', a.y); h.el.setAttribute('x2', b.x); h.el.setAttribute('y2', b.y); });
    if (this.chain) this.drawChain();
  };

  AtlasGraph.prototype.applyState = function () {
    var self = this, sel = this.selected, keepN = null, keepE = null;
    if (this.highlight) { keepN = this.highlight.nodes; keepE = this.highlight.edges; }
    else if (sel && sel.kind === 'node') {
      keepN = new Set([sel.id]); keepE = new Set();
      this.edges.forEach(function (e) { if (e.f === sel.id || e.t === sel.id) { keepE.add(e.id); keepN.add(e.f); keepN.add(e.t); } });
    } else if (sel && sel.kind === 'edge' && this.edgeEls[sel.id]) {
      var e = this.edgeEls[sel.id].e; keepN = new Set([e.f, e.t]); keepE = new Set([e.id]);
    }
    var statusFn = this.opt.status;
    Object.keys(this.nodeEls).forEach(function (id) {
      var el = self.nodeEls[id];
      el.classList.toggle('dim', !!keepN && !keepN.has(id));
      el.classList.toggle('sel', !!sel && sel.id === id);
      if (statusFn && id.indexOf('hub:') !== 0) el.setAttribute('data-status', statusFn(id));
    });
    Object.keys(this.edgeEls).forEach(function (id) {
      var o = self.edgeEls[id];
      o.g.classList.toggle('dim', !!keepE && !keepE.has(id));
      o.g.classList.toggle('hl', !!keepE && keepE.has(id));
      o.g.classList.toggle('sel', !!sel && sel.kind === 'edge' && sel.id === id);
    });
    this.gHub.classList.toggle('dim', !!keepN);
  };

  /* ---------- lộ trình / đường đi ---------- */
  AtlasGraph.prototype.showChain = function (ids, kind, relations) {
    var self = this;
    ids.forEach(function (id) { var d = self.domainOf(id); if (self.collapsed.has(d)) self.collapsed.delete(d); var c = self.A.idx.concept[id]; if (c && !self.levels.has(c.level)) self.levels.add(c.level); });
    this.chain = { ids: ids, kind: kind || 'chain', step: -1, relations: relations };
    this.selected = null;
    this.render();
    var nodes = new Set(ids), edges = new Set();
    if (relations) relations.forEach(function (r) { if (r) edges.add(r.id); });
    else for (var i = 0; i < ids.length - 1; i++) this.edges.forEach(function (e) { if ((e.f === ids[i] && e.t === ids[i + 1]) || (e.t === ids[i] && e.f === ids[i + 1])) edges.add(e.id); });
    this.highlight = { nodes: nodes, edges: edges };
    this.applyState();
    this.fit(ids);
  };
  AtlasGraph.prototype.setChainStep = function (i) { if (!this.chain) return; this.chain.step = i; this.drawChain(); };
  AtlasGraph.prototype.drawChain = function () {
    var self = this, ch = this.chain;
    this.gChain.innerHTML = ''; this.gBadges.innerHTML = '';
    if (!ch) return;
    var ids = ch.ids;
    for (var i = 0; i < ids.length - 1; i++) {
      var rel = ch.relations && ch.relations[i];
      var e = rel ? { f: rel.f, t: rel.t, type: rel.type, _curv: 0.06 } : { f: ids[i], t: ids[i + 1], type: 'causal', _curv: 0.06 };
      var ep = this.edgePath(e);
      var cls = 'chain-seg et-' + e.type + (ch.kind === 'path' ? ' path' : '') + (ch.step === i + 1 ? ' active' : '') + (ch.step > 0 && ch.step !== i + 1 ? ' faded' : '');
      mk('path', { d: ep.d, class: cls, 'marker-end': ARROW[e.type] ? 'url(#arr-' + (ch.kind === 'path' ? 'path' : 'chain') + ')' : null }, this.gChain);
    }
    ids.forEach(function (id, idx) {
      var p = self.pos(id), r = self.radius(id);
      var g = mk('g', { class: 'badge' + (ch.step === idx ? ' active' : ''), transform: 'translate(' + (p.x - r - 9).toFixed(1) + ',' + (p.y - r - 9).toFixed(1) + ')' }, self.gBadges);
      mk('circle', { r: 11 }, g);
      var t = mk('text', { dy: '0.35em' }, g); t.textContent = idx + 1;
    });
  };
  AtlasGraph.prototype.clearChain = function () { this.chain = null; this.highlight = null; this.gChain.innerHTML = ''; this.gBadges.innerHTML = ''; this.applyState(); };
  AtlasGraph.prototype.setHighlight = function (nodes, relIds) {
    var self = this;
    nodes.forEach(function (id) {
      var c = self.A.idx.concept[id];
      if (c) { self.collapsed.delete(c.domain); self.levels.add(c.level); }
    });
    this.selected = null;
    this.chain = null; this.gChain.innerHTML = ''; this.gBadges.innerHTML = '';
    this.render();
    this.highlight = { nodes: new Set(nodes), edges: new Set(relIds || []) };
    this.applyState();
    this.fit(nodes);
  };

  /* ---------- điều khiển ---------- */
  AtlasGraph.prototype.applyTransform = function () {
    this.vp.setAttribute('transform', 'translate(' + this.t.x.toFixed(1) + ',' + this.t.y.toFixed(1) + ') scale(' + this.t.k.toFixed(4) + ')');
    this.svg.style.setProperty('--map-zoom', this.t.k);
    this.svg.classList.toggle('far', this.t.k < 0.5);
  };
  AtlasGraph.prototype.size = function () { var r = this.svg.getBoundingClientRect(); return { w: r.width, h: r.height, left: r.left, top: r.top }; };
  AtlasGraph.prototype.zoomAt = function (px, py, f) {
    var k0 = this.t.k, k = Math.max(0.15, Math.min(3, k0 * f));
    this.t.x = px - (px - this.t.x) * k / k0; this.t.y = py - (py - this.t.y) * k / k0; this.t.k = k;
    this.applyTransform();
  };
  AtlasGraph.prototype.zoomBy = function (f) { var s = this.size(); this.zoomAt(s.w / 2, s.h / 2, f); };
  AtlasGraph.prototype.fit = function (ids) {
    var s = this.size(); if (!s.w || !s.h) return;
    var self = this, list = (ids && ids.length ? ids : Array.from(this.vis || []));
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    list.forEach(function (id) {
      var p = self.pos(id), mx = id.indexOf('hub:') === 0 ? 115 : 80; // nửa bề rộng nhãn (nhãn cụm dài hơn nhãn khái niệm)
      x0 = Math.min(x0, p.x - mx); x1 = Math.max(x1, p.x + mx); y0 = Math.min(y0, p.y - 40); y1 = Math.max(y1, p.y + 70);
    });
    if (!isFinite(x0)) return;
    var k = Math.min((s.w - 40) / (x1 - x0), (s.h - 40) / (y1 - y0));
    // Khi thu nhỏ xa, nhãn cụm được giữ cỡ chữ cố định trên màn hình (CSS --map-zoom),
    // nên cần chừa thêm lề tính bằng pixel màn hình để nhãn ở mép không bị cắt.
    if (k < 0.5) k = Math.min((s.w - 150) / (x1 - x0), (s.h - 70) / (y1 - y0));
    k = Math.max(0.15, Math.min(ids && ids.length === 1 ? 1.3 : 1.15, k));
    this.t.k = k; this.t.x = s.w / 2 - (x0 + x1) / 2 * k; this.t.y = s.h / 2 - (y0 + y1) / 2 * k;
    this.applyTransform();
  };
  AtlasGraph.prototype.centerOn = function (id, minK) {
    var s = this.size(), p = this.pos(id);
    this.t.k = Math.max(this.t.k, minK || 0.95);
    this.t.x = s.w / 2 - p.x * this.t.k; this.t.y = s.h / 2 - p.y * this.t.k;
    this.applyTransform();
  };
  AtlasGraph.prototype.focus = function (id) {
    var c = this.A.idx.concept[id]; if (!c) return;
    var changed = false;
    if (this.collapsed.has(c.domain)) { this.collapsed.delete(c.domain); changed = true; }
    if (!this.levels.has(c.level)) { this.levels.add(c.level); changed = true; }
    if (changed) this.render();
    this.select({ kind: 'node', id: id });
    this.centerOn(id, 0.95);
  };
  AtlasGraph.prototype.select = function (sel, silent) {
    this.selected = sel;
    if (!this.chain) this.highlight = null;
    this.applyState();
    if (!silent && this.opt.onSelect) this.opt.onSelect(sel);
  };
  AtlasGraph.prototype.selectEdgeForRel = function (relId) {
    var r = this.A.relById[relId]; if (!r) return;
    if (!this.types.has(r.type)) { this.types.add(r.type); }
    var self = this; [r.f, r.t].forEach(function (id) { var d = self.domainOf(id); if (self.collapsed.has(d)) self.collapsed.delete(d); var c = self.A.idx.concept[id]; if (c) self.levels.add(c.level); });
    this.render();
    if (this.opt.onTypesChanged) this.opt.onTypesChanged();
    this.select({ kind: 'edge', id: relId });
  };
  AtlasGraph.prototype.setTypes = function (set) { this.types = new Set(set); this.render(); };
  AtlasGraph.prototype.setLevels = function (set) { this.levels = new Set(set); this.render(); };
  AtlasGraph.prototype.toggleCollapse = function (dom) { if (this.collapsed.has(dom)) this.collapsed.delete(dom); else this.collapsed.add(dom); this.selected = null; this.render(); };
  AtlasGraph.prototype.collapseAll = function () { var self = this; this.A.data.domains.forEach(function (d) { self.collapsed.add(d.id); }); this.selected = null; this.clearChain(); this.render(); this.fit(); };
  AtlasGraph.prototype.expandAll = function () { this.collapsed.clear(); this.render(); this.fit(); };
  AtlasGraph.prototype.relayout = function () { this.ensureLayout(true); this.render(); this.fit(); };

  AtlasGraph.prototype.bindEvents = function () {
    var self = this, svg = this.svg, ptrs = new Map(), drag = null, pinch = null;
    svg.addEventListener('wheel', function (e) {
      e.preventDefault();
      var s = self.size(), f = Math.exp(-e.deltaY * (e.ctrlKey ? 0.012 : 0.0016));
      self.zoomAt(e.clientX - s.left, e.clientY - s.top, f);
    }, { passive: false });
    svg.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      try { svg.setPointerCapture(e.pointerId); } catch (err) { /* bỏ qua */ }
      if (ptrs.size === 2) { var v = Array.from(ptrs.values()); pinch = { d: Math.hypot(v[0].x - v[1].x, v[0].y - v[1].y), k: self.t.k }; drag = null; return; }
      var nodeG = e.target.closest('.node'), edgeG = e.target.closest('.edge-g');
      drag = { sx: e.clientX, sy: e.clientY, moved: false, node: nodeG ? nodeG.getAttribute('data-id') : null, edge: !nodeG && edgeG ? edgeG.getAttribute('data-id') : null, tx: self.t.x, ty: self.t.y };
      if (drag.node) {
        drag.start = {};
        var ids = [drag.node];
        if (drag.node.indexOf('hub:') === 0) { var dom = drag.node.slice(4); self.A.data.concepts.forEach(function (c) { if (c.domain === dom) ids.push(c.id); }); }
        ids.forEach(function (id) { var p = self.pos(id); drag.start[id] = { x: p.x, y: p.y }; });
      }
    });
    svg.addEventListener('pointermove', function (e) {
      if (!ptrs.has(e.pointerId)) return;
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch && ptrs.size === 2) {
        var v = Array.from(ptrs.values()), d = Math.hypot(v[0].x - v[1].x, v[0].y - v[1].y), s = self.size();
        self.zoomAt((v[0].x + v[1].x) / 2 - s.left, (v[0].y + v[1].y) / 2 - s.top, (pinch.k * d / pinch.d) / self.t.k);
        return;
      }
      if (!drag) return;
      var dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
      if (!drag.moved && Math.hypot(dx, dy) > 4) { drag.moved = true; svg.classList.add('dragging'); }
      if (!drag.moved) return;
      if (drag.node) {
        Object.keys(drag.start).forEach(function (id) { var p = self.pos(id), st = drag.start[id]; p.x = st.x + dx / self.t.k; p.y = st.y + dy / self.t.k; });
        self.updatePositions();
      } else { self.t.x = drag.tx + dx; self.t.y = drag.ty + dy; self.applyTransform(); }
    });
    function up(e) {
      ptrs.delete(e.pointerId);
      if (pinch) { if (ptrs.size < 2) pinch = null; drag = null; return; }
      if (!drag) return;
      svg.classList.remove('dragging');
      if (!drag.moved && e.type !== 'pointercancel') {
        if (drag.node) self.clickNode(drag.node);
        else if (drag.edge) self.select({ kind: 'edge', id: drag.edge });
        else self.select(null);
      }
      drag = null;
    }
    svg.addEventListener('pointerup', up);
    svg.addEventListener('pointercancel', up);
    svg.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var n = e.target.closest && e.target.closest('.node'); if (!n) return;
      e.preventDefault();
      var id = n.getAttribute('data-id');
      self.clickNode(id);
      if (self.nodeEls[id]) self.nodeEls[id].focus({ preventScroll: true });
    });
  };
  AtlasGraph.prototype.clickNode = function (id) {
    if (id.indexOf('hub:') === 0) {
      var dom = id.slice(4);
      this.toggleCollapse(dom);
      if (this.opt.onHub) this.opt.onHub(dom, this.collapsed.has(dom));
      return;
    }
    this.select({ kind: 'node', id: id });
  };
  AtlasGraph.prototype.edgeById = function (id) { return this.edgeEls[id] ? this.edgeEls[id].e : null; };

  window.AtlasGraph = AtlasGraph;
})();
