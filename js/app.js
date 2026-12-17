/* Makrovizsga – oldalak, gyakorlási módok, haladás. */
'use strict';

const appEl = document.getElementById('app');
const App = { session: null, exam: null, timer: null, sel: null };
const CID = id => 'c:' + id;
const allTopicIds = () => TOPICS.map(t => t.id);
const theoryOf = t => THEORY.filter(q => q.topic === t);
const calcOf = t => CALC.filter(c => c.topic === t);
const shuffle = a => makeRng().shuffle(a);
function go(h) { if (location.hash === h) route(); else location.hash = h; }
function setView(html) { appEl.innerHTML = html; return appEl; }

/* ───────── Haladás ───────── */
function topicItems(t) { return theoryOf(t).map(q => q.id).concat(calcOf(t).map(c => CID(c.id))); }
function stat(ids) {
  let done = 0, sum = 0, wrong = 0, tries = 0, pts = 0;
  ids.forEach(id => { const it = Store.get(id); if (it) { done++; sum += it.last; tries += it.n; pts += it.sum; if (it.last < 0.999) wrong++; } });
  return { total: ids.length, done, wrong, pct: ids.length ? Math.round(100 * sum / ids.length) : 0, acc: tries ? pts / tries : null, tries };
}
const allItems = () => THEORY.map(q => q.id).concat(CALC.map(c => CID(c.id)));
function mistakes(topics) {
  const set = new Set(topics || allTopicIds());
  return {
    theory: THEORY.filter(q => set.has(q.topic) && Store.get(q.id) && Store.get(q.id).last < 0.999),
    calc: CALC.filter(c => set.has(c.topic) && Store.get(CID(c.id)) && Store.get(CID(c.id)).last < 0.999)
  };
}
const barCls = p => p < 40 ? 'low' : p < 75 ? 'mid' : 'high';

/* ───────── Témaválasztó ───────── */
function topicPicker(host, counts, onChange, key) {
  const ids = TOPICS.filter(t => counts[t.id] > 0).map(t => t.id);
  let sel = new Set(((key && App.sel && App.sel[key]) || ids).filter(id => ids.includes(id)));
  if (!sel.size) sel = new Set(ids);
  const node = el(`<div><span class="field-label">Témakörök <span class="muted small">(egy, több vagy mind)</span></span>
    <div class="row" style="margin-bottom:8px"><button type="button" class="btn small" data-all="1">Mind</button><button type="button" class="btn small" data-all="0">Egyik sem</button></div>
    <div class="chips">${ids.map(id => `<button type="button" class="chip" data-t="${id}" aria-pressed="false">${TOPIC[id].icon} ${esc(TOPIC[id].title)} <span class="cnt">${counts[id]}</span></button>`).join('')}</div></div>`);
  const paint = () => { $$('.chip', node).forEach(c => { const on = sel.has(c.dataset.t); c.classList.toggle('on', on); c.setAttribute('aria-pressed', on); }); if (key) { App.sel = App.sel || {}; App.sel[key] = Array.from(sel); } if (onChange) onChange(Array.from(sel)); };
  node.addEventListener('click', e => {
    const c = e.target.closest('.chip'), a = e.target.closest('[data-all]');
    if (c) { sel.has(c.dataset.t) ? sel.delete(c.dataset.t) : sel.add(c.dataset.t); paint(); }
    else if (a) { sel = new Set(a.dataset.all === '1' ? ids : []); paint(); }
  });
  host.appendChild(node); paint();
  return { get: () => ids.filter(id => sel.has(id)) };
}
function segment(host, label, options, value, onChange) {
  const node = el(`<div><span class="field-label">${esc(label)}</span><div class="seg">${options.map(o => `<button type="button" data-v="${esc(o[0])}">${esc(o[1])}</button>`).join('')}</div></div>`);
  let v = value;
  const paint = () => $$('button', node).forEach(b => b.classList.toggle('on', b.dataset.v === String(v)));
  node.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { v = b.dataset.v; paint(); if (onChange) onChange(v); } });
  host.appendChild(node); paint();
  return { get: () => v };
}

/* ───────── Feladatok összeállítása ───────── */
const tItem = q => ({ k: 't', id: q.id });
function cItem(type, how) {
  const useOrig = type.originals.length && (how === 'orig' || (how === 'mix' && Math.random() < 0.5));
  if (useOrig) { const o = type.originals[Math.floor(Math.random() * type.originals.length)]; return { k: 'c', type: type.id, params: o.p, orig: o.label }; }
  return { k: 'c', type: type.id, params: type.gen(makeRng()), orig: null };
}
function buildTask(it) { const t = calcInstance(it.type, it.params); t.origLabel = it.orig; return t; }
function itemTitle(it) { return it.k === 't' ? THEORY_BY_ID[it.id].q : CALC_BY_ID[it.type].title + (it.orig ? ' (eredeti)' : ' (új számokkal)'); }
function itemTopic(it) { return it.k === 't' ? THEORY_BY_ID[it.id].topic : CALC_BY_ID[it.type].topic; }
function itemKey(it) { return it.k === 't' ? it.id : CID(it.type); }
function startSession(title, nav, items, back) {
  if (!items.length) { alert('Ehhez a választáshoz nincs feladat. Jelölj be legalább egy témakört.'); return; }
  App.session = { title, nav, items, idx: 0, results: [], back: back || '#/' };
  go('#/gyakorlas');
}

