/* Igazi vizsga – a két mintavizsga gyakorlása: feladatonkénti magyarázattal vagy vizsgaszerűen. */
'use strict';

const realExam = n => REAL_EXAMS.find(x => String(x.n) === String(n));
const realMax = x => x.tasks.reduce((a, t) => a + t.pts, 0);
const realIsCalc = t => t.kind === 'calc';
const realTitle = t => t.title || (realIsCalc(t) ? t.type.title : t.q);
const realGrade = (t, a) => realIsCalc(t) ? gradeCalc(t, a).score : gradeTheory(t, a === undefined ? null : a);
const realPts = p => num(Math.round(p * 100) / 100);
function realHas(a) {
  if (a == null) return false;
  if (Array.isArray(a)) return a.length > 0;
  if (typeof a === 'object') return Object.values(a).some(v => v != null && String(v).trim() !== '');
  return true;
}
function realBest(x) { const d = Store.load(); return (d.real || {})[x.id]; }
function realSave(x, R) {
  const d = Store.load(); d.real = d.real || {};
  const old = d.real[x.id], cur = { pts: R.pts, max: R.max, pct: R.pct, t: Date.now(), mode: R.mode };
  d.real[x.id] = { last: cur, best: old && old.best && old.best.pct >= cur.pct ? old.best : cur };
  Store.save();
}

function viewReal(parts) {
  if (parts[0] === 'kepletek') return realFormulas();
  const x = realExam(parts[0]);
  if (!x) return realList();
  if (!x.tasks.length) return realEmpty(x);
  if (parts[1] === 'megoldasok') return realSolutions(x);
  if (parts[1] === 'gyakorlas' || parts[1] === 'vizsga') {
    let R = App.real;
    if (!R || R.n !== x.n || R.mode !== parts[1]) R = App.real = { n: x.n, mode: parts[1], idx: 0, answers: [], scores: [], done: false, start: Date.now(), end: parts[1] === 'vizsga' && x.minutes ? Date.now() + x.minutes * 60000 : null };
    return R.done ? realResult(x, R) : realRun(x, R);
  }
  realHome(x);
}

function realList() {
  setView(`<h1>🎓 Igazi vizsga</h1>
    <p class="muted">A két mintavizsga feladatai eredeti sorrendben, eredeti szöveggel és pontszámmal. Minden feladathoz részletes magyarázat tartozik: miért az a jó válasz, miért rossz a többi, a számolósoknál lépésről lépésre.</p>
    <div class="toc">${REAL_EXAMS.map(x => { const b = realBest(x); return `<a href="#/igazi/${x.n}"><span><b>${esc(x.title)}</b><br><span class="muted small">${x.tasks.length ? `${x.tasks.length} feladat · ${realPts(realMax(x))} pont` : 'Hamarosan'}</span></span><span class="pct">${b ? 'legjobb: ' + b.best.pct + '%' : '›'}</span></a>`; }).join('')}
      <a href="#/igazi/kepletek"><span><b>🧾 Képletek a számolós feladatokhoz</b><br><span class="muted small">A két vizsga számolós részéhez kellő összes képlet, a pontok aránya szerint</span></span><span class="pct">›</span></a></div>`);
}

