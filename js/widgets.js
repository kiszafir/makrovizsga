/* Kérdés- és feladatmegjelenítők (elmélet + számolás). */
'use strict';

const BASIS_T = {
  P: ['p', '✔ A dia megoldása szerint', 'A helyes válasz a PDF kitöltött mintájából származik.'],
  D: ['d', 'A diák anyagából', 'A válasz a PDF elméleti diáiból következik.'],
  N: ['n', '⚠ Nem a tananyagodból ellenőrzött', 'Erre a kérdésre a mappában nincs válasz. A megoldás általános makroökonómiai tudáson alapul.'],
  /* Igazi vizsga (mintavizsgák) */
  H: ['p', '✔ A mintavizsga megoldása', 'A helyes válasz a mintavizsgából származik.'],
  K: ['d', 'Saját megoldás', 'A mintavizsga nem mutatja a helyes választ, a megoldás a tananyag alapján készült.'],
  M: ['n', '⚠ nem hivatalos megoldás', 'A mintavizsga nem mutatja a helyes választ, és ez a megoldás nem biztos. Nézd meg a jegyzetedben is.']
};
const BASIS_C = {
  P: ['p', '✔ A dia megoldásával ellenőrizve', 'Az eredeti feladat eredményei megegyeznek a PDF megoldásával.'],
  S: ['n', '⚠ A PDF-ben nincs megoldás', 'A feladat a PDF-ből van, de megoldást nem ad hozzá. Az eredményt az app számolja.'],
  U: ['n', '⚠ Saját összeállítás', 'A PDF csak vizsgatémaként említi, mintafeladat nincs hozzá.'],
  /* Igazi vizsga (mintavizsgák) */
  H: ['p', '✔ A mintavizsga megoldása', 'Az eredmény a mintavizsgából származik.'],
  K: ['d', 'Saját megoldás', 'A mintavizsga nem mutatja az eredményt, a megoldás a tananyag képleteivel készült.'],
  M: ['n', '⚠ nem hivatalos megoldás', 'A mintavizsga nem mutatja az eredményt, és ez a megoldás nem biztos.']
};
const THEORY_BY_ID = Object.fromEntries(THEORY.map(q => [q.id, q]));
const KIND_HINT = {
  single: 'Egy helyes válasz van.',
  multi: 'Több helyes válasz is lehet. Jelöld be mindet!',
  tf: 'Igaz vagy hamis?',
  classify: 'Minden sornál válaszd ki, hova tartozik.'
};

function theoryTags(q) {
  const b = BASIS_T[q.basis];
  return `<div class="tags"><span class="tag">${TOPIC[q.topic].icon} ${esc(TOPIC[q.topic].title)}</span><span class="tag src">${esc(q.src)}</span><span class="tag ${b[0]}" title="${esc(b[2])}">${b[1]}</span>${q.extra ? '<span class="tag n" title="Ez a kérdés nem a PDF-ből, hanem a mappa képernyőképeiről származik.">Képernyőképről</span>' : ''}${q.warn ? '<span class="tag n">⚠ Bizonytalan</span>' : ''}</div>`;
}
function answerText(q) {
  if (q.kind === 'tf') return q.ans ? 'Igaz' : 'Hamis';
  if (q.kind === 'single') return q.opts[q.ans];
  if (q.kind === 'multi') return q.ans.map(i => q.opts[i]).join(' · ');
  return q.cats.map((c, ci) => { const it = q.items.filter(x => x.cat === ci); return it.length ? c + ': ' + it.map(x => x.t.replace(/^(\d+)\..*$/, '$1')).join(', ') : ''; }).filter(Boolean).join(' · ');
}
function explainHTML(q) {
  return `${q.x ? `<div class="ex-block x"><h4>Részletes magyarázat</h4>${rich(q.x)}</div>` : ''}<div class="ex-block a"><h4>Egyszerűen, példával</h4>${rich(q.a)}</div>
<div class="ex-block b"><h4>Miért fontos ez?</h4>${rich(q.b)}</div>
<div class="ex-block c"><h4>Így várják a vizsgán</h4>${rich(q.c)}</div>
<div class="ex-block d"><h4>Tipikus hibák</h4>${rich(q.d)}</div>`;
}
function gradeTheory(q, ans) {
  if (ans == null) return 0;
  if (q.kind === 'single' || q.kind === 'tf') return ans === q.ans ? 1 : 0;
  if (q.kind === 'multi') { const r = ans.filter(i => q.ans.includes(i)).length; return Math.max(0, (r - (ans.length - r)) / q.ans.length); }
  return q.items.filter((it, i) => ans[i] === it.cat).length / q.items.length;
}