/* ───────── Kezdőlap ───────── */
function recommend() {
  const d = Store.load(), out = [];
  if (!Object.keys(d.items).length) {
    return [{ t: 'Még nem kezdtél el gyakorolni. Kezdd a **Tanulás** móddal az első témakörnél: ott minden fogalmat és vizsgakérdést elmagyarázok. Utána próbáld ki ugyanazt a témakört az **Elmélet** módban.', href: '#/tanulas/eszkoztar', btn: 'Első témakör megnyitása' }];
  }
  const m = mistakes(), mc = m.theory.length + m.calc.length;
  if (mc) out.push({ t: `**${mc} feladatot** legutóbb elrontottál. Ezeket érdemes először újra megnézni.`, href: '#/hibak', btn: 'Hibáim újragyakorlása' });
  const st = TOPICS.map(t => ({ t, s: stat(topicItems(t.id)) }));
  const started = st.filter(x => x.s.done > 0 && x.s.pct < 100).sort((a, b) => a.s.pct - b.s.pct)[0];
  if (started) out.push({ t: `A leggyengébb témaköröd most: **${started.t.title}** (${started.s.pct}%).`, href: '#/tanulas/' + started.t.id, btn: 'Témakör átnézése' });
  const untouched = st.filter(x => x.s.done === 0);
  if (untouched.length) out.push({ t: `**${untouched.length} témakörhöz** még nem nyúltál. A következő: **${untouched[0].t.title}**.`, href: '#/tanulas/' + untouched[0].t.id, btn: 'Következő témakör' });
  if (!untouched.length && stat(allItems()).pct >= 70) out.push({ t: 'Már minden témakörbe belekóstoltál. Ideje kipróbálni magad időre!', href: '#/vizsga', btn: 'Vizsgaszimuláció' });
  return out.slice(0, 3);
}
function viewHome() {
  const all = stat(allItems()), th = stat(THEORY.map(q => q.id)), ca = stat(CALC.map(c => CID(c.id))), d = Store.load(), lastExam = d.exams[d.exams.length - 1];
  const cont = App.exam && !App.exam.done ? '<div class="note info"><b>Folyamatban van egy vizsgaszimuláció.</b> <a href="#/vizsgazas">Folytatás</a></div>'
    : App.session && App.session.idx < App.session.items.length ? `<div class="note info"><b>Félbehagyott gyakorlás:</b> ${esc(App.session.title)} (${App.session.idx + 1}/${App.session.items.length}). <a href="#/gyakorlas">Folytatás</a></div>` : '';
  const modes = [
    ['#/igazi', '🎓', 'Igazi vizsga', 'Az 1. és a 2. mintavizsga feladatai eredeti sorrendben, részletes magyarázattal.'],
    ['#/tanulas', '📖', 'Tanulás', 'Témakörönként végigvisz az anyagon, egyszerű magyarázatokkal.'],
    ['#/elmelet', '💡', 'Elmélet gyakorlás', `${THEORY.length} tesztkérdés az eredeti válaszlehetőségekkel.`],
    ['#/szamolas', '🧮', 'Számolás gyakorlás', 'A PDF feladatai és ugyanolyanok új számokkal, segítséggel.'],
    ['#/vegyes', '🔀', 'Vegyes mód', 'Elmélet és számolás összekeverve.'],
    ['#/vizsga', '⏱️', 'Vizsgaszimuláció', 'Időre, minden témakörből, a végén értékeléssel.'],
    ['#/hibak', '🔁', 'Hibáim', 'Csak azok a feladatok, amiket legutóbb elrontottál.'],
    ['#/abrak', '📈', 'Interaktív ábrák', 'Görbék csúszkákkal: nézd meg, mi miért mozdul.'],
    ['#/forrasok', '📋', 'Kérdéslista és források', 'Minden kérdés, honnan van, és mennyire biztos a válasz.']
  ];
  setView(`${cont}
  <section class="card"><div class="hero">
    <div class="ring" style="--p:${all.pct}"><div><b>${all.pct}%</b><span>összesen</span></div></div>
    <div><h1>Itt tartasz most</h1>
      <p class="muted">A százalék azt mutatja, a feladatok mekkora részét oldottad meg legutóbb helyesen.</p>
      <div class="statrow">
        <div class="stat"><b>${th.done}/${th.total}</b><span>elméleti kérdés megválaszolva</span></div>
        <div class="stat"><b>${ca.done}/${ca.total}</b><span>számolós típus kipróbálva</span></div>
        <div class="stat"><b>${all.wrong}</b><span>javítandó hiba</span></div>
        <div class="stat"><b>${lastExam ? lastExam.pct + '%' : '–'}</b><span>legutóbbi vizsgaszimuláció</span></div>
      </div></div>
  </div></section>
  <section class="card"><h2>Mit gyakorolj most?</h2>${recommend().map(r => `<div class="row" style="margin-bottom:10px"><div style="flex:1;min-width:220px">${richInline(r.t)}</div><a class="btn primary small" href="${r.href}">${esc(r.btn)}</a></div>`).join('')}</section>
  <h2>Gyakorlási módok</h2>
  <section class="modegrid" style="margin-bottom:20px">${modes.map(m => `<a class="mode" href="${m[0]}"><span class="ico">${m[1]}</span><b>${m[2]}</b><span>${m[3]}</span></a>`).join('')}</section>
  <section class="card"><h2>Haladás témakörönként</h2>
    ${TOPICS.map(t => { const s = stat(topicItems(t.id)), weak = s.tries >= 3 && s.acc < 0.6; return `<a class="topicrow" href="#/tanulas/${t.id}" style="text-decoration:none;color:inherit">
      <div><div class="name">${t.icon} ${esc(t.title)} ${weak ? '<span class="tag n">gyenge pont</span>' : ''}${d.learned[t.id] ? ' <span class="tag p">átnézve</span>' : ''}</div>
      <div class="meta">${s.done}/${s.total} feladat megoldva${s.wrong ? ' · ' + s.wrong + ' hiba' : ''}${s.acc != null ? ' · találati arány ' + Math.round(s.acc * 100) + '%' : ''}</div></div>
      <div class="pct">${s.pct}%</div><div class="bar"><i class="${barCls(s.pct)}" style="width:${s.pct}%"></i></div></a>`; }).join('')}
  </section>
  <p class="muted small center">A haladásod ebben a böngészőben tárolódik. Forrás: Vizsga felkészítő – Makro (2026-01-15) PDF.</p>`);
}