/* A két mintavizsga számolós feladataihoz kellő képletek, a pontok aránya szerinti sorrendben. */
const REAL_FORMULAS = [
  { t: '1. Fogyasztás és megtakarítás', pts: '16 pont a két vizsgában', where: '1. vizsga 12. feladat · 2. vizsga 5a–5c', body: R`- Fogyasztási függvény: $C = C_0 + \hat{c} \cdot Y$
- Megtakarítási függvény: $S = Y - C = -C_0 + (1 - \hat{c}) \cdot Y$
- Egyensúly két szektorban: $Y = \dfrac{C_0 + I}{1 - \hat{c}}$
- Két pontból: $\hat{c} = \dfrac{\Delta C}{\Delta Y}$, utána $C_0 = C - \hat{c} \cdot Y$
- Hányadok: $\dfrac{C}{Y}$ és $\dfrac{S}{Y}$, az összegük 100%. Ha a fogyasztási hányad 100%, akkor $C = Y$.`, ex: R`**A) 1. vizsga, 12. feladat.** Adatok: $C_0 = 400$, $\hat{c} = 0{,}6$, $I = 100$.

- **Fogyasztási függvény:** $C = 400 + 0{,}6Y$. Miért: a 400 a fix rész, a 0,6 a jövedelem szorzója.
- **Megtakarítási függvény:** $S = -400 + 0{,}4Y$. Miért: $S = Y - C$, ezért a 400 előjele megfordul, és $1 - 0{,}6 = 0{,}4$.
- **Egyensúlyi kibocsátás:** $Y = \dfrac{400 + 100}{1 - 0{,}6} = \dfrac{500}{0{,}4} = 1250$. Miért: amit megtermelnek, azt fogyasztásra és beruházásra költik ($Y = C + I$).
- **Fogyasztás az egyensúlyban:** $C = 400 + 0{,}6 \cdot 1250 = 1150$. Ellenőrzés: $1150 + 100 = 1250$.
- **Ahol a fogyasztási hányad 100%:** $400 + 0{,}6Y = Y$, ebből $Y = \dfrac{400}{0{,}4} = 1000$. Miért: ott mindent elfogyasztanak ($C = Y$), a megtakarítás 0.

**B) 2. vizsga, 5. feladat.** Adatok: $Y = 1500$-nál $C = 1325$, $Y = 5000$-nél $C = 3950$.

- **Határhajlandóság:** $\hat{c} = \dfrac{3950 - 1325}{5000 - 1500} = \dfrac{2625}{3500} = 0{,}75$. Miért: ennyivel nő a fogyasztás 1 egység plusz jövedelemtől.
- **Autonóm fogyasztás:** $C_0 = 1325 - 0{,}75 \cdot 1500 = 200$, tehát $C = 200 + 0{,}75Y$.
- **Hiányzó cellák:** $C(3000) = 200 + 0{,}75 \cdot 3000 = 2450$. A megtakarítás mindig $Y - C$: 175, 550 és 1050.
- **Hányadok 5000-nél:** $\dfrac{3950}{5000} = 79\%$, a megtakarítási hányad $100 - 79 = 21\%$.` },
  { t: '2. IS–LM', pts: '10 pont', where: '2. vizsga 6a–6c', body: R`- IS: $Y = C_0 + \hat{c} \cdot (Y - T) + I_0 - a \cdot r + G$, majd rendezd Y-ra
- LM: $\dfrac{M}{P} = k \cdot Y - h \cdot r$
- Az IS-t írd be az LM-be: kijön $r$, abból $Y$, abból $C$ és $I = I_0 - a \cdot r$
- Adómultiplikátor: $\dfrac{-\hat{c}}{1 - \hat{c}}$, kiadási multiplikátor: $\dfrac{1}{1 - \hat{c}}$`, ex: R`**2. vizsga, 6. feladat.** Adatok: $C_0 = 250$, $\hat{c} = 0{,}8$, $T = 300$, $I_0 = 300$, $a = 20$, $G = 450$. Pénzpiac: $k = 0{,}75$, $h = 120$, $M = 2700$, $P = 3$.

- **IS:** $Y = 250 + 0{,}8(Y - 300) + 300 - 20r + 450$, ebből $0{,}2Y = 760 - 20r$, vagyis $Y = 3800 - 100r$. Miért: az árupiacon $Y = C + I + G$, az adó pedig $0{,}8 \cdot 300 = 240$-nel csökkenti a fogyasztást.
- **Adómultiplikátor:** $\dfrac{-0{,}8}{0{,}2} = -4$. Miért negatív: az adóemelés csökkenti a jövedelmet.
- **LM:** $\dfrac{2700}{3} = 900 = 0{,}75Y - 120r$. Miért: a reálpénzkínálat egyenlő a pénzkereslettel.
- **Kamat:** $0{,}75(3800 - 100r) - 120r = 900$, ebből $2850 - 195r = 900$, vagyis $r = 10\%$. Miért: az IS-t beírjuk az LM-be, így csak $r$ marad.
- **Jövedelem:** $Y = 3800 - 100 \cdot 10 = 2800$.
- **Fogyasztás:** $C = 250 + 0{,}8(2800 - 300) = 2250$. **Beruházás:** $I = 300 - 20 \cdot 10 = 100$.
- **Ellenőrzés:** $2250 + 100 + 450 = 2800$. Stimmel.` },
  { t: '3. Négyszektoros jövedelemáramlás', pts: '6 pont', where: '2. vizsga 4. feladat', body: R`- Minden szereplőnél: **bevétel = kiadás + megtakarítás**
- Állam: $S_G = \text{adók} - \text{transzferek} - G$
- Külföld: $S_K = IM - X$
- Beruházás: $I = S_H + S_V + S_G + S_K$
- Árupiac: $Y = C + I + G + X - IM$
- Rendelkezésre álló jövedelem $=$ tényezőjövedelem $+$ transzfer $-$ adó`, ex: R`**2. vizsga, 4. feladat.** Adatok: $Y = 1400$, $G = 90$, $S_H = 0$, $S_V = 350$, $T_H = 50$, $T_V = 110$, $TR_H = 30$, $TR_V = 40$, $IM = 370$, $S_K = -60$.

- **Állami megtakarítás:** $S_G = (50 + 110) - (30 + 40) - 90 = 0$. Miért: beszedett adók mínusz kifizetett transzferek mínusz kormányzati kiadás.
- **Export:** $-60 = 370 - X$, tehát $X = 430$. Miért: a külföld megtakarítása az import és az export különbsége.
- **Beruházás:** $I = 0 + 350 + 0 - 60 = 290$. Miért: a beruházást a négy megtakarítás fedezi.
- **Fogyasztás:** $1400 = C + 290 + 90 + 430 - 370$, tehát $C = 960$.
- **Tényezőjövedelem:** $1400 + 40 = W + 110 + 350$, tehát $W = 980$. Miért: a vállalat bevétele ($Y$ és a kapott transzfer) egyenlő azzal, amit kifizet és megtakarít.
- **Rendelkezésre álló jövedelem:** $980 + 30 - 50 = 960$. Ellenőrzés: ez éppen $C + S_H = 960 + 0$.` }
];
function realFormulas() {
  setView(`<p class="small"><a href="#/igazi">← Igazi vizsga</a></p><h1>🧾 Képletek a számolós feladatokhoz</h1>
    <p class="muted">A két mintavizsga számolós részéhez ennyi képlet kell. A sorrend a pontok arányát követi: ami több pontot ér, az van elöl.</p>
    ${REAL_FORMULAS.map(f => `<section class="card"><h2>${esc(f.t)}</h2><div class="tags"><span class="tag p">${esc(f.pts)}</span><span class="tag src">${esc(f.where)}</span></div>${rich(f.body)}<div class="ex-block x" style="margin-top:14px"><h4>Példa a vizsgából: mit, hogyan, miért</h4>${rich(f.ex)}</div></section>`).join('')}
    <div class="keybox"><h3>⚠ Három dolog, amit a legtöbben elrontanak</h3>${rich(R`- Az adót $\hat{c}$-vel szorozva kell levonni: $\hat{c} \cdot T$, nem $T$.
- A megtakarítási függvény első száma **negatív**: $-C_0$.
- Az adómultiplikátor is **negatív**.`)}</div>
    <section class="card"><h3>Így rögzül a leggyorsabban</h3><p>Oldd meg kétszer papíron a két vizsga számolós feladatait, másodszor már a képletek megnézése nélkül.</p>
      <div class="btnrow"><a class="btn primary" href="#/igazi/1/megoldasok">1. vizsga megoldásai</a><a class="btn" href="#/igazi/2/megoldasok">2. vizsga megoldásai</a></div></section>`);
}
function realEmpty(x) {
  setView(`<p class="small"><a href="#/igazi">← Igazi vizsga</a></p><h1>🎓 ${esc(x.title)}</h1>
    <section class="card center"><p style="font-size:2.2rem;margin:0">⏳</p><h2>Ez a vizsga még nincs feltöltve</h2><p class="muted">Hamarosan felkerülnek a feladatai.</p><div class="btnrow" style="justify-content:center"><a class="btn primary" href="#/igazi">Vissza</a></div></section>`);
}
function realHome(x) {
  const b = realBest(x), R = App.real, cont = R && R.n === x.n && !R.done && R.answers.some(realHas);
  setView(`<p class="small"><a href="#/igazi">← Igazi vizsga</a></p><h1>🎓 ${esc(x.title)}</h1>
    <p class="muted">${x.tasks.length} feladat · összesen ${realPts(realMax(x))} pont${x.minutes ? ' · ' + x.minutes + ' perc' : ''}. A feladatok az eredeti sorrendben jönnek.</p>
    ${cont ? `<div class="note info"><b>Félbehagyott ${R.mode === 'vizsga' ? 'vizsga' : 'gyakorlás'}:</b> ${R.idx + 1}/${x.tasks.length}. <a href="#/igazi/${x.n}/${R.mode}">Folytatás</a></div>` : ''}
    ${b ? `<div class="note ok">Legutóbb: <b>${realPts(b.last.pts)} / ${realPts(b.last.max)} pont (${b.last.pct}%)</b> · legjobb: <b>${b.best.pct}%</b></div>` : ''}
    <section class="modegrid" style="margin-bottom:20px">
      <a class="mode" href="#/igazi/${x.n}/gyakorlas" data-new="gyakorlas"><span class="ico">✍️</span><b>Gyakorlás</b><span>Feladatonként ellenőrizheted magad, rögtön látod a részletes magyarázatot. A végén pontszám.</span></a>
      <a class="mode" href="#/igazi/${x.n}/vizsga" data-new="vizsga"><span class="ico">⏱️</span><b>Vizsgaszerűen</b><span>Közben nincs visszajelzés. A beadás után kapsz pontszámot és magyarázatot.</span></a>
      <a class="mode" href="#/igazi/${x.n}/megoldasok"><span class="ico">📖</span><b>Feladatok és magyarázatok</b><span>Az összes feladat a helyes válasszal és a részletes magyarázattal, végigolvasásra.</span></a>
    </section>
    <section class="card"><h2>Feladatok</h2>${x.tasks.map(t => `<div class="row" style="padding:6px 0;border-bottom:1px solid var(--border);flex-wrap:nowrap;align-items:flex-start"><span class="muted small" style="min-width:30px">${esc(t.no)}.</span><span style="flex:1">${richInline(realTitle(t))} <span class="muted small">· ${TOPIC[t.topic].icon} ${esc(TOPIC[t.topic].title)}</span></span><span class="pct small">${realPts(t.pts)} p</span></div>`).join('')}</section>`);
  appEl.onclick = e => { const a = e.target.closest('[data-new]'); if (a && !(cont && R.mode === a.dataset.new)) App.real = null; };
}

