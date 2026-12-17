/* Makrovizsga – közös segédfüggvények */
'use strict';

const R = String.raw;
const THEORY = [];
const CALC = [];

function esc(s) {
  return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

function tex(src, display) {
  try {
    return katex.renderToString(src, { displayMode: !!display, throwOnError: false, strict: 'ignore' });
  } catch (e) {
    return '<code>' + esc(src) + '</code>';
  }
}

/* Egyszerű jelölőnyelv: $képlet$, $$kiemelt képlet$$, **félkövér**, "- " lista, üres sor = új bekezdés */
function rich(src) {
  if (src == null) return '';
  const store = [];
  let s = String(src);
  s = s.replace(/\$\$([\s\S]+?)\$\$/g, (m, t) => { store.push('<div class="math">' + tex(t.trim(), true) + '</div>'); return '\u0001' + (store.length - 1) + '\u0001'; });
  s = s.replace(/\$([^$\n]+?)\$/g, (m, t) => { store.push(tex(t, false)); return '\u0001' + (store.length - 1) + '\u0001'; });
  s = esc(s).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  const blocks = s.split(/\n\s*\n/);
  let out = '';
  for (const b of blocks) {
    const lines = b.split('\n').map(l => l.trim()).filter(Boolean);
    if (!lines.length) continue;
    let para = [], list = [];
    const flushP = () => { if (para.length) { out += '<p>' + para.join('<br>') + '</p>'; para = []; } };
    const flushL = () => { if (list.length) { out += '<ul>' + list.map(x => '<li>' + x + '</li>').join('') + '</ul>'; list = []; } };
    for (const l of lines) {
      if (l.startsWith('- ')) { flushP(); list.push(l.slice(2)); }
      else { flushL(); para.push(l); }
    }
    flushP(); flushL();
  }
  return out.replace(/\u0001(\d+)\u0001/g, (m, i) => store[+i]);
}
function richInline(src) {
  return rich(src).replace(/^<p>/, '').replace(/<\/p>$/, '');
}

/* Számformázás magyar módra: ezres szóköz, tizedesvessző */
function roundTo(x, dec) { const f = Math.pow(10, dec); return Math.round((x + Number.EPSILON * Math.sign(x)) * f) / f; }
function clean(x) { return Math.abs(x) < 1e-9 ? 0 : Math.round(x * 1e8) / 1e8; }
function num(x, dec) {
  x = clean(x);
  let s;
  if (dec == null) { s = String(Math.round(x * 1e6) / 1e6); }
  else { s = roundTo(x, dec).toFixed(dec); }
  let neg = s.startsWith('-'); if (neg) s = s.slice(1);
  let [i, f] = s.split('.');
  if (i.length > 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return (neg ? '−' : '') + i + (f ? ',' + f : '');
}
/* KaTeX-be illő szám */
function tn(x, dec) {
  return num(x, dec).replace('−', '-').replace(',', '{,}').replace(/[\s\u00a0\u202f]/g, R`\,`);
}
/* Előjeles tag képletbe: " + 5" vagy " − 5" */
function sgn(x, dec) { x = clean(x); return (x < 0 ? ' − ' : ' + ') + num(Math.abs(x), dec); }
function tsgn(x, dec) { x = clean(x); return (x < 0 ? ' - ' : ' + ') + tn(Math.abs(x), dec); }

function parseNum(str) {
  if (str == null) return NaN;
  let s = String(str).trim().replace(/[\s ]/g, '').replace(/[−–—]/g, '-').replace('%', '').replace(',', '.');
  if (s === '' || !/^[-+]?\d*\.?\d+$/.test(s)) return NaN;
  return parseFloat(s);
}

/* Véletlen */
function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function makeRng(seed) {
  const r = mulberry32(seed == null ? (Date.now() ^ (Math.random() * 1e9)) : seed);
  r.int = (a, b) => a + Math.floor(r() * (b - a + 1));
  r.step = (a, b, st) => a + st * Math.floor(r() * (Math.floor((b - a) / st) + 1));
  r.pick = arr => arr[Math.floor(r() * arr.length)];
  r.shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  return r;
}
function isInt(x) { return Math.abs(x - Math.round(x)) < 1e-7; }
function decOk(x, d) { return isInt(x * Math.pow(10, d)); }

/* Tárolás */
const Store = {
  key: 'makrovizsga.v1',
  data: null,
  load() {
    if (this.data) return this.data;
    try { this.data = JSON.parse(localStorage.getItem(this.key)) || {}; } catch (e) { this.data = {}; }
    this.data.items = this.data.items || {};
    this.data.exams = this.data.exams || [];
    this.data.learned = this.data.learned || {};
    return this.data;
  },
  save() { try { localStorage.setItem(this.key, JSON.stringify(this.data)); } catch (e) { /* privát mód */ } },
  record(id, score) {
    const d = this.load();
    const it = d.items[id] || { n: 0, sum: 0, last: 0, streak: 0 };
    it.n++; it.sum += score; it.last = score; it.t = Date.now();
    it.streak = score >= 0.999 ? (it.streak || 0) + 1 : 0;
    d.items[id] = it;
    this.save();
  },
  get(id) { return this.load().items[id]; },
  reset() { this.data = { items: {}, exams: [], learned: {} }; this.save(); }
};

function el(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
function $(sel, root) { return (root || document).querySelector(sel); }
function $$(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }
function fmtTime(sec) { sec = Math.max(0, Math.round(sec)); const m = Math.floor(sec / 60), s = sec % 60; return m + ':' + String(s).padStart(2, '0'); }