/* ───────── Tanulás ───────── */
function viewLearn(parts) {
  const id = parts[0];
  if (!id || !TOPIC[id]) {
    const d = Store.load();
    setView(`<h1>📖 Tanulás mód</h1><p class="muted">Válassz témakört. Mindegyik így épül fel: a lényeg pár pontban, a fogalmak röviden, aztán a vizsgakérdések a helyes válasszal.</p>
      <div class="note info"><b>Kevés az időd?</b> Minden témakör tetején ott a „⚡ Ha csak ennyit jegyzel meg” doboz. Olvasd el azt, fusd át a kérdéseket (a zöld a helyes válasz), aztán nyomd meg a lap alján a „Gyakorlom a kérdéseket” gombot.</div>
      <div class="toc">${TOPICS.map((t, i) => { const s = stat(topicItems(t.id)); return `<a href="#/tanulas/${t.id}"><span><b>${i + 1}. ${t.icon} ${esc(t.title)}</b><br><span class="muted small">${esc(t.pages)} · ${theoryOf(t.id).length} kérdés${calcOf(t.id).length ? ' · ' + calcOf(t.id).length + ' számolós típus' : ''}</span></span><span class="pct">${d.learned[t.id] ? '✓ ' : ''}${s.pct}%</span></a>`; }).join('')}</div>`);
    return;
  }
  const t = TOPIC[id], L = LESSONS[id], qs = theoryOf(id), cs = calcOf(id), idx = TOPICS.findIndex(x => x.id === id), prev = TOPICS[idx - 1], next = TOPICS[idx + 1];
  const lqTags = q => { const bt = BASIS_T[q.basis]; return `<div class="tags"><span class="tag src">${esc(q.src)}</span><span class="tag ${bt[0]}" title="${esc(bt[2])}">${bt[1]}</span>${q.extra ? '<span class="tag n">Képernyőképről</span>' : ''}${q.warn ? '<span class="tag n">⚠ Bizonytalan</span>' : ''}</div>`; };
  const lqAns = q => q.kind === 'tf' ? `<div class="lq-tf ${q.ans ? '' : 'no'}">${q.ans ? '✓ Igaz' : '✗ Hamis'}</div>`
    : q.kind === 'classify' ? `<ul class="lq-opts cls">${q.items.map(it => `<li>${richInline(it.t)} → <b>${esc(q.cats[it.cat])}</b></li>`).join('')}</ul>`
    : `<ul class="lq-opts">${q.opts.map((o, i) => `<li class="${(q.kind === 'multi' ? q.ans.includes(i) : q.ans === i) ? 'ok' : ''}">${richInline(o)}</li>`).join('')}</ul>`;
  setView(`<p class="small"><a href="#/tanulas">← Témakörök</a></p>
    <h1>${t.icon} ${esc(t.title)}</h1><p class="muted">${esc(t.pages)} · ${richInline(L.intro)}</p>
    <div class="lesson-nav"><button class="btn small" data-go="s-key">⚡ A lényeg</button><button class="btn small" data-go="s-fog">Fogalmak</button>${L.charts.length ? '<button class="btn small" data-go="s-abra">Ábrák</button>' : ''}<button class="btn small" data-go="s-kerd">Vizsgakérdések (${qs.length})</button>${cs.length ? '<button class="btn small" data-go="s-szam">Számolás (' + cs.length + ')</button>' : ''}</div>
    <section class="keybox" id="s-key"><h3>⚡ Ha csak ennyit jegyzel meg</h3>${rich(L.key)}</section>
    <h2 id="s-fog">Fogalmak röviden</h2>
    ${L.cards.map(c => `<section class="card concept"><h3><span class="emoji">${c.e}</span> ${esc(c.t)}</h3>${rich(c.body)}</section>`).join('')}
    ${L.charts.length ? '<h2 id="s-abra">Ábrák: próbáld ki!</h2><div id="lessonCharts"></div>' : ''}
    <h2 id="s-kerd">A vizsgakérdések a helyes válasszal</h2>
    <p class="muted">Ezek pontosan a vizsgafelkészítő kérdései. A <b>zöld</b> a helyes válasz. Alatta egy egyszerű magyarázat, és az, amit a vizsgán várnak. A tipikus hibák egy kattintással nyílnak.</p>
    <div class="btnrow"><button class="btn small" id="openAll">Minden részlet megnyitása</button></div>
    ${qs.map((q, i) => `<article class="learn-q">${lqTags(q)}<div class="qtext">${i + 1}. ${richInline(q.q)}</div>${lqAns(q)}
      ${q.warn ? `<div class="note warn"><b>Figyelem:</b> ${richInline(q.warn)}</div>` : ''}
      <div class="ex-block a"><h4>Egyszerűen</h4>${rich(q.a)}</div>
      <div class="ex-block c"><h4>Így várják a vizsgán</h4>${rich(q.c)}</div>
      <details class="more lq-more"><summary>Tipikus hibák · miért fontos?</summary><div class="ex-block d"><h4>Tipikus hibák</h4>${rich(q.d)}</div><div class="ex-block b"><h4>Miért fontos ez?</h4>${rich(q.b)}</div></details></article>`).join('')}
    ${cs.length ? `<h2 id="s-szam">Számolós feladatok ebből a témakörből</h2>${cs.map(c => `<section class="card"><h3>🧮 ${esc(c.title)}</h3><p class="muted small">${esc(c.src)} · ${BASIS_C[c.basis][1]}</p>${c.note ? `<p class="small">${esc(c.note)}</p>` : ''}
      <div class="btnrow">${c.originals.length ? `<button class="btn primary small" data-calc="${c.id}" data-how="orig">Eredeti feladat megoldása</button>` : ''}<button class="btn small" data-calc="${c.id}" data-how="new">Gyakorlás új számokkal</button></div></section>`).join('')}` : ''}
    <section class="card"><h3>Kész vagy ezzel a témakörrel?</h3>
      <div class="btnrow"><button class="btn primary" id="practiceTopic">Gyakorlom a kérdéseket (${qs.length})</button><button class="btn" id="learnedBtn"></button></div>
      <div class="btnrow">${prev ? `<a class="btn ghost" href="#/tanulas/${prev.id}">← ${esc(prev.title)}</a>` : ''}${next ? `<a class="btn ghost" href="#/tanulas/${next.id}">${esc(next.title)} →</a>` : ''}</div></section>`);
  const lc = $('#lessonCharts'); if (lc) L.charts.forEach(c => mountChart(lc, c));
  const lb = $('#learnedBtn'), paintL = () => { lb.textContent = Store.load().learned[id] ? '✓ Átnézve (visszavonás)' : 'Megjelölöm átnézettnek'; };
  lb.onclick = () => { const d = Store.load(); d.learned[id] = !d.learned[id]; Store.save(); paintL(); }; paintL();
  const oa = $('#openAll');
  oa.onclick = () => { const all = $$('.lq-more', appEl), open = !all.every(d => d.open); all.forEach(d => { d.open = open; }); oa.textContent = open ? 'Részletek becsukása' : 'Minden részlet megnyitása'; };
  $('#practiceTopic').onclick = () => startSession('Elmélet: ' + t.title, 'elmelet', qs.map(tItem), '#/tanulas/' + id);
  appEl.onclick = e => {
    const g = e.target.closest('[data-go]'), c = e.target.closest('[data-calc]');
    if (g) document.getElementById(g.dataset.go).scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (c) startSession('Számolás: ' + CALC_BY_ID[c.dataset.calc].title, 'szamolas', [cItem(CALC_BY_ID[c.dataset.calc], c.dataset.how)], '#/tanulas/' + id);
  };
}