function realRun(x, R) {
  const n = x.tasks.length, t = x.tasks[R.idx], exam = R.mode === 'vizsga', last = R.idx + 1 === n;
  const cls = i => (i === R.idx ? 'cur ' : '') + (exam ? (realHas(R.answers[i]) ? 'done' : '') : (R.scores[i] == null ? '' : 'done'));
  setView(`<div class="qhead"><b>${esc(x.title)}${exam ? ' · vizsgaszerűen' : ' · gyakorlás'}</b><span class="tag">${esc(t.no)}. feladat</span><span class="tag src">${realPts(t.pts)} pont</span><span class="spacer"></span>${R.end ? '<span class="timer" id="timer"></span>' : ''}<a class="btn small ghost" href="#/igazi/${x.n}">Kilépés</a></div>
    <div class="examnav">${x.tasks.map((y, i) => `<button type="button" data-i="${i}" class="${cls(i)}" aria-label="${esc(y.no)}. feladat">${esc(y.no)}</button>`).join('')}</div>
    <section class="card" id="qcard"></section>
    <div class="btnrow"><button class="btn" id="prev" ${R.idx ? '' : 'disabled'}>← Előző</button><button class="btn${exam ? '' : ' primary'}" id="nxt" ${last ? 'disabled' : ''}>Következő →</button><span class="spacer"></span><button class="btn${exam || last ? ' primary' : ''}" id="finish">${exam ? 'Vizsga beadása' : 'Kiértékelés'}</button></div>`);
  const mark = () => { const b = $(`.examnav [data-i="${R.idx}"]`); if (b) b.className = cls(R.idx); };
  const save = a => { R.answers[R.idx] = a; mark(); };
  const onDone = s => { if (R.scores[R.idx] == null) { R.scores[R.idx] = s; mark(); } };
  const opts = exam ? { exam: true, answer: R.answers[R.idx], onChange: save } : { answer: R.answers[R.idx], onChange: save, onDone };
  const w = realIsCalc(t) ? CalcWidget(t, opts) : TheoryWidget(t, opts);
  $('#qcard').appendChild(w.node);
  if (!exam && R.scores[R.idx] != null) { if (realIsCalc(t)) w.solve(); else w.check(); }
  const jump = i => { R.idx = i; realRun(x, R); window.scrollTo(0, 0); };
  $('.examnav').onclick = e => { const b = e.target.closest('button'); if (b) jump(+b.dataset.i); };
  $('#prev').onclick = () => jump(R.idx - 1); $('#nxt').onclick = () => jump(R.idx + 1);
  const finish = () => {
    clearInterval(App.timer);
    R.scores = x.tasks.map((y, i) => exam || R.scores[i] == null ? realGrade(y, R.answers[i]) : R.scores[i]);
    R.max = realMax(x); R.pts = x.tasks.reduce((a, y, i) => a + y.pts * R.scores[i], 0); R.pct = Math.round(100 * R.pts / R.max);
    R.used = Date.now() - R.start; R.done = true; realSave(x, R); realResult(x, R); window.scrollTo(0, 0);
  };
  $('#finish').onclick = () => {
    const miss = x.tasks.filter((y, i) => exam ? !realHas(R.answers[i]) : R.scores[i] == null).length;
    if (confirm(miss ? `${miss} feladatot még nem ${exam ? 'válaszoltál meg' : 'ellenőriztél'}. Biztosan ${exam ? 'beadod' : 'kéred a kiértékelést'}?` : (exam ? 'Biztosan beadod a vizsgát?' : 'Mehet a kiértékelés?'))) finish();
  };
  if (R.end) {
    const tick = () => { const left = (R.end - Date.now()) / 1000, el2 = $('#timer'); if (!el2) return; el2.textContent = '⏱ ' + fmtTime(left); el2.classList.toggle('low', left < 300); if (left <= 0) finish(); };
    clearInterval(App.timer); App.timer = setInterval(tick, 500); tick();
  }
}

