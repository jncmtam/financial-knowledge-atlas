#!/usr/bin/env node
/*
 * Kiểm tra nội dung Atlas: id trùng, liên kết [[...]] hỏng, quan hệ trỏ tới khái niệm không tồn tại,
 * mã CFA sai, trường bắt buộc còn thiếu. Chạy:  node tools/validate.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => m[1])
  .filter((s) => s.startsWith('content/') || s === 'assets/js/core.js');

const store = {};
const sandbox = {
  console,
  localStorage: { getItem: (k) => store[k] || null, setItem: (k, v) => { store[k] = v; } },
  addEventListener() {},
  setTimeout, clearTimeout
};
sandbox.window = sandbox;
vm.createContext(sandbox);

for (const s of scripts) {
  const file = path.join(root, s);
  try { vm.runInContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: s }); }
  catch (e) { console.error('✗ Lỗi cú pháp/thực thi trong ' + s + ':\n  ' + e.message); process.exit(1); }
}
const A = sandbox.Atlas;
const origWarn = console.warn; console.warn = () => {};
A.build();
console.warn = origWarn;

const D = A.data;
const nonPrereq = A.rels.filter((r) => r.type !== 'prereq');
const cross = nonPrereq.filter((r) => A.idx.concept[r.f] && A.idx.concept[r.t] && A.idx.concept[r.f].domain !== A.idx.concept[r.t].domain);
const isolated = D.concepts.filter((c) => !nonPrereq.some((r) => r.f === c.id || r.t === c.id));
const words = (s) => String(s || '').split(/\s+/).filter(Boolean).length;
const conceptWords = D.concepts.map((c) => ['definition', 'intuition', 'mechanism', 'professional', 'implications', 'corporate', 'vietnam', 'global', 'distinctions', 'critical'].reduce((n, k) => n + words(c[k]), 0));

console.log('Financial Knowledge Atlas — kiểm tra nội dung');
console.log('  Khái niệm cốt lõi : ' + D.concepts.length + ' (trung bình ' + Math.round(conceptWords.reduce((a, b) => a + b, 0) / (D.concepts.length || 1)) + ' từ/khái niệm)');
console.log('  Quan hệ          : ' + nonPrereq.length + ' (liên lĩnh vực: ' + cross.length + ') + ' + (A.rels.length - nonPrereq.length) + ' tiên quyết');
console.log('  Lộ trình nhân quả: ' + D.chains.length);
console.log('  Biệt ngữ          : ' + D.jargon.length);
console.log('  Tình huống        : ' + D.cases.length + ' · Bài tư duy: ' + D.scenarios.length + ' · Quốc gia: ' + D.countries.length);
const perDomain = D.domains.map((d) => d.id + '=' + D.concepts.filter((c) => c.domain === d.id).length).join(' ');
console.log('  Theo lĩnh vực     : ' + perDomain);
const perCat = D.categories.map((c) => c.id + ':' + (D.concepts.filter((x) => x.cat === c.id).length + D.jargon.filter((x) => x.cat === c.id).length)).join(' ');
console.log('  Theo nhóm (1–14)  : ' + perCat);
if (isolated.length) console.log('  ⚠ Khái niệm chưa có quan hệ: ' + isolated.map((c) => c.id).join(', '));
if (A.issues.length) {
  console.log('\n✗ ' + A.issues.length + ' vấn đề:');
  A.issues.forEach((i) => console.log('  - ' + i));
  process.exit(1);
}
console.log('\n✓ Không phát hiện vấn đề.');