/* ───────── Elmélet ───────── */
function viewTheorySetup() {
  setView(`<h1>💡 Elmélet gyakorlás</h1><p class="muted">Tesztkérdések a vizsgafelkészítőből, az eredeti válaszlehetőségekkel. Minden válasz után megmutatom, mi a helyes és miért. (Kifejtős kérdés a vizsgafelkészítőben nincs, ezért kártyás forma sincs.)</p>
    <section class="card"><div id="tp"></div><div id="o1"></div><div id="o2"></div><div id="o3"></div>
    <p class="muted small" id="cnt" style="margin-top:12px"></p><div class="btnrow"><button class="btn primary" id="start">Kezdés</button></div></section>`);
  const counts = {}; TOPICS.forEach(t => { counts[t.id] = theoryOf(t.id).length; });
  let tp = null;
  const pool = () => { if (!tp) return []; const s = new Set(tp.get()); let p = THEORY.filter(q => s.has(q.topic)); if (which && which.get() === 'weak') p = p.filter(q => !Store.get(q.id) || Store.get(q.id).last < 0.999); return p; };
  const upd = () => { const c = $('#cnt'); if (c) c.textContent = `A választásodban ${pool().length} kérdés van.`; };
  let which = null;
  tp = topicPicker($('#tp'), counts, upd, 'elmelet');
  which = segment($('#o1'), 'Melyik kérdések?', [['all', 'Mind'], ['weak', 'Amit még nem tudok']], 'all', upd);
  const n = segment($('#o2'), 'Hány kérdés?', [['10', '10'], ['20', '20'], ['all', 'Az összes']], '10');
  const ord = segment($('#o3'), 'Sorrend', [['rnd', 'Véletlen'], ['seq', 'A diák sorrendjében']], 'rnd');
  upd();
  $('#start').onclick = () => {
    let p = pool(); if (ord.get() === 'rnd') p = shuffle(p);
    if (n.get() !== 'all') p = p.slice(0, +n.get());
    startSession('Elmélet gyakorlás', 'elmelet', p.map(tItem), '#/elmelet');
  };
}

/* ───────── Számolás ───────── */
function viewCalcSetup() {
  setView(`<h1>🧮 Számolás gyakorlás</h1><p class="muted">A vizsgafelkészítő feladatai eredeti formában, és ugyanolyan típusú feladatok más számokkal. Kérhetsz segítséget (kis lökést), a végén pedig lépésenként megmutatom a megoldást.</p>
    <section class="card"><div id="tp"></div><span class="field-label">Feladattípusok</span><div class="chips" id="types"></div><div id="o1"></div>
    <div class="btnrow"><button class="btn primary" id="start">Kezdés</button></div></section>`);
  const counts = {}; TOPICS.forEach(t => { counts[t.id] = calcOf(t.id).length; });
  let off = new Set();
  const paint = topics => {
    const s = new Set(topics);
    $('#types').innerHTML = CALC.filter(c => s.has(c.topic)).map(c => `<button type="button" class="chip${off.has(c.id) ? '' : ' on'}" data-c="${c.id}" aria-pressed="${!off.has(c.id)}">${esc(c.title)} <span class="cnt">${c.originals.length ? 'PDF' : 'új típus'}</span></button>`).join('') || '<span class="muted">Jelölj be témakört.</span>';
  };
  const tp = topicPicker($('#tp'), counts, paint, 'szamolas');
  $('#types').onclick = e => { const c = e.target.closest('.chip'); if (!c) return; off.has(c.dataset.c) ? off.delete(c.dataset.c) : off.add(c.dataset.c); paint(tp.get()); };
  const how = segment($('#o1'), 'Milyen számokkal?', [['orig', 'Eredeti PDF-feladat'], ['new', 'Új számokkal'], ['both', 'Mindkettő']], 'orig');
  $('#start').onclick = () => {
    const s = new Set(tp.get()), items = [];
    CALC.filter(c => s.has(c.topic) && !off.has(c.id)).forEach(c => {
      if (how.get() !== 'new') c.originals.forEach(o => items.push({ k: 'c', type: c.id, params: o.p, orig: o.label }));
      if (how.get() !== 'orig' || !c.originals.length) items.push(cItem(c, 'new'));
    });
    startSession('Számolás gyakorlás', 'szamolas', items, '#/szamolas');
  };
}