function realResult(x, R) {
  const byT = TOPICS.map(tp => { const idx = x.tasks.map((t, i) => t.topic === tp.id ? i : -1).filter(i => i >= 0); const mx = idx.reduce((a, i) => a + x.tasks[i].pts, 0); return { tp, n: idx.length, pct: mx ? Math.round(100 * idx.reduce((a, i) => a + x.tasks[i].pts * R.scores[i], 0) / mx) : 0 }; }).filter(y => y.n);
  const weak = byT.filter(y => y.pct < 60).sort((a, b) => a.pct - b.pct);
  setView(`<p class="small"><a href="#/igazi/${x.n}">← ${esc(x.title)}</a></p><h1>${esc(x.title)}: kiértékelés</h1>
    <section class="card center"><div class="bigscore">${realPts(R.pts)} / ${realPts(R.max)} pont</div><p class="muted" style="margin-top:8px">${R.pct}% · ${R.scores.filter(s => s >= 0.999).length} hibátlan feladat a ${x.tasks.length}-ből · idő: ${fmtTime(R.used / 1000)}</p>
      <p class="muted small">Részpontot arányosan számolok (több jó válasznál és több részeredménynél). A valódi vizsga ponthatárait nem ismerem, ezért érdemjegyet nem írok.</p>
      <div class="btnrow" style="justify-content:center"><a class="btn primary" href="#/igazi/${x.n}/${R.mode}" id="again">Újra</a><a class="btn" href="#/igazi/${x.n}/megoldasok">Feladatok és magyarázatok</a><a class="btn ghost" href="#/igazi">Másik vizsga</a></div></section>
    <section class="card"><h2>Eredmény témakörönként</h2>${byT.map(y => `<div class="topicrow"><div class="name">${y.tp.icon} ${esc(y.tp.title)} <span class="muted small">(${y.n} feladat)</span></div><div class="pct">${y.pct}%</div><div class="bar"><i class="${barCls(y.pct)}" style="width:${y.pct}%"></i></div></div>`).join('')}
      ${weak.length ? `<div class="note warn"><b>Ezekre figyelj:</b> ${weak.map(y => esc(y.tp.title)).join(', ')}.</div>` : '<div class="note ok">Egyik témakörben sem mentél 60% alá. Szép munka!</div>'}</section>
    <h2>Feladatok egyenként</h2><p class="muted">Kattints egy feladatra a részletes magyarázatért.</p>
    <div class="btnrow"><button class="btn small" id="openWrong">Elrontottak megnyitása</button></div>
    <div id="review">${x.tasks.map((t, i) => { const s = R.scores[i]; return `<details class="reviewitem" data-i="${i}"><summary><span class="dot ${s >= 0.999 ? 'ok' : s > 0 ? 'part' : 'bad'}"></span><span style="flex:1">${t.no}. ${richInline(realTitle(t))}</span><span class="pct small">${realPts(t.pts * s)} / ${realPts(t.pts)} p</span></summary><div class="body"></div></details>`; }).join('')}</div>`);
  $('#again').onclick = () => { App.real = null; };
  $$('#review details').forEach(dt => dt.addEventListener('toggle', () => {
    const body = $('.body', dt); if (!dt.open || body.childElementCount) return;
    const i = +dt.dataset.i, t = x.tasks[i];
    if (realIsCalc(t)) { const w = CalcWidget(t, { answer: R.answers[i] }); body.appendChild(w.node); w.solve(); }
    else { const w = TheoryWidget(t, { answer: R.answers[i] }); body.appendChild(w.node); w.check(); $$('details.more', body).forEach(d => { d.open = true; }); }
  }));
  $('#openWrong').onclick = () => $$('#review details').forEach(dt => { if (R.scores[+dt.dataset.i] < 0.999) dt.open = true; });
}