/* ───────── Elméleti kérdés ───────── */
function TheoryWidget(q, opts) {
  opts = opts || {};
  let ans = opts.answer != null ? JSON.parse(JSON.stringify(opts.answer)) : (q.kind === 'multi' ? [] : q.kind === 'classify' ? {} : null);
  let locked = false;
  const node = el('<div class="tw"></div>');
  const answered = () => q.kind === 'multi' ? ans.length > 0 : q.kind === 'classify' ? q.items.every((it, i) => ans[i] != null) : ans != null;

  function body() {
    if (q.kind === 'single' || q.kind === 'multi')
      return `<div class="opts">${q.opts.map((o, i) => `<button type="button" class="opt${q.kind === 'multi' ? ' multi' : ''}" data-i="${i}" aria-pressed="false"><span class="mark"></span><span class="otxt">${richInline(o)}<span class="why"></span></span></button>`).join('')}</div>`;
    if (q.kind === 'tf')
      return `<div class="tfrow"><button type="button" class="opt" data-v="1" aria-pressed="false">Igaz</button><button type="button" class="opt" data-v="0" aria-pressed="false">Hamis</button></div>`;
    return q.items.map((it, i) => `<div class="clsitem" data-i="${i}"><div class="t">${richInline(it.t)}</div><div class="seg">${q.cats.map((c, ci) => `<button type="button" data-c="${ci}" aria-pressed="false">${esc(c)}</button>`).join('')}</div><div class="why"></div></div>`).join('');
  }
  node.innerHTML = `${theoryTags(q)}${q.stem ? `<div class="task-text">${rich(q.stem)}</div>` : ''}${q.stem && q.fig ? `<div class="qfig">${q.fig}</div>` : ''}<div class="qtext">${rich(q.q)}</div>${q.fig && !q.stem ? `<div class="qfig">${q.fig}</div>` : ''}<div class="qhint">${KIND_HINT[q.kind]}</div>${body()}
    ${opts.exam ? '' : '<div class="btnrow"><button type="button" class="btn primary check" disabled>Ellenőrzés</button></div>'}<div class="feedback" aria-live="polite"></div>`;

  function paint() {
    if (q.kind === 'single') $$('.opt', node).forEach(b => { const on = +b.dataset.i === ans; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); });
    else if (q.kind === 'multi') $$('.opt', node).forEach(b => { const on = ans.includes(+b.dataset.i); b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); b.querySelector('.mark').textContent = on ? '✓' : ''; });
    else if (q.kind === 'tf') $$('.opt', node).forEach(b => { const on = ans != null && (b.dataset.v === '1') === ans; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); });
    else $$('.clsitem', node).forEach(row => $$('.seg button', row).forEach(b => { const on = ans[+row.dataset.i] === +b.dataset.c; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }));
    const cb = $('.check', node); if (cb) cb.disabled = !answered();
  }
  node.addEventListener('click', e => {
    if (locked) return;
    const o = e.target.closest('.opt'), c = e.target.closest('.seg button');
    if (o && q.kind === 'single') ans = +o.dataset.i;
    else if (o && q.kind === 'multi') { const i = +o.dataset.i; ans = ans.includes(i) ? ans.filter(x => x !== i) : ans.concat(i).sort((a, b) => a - b); }
    else if (o && q.kind === 'tf') ans = o.dataset.v === '1';
    else if (c) ans[+c.closest('.clsitem').dataset.i] = +c.dataset.c;
    else if (e.target.closest('.check')) { api.check(); return; }
    else return;
    paint(); if (opts.onChange) opts.onChange(api.answer());
  });

  function reveal(score) {
    locked = true;
    const cb = $('.check', node); if (cb) cb.closest('.btnrow').remove();
    let slip = '';
    if (q.kind === 'single' || q.kind === 'multi') {
      const corr = q.kind === 'single' ? [q.ans] : q.ans, sel = q.kind === 'single' ? (ans == null ? [] : [ans]) : ans;
      $$('.opt', node).forEach(b => {
        const i = +b.dataset.i, isC = corr.includes(i), isS = sel.includes(i);
        b.disabled = true; b.classList.remove('sel');
        if (isC && isS) { b.classList.add('right'); b.querySelector('.mark').textContent = '✓'; }
        else if (isS) { b.classList.add('wrong'); b.querySelector('.mark').textContent = '✗'; }
        else if (isC) { b.classList.add('missed'); b.querySelector('.mark').textContent = '✓'; }
        b.querySelector('.why').innerHTML = (isC && !isS ? '<b>Ez a helyes válasz. </b>' : '') + (q.ow && q.ow[i] ? richInline(q.ow[i]) : '');
      });
      const bad = sel.filter(i => !corr.includes(i)), miss = corr.filter(i => !sel.includes(i));
      if (!sel.length) slip = '<p>Nem jelöltél meg választ.</p>';
      if (bad.length) slip += `<p><b>Hol csúsztál el?</b> Ezt jelölted: ${bad.map(i => '„' + richInline(q.opts[i]) + '"').join(', ')}. ${bad.map(i => q.ow && q.ow[i] ? richInline(q.ow[i]) : '').join(' ')}</p>`;
      if (miss.length) slip += `<p><b>${q.kind === 'multi' && sel.length ? 'Ez kimaradt' : 'A helyes válasz'}:</b> ${miss.map(i => '„' + richInline(q.opts[i]) + '"').join(', ')}. ${miss.map(i => q.ow && q.ow[i] ? richInline(q.ow[i]) : '').join(' ')}</p>`;
    } else if (q.kind === 'tf') {
      $$('.opt', node).forEach(b => {
        const v = b.dataset.v === '1'; b.disabled = true; b.classList.remove('sel');
        if (v === q.ans) b.classList.add(ans === q.ans ? 'right' : 'missed'); else if (v === ans) b.classList.add('wrong');
      });
      slip = score === 1 ? '' : `<p><b>Hol csúsztál el?</b> ${ans == null ? 'Nem válaszoltál.' : 'Azt jelölted: ' + (ans ? 'Igaz' : 'Hamis') + '.'} A helyes válasz: <b>${q.ans ? 'Igaz' : 'Hamis'}</b>. ${richInline(q.fix)}</p>`;
    } else {
      $$('.clsitem', node).forEach(row => {
        const i = +row.dataset.i, it = q.items[i], ok = ans[i] === it.cat;
        row.classList.add(ok ? 'right' : 'wrong'); $$('.seg button', row).forEach(b => { b.disabled = true; });
        row.querySelector('.why').innerHTML = (ok ? '✓ ' : `✗ Helyesen: <b>${esc(q.cats[it.cat])}</b>. `) + richInline(it.why);
      });
    }
    const v = score >= 0.999 ? ['ok', '✓ Helyes!'] : score > 0 ? ['part', `◐ Részben jó (${Math.round(score * 100)}%)`] : ['bad', '✗ Ez most nem sikerült'];
    const ex = explainHTML(q);
    $('.feedback', node).innerHTML = `<div class="verdict ${v[0]}">${v[1]}</div>${slip}
      ${q.kind === 'tf' && score === 1 ? `<p>${richInline(q.fix)}</p>` : ''}
      ${q.warn ? `<div class="note warn"><b>Figyelem:</b> ${richInline(q.warn)}</div>` : ''}
      ${q.basis === 'N' || q.basis === 'M' ? `<div class="note warn small">${BASIS_T[q.basis][2]}</div>` : ''}
      ${score >= 0.999 ? `<details class="more"><summary>Magyarázat: miért ez a helyes?</summary><div class="explain">${ex}</div></details>` : `<div class="explain">${ex}</div>`}`;
  }

  const api = {
    node, answer: () => JSON.parse(JSON.stringify(ans)), answered,
    check() { if (locked) return null; const s = gradeTheory(q, ans); reveal(s); if (opts.onDone) opts.onDone(s); return s; }
  };
  paint();
  return api;
}