/* ───────── Vegyes ───────── */
function mixedItems(topics, n) {
  const s = new Set(topics), th = shuffle(THEORY.filter(q => s.has(q.topic))), ca = shuffle(CALC.filter(c => s.has(c.topic)));
  const nc = Math.min(ca.length, Math.max(ca.length ? 1 : 0, Math.round(n * 0.3))), nt = Math.min(th.length, n - nc);
  return shuffle(th.slice(0, nt).map(tItem).concat(ca.slice(0, nc).map(c => cItem(c, 'mix'))));
}
function viewMixedSetup() {
  setView(`<h1>🔀 Vegyes mód</h1><p class="muted">Elméleti kérdések és számolós feladatok összekeverve, ahogy a vizsgán is jöhetnek. Minden feladat után azonnal látod a megoldást.</p>
    <section class="card"><div id="tp"></div><div id="o1"></div><div class="btnrow"><button class="btn primary" id="start">Kezdés</button></div></section>`);
  const counts = {}; TOPICS.forEach(t => { counts[t.id] = topicItems(t.id).length; });
  const tp = topicPicker($('#tp'), counts, null, 'vegyes'), n = segment($('#o1'), 'Hány feladat?', [['10', '10'], ['20', '20'], ['30', '30']], '10');
  $('#start').onclick = () => startSession('Vegyes gyakorlás', 'vegyes', mixedItems(tp.get(), +n.get()), '#/vegyes');
}

/* ───────── Hibáim ───────── */
function viewMistakes() {
  const m = mistakes(), total = m.theory.length + m.calc.length;
  if (!total) {
    setView(`<h1>🔁 Hibáim újragyakorlása</h1><section class="card center"><p style="font-size:2.4rem;margin:0">🎉</p><h2>Most nincs javítandó hibád</h2>
      <p class="muted">${Object.keys(Store.load().items).length ? 'Minden megoldott feladatod legutóbb helyes volt.' : 'Még nem oldottál meg feladatot. Ha valamit elrontasz, itt fog megjelenni.'}</p>
      <div class="btnrow" style="justify-content:center"><a class="btn primary" href="#/elmelet">Elmélet gyakorlás</a><a class="btn" href="#/szamolas">Számolás gyakorlás</a></div></section>`);
    return;
  }
  setView(`<h1>🔁 Hibáim újragyakorlása</h1><p class="muted">Itt azok a feladatok vannak, amiket <b>legutóbb</b> nem sikerült hibátlanul megoldani. Ha itt jól válaszolsz, a feladat kikerül a listából.</p>
    <section class="card"><div id="tp"></div><p class="muted small" id="cnt" style="margin-top:12px"></p><div class="btnrow"><button class="btn primary" id="start">Hibáim újragyakorlása</button></div></section>
    <section class="card"><h2>Gyenge pontjaid</h2><div id="list"></div></section>`);
  const counts = {}; TOPICS.forEach(t => { const x = mistakes([t.id]); counts[t.id] = x.theory.length + x.calc.length; });
  const upd = sel => {
    const x = mistakes(sel); $('#cnt').textContent = `${x.theory.length} elméleti kérdés és ${x.calc.length} számolós típus a választásodban.`;
    $('#list').innerHTML = TOPICS.filter(t => sel.includes(t.id) && counts[t.id]).map(t => { const y = mistakes([t.id]); return `<h3>${t.icon} ${esc(t.title)}</h3><ul>${y.theory.map(q => `<li>${richInline(q.q)} <span class="muted small">(${Store.get(q.id).n} próbálkozás)</span></li>`).join('')}${y.calc.map(c => `<li>🧮 ${esc(c.title)} <span class="muted small">(legutóbb ${Math.round(Store.get(CID(c.id)).last * 100)}%)</span></li>`).join('')}</ul>`; }).join('');
  };
  const tp = topicPicker($('#tp'), counts, upd);
  $('#start').onclick = () => { const x = mistakes(tp.get()); startSession('Hibáim újragyakorlása', 'hibak', shuffle(x.theory.map(tItem)).concat(x.calc.map(c => cItem(c, 'new'))), '#/hibak'); };
}

/* ───────── Gyakorlás (kérdésről kérdésre) ───────── */
function viewSession() {
  const S = App.session;
  if (!S) return go('#/');
  if (S.idx >= S.items.length) return sessionSummary(S);
  const it = S.items[S.idx], n = S.items.length;
  setView(`<div class="qhead"><b>${esc(S.title)}</b><span class="tag">${S.idx + 1} / ${n}</span><span class="spacer"></span><a class="btn small ghost" href="${S.back}">Kilépés</a></div>
    <div class="progressline"><i style="width:${Math.round(100 * S.idx / n)}%"></i></div>
    <section class="card flash" id="qcard"></section>
    <div class="btnrow"><button class="btn ghost" id="skip">Kihagyom</button><span class="spacer"></span><button class="btn primary hidden" id="next">${S.idx + 1 < n ? 'Következő →' : 'Befejezés'}</button></div>`);
  const onDone = score => { Store.record(itemKey(it), score); S.results[S.idx] = score; $('#next').classList.remove('hidden'); $('#skip').classList.add('hidden'); };
  const w = it.k === 't' ? TheoryWidget(THEORY_BY_ID[it.id], { onDone }) : CalcWidget(buildTask(it), { onDone });
  $('#qcard').appendChild(w.node);
  const step = () => { S.idx++; viewSession(); window.scrollTo(0, 0); };
  $('#next').onclick = step; $('#skip').onclick = step;
}
function sessionSummary(S) {
  const done = S.results.filter(r => r != null), avg = done.length ? Math.round(100 * done.reduce((a, b) => a + b, 0) / done.length) : 0;
  const wrong = S.items.filter((it, i) => S.results[i] != null && S.results[i] < 0.999);
  setView(`<h1>Kész! ${avg >= 80 ? '🎉' : avg >= 50 ? '👍' : '💪'}</h1>
    <section class="card center"><div class="bigscore">${avg}%</div><p class="muted">${done.length} megoldott feladat a ${S.items.length}-ből${S.items.length - done.length ? ' (' + (S.items.length - done.length) + ' kihagyva)' : ''} · ${done.filter(r => r >= 0.999).length} hibátlan</p>
      <div class="btnrow" style="justify-content:center">${wrong.length ? `<button class="btn primary" id="redo">Elrontottak újra (${wrong.length})</button>` : ''}<a class="btn${wrong.length ? '' : ' primary'}" href="${S.back}">Új kör</a><a class="btn ghost" href="#/">Kezdőlap</a></div></section>
    <section class="card"><h2>Feladatok</h2>${S.items.map((it, i) => { const r = S.results[i]; return `<div class="row" style="padding:6px 0;border-bottom:1px solid var(--border);flex-wrap:nowrap;align-items:flex-start"><span class="dot ${r == null ? '' : r >= 0.999 ? 'ok' : r > 0 ? 'part' : 'bad'}" style="margin-top:7px${r == null ? ';background:var(--border)' : ''}"></span><span style="flex:1">${richInline(itemTitle(it))}</span><span class="pct small">${r == null ? 'kihagyva' : Math.round(r * 100) + '%'}</span></div>`; }).join('')}</section>`);
  const rb = $('#redo'); if (rb) rb.onclick = () => startSession(S.title + ' (javítás)', S.nav, wrong.map(it => it.k === 't' ? it : cItem(CALC_BY_ID[it.type], 'new')), S.back);
}

