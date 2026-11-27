/* Financial Knowledge Atlas — lõi: kho dữ liệu, chỉ mục, markdown tối giản, lưu trữ cục bộ */
(function () {
  'use strict';
  var A = (window.Atlas = window.Atlas || {});
  var D = (A.data = {
    domains: [], categories: [], levels: [], relTypes: [], concepts: [], relations: [], chains: [],
    jargon: [], cases: [], scenarios: [], countries: [], countryDims: [], worldFactors: [], cfa: null
  });

  /** Đăng ký nội dung. Mảng được nối thêm; đối tượng thay thế. */
  A.add = function (kind, items) {
    if (Array.isArray(items)) { D[kind] = (D[kind] || []).concat(items); }
    else { D[kind] = items; }
  };

  // ---------------- tiện ích ----------------
  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  var esc = (A.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ESC[c]; }); });
  A.norm = function (s) {
    return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  };
  A.STATUS = [
    { id: 'new', label: 'Chưa học' },
    { id: 'learning', label: 'Đang học' },
    { id: 'understood', label: 'Đã hiểu' },
    { id: 'review', label: 'Cần ôn lại' }
  ];
  A.statusLabel = function (id) { var s = A.STATUS.filter(function (x) { return x.id === id; })[0]; return s ? s.label : id; };

  // ---------------- chỉ mục ----------------
  A.build = function () {
    var I = (A.idx = { domain: {}, category: {}, level: {}, relType: {}, concept: {}, jargon: {}, case: {}, scenario: {}, country: {}, chain: {} });
    D.domains.forEach(function (x) { I.domain[x.id] = x; });
    D.categories.forEach(function (x) { I.category[x.id] = x; });
    D.levels.forEach(function (x) { I.level[x.id] = x; });
    D.relTypes.forEach(function (x) { I.relType[x.id] = x; });
    D.concepts.forEach(function (x, i) { x._i = i; I.concept[x.id] = x; });
    D.jargon.forEach(function (x) { I.jargon[x.id] = x; });
    D.cases.forEach(function (x) { I.case[x.id] = x; });
    D.scenarios.forEach(function (x) { I.scenario[x.id] = x; });
    D.countries.forEach(function (x) { I.country[x.id] = x; });
    D.chains.forEach(function (x) { I.chain[x.id] = x; });

    var rels = [];
    D.relations.forEach(function (r, i) { rels.push(Object.assign({ id: 'r' + i }, r)); });
    D.concepts.forEach(function (c) {
      (c.prereq || []).forEach(function (p) {
        var pc = I.concept[p];
        rels.push({
          id: 'p:' + p + '>' + c.id, f: p, t: c.id, type: 'prereq', derived: true,
          label: 'là nền tảng để hiểu',
          why: 'Cần nắm vững **' + (pc ? pc.vi : p) + '** trước khi học sâu **' + c.vi + '**: khái niệm sau sử dụng trực tiếp các định nghĩa và cơ chế của khái niệm trước. Đây là quan hệ sư phạm (thứ tự học), không phải quan hệ kinh tế.'
        });
      });
    });
    A.rels = rels; A.relById = {}; A.out = {}; A.inn = {};
    rels.forEach(function (r) {
      A.relById[r.id] = r;
      (A.out[r.f] = A.out[r.f] || []).push(r);
      (A.inn[r.t] = A.inn[r.t] || []).push(r);
    });
    D.concepts.forEach(function (c) {
      var n = 0;
      (A.out[c.id] || []).concat(A.inn[c.id] || []).forEach(function (r) { if (r.type !== 'prereq') n++; });
      c._deg = n;
    });
    A.issues = A.validate();
    if (A.issues.length) console.warn('[Atlas] Kiểm tra nội dung phát hiện ' + A.issues.length + ' vấn đề:\n' + A.issues.join('\n'));
    buildSearch();
  };

  A.cfaArea = function (code) {
    if (!D.cfa) return null;
    return D.cfa.areas.filter(function (a) { return a.code === code; })[0] || null;
  };

  /** Phân giải một id bất kỳ thành liên kết. */
  A.resolve = function (id) {
    var I = A.idx;
    if (I.concept[id]) return { kind: 'concept', item: I.concept[id], href: '#/concept/' + id, label: I.concept[id].vi };
    if (I.case[id]) return { kind: 'case', item: I.case[id], href: '#/case/' + id, label: I.case[id].title };
    if (I.jargon[id]) return { kind: 'jargon', item: I.jargon[id], href: '#/vocab?j=' + id, label: I.jargon[id].vi || I.jargon[id].en };
    if (I.scenario[id]) return { kind: 'scenario', item: I.scenario[id], href: '#/lab/' + id, label: I.scenario[id].title };
    if (I.country[id]) return { kind: 'country', item: I.country[id], href: '#/world?c=' + id, label: I.country[id].name };
    if (I.chain[id]) return { kind: 'chain', item: I.chain[id], href: '#/map?chain=' + id, label: I.chain[id].title };
    if (I.domain[id]) return { kind: 'domain', item: I.domain[id], href: '#/domain/' + id, label: I.domain[id].name };
    return null;
  };

  // ---------------- markdown tối giản ----------------
  function inline(s) {
    s = esc(s);
    s = s.replace(/\[\[([^\]|]+?)(?:\|([^\]]+))?\]\]/g, function (m, id, label) {
      var r = A.resolve(id.trim());
      if (!r) return '<span class="broken" title="Liên kết chưa có nội dung">' + (label || id) + '</span>';
      return '<a class="xref xref-' + r.kind + '" href="' + r.href + '">' + (label || esc(r.label)) + '</a>';
    });
    s = s.replace(/\*\*([^*]+?)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[\s(“"'])\*([^*\s][^*]*?)\*(?=[\s).,;:!?”"']|$)/g, '$1<em>$2</em>');
    return s;
  }
  A.inline = inline;
  A.source = function (s) {
    var link = String(s || '').match(/^\[([^\]]+)\]\((https:\/\/\S+)\)$/);
    if (!link) return inline(s);
    try {
      var url = new URL(link[2]);
      return '<a href="' + esc(url.href) + '" target="_blank" rel="noopener noreferrer">' + esc(link[1]) + '</a>';
    } catch (e) { return inline(s); }
  };
  var SPECIAL = /^([-•]\s|\d+[.)]\s|>|\||=\s|###\s)/;
  function table(rows) {
    var cells = function (r) { return r.replace(/^\|/, '').replace(/\|$/, '').split('|').map(function (c) { return c.trim(); }); };
    var body = rows.filter(function (r) { return !/^\|\s*:?-{2,}/.test(r); });
    if (!body.length) return '';
    var html = '<div class="tbl-wrap"><table class="md-table"><thead><tr>' + cells(body[0]).map(function (c) { return '<th>' + inline(c) + '</th>'; }).join('') + '</tr></thead><tbody>';
    body.slice(1).forEach(function (r) { html += '<tr>' + cells(r).map(function (c) { return '<td>' + inline(c) + '</td>'; }).join('') + '</tr>'; });
    return html + '</tbody></table></div>';
  }
  A.md = function (src) {
    if (!src) return '';
    if (Array.isArray(src)) src = src.join('\n');
    var lines = String(src).replace(/\r/g, '').split('\n').map(function (l) { return l.trim(); });
    var out = '', i = 0, buf, items;
    while (i < lines.length) {
      var t = lines[i];
      if (!t) { i++; continue; }
      if (/^[-•]\s/.test(t) || /^\d+[.)]\s/.test(t)) {
        var ordered = /^\d+[.)]\s/.test(t), re = ordered ? /^\d+[.)]\s+/ : /^[-•]\s+/;
        items = [];
        while (i < lines.length && re.test(lines[i])) {
          items.push(lines[i].replace(re, '')); i++;
          while (i < lines.length && lines[i] && !SPECIAL.test(lines[i])) { items[items.length - 1] += ' ' + lines[i]; i++; }
        }
        var tag = ordered ? 'ol' : 'ul';
        out += '<' + tag + '>' + items.map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</' + tag + '>';
        continue;
      }
      if (t.charAt(0) === '|') { buf = []; while (i < lines.length && lines[i].charAt(0) === '|') { buf.push(lines[i]); i++; } out += table(buf); continue; }
      if (t.charAt(0) === '>') { buf = []; while (i < lines.length && lines[i].charAt(0) === '>') { buf.push(lines[i].replace(/^>\s?/, '')); i++; } out += '<div class="callout">' + A.md(buf.join('\n')) + '</div>'; continue; }
      if (/^=\s/.test(t)) { out += '<div class="formula">' + inline(t.slice(2)) + '</div>'; i++; continue; }
      if (/^###\s/.test(t)) { out += '<h4>' + inline(t.slice(4)) + '</h4>'; i++; continue; }
      buf = [t]; i++;
      while (i < lines.length && lines[i] && !SPECIAL.test(lines[i])) { buf.push(lines[i]); i++; }
      out += '<p>' + inline(buf.join(' ')) + '</p>';
    }
    return out;
  };
  /** Văn bản thuần (bỏ markup) để trích đoạn/tìm kiếm. */
  A.plain = function (s) {
    return String(s || '').replace(/\[\[([^\]|]+?)(?:\|([^\]]+))?\]\]/g, function (m, id, label) { if (label) return label; var r = A.resolve(id.trim()); return r ? r.label : id; })
      .replace(/\*\*?/g, '').replace(/^\s*([-•>=#]+|\d+[.)])\s+/gm, '').replace(/\|/g, ' ').replace(/\s+/g, ' ').trim();
  };

  // ---------------- kiểm tra nội dung ----------------
  A.validate = function () {
    var I = A.idx, issues = [], seen = {};
    var all = [].concat(D.concepts, D.jargon, D.cases, D.scenarios, D.countries, D.chains);
    all.forEach(function (x) { if (!x.id) issues.push('Thiếu id: ' + JSON.stringify(x).slice(0, 60)); else if (seen[x.id]) issues.push('Trùng id: ' + x.id); seen[x.id] = 1; });
    D.concepts.forEach(function (c) {
      if (!I.domain[c.domain]) issues.push('Khái niệm ' + c.id + ': lĩnh vực không hợp lệ "' + c.domain + '"');
      if (!I.category[c.cat]) issues.push('Khái niệm ' + c.id + ': nhóm thuật ngữ không hợp lệ "' + c.cat + '"');
      (c.prereq || []).forEach(function (p) { if (!I.concept[p]) issues.push('Khái niệm ' + c.id + ': tiên quyết không tồn tại "' + p + '"'); });
      (c.cfa || []).forEach(function (k) { if (!A.cfaArea(k)) issues.push('Khái niệm ' + c.id + ': mã CFA không hợp lệ "' + k + '"'); });
      ['vi', 'en', 'summary', 'definition', 'intuition', 'mechanism', 'professional', 'phrases', 'implications', 'corporate', 'vietnam', 'global', 'distinctions', 'critical', 'questions', 'sources'].forEach(function (f) { if (!c[f] || !c[f].length) issues.push('Khái niệm ' + c.id + ': thiếu trường "' + f + '"'); });
      if (!I.level[c.level]) issues.push(c.id + ': cấp độ không hợp lệ');
      var hasCrossDomain = (A.out[c.id] || []).concat(A.inn[c.id] || []).some(function (r) {
        var other = I.concept[r.f === c.id ? r.t : r.f];
        return r.type !== 'prereq' && other && other.domain !== c.domain;
      });
      if (!hasCrossDomain) issues.push(c.id + ': thiếu quan hệ liên lĩnh vực');
    });
    A.rels.forEach(function (r) {
      if (!I.concept[r.f] || !I.concept[r.t]) issues.push('Quan hệ ' + r.f + ' → ' + r.t + ': khái niệm không tồn tại');
      if (!I.relType[r.type]) issues.push('Quan hệ ' + r.f + ' → ' + r.t + ': loại không hợp lệ "' + r.type + '"');
      if (!r.why || !r.label || (r.type === 'conditional' && !r.cond)) issues.push('Quan hệ ' + r.f + ' → ' + r.t + ': thiếu giải thích hoặc điều kiện');
    });
    D.chains.forEach(function (ch) {
      ch.steps.forEach(function (s, i) {
        if (!I.concept[s.id] || !s.why) issues.push(ch.id + ': bước thiếu khái niệm hoặc giải thích "' + s.id + '"');
        if (i && !(A.out[ch.steps[i - 1].id] || []).some(function (r) { return r.t === s.id && r.type !== 'prereq'; })) {
          issues.push(ch.id + ': thiếu quan hệ nối tới "' + s.id + '"');
        }
      });
    });
    [].concat(D.cases, D.scenarios, D.countries).forEach(function (x) { (x.concepts || []).forEach(function (id) { if (!I.concept[id]) issues.push(x.id + ': khái niệm liên kết không tồn tại "' + id + '"'); }); });
    D.cases.forEach(function (x) {
      ['background', 'mechanism', 'stakeholders', 'incentives', 'consequences', 'broader', 'lessons'].forEach(function (f) { if (!x[f]) issues.push(x.id + ': thiếu mục "' + f + '"'); });
      if (x.chain && !I.chain[x.chain]) issues.push(x.id + ': lộ trình không tồn tại');
      if (!(x.sources || []).length && !(x.figures || []).length) issues.push(x.id + ': thiếu nguồn');
    });
    D.countries.forEach(function (x) {
      D.countryDims.forEach(function (d) { if (!x.dims || !x.dims[d.id]) issues.push(x.id + ': thiếu chiều so sánh "' + d.id + '"'); });
      (x.cases || []).forEach(function (id) { if (!I.case[id]) issues.push(x.id + ': tình huống không tồn tại "' + id + '"'); });
    });
    D.cases.concat(D.countries).forEach(function (x) {
      (x.figures || []).forEach(function (f) { if (!f.label || !f.value || !f.period || !f.source) issues.push(x.id + ': số liệu thiếu giá trị, kỳ hoặc nguồn'); });
    });
    D.scenarios.forEach(function (x) {
      ['depth', 'logic', 'accuracy', 'complete'].forEach(function (k) { if (!x.assessment || !x.assessment[k]) issues.push(x.id + ': thiếu tiêu chí chấm "' + k + '"'); });
    });
    D.domains.forEach(function (d) {
      (d.outline || []).forEach(function (o) { (o.c || []).forEach(function (id) { if (!I.concept[id]) issues.push(d.id + ': đề cương trỏ tới bài không tồn tại "' + id + '"'); }); });
    });
    var taught = new Set();
    A.learningPath().forEach(function (c) {
      if ((c.prereq || []).some(function (p) { return !taught.has(p); })) issues.push(c.id + ': thứ tự tiên quyết không hợp lệ');
      taught.add(c.id);
    });
    D.jargon.forEach(function (j) {
      if (!I.category[j.cat]) issues.push('Biệt ngữ ' + j.id + ': nhóm không hợp lệ');
      (j.rel || []).forEach(function (id) { if (!A.resolve(id)) issues.push('Biệt ngữ ' + j.id + ': liên kết không tồn tại "' + id + '"'); });
    });
    var re = /\[\[([^\]|]+?)(?:\|[^\]]+)?\]\]/g;
    function scan(o, where) {
      if (typeof o === 'string') { var m; re.lastIndex = 0; while ((m = re.exec(o))) { if (!A.resolve(m[1].trim())) issues.push('Liên kết hỏng [[' + m[1] + ']] trong ' + where); } }
      else if (Array.isArray(o)) o.forEach(function (x) { scan(x, where); });
      else if (o && typeof o === 'object') Object.keys(o).forEach(function (k) { if (k.charAt(0) !== '_') scan(o[k], where); });
    }
    all.forEach(function (x) { scan(x, x.id); });
    D.relations.forEach(function (r) { scan(r, 'quan hệ ' + r.f + '→' + r.t); });
    return issues;
  };

  // ---------------- tìm kiếm (không dấu) ----------------
  function buildSearch() {
    var S = (A.searchIndex = []);
    function push(kind, id, title, sub, href, body) {
      S.push({ kind: kind, id: id, title: title, sub: sub || '', href: href, t: A.norm(title + ' ' + (sub || '')), b: A.norm(A.plain(body.filter(Boolean).join(' '))) });
    }
    D.concepts.forEach(function (c) { push('concept', c.id, c.vi, c.en, '#/concept/' + c.id, [c.summary, c.definition, c.intuition, c.mechanism, c.professional, c.vietnam, c.global, (c.tags || []).join(' ')]); });
    D.jargon.forEach(function (j) { push('jargon', j.id, j.vi || j.en, j.en, '#/vocab?j=' + j.id, [j.def, j.use]); });
    D.cases.forEach(function (x) { push('case', x.id, x.title, x.period, '#/case/' + x.id, [x.summary, x.background, x.mechanism, x.lessons]); });
    D.scenarios.forEach(function (x) { push('scenario', x.id, x.title, x.role, '#/lab/' + x.id, [x.context, x.task]); });
    D.countries.forEach(function (x) { push('country', x.id, x.name, x.en, '#/world?c=' + x.id, Object.keys(x.dims || {}).map(function (k) { return x.dims[k]; })); });
  }
  A.search = function (q, limit) {
    var toks = A.norm(q).split(/\s+/).filter(Boolean);
    if (!toks.length) return [];
    var res = [];
    A.searchIndex.forEach(function (e) {
      var score = 0;
      for (var i = 0; i < toks.length; i++) {
        var tk = toks[i];
        if (e.t.indexOf(tk) >= 0) score += (e.t.indexOf(tk) === 0 ? 14 : 9);
        else if (e.b.indexOf(tk) >= 0) score += 2;
        else return;
      }
      if (e.kind === 'concept') score += 3;
      res.push(Object.assign({ score: score }, e));
    });
    res.sort(function (a, b) { return b.score - a.score; });
    return limit ? res.slice(0, limit) : res;
  };

  // ---------------- lộ trình học (sắp xếp tô-pô) ----------------
  A.learningPath = function (filter) {
    var cs = D.concepts.filter(filter || function () { return true; });
    var inSet = {}; cs.forEach(function (c) { inSet[c.id] = 1; });
    var domOrder = {}; D.domains.forEach(function (d, i) { domOrder[d.id] = i; });
    var done = {}, order = [];
    while (order.length < cs.length) {
      var ready = cs.filter(function (c) { return !done[c.id] && (c.prereq || []).every(function (p) { return !inSet[p] || done[p]; }); });
      if (!ready.length) { cs.forEach(function (c) { if (!done[c.id]) { order.push(c); done[c.id] = 1; } }); break; }
      ready.sort(function (a, b) { return (a.level - b.level) || (domOrder[a.domain] - domOrder[b.domain]) || (a._i - b._i); });
      order.push(ready[0]); done[ready[0].id] = 1;
    }
    return order;
  };

  // ---------------- lưu trữ cục bộ ----------------
  var KEY = 'fka.v1', S = null, timer = null;
  function blank() { return { v: 1, concepts: {}, answers: {}, labs: {}, drafts: {}, journal: [], settings: {} }; }
  function load() {
    try { var raw = window.localStorage.getItem(KEY); if (raw) return Object.assign(blank(), JSON.parse(raw)); }
    catch (e) { console.warn('[Atlas] Không đọc được dữ liệu lưu trữ:', e); }
    return blank();
  }
  A.store = {
    ok: true,
    get s() { return S || (S = load()); },
    save: function () { try { window.localStorage.setItem(KEY, JSON.stringify(this.s)); this.ok = true; } catch (e) { this.ok = false; } },
    saveSoon: function () { var self = this; clearTimeout(timer); timer = setTimeout(function () { self.save(); }, 350); },
    c: function (id) { return this.s.concepts[id] || { status: 'new', note: '' }; },
    setC: function (id, patch) { this.s.concepts[id] = Object.assign({ status: 'new', note: '' }, this.s.concepts[id], patch, { ts: Date.now() }); this.saveSoon(); },
    visit: function (id) { this.s.concepts[id] = Object.assign({ status: 'new', note: '' }, this.s.concepts[id], { visited: Date.now() }); this.saveSoon(); },
    status: function (id) { return (this.s.concepts[id] || {}).status || 'new'; },
    answer: function (k) { return (this.s.answers[k] || {}).text || ''; },
    setAnswer: function (k, text) { this.s.answers[k] = { text: text, ts: Date.now() }; this.saveSoon(); },
    draft: function (k) { return this.s.drafts[k] || ''; },
    setDraft: function (k, text) { this.s.drafts[k] = text; this.saveSoon(); },
    labs: function (id) { return this.s.labs[id] || []; },
    addLab: function (id, att, draftKey) {
      (this.s.labs[id] = this.s.labs[id] || []).push(att);
      if (draftKey) delete this.s.drafts[draftKey];
      this.save();
    },
    setting: function (k, v) { if (v === undefined) return this.s.settings[k]; this.s.settings[k] = v; this.saveSoon(); },
    exportJSON: function () { return JSON.stringify(Object.assign({ app: 'financial-knowledge-atlas', exported: new Date().toISOString() }, this.s), null, 2); },
    importJSON: function (text) {
      var o = JSON.parse(text);
      if (!o || typeof o !== 'object' || typeof o.concepts !== 'object') throw new Error('Tệp không đúng định dạng sao lưu của Atlas.');
      delete o.app; delete o.exported;
      S = Object.assign(blank(), o); this.save();
    },
    reset: function () { S = blank(); this.save(); }
  };
  window.addEventListener('beforeunload', function () { if (S) A.store.save(); });

  A.fmtDate = function (ts) { if (!ts) return ''; var d = new Date(ts); return d.toLocaleDateString('vi-VN') + ' ' + d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }); };
})();