/* ───────── Számolós feladat ───────── */
function fieldTol(f) { return f.tol != null ? f.tol + 1e-9 : (decOk(f.ans, f.dec) ? 1e-6 : 0.5 * Math.pow(10, -f.dec) + 1e-9); }
function fieldOk(f, raw) {
  if (f.kind === 'choice') return raw === f.ans;
  const x = parseNum(raw);
  return !isNaN(x) && Math.abs(x - f.ans) <= fieldTol(f);
}
function fieldAnsText(f) {
  if (f.kind === 'choice') return f.ans;
  return num(f.ans, decOk(f.ans, f.dec) ? undefined : f.dec) + (f.unit ? ' ' + f.unit : '');
}
function fieldTip(f, raw) {
  if (f.kind === 'choice') return raw ? 'Nem ez a helyes válasz.' : 'Itt nem választottál.';
  if (raw == null || String(raw).trim() === '') return 'Ezt üresen hagytad.';
  const x = parseNum(raw);
  if (isNaN(x)) return 'Ezt nem tudtam számként értelmezni. Csak számot írj be, tizedesvesszővel.';
  const near = (u, v) => Math.abs(u - v) <= Math.max(Math.abs(v) * 0.002, fieldTol(f));
  if (f.ans !== 0 && near(-x, f.ans)) return 'A szám jó, de az előjel fordított. Gondold végig, melyikből vonod ki melyiket.';
  if (f.ans !== 0 && (near(x * 1000, f.ans) || near(x / 1000, f.ans))) return 'A számjegyek jók, de a nagyságrend nem. Nézd meg a mértékegységet (például fő vagy ezer fő).';
  if (f.ans !== 0 && near(x * 100, f.ans)) return 'Jó úton jársz, de százalékban kérik: szorozd meg 100-zal.';
  if (f.ans !== 0 && near(x / 100, f.ans)) return 'Jó úton jársz, de itt tizedes törtet várnak, nem százalékot.';
  if (Math.abs(x - f.ans) <= Math.abs(f.ans) * 0.02) return 'Nagyon közel jársz. Valószínűleg kerekítés: számolj pontos értékekkel, és csak a végén kerekíts.';
  return 'Nem ez az eredmény.';
}
function gradeCalc(task, vals) {
  vals = vals || {};
  const ok = {}; let n = 0;
  task.fields.forEach(f => { ok[f.id] = fieldOk(f, vals[f.id]); if (ok[f.id]) n++; });
  return { ok, n, total: task.fields.length, score: n / task.fields.length };
}