/* ───────── Vizsgaszimuláció ───────── */
const EXAM_KINDS = { short: { label: 'Rövid: 30 perc', min: 30, nt: 12, nc: 2 }, full: { label: 'Teljes: 60 perc', min: 60, nt: 20, nc: 4 } };
function examItems(topics, kind) {
  const s = new Set(topics), by = shuffle(topics).map(t => shuffle(theoryOf(t))).filter(a => a.length), th = [];
  for (let r = 0; th.length < kind.nt && by.some(a => a.length); r++) for (const a of by) { if (a.length && th.length < kind.nt) th.push(a.pop()); }
  const ca = shuffle(CALC.filter(c => s.has(c.topic))).slice(0, kind.nc);
  return shuffle(th).map(tItem).concat(ca.map(c => cItem(c, 'mix')));
}
function viewExamSetup() {
  const d = Store.load();
  setView(`<h1>⏱️ Vizsgaszimuláció</h1><p class="muted">Időre megy, minden választott témakörből kapsz kérdést. Közben nincs visszajelzés és nincs segítség, a végén kapsz részletes értékelést. A pontok 60%-a elmélet, 40%-a számolás.</p>
    <section class="card"><div id="tp"></div><div id="o1"></div><p class="muted small" id="cnt" style="margin-top:12px"></p>
    <div class="btnrow"><button class="btn primary" id="start">Vizsga indítása</button></div></section>
    ${d.exams.length ? `<section class="card"><h2>Korábbi eredményeid</h2><div class="tablewrap"><table class="data"><tr><th>Mikor</th><th>Összesen</th><th>Elmélet</th><th>Számolás</th><th>Idő</th></tr>${d.exams.slice(-8).reverse().map(e => `<tr><td>${new Date(e.t).toLocaleDateString('hu-HU')}</td><td><b>${e.pct}%</b></td><td>${e.th == null ? '–' : e.th + '%'}</td><td>${e.ca == null ? '–' : e.ca + '%'}</td><td>${fmtTime(e.used)}</td></tr>`).join('')}</table></div></section>` : ''}`);
  const counts = {}; TOPICS.forEach(t => { counts[t.id] = topicItems(t.id).length; });
  const upd = () => { const c = $('#cnt'); if (!c || !len) return; const k = EXAM_KINDS[len.get()], s = new Set(tp.get()); c.textContent = `${Math.min(k.nt, THEORY.filter(q => s.has(q.topic)).length)} elméleti kérdés és ${Math.min(k.nc, CALC.filter(x => s.has(x.topic)).length)} számolós feladat, ${k.min} perc.`; };
  let len = null;
  const tp = topicPicker($('#tp'), counts, upd);
  len = segment($('#o1'), 'Hossz', Object.keys(EXAM_KINDS).map(k => [k, EXAM_KINDS[k].label]), 'short', upd); upd();
  $('#start').onclick = () => {
    const k = EXAM_KINDS[len.get()], items = examItems(tp.get(), k);
    if (!items.length) return alert('Jelölj be legalább egy témakört.');
    App.exam = { items, answers: [], idx: 0, start: Date.now(), end: Date.now() + k.min * 60000, done: false };
    go('#/vizsgazas');
  };
}
function viewExam() {
  const E = App.exam;
  if (!E) return go('#/vizsga');
  if (E.done) return examResult(E);
  const n = E.items.length, it = E.items[E.idx];
  const has = i => { const a = E.answers[i]; if (a == null) return false; if (Array.isArray(a)) return a.length > 0; if (typeof a === 'object') return Object.values(a).some(v => v != null && String(v).trim() !== ''); return true; };
  setView(`<div class="qhead"><b>Vizsgaszimuláció</b><span class="tag">${E.idx + 1} / ${n}</span><span class="spacer"></span><span class="timer" id="timer"></span></div>
    <div class="examnav">${E.items.map((x, i) => `<button type="button" data-i="${i}" class="${i === E.idx ? 'cur ' : ''}${has(i) ? 'done' : ''}" title="${x.k === 't' ? 'Elmélet' : 'Számolás'}" aria-label="${i + 1}. feladat">${i + 1}</button>`).join('')}</div>
    <section class="card" id="qcard"></section>
    <div class="btnrow"><button class="btn" id="prev" ${E.idx ? '' : 'disabled'}>← Előző</button><button class="btn" id="nxt" ${E.idx + 1 < n ? '' : 'disabled'}>Következő →</button><span class="spacer"></span><button class="btn primary" id="finish">Vizsga beadása</button></div>`);
  const save = a => { E.answers[E.idx] = a; const b = $(`.examnav [data-i="${E.idx}"]`); if (b) b.classList.toggle('done', has(E.idx)); };
  const w = it.k === 't' ? TheoryWidget(THEORY_BY_ID[it.id], { exam: true, answer: E.answers[E.idx], onChange: save }) : CalcWidget(buildTask(it), { exam: true, answer: E.answers[E.idx], onChange: save });
  $('#qcard').appendChild(w.node);
  const jump = i => { E.idx = i; viewExam(); window.scrollTo(0, 0); };
  $('.examnav').onclick = e => { const b = e.target.closest('button'); if (b) jump(+b.dataset.i); };
  $('#prev').onclick = () => jump(E.idx - 1); $('#nxt').onclick = () => jump(E.idx + 1);
  const finish = () => { E.done = true; E.used = Math.min(Date.now(), E.end) - E.start; clearInterval(App.timer); gradeExam(E); viewExam(); window.scrollTo(0, 0); };
  $('#finish').onclick = () => { const miss = E.items.filter((x, i) => !has(i)).length; if (confirm(miss ? `${miss} feladatra még nem válaszoltál. Biztosan beadod?` : 'Biztosan beadod a vizsgát?')) finish(); };
  const tick = () => { const left = (E.end - Date.now()) / 1000, t = $('#timer'); if (!t) return; t.textContent = '⏱ ' + fmtTime(left); t.classList.toggle('low', left < 300); if (left <= 0) finish(); };
  clearInterval(App.timer); App.timer = setInterval(tick, 500); tick();
}
function gradeExam(E) {
  E.scores = E.items.map((it, i) => it.k === 't' ? gradeTheory(THEORY_BY_ID[it.id], E.answers[i] === undefined ? null : E.answers[i]) : gradeCalc(buildTask(it), E.answers[i]).score);
  E.items.forEach((it, i) => Store.record(itemKey(it), E.scores[i]));
  const avg = k => { const xs = E.scores.filter((s, i) => E.items[i].k === k); return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null; };
  const th = avg('t'), ca = avg('c');
  E.th = th == null ? null : Math.round(th * 100); E.ca = ca == null ? null : Math.round(ca * 100);
  E.pct = Math.round(100 * (th == null ? ca : ca == null ? th : 0.6 * th + 0.4 * ca));
  const d = Store.load(); d.exams.push({ t: Date.now(), pct: E.pct, th: E.th, ca: E.ca, used: Math.round(E.used / 1000), n: E.items.length }); Store.save();
}
function examResult(E) {
  const byT = TOPICS.map(t => { const idx = E.items.map((it, i) => itemTopic(it) === t.id ? i : -1).filter(i => i >= 0); return { t, n: idx.length, pct: idx.length ? Math.round(100 * idx.reduce((a, i) => a + E.scores[i], 0) / idx.length) : 0 }; }).filter(x => x.n);
  const weak = byT.filter(x => x.pct < 60).sort((a, b) => a.pct - b.pct);
  setView(`<h1>Vizsga értékelése</h1>
    <section class="card center"><div class="bigscore">${E.pct}%</div><p class="muted">Felhasznált idő: ${fmtTime(E.used / 1000)} · ${E.scores.filter(s => s >= 0.999).length} hibátlan feladat a ${E.items.length}-ből</p>
      <div class="statrow" style="grid-template-columns:1fr 1fr;max-width:420px;margin:14px auto 0"><div class="stat"><b>${E.th == null ? '–' : E.th + '%'}</b><span>elmélet (a pontok 60%-a)</span></div><div class="stat"><b>${E.ca == null ? '–' : E.ca + '%'}</b><span>számolás (a pontok 40%-a)</span></div></div>
      <p class="muted small" style="margin-top:12px">A valódi vizsga ponthatárait a vizsgafelkészítő nem adja meg, ezért érdemjegyet nem számolok.</p>
      <div class="btnrow" style="justify-content:center"><a class="btn primary" href="#/hibak">Hibáim újragyakorlása</a><a class="btn" href="#/vizsga" id="again">Új vizsga</a><a class="btn ghost" href="#/">Kezdőlap</a></div></section>
    <section class="card"><h2>Eredmény témakörönként</h2>${byT.map(x => `<div class="topicrow"><div class="name">${x.t.icon} ${esc(x.t.title)} <span class="muted small">(${x.n} feladat)</span></div><div class="pct">${x.pct}%</div><div class="bar"><i class="${barCls(x.pct)}" style="width:${x.pct}%"></i></div></div>`).join('')}
      ${weak.length ? `<div class="note warn"><b>Ezekre figyelj:</b> ${weak.map(x => esc(x.t.title)).join(', ')}.</div>` : '<div class="note ok">Egyik témakörben sem mentél 60% alá. Szép munka!</div>'}</section>
    <h2>Feladatok egyenként</h2><p class="muted">Kattints egy feladatra a részletes magyarázatért.</p>
    <div id="review">${E.items.map((it, i) => { const s = E.scores[i]; return `<details class="reviewitem" data-i="${i}"><summary><span class="dot ${s >= 0.999 ? 'ok' : s > 0 ? 'part' : 'bad'}"></span><span style="flex:1">${i + 1}. ${richInline(itemTitle(it))}</span><span class="pct small">${Math.round(s * 100)}%</span></summary><div class="body"></div></details>`; }).join('')}</div>`);
  $('#again').onclick = () => { App.exam = null; };
  $$('#review details').forEach(dt => dt.addEventListener('toggle', () => {
    const body = $('.body', dt); if (!dt.open || body.childElementCount) return;
    const i = +dt.dataset.i, it = E.items[i];
    if (it.k === 't') { const w = TheoryWidget(THEORY_BY_ID[it.id], { answer: E.answers[i] }); body.appendChild(w.node); w.check(); }
    else { const w = CalcWidget(buildTask(it), { answer: E.answers[i] }); body.appendChild(w.node); w.solve(); }
  }));
}