/* Minden feladat a helyes válasszal és a teljes magyarázattal, végigolvasásra. */
function realSolutions(x) {
  const tags = (t, b) => `<div class="tags"><span class="tag src">${t.no}. feladat · ${realPts(t.pts)} pont</span><span class="tag">${TOPIC[t.topic].icon} ${esc(TOPIC[t.topic].title)}</span><span class="tag ${b[0]}" title="${esc(b[2])}">${b[1]}</span></div>`;
  const theory = q => {
    const ok = i => q.kind === 'multi' ? q.ans.includes(i) : q.ans === i;
    const ans = q.kind === 'tf' ? `<div class="lq-tf ${q.ans ? '' : 'no'}">${q.ans ? '✓ Igaz' : '✗ Hamis'}</div>${q.fix ? `<p>${richInline(q.fix)}</p>` : ''}`
      : q.kind === 'classify' ? `<ul class="lq-opts cls">${q.items.map(it => `<li>${richInline(it.t)} → <b>${esc(q.cats[it.cat])}</b>${it.why ? `<div class="lq-why">${richInline(it.why)}</div>` : ''}</li>`).join('')}</ul>`
      : `<ul class="lq-opts">${q.opts.map((o, i) => `<li class="${ok(i) ? 'ok' : ''}">${richInline(o)}${q.ow && q.ow[i] ? `<div class="lq-why">${richInline(q.ow[i])}</div>` : ''}</li>`).join('')}</ul>`;
    return `<article class="learn-q">${tags(q, BASIS_T[q.basis])}${q.stem ? `<div class="task-text">${rich(q.stem)}</div>` : ''}${q.stem && q.fig ? `<div class="qfig">${q.fig}</div>` : ''}<div class="qtext">${rich(q.q)}</div>${q.fig && !q.stem ? `<div class="qfig">${q.fig}</div>` : ''}${ans}
      ${q.warn ? `<div class="note warn"><b>Figyelem:</b> ${richInline(q.warn)}</div>` : ''}<div class="explain">${explainHTML(q)}</div></article>`;
  };
  const calc = t => `<article class="learn-q">${tags(t, BASIS_C[t.type.basis])}<h3>🧮 ${esc(t.type.title)}</h3><div class="task-text">${rich(t.text)}</div>${t.table ? `<div class="tablewrap">${t.table}</div>` : ''}
      ${t.grid ? `<div class="tablewrap"><table class="data"><tr>${t.grid.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr>${t.grid.rows.map(r => `<tr>${r.map(c => c.f ? `<td><b style="color:var(--ok)">${esc(fieldAnsText(t.fields.find(f => f.id === c.f)))}</b></td>` : `<td>${esc(c.v)}</td>`).join('')}</tr>`).join('')}</table></div>` : ''}
      ${t.type.note ? `<div class="note warn small"><b>Megjegyzés:</b> ${esc(t.type.note)}</div>` : ''}
      <ul class="lq-opts cls">${t.fields.filter(f => !f.grid).map(f => `<li>${richInline(f.label)}: <b>${esc(fieldAnsText(f))}</b></li>`).join('')}</ul>
      <h4>Megoldás lépésenként</h4><div class="steps">${t.steps.map(s => `<div class="step"><h4>${esc(s.t)}</h4><div class="why">${richInline(s.why)}</div><div class="math">${tex(s.tex, true)}</div></div>`).join('')}</div></article>`;
  setView(`<p class="small"><a href="#/igazi/${x.n}">← ${esc(x.title)}</a></p><h1>📖 ${esc(x.title)}: feladatok és magyarázatok</h1>
    <p class="muted">Az összes feladat eredeti sorrendben. A <b>zöld</b> a helyes válasz, minden válasz alatt ott van, miért jó vagy miért nem.</p>
    <div class="examnav">${x.tasks.map(t => `<button type="button" data-go="rq${t.no}" aria-label="${t.no}. feladat">${t.no}</button>`).join('')}</div>
    ${x.tasks.map(t => `<div id="rq${t.no}">${realIsCalc(t) ? calc(t) : theory(t)}</div>`).join('')}
    <div class="btnrow"><a class="btn primary" href="#/igazi/${x.n}/gyakorlas" id="go1">Gyakorlom</a><a class="btn" href="#/igazi/${x.n}/vizsga" id="go2">Megírom vizsgaszerűen</a></div>`);
  appEl.onclick = e => { const g = e.target.closest('[data-go]'); if (g) document.getElementById(g.dataset.go).scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  $('#go1').onclick = $('#go2').onclick = () => { App.real = null; };
}