function CalcWidget(task, opts) {
  opts = opts || {};
  const type = task.type, b = BASIS_C[type.basis], fmap = Object.fromEntries(task.fields.map(f => [f.id, f]));
  let done = false, solved = false, hintN = 0, last = null;
  const uid = 'f' + Math.random().toString(36).slice(2, 8);
  const node = el('<div class="cw"></div>');
  const cell = c => c.f ? `<td data-f="${c.f}"><input type="text" autocomplete="off" aria-label="${esc(fmap[c.f].label)}"><span class="cellres"></span></td>` : `<td>${esc(c.v)}</td>`;
  const fld = f => `<div class="fld" data-f="${f.id}"><label for="${uid}${f.id}">${richInline(f.label)}</label><div class="inp">${f.kind === 'choice'
    ? `<select id="${uid}${f.id}"><option value="">válassz…</option>${f.opts.map(o => `<option>${esc(o)}</option>`).join('')}</select>`
    : `<button type="button" class="btn small ghost sign" title="Előjel váltása" aria-label="Előjel váltása">±</button><input type="text" inputmode="decimal" autocomplete="off" id="${uid}${f.id}"><span class="unit">${esc(f.unit || '')}</span>`}</div><div class="res"></div></div>`;
  node.innerHTML = `<div class="tags"><span class="tag">${TOPIC[type.topic].icon} ${esc(TOPIC[type.topic].title)}</span><span class="tag src">${esc(type.src)}</span><span class="tag ${b[0]}" title="${esc(b[2])}">${b[1]}</span><span class="tag">${task.origLabel ? esc(task.origLabel) : 'Új számokkal'}</span></div>
    <h2>${esc(type.title)}</h2>
    ${type.note ? `<div class="note warn small"><b>Megjegyzés:</b> ${esc(type.note)}</div>` : ''}
    <div class="task-text">${rich(task.text)}</div>
    ${task.table ? `<div class="tablewrap">${task.table}</div>` : ''}
    ${task.grid ? `<div class="tablewrap"><table class="data"><tr>${task.grid.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr>${task.grid.rows.map(r => `<tr>${r.map(cell).join('')}</tr>`).join('')}</table></div>` : ''}
    <div class="fields">${task.fields.filter(f => !f.grid).map(fld).join('')}</div>
    ${opts.exam ? '' : `<div class="btnrow"><button type="button" class="btn primary check">Ellenőrzés</button><button type="button" class="btn hint">💡 Segítség</button><button type="button" class="btn ghost solve">Megoldás lépésenként</button></div>`}
    <div class="hintbox hidden" aria-live="polite"></div><div class="feedback" aria-live="polite"></div><div class="solution"></div>`;

  const inputOf = id => $(`[data-f="${id}"] input, [data-f="${id}"] select`, node);
  const vals = () => { const v = {}; task.fields.forEach(f => { v[f.id] = inputOf(f.id).value; }); return v; };
  if (opts.answer) task.fields.forEach(f => { if (opts.answer[f.id] != null) inputOf(f.id).value = opts.answer[f.id]; });
  node.addEventListener('input', () => { if (opts.onChange) opts.onChange(vals()); });
  node.addEventListener('change', () => { if (opts.onChange) opts.onChange(vals()); });
  node.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input') && !opts.exam && !solved) api.check(); });

  function mark(g, showAns) {
    const v = vals();
    task.fields.forEach(f => {
      const box = $(`[data-f="${f.id}"]`, node), ok = g.ok[f.id];
      box.classList.toggle('right', ok); box.classList.toggle('wrong', !ok);
      const res = box.querySelector('.res, .cellres');
      if (f.grid) { res.textContent = ok ? '' : (showAns ? fieldAnsText(f) : '✗'); res.style.color = ok ? '' : 'var(--bad)'; box.title = ok ? 'Helyes' : fieldTip(f, v[f.id]); }
      else res.innerHTML = ok ? '<span style="color:var(--ok)">✓ Helyes</span>' : `<span style="color:var(--bad)">✗ ${esc(fieldTip(f, v[f.id]))}</span>${showAns ? ` <b>Helyes válasz: ${esc(fieldAnsText(f))}</b>` : ''}`;
    });
  }
  function finish(g) { if (!done) { done = true; if (opts.onDone) opts.onDone(g.score); } }

  const api = {
    node, answer: vals,
    check() {
      if (solved) return last;
      const g = last = gradeCalc(task, vals());
      mark(g, false);
      const all = g.n === g.total;
      $('.feedback', node).innerHTML = `<div class="verdict ${all ? 'ok' : g.n ? 'part' : 'bad'}">${all ? '✓ Minden eredmény helyes!' : `${g.n} / ${g.total} eredmény helyes`}</div>
        ${all ? '<p>Szép munka. Ha kíváncsi vagy a levezetésre, nyisd meg a megoldást.</p>' : '<p>A pirossal jelölt mezőknél olvasd el a megjegyzést. Javíthatsz és újra ellenőrizheted, kérhetsz segítséget, vagy megnézheted a megoldást lépésenként. (A haladásodba az első próbálkozás számít.)</p>'}`;
      finish(g);
      return g;
    },
    hint() {
      const box = $('.hintbox', node); box.classList.remove('hidden');
      if (hintN < task.hints.length) hintN++;
      box.innerHTML = task.hints.slice(0, hintN).map((h, i) => `<p><b>${i + 1}. segítség:</b> ${richInline(h)}</p>`).join('');
      const hb = $('.hint', node);
      if (hb) { hb.textContent = hintN < task.hints.length ? `💡 Még egy segítség (${hintN}/${task.hints.length})` : '💡 Nincs több segítség'; hb.disabled = hintN >= task.hints.length; }
    },
    solve() {
      if (solved) return last;
      const g = last = gradeCalc(task, vals());
      solved = true; mark(g, true); finish(g);
      $$('input, select, .sign', node).forEach(x => { x.disabled = true; });
      const br = $('.btnrow', node); if (br) br.remove();
      const all = g.n === g.total;
      $('.feedback', node).innerHTML = `<div class="verdict ${all ? 'ok' : g.n ? 'part' : 'bad'}">${all ? '✓ Minden eredmény helyes!' : `${g.n} / ${g.total} eredmény helyes`}</div>`;
      const sol = $('.solution', node);
      sol.innerHTML = `<h3>Megoldás lépésenként</h3><div class="steps">${task.steps.map(s => {
        const bad = (s.for || []).filter(id => !g.ok[id]);
        return `<div class="step${bad.length ? ' flag' : ''}">${bad.length ? '<div class="flagmsg">◀ Itt csúsztál el</div>' : ''}<h4>${esc(s.t)}</h4><div class="why">${richInline(s.why)}</div><div class="math">${tex(s.tex, true)}</div></div>`;
      }).join('')}</div>`;
      if (task.chart && !opts.noChart) mountChart(sol, task.chart.id, { state: task.chart.state, title: 'Így néz ki ábrán', intro: 'A feladat számaival. A csúszkákkal kipróbálhatod, mi változna.' });
      return g;
    }
  };
  node.addEventListener('click', e => {
    const s = e.target.closest('.sign');
    if (s) { const inp = s.parentElement.querySelector('input'); const v = inp.value.trim(); inp.value = /^[-−]/.test(v) ? v.replace(/^[-−]\s*/, '') : '-' + v; inp.focus(); if (opts.onChange) opts.onChange(vals()); }
    else if (e.target.closest('.check')) api.check();
    else if (e.target.closest('.hint')) api.hint();
    else if (e.target.closest('.solve')) api.solve();
  });
  return api;
}