/* ───────── Ábrák, források, egyéb ───────── */
function viewCharts() {
  setView(`<h1>📈 Interaktív ábrák</h1><p class="muted">Húzd a csúszkákat, és figyeld, melyik görbe mozdul. Alatta mindig leírom, miért. A szaggatott szürke vonal a kiinduló helyzet.</p><div id="charts"></div>`);
  Object.keys(CHARTS).forEach(id => mountChart($('#charts'), id));
}
function viewSources() {
  const cnt = b => THEORY.filter(q => q.basis === b && !q.extra).length, pdf = THEORY.filter(q => !q.extra), warn = THEORY.filter(q => q.warn);
  const kind = { single: 'egy válasz', multi: 'több válasz', tf: 'igaz/hamis', classify: 'párosítás' };
  setView(`<h1>📋 Kérdéslista és források</h1>
    <p class="muted">Az elsődleges forrás a „Vizsga felkészítő – Makro – 2026-01-15" PDF. Itt látod az összes kérdést és feladatot, hogy honnan származik, és mennyire biztos a helyes válasz.</p>
    <section class="card"><h2>Összesítés</h2><ul>
      <li><b>${pdf.length} elméleti kérdés a PDF-ből</b>, eredeti szöveggel és válaszlehetőségekkel, plusz <b>${THEORY.length - pdf.length} kérdés</b> a mappa képernyőképeiről (Ismétlő kérdések_12).</li>
      <li><span class="tag p">${BASIS_T.P[1]}</span> ${cnt('P')} kérdés: a helyes válasz a PDF kitöltött mintáján látszik.</li>
      <li><span class="tag d">${BASIS_T.D[1]}</span> ${cnt('D')} kérdés: a válasz a PDF elméleti diáiból következik.</li>
      <li><span class="tag n">${BASIS_T.N[1]}</span> ${cnt('N')} PDF-kérdés és a ${THEORY.length - pdf.length} képernyőképes kérdés: a mappában nincs rájuk válasz, a megoldás általános makroökonómiai tudáson alapul.</li>
      <li><span class="tag n">⚠ Bizonytalan</span> ${warn.length} kérdésnél külön figyelmeztetés van (elírás a dián, több jó válasz, vitatható megoldás).</li>
      <li><b>${CALC.length} számolós feladattípus</b>: ${CALC.filter(c => c.basis === 'P').length} a dia megoldásával ellenőrizve, ${CALC.filter(c => c.basis === 'S').length} a PDF-ből megoldás nélkül, ${CALC.filter(c => c.basis === 'U').length} saját összeállítás (a PDF csak témaként említi).</li>
      <li>Kifejtős (esszé) kérdés a vizsgafelkészítőben nincs.</li></ul></section>
    ${TOPICS.map(t => `<section class="card"><h2>${t.icon} ${esc(t.title)}</h2><div class="tablewrap"><table class="data src"><tr><th>#</th><th>Kérdés</th><th>Típus</th><th>Forrás</th><th>Helyes válasz</th><th>Alap</th></tr>
      ${theoryOf(t.id).map(q => `<tr><td>${THEORY.indexOf(q) + 1}</td><td class="l">${richInline(q.q)}${q.warn ? `<div class="small" style="color:var(--warn)">⚠ ${richInline(q.warn)}</div>` : ''}</td><td>${kind[q.kind]}</td><td>${esc(q.src)}</td><td class="l">${richInline(answerText(q))}</td><td><span class="tag ${BASIS_T[q.basis][0]}">${q.basis === 'P' ? 'dia megoldása' : q.basis === 'D' ? 'diákból' : 'nem ellenőrzött'}</span></td></tr>`).join('')}</table></div>
      ${calcOf(t.id).length ? `<h3 style="margin-top:14px">Számolós feladatok</h3><ul>${calcOf(t.id).map(c => `<li><b>${esc(c.title)}</b> (${esc(c.src)}) <span class="tag ${BASIS_C[c.basis][0]}">${BASIS_C[c.basis][1]}</span>${c.note ? `<br><span class="small muted">${esc(c.note)}</span>` : ''}</li>`).join('')}</ul>` : ''}</section>`).join('')}`);
}
function viewMore() {
  setView(`<h1>Több</h1><div class="toc">
    <a href="#/igazi"><span>🎓 Igazi vizsga (1. és 2. mintavizsga)</span><span>›</span></a>
    <a href="#/vegyes"><span>🔀 Vegyes mód</span><span>›</span></a><a href="#/hibak"><span>🔁 Hibáim újragyakorlása</span><span>›</span></a>
    <a href="#/abrak"><span>📈 Interaktív ábrák</span><span>›</span></a><a href="#/forrasok"><span>📋 Kérdéslista és források</span><span>›</span></a></div>
    <section class="card"><h3>Haladás törlése</h3><p class="muted small">Minden eddigi eredményed törlődik ebből a böngészőből. Ezt nem lehet visszavonni.</p><button class="btn danger" id="reset">Haladás törlése</button></section>`);
  $('#reset').onclick = () => { if (confirm('Biztosan törlöd az összes eddigi eredményedet?')) { Store.reset(); App.session = null; App.exam = null; go('#/'); } };
}

/* ───────── Útválasztó ───────── */
const VIEWS = { home: viewHome, tanulas: viewLearn, elmelet: viewTheorySetup, szamolas: viewCalcSetup, vegyes: viewMixedSetup, vizsga: viewExamSetup, vizsgazas: viewExam, hibak: viewMistakes, gyakorlas: viewSession, abrak: viewCharts, forrasok: viewSources, tobb: viewMore, igazi: viewReal };
function route() {
  clearInterval(App.timer); App.timer = null; appEl.onclick = null;
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent), name = VIEWS[parts[0]] ? parts[0] : 'home';
  const nav = name === 'gyakorlas' ? (App.session ? App.session.nav : 'home') : name === 'vizsgazas' ? 'vizsga' : name;
  const mobileMore = ['vegyes', 'hibak', 'abrak', 'forrasok', 'tobb', 'igazi'];
  $$('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === nav || (a.dataset.nav === 'tobb' && mobileMore.includes(nav))));
  VIEWS[name](parts.slice(1));
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
document.getElementById('themeBtn').addEventListener('click', () => {
  const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem('makrovizsga.theme', t); } catch (e) { /* privát mód */ }
});
route();
