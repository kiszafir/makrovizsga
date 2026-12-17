/* Interaktív ábrák: SVG + csúszkák + szöveges magyarázat. */
'use strict';

let _plotId = 0;
function niceStep(range, n) {
  const raw = range / n, p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p;
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p;
}
function niceMax(v) { const s = niceStep(v, 5); return Math.ceil(v / s - 1e-9) * s; }

function makePlot(o) {
  const w = o.w || 380, h = o.h || 300, m = { l: 50, r: 18, t: 22, b: 36 };
  const x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1], id = 'pc' + (++_plotId);
  const sx = v => m.l + (v - x0) / (x1 - x0) * (w - m.l - m.r);
  const sy = v => h - m.b - (v - y0) / (y1 - y0) * (h - m.t - m.b);
  const f = n => Math.round(n * 10) / 10;
  const clip = [], front = [];
  const P = {
    line(xa, ya, xb, yb, cls) { clip.push(`<line x1="${f(sx(xa))}" y1="${f(sy(ya))}" x2="${f(sx(xb))}" y2="${f(sy(yb))}" class="${cls}"/>`); return P; },
    curve(pts, cls) { clip.push(`<polyline points="${pts.filter(q => isFinite(q[0]) && isFinite(q[1])).map(q => f(sx(q[0])) + ',' + f(sy(Math.max(Math.min(q[1], y1 + (y1 - y0)), y0 - (y1 - y0))))).join(' ')}" class="${cls}"/>`); return P; },
    poly(pts, cls) { clip.push(`<polygon points="${pts.map(q => f(sx(q[0])) + ',' + f(sy(q[1]))).join(' ')}" class="${cls}"/>`); return P; },
    dot(x, y) { front.push(`<circle cx="${f(sx(x))}" cy="${f(sy(y))}" r="5.5" class="svg-dot"/>`); return P; },
    text(x, y, s, cls, d) {
      d = d || {};
      const tw = String(s).length * 6.6, end = d.anchor === 'end';
      let px = sx(x) + (d.dx || 0);
      px = end ? Math.min(Math.max(px, m.l + 4 + tw), w - 4) : Math.max(Math.min(px, w - 4 - tw), m.l + 4);
      const py = Math.min(Math.max(sy(y) + (d.dy || 0), m.t + 10), h - m.b - 5);
      front.push(`<text x="${f(px)}" y="${f(py)}" class="svg-lbl b ${cls || ''}" text-anchor="${end ? 'end' : 'start'}">${esc(s)}</text>`); return P;
    },
    guide(x, y) { clip.push(`<path d="M${f(sx(x0))} ${f(sy(y))}H${f(sx(x))}V${f(sy(Math.max(y0, 0)))}" class="svg-dash"/>`); return P; },
    svg() {
      const xs = o.xs || niceStep(x1 - x0, 5), ys = o.ys || niceStep(y1 - y0, 5), g = [], zeroY = sy(Math.max(y0, 0));
      for (let v = Math.ceil(x0 / xs - 1e-9) * xs; v <= x1 + 1e-9; v += xs) {
        if (v > x0 + 1e-9) g.push(`<line x1="${f(sx(v))}" y1="${m.t}" x2="${f(sx(v))}" y2="${h - m.b}" class="svg-grid"/>`);
        g.push(`<text x="${f(sx(v))}" y="${h - m.b + 15}" class="svg-lbl" text-anchor="middle">${num(clean(v))}</text>`);
      }
      for (let v = Math.ceil(y0 / ys - 1e-9) * ys; v <= y1 + 1e-9; v += ys) {
        if (Math.abs(v) > 1e-9) g.push(`<line x1="${m.l}" y1="${f(sy(v))}" x2="${w - m.r}" y2="${f(sy(v))}" class="svg-grid"/>`);
        if (Math.abs(v) > 1e-9 || y0 < 0) g.push(`<text x="${m.l - 6}" y="${f(sy(v) + 4)}" class="svg-lbl" text-anchor="end">${num(clean(v))}</text>`);
      }
      return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(o.title || 'ábra')}">
<defs><clipPath id="${id}"><rect x="${m.l}" y="${m.t}" width="${w - m.l - m.r}" height="${h - m.t - m.b}"/></clipPath></defs>
${g.join('')}
<line x1="${m.l}" y1="${m.t - 6}" x2="${m.l}" y2="${h - m.b}" class="svg-axis"/>
<line x1="${m.l}" y1="${f(zeroY)}" x2="${w - m.r + 6}" y2="${f(zeroY)}" class="svg-axis"/>
<text x="${w - m.r + 6}" y="${h - 4}" class="svg-lbl b" text-anchor="end">${esc(o.xl || '')}</text>
<text x="6" y="12" class="svg-lbl b">${esc(o.yl || '')}</text>
<g clip-path="url(#${id})">${clip.join('')}</g>${front.join('')}</svg>`;
    }
  };
  return P;
}
function panel(title, svg) { return `<figure class="panel"><figcaption>${esc(title)}</figcaption>${svg}</figure>`; }
function dir(now, base, up, down, same) { return now > base + 1e-9 ? up : now < base - 1e-9 ? down : (same || ''); }

const CHARTS = {};

/* ───────── TLH ───────── */
CHARTS.tlh = {
  title: 'Termelési lehetőségek határa (TLH)',
  intro: 'A vonal azt mutatja, mennyi x és y terméket lehet legfeljebb együtt megtermelni. Told a csúszkákat, és nézd meg, hova kerül az A pont.',
  defaults: { xmax: 60, ymax: 90, px: 6, py: 81 },
  controls: b => [
    { k: 'xmax', label: 'Legtöbb x (ha csak x-et termelünk)', min: Math.min(10, b.xmax), max: Math.max(120, Math.ceil(b.xmax * 1.5)), step: 1 },
    { k: 'ymax', label: 'Legtöbb y (ha csak y-t termelünk)', min: Math.min(10, b.ymax), max: Math.max(120, Math.ceil(b.ymax * 1.5)), step: 1 },
    { k: 'px', label: 'Az A pont: x mennyiség', min: 0, max: Math.max(120, Math.ceil(b.xmax * 1.5)), step: 1 },
    { k: 'py', label: 'Az A pont: y mennyiség', min: 0, max: Math.max(120, Math.ceil(b.ymax * 1.5)), step: 1 }
  ],
  draw(s) {
    const k = s.ymax / s.xmax, lineY = s.ymax - k * s.px, d = s.py - lineY;
    const X = niceMax(Math.max(s.xmax, s.px) * 1.12), Y = niceMax(Math.max(s.ymax, s.py) * 1.12);
    const p = makePlot({ x: [0, X], y: [0, Y], xl: 'x termék', yl: 'y termék', title: 'TLH-görbe' });
    p.poly([[0, 0], [s.xmax, 0], [0, s.ymax]], 'svg-fill').line(0, s.ymax, s.xmax, 0, 'svg-l1');
    p.text(s.xmax / 2, s.ymax / 2, 'TLH', 't1', { dx: 8, dy: -6 }).guide(s.px, s.py).dot(s.px, s.py).text(s.px, s.py, 'A', '', { dx: 9, dy: -9 });
    const on = Math.abs(d) < 0.5;
    const st = on ? `Az A pont **rajta van a határon**. Itt minden erőforrás ki van használva, nincs pazarlás: a pont **Pareto-hatékony**. Az egyik termékből csak úgy lehet többet termelni, ha a másikból kevesebb lesz.`
      : d < 0 ? `Az A pont a határ **alatt** van. Ennyit meg lehet termelni, de marad kihasználatlan erőforrás (például áll egy gép). Ez pazarlás, a pont **nem Pareto-hatékony**: x = ${num(s.px)} mellett ${num(lineY, 1)} y is elérhető lenne.`
      : `Az A pont a határ **fölött** van. Ennyit a mostani erőforrásokkal **nem lehet** megtermelni: x = ${num(s.px)} mellett legfeljebb ${num(Math.max(lineY, 0), 1)} y készülhet.`;
    return {
      panels: [panel('Termelési lehetőségek határa', p.svg())],
      explain: `A határ egyenlete: $y = ${tn(s.ymax)} - ${tn(k, 2)}\\,x$

- **1 darab x alternatív költsége:** $\\frac{${tn(s.ymax)}}{${tn(s.xmax)}} = ${tn(k, 2)}$ darab y. Ennyi y-ról kell lemondani egy x-ért.
- **1 darab y alternatív költsége:** $\\frac{${tn(s.xmax)}}{${tn(s.ymax)}} = ${tn(1 / k, 2)}$ darab x.

${st}

Miért mozdul a vonal? Ha nő valamelyik maximum (jobb gépek, több munkás), a határ kijjebb tolódik: több mindent lehet megtermelni. A vonal meredeksége maga az alternatív költség.`
    };
  }
};

/* ───────── Kereslet–kínálat ───────── */
CHARTS.piac = {
  title: 'Kereslet, kínálat, egyensúly',
  intro: 'Egy pékség kiflipiaca. A keresleti görbe lefelé, a kínálati felfelé lejt. Told el őket, vagy állíts be hatósági árat.',
  defaults: { A: 100, C: 20, pc: 0 },
  controls: () => [
    { k: 'A', label: 'Kereslet (balra ← kisebb, nagyobb → jobbra)', min: 60, max: 130, step: 5, fmt: v => dir(v, 100, 'nagyobb', 'kisebb', 'kiinduló') },
    { k: 'C', label: 'Termelési költség (ettől tolódik a kínálat)', min: 0, max: 50, step: 5, fmt: v => dir(v, 20, 'drágább', 'olcsóbb', 'kiinduló') },
    { k: 'pc', label: 'Hatósági ár', min: 0, max: 120, step: 5, fmt: v => v ? num(v) : 'nincs' }
  ],
  draw(s, b) {
    const q = (s.A - s.C) / 2, pe = s.A - q, p = makePlot({ x: [0, 100], y: [0, 140], xl: 'mennyiség (Q)', yl: 'ár (P)', title: 'Kereslet és kínálat' });
    if (s.A !== b.A) p.line(0, b.A, b.A, 0, 'svg-base');
    if (s.C !== b.C) p.line(0, b.C, 140, b.C + 140, 'svg-base');
    p.line(0, s.A, s.A, 0, 'svg-l1').line(0, s.C, 140, s.C + 140, 'svg-l2');
    const dx = Math.min(s.A - 8, 90), sxx = Math.min(90, 128 - s.C);
    p.text(dx, s.A - dx, 'D (kereslet)', 't1', { dx: 6, dy: -6, anchor: 'end' }).text(sxx, s.C + sxx, 'S (kínálat)', 't2', { dx: -8, dy: -8, anchor: 'end' });
    p.guide(q, pe).dot(q, pe);
    let ctl = 'Állíts be **hatósági árat**, hogy lásd, mikor lesz hiány és mikor felesleg.';
    if (s.pc > 0) {
      const qd = Math.max(0, s.A - s.pc), qs = Math.max(0, s.pc - s.C);
      p.line(0, s.pc, 100, s.pc, 'svg-dash').line(Math.min(qd, qs), s.pc, Math.max(qd, qs), s.pc, 'svg-gap');
      ctl = s.pc < pe - 1e-9 ? `A hatósági ár (${num(s.pc)}) az egyensúlyi ár **alatt** van (maximált ár). Ilyen olcsón a vevők ${num(qd)} darabot vennének, de az eladók csak ${num(qs)} darabot kínálnak. **Túlkereslet (hiány): ${num(qd - qs)} darab.** Ez a piros szakasz.`
        : s.pc > pe + 1e-9 ? `A hatósági ár (${num(s.pc)}) az egyensúlyi ár **fölött** van (minimált ár). Ilyen drágán az eladók ${num(qs)} darabot kínálnak, de a vevők csak ${num(qd)} darabot vesznek. **Túlkínálat (felesleg): ${num(qs - qd)} darab.** Ez a piros szakasz.`
        : `A hatósági ár éppen az egyensúlyi ár. Ilyenkor nincs hatása: se hiány, se felesleg.`;
    }
    const dk = dir(s.A, b.A, 'A **kereslet nőtt**, a D görbe jobbra tolódott. Ilyet okoz például a divat, a nagyobb jövedelem vagy a helyettesítő termék drágulása. Ugyanazon az áron többen akarnak venni, a vevők versengenek, ezért az ár és a mennyiség is **nő**.',
      'A **kereslet csökkent**, a D görbe balra tolódott. Ilyet okoz például, ha kimegy a divatból a termék, vagy csökken a jövedelem. Kevesebben akarnak venni, ezért az ár és a mennyiség is **csökken**.');
    const sk = dir(s.C, b.C, 'A **kínálat csökkent**, az S görbe balra (felfelé) tolódott, mert drágább lett a termelés. Az ár **nő**, a mennyiség **csökken**.',
      'A **kínálat nőtt**, az S görbe jobbra (lefelé) tolódott, mert olcsóbb lett a termelés. Az ár **csökken**, a mennyiség **nő**.');
    return {
      panels: [panel('Kereslet és kínálat', p.svg())],
      explain: `Inverz keresleti függvény: $P = ${tn(s.A)} - Q$. Inverz kínálati függvény: $P = ${tn(s.C)} + Q$.

**Egyensúly** ott van, ahol a két görbe metszi egymást: az ár $P^* = ${tn(pe)}$, a mennyiség $Q^* = ${tn(q)}$. Itt pont annyit akarnak venni, amennyit eladni.

${dk}

${sk}

${ctl}

Fontos: ha csak az **ár** változik, a görbén mozgunk. A görbe akkor tolódik el, ha valami **más** változik.`
    };
  }
};

/* ───────── Fogyasztás és megtakarítás ───────── */
CHARTS.fogy = {
  title: 'Fogyasztási és megtakarítási függvény',
  intro: 'A kék vonal a fogyasztás, a zöld a megtakarítás. A szaggatott 45°-os egyenesen a fogyasztás éppen egyenlő a jövedelemmel.',
  defaults: { C0: 150, c: 0.75 },
  controls: b => [
    { k: 'C0', label: 'Autonóm fogyasztás (C₀)', min: 0, max: Math.max(600, Math.ceil(b.C0 * 1.5 / 10) * 10), step: 10 },
    { k: 'c', label: 'Fogyasztási határhajlandóság (ĉ)', min: 0.5, max: 0.95, step: 0.05, fmt: v => num(v, 2) }
  ],
  draw(s) {
    const y0 = s.C0 / (1 - s.c), X = niceMax(Math.max(2000, y0 * 1.7)), st = niceStep(X, 5), ymin = -st * Math.max(1, Math.ceil(Math.max(s.C0, X * 0.08) / st));
    const p = makePlot({ x: [0, X], y: [ymin, X], xs: st, ys: st, xl: 'jövedelem (Y)', yl: 'C, S', title: 'Fogyasztási és megtakarítási függvény' });
    p.line(0, 0, X, X, 'svg-dash').line(0, s.C0, X, s.C0 + s.c * X, 'svg-l1').line(0, -s.C0, X, -s.C0 + (1 - s.c) * X, 'svg-l3');
    p.line(y0, 0, y0, y0, 'svg-dash').dot(y0, y0).dot(y0, 0);
    p.text(X * 0.93, s.C0 + s.c * X * 0.93, 'C', 't1', { dy: 16 }).text(X * 0.93, -s.C0 + (1 - s.c) * X * 0.93, 'S', 't3', { dy: -8 }).text(X * 0.62, X * 0.62, '45° (Y = C)', '', { dx: -6, dy: -8, anchor: 'end' });
    return {
      panels: [panel('C és S a jövedelem függvényében', p.svg())],
      explain: `$C = ${tn(s.C0)} + ${tn(s.c)}\\,Y$ és $S = -${tn(s.C0)} + ${tn(1 - s.c)}\\,Y$

- **Autonóm fogyasztás** ($C_0 = ${tn(s.C0)}$): ennyit költünk nulla jövedelem mellett is. Itt metszi a C vonal a függőleges tengelyt. Az S vonal ugyanennyivel a nulla **alatt** indul.
- **Fogyasztási határhajlandóság** ($\\hat{c} = ${tn(s.c)}$): 100 forint pótlólagos jövedelemből ${num(s.c * 100)} forintot költünk el, ${num((1 - s.c) * 100)} forintot félreteszünk. Ez a C vonal meredeksége.
- A két pötty azt a jövedelmet jelöli, ahol **mindent elköltünk**: $Y = \\frac{${tn(s.C0)}}{1 - ${tn(s.c)}} = ${tn(y0, 1)}$. Itt a C vonal metszi a 45°-os egyenest, a megtakarítás pedig nulla. Ettől balra a megtakarítás negatív (a tartalékot éljük fel).
- **Kiadási multiplikátor:** $\\frac{1}{1 - ${tn(s.c)}} = ${tn(1 / (1 - s.c), 2)}$

Miért mozdulnak a vonalak? Ha $C_0$ nő, a C vonal párhuzamosan feljebb, az S vonal lejjebb tolódik. Ha $\\hat{c}$ nő, a C vonal meredekebb, az S laposabb lesz, és a multiplikátor megnő.`
    };
  }
};

/* ───────── Pénzpiac és LM ───────── */
CHARTS.penzpiac = {
  title: 'Pénzpiac és az LM-görbe',
  intro: 'Bal oldalt a pénzpiac: a függőleges vonal a reálpénzkínálat, a lejtő vonal a pénzkereslet. Jobb oldalt az ebből kirajzolódó LM-görbe.',
  wide: true,
  defaults: { MS: 1000, P: 1, Y: 2000 },
  controls: () => [
    { k: 'MS', label: 'Nominális pénzkínálat (Mˢ)', min: 600, max: 1600, step: 50 },
    { k: 'P', label: 'Árszínvonal (P)', min: 0.8, max: 1.4, step: 0.05, fmt: v => num(v, 2) },
    { k: 'Y', label: 'Jövedelem (Y)', min: 1000, max: 3000, step: 100 }
  ],
  draw(s, b) {
    const k = 0.5, L0 = 200, h = 20, mp = s.MS / s.P, mpb = b.MS / b.P, rr = y => (k * y + L0 - mp) / h, r = rr(s.Y), rs = Math.max(r, 0);
    const a = makePlot({ x: [0, 2200], y: [0, 70], xl: 'pénzmennyiség', yl: 'kamatláb (r, %)', title: 'Pénzpiac' });
    if (s.Y !== b.Y) a.line(k * b.Y + L0, 0, k * b.Y + L0 - h * 70, 70, 'svg-base');
    if (Math.abs(mp - mpb) > 1e-9) a.line(mpb, 0, mpb, 70, 'svg-base');
    a.line(k * s.Y + L0, 0, k * s.Y + L0 - h * 70, 70, 'svg-l2').line(mp, 0, mp, 70, 'svg-l1').guide(mp, rs).dot(mp, rs);
    a.text(mp, 66, 'Mˢ/P', 't1', { dx: 6 }).text(k * s.Y + L0 - h * 8, 8, 'L (pénzkereslet)', 't2', { dx: 8, dy: -4 });
    const c = makePlot({ x: [0, 3500], y: [0, 70], xl: 'jövedelem (Y)', yl: 'kamatláb (r, %)', title: 'LM-görbe' });
    if (Math.abs(mp - mpb) > 1e-9) c.line(0, (L0 - mpb) / h, 3500, (k * 3500 + L0 - mpb) / h, 'svg-base');
    c.line(0, rr(0), 3500, rr(3500), 'svg-l4').guide(s.Y, rs).dot(s.Y, rs).text(3000, rr(3000), 'LM', 't4', { dx: -6, dy: -10, anchor: 'end' });
    const m1 = dir(mp, mpb, `A reálpénzkínálat **nőtt** (${num(mpb, 0)} → ${num(mp, 0)}). Több a pénz, olcsóbb lesz kölcsönkérni: a kamatláb **csökken**. Ez minden jövedelemszinten igaz, ezért az egész **LM-görbe jobbra (lefelé) tolódik**. Így hat az expanzív monetáris politika, és ugyanígy hatna az árszínvonal csökkenése.`,
      `A reálpénzkínálat **csökkent** (${num(mpb, 0)} → ${num(mp, 0)}). Kevesebb a pénz, drágább lesz kölcsönkérni: a kamatláb **nő**. Ez minden jövedelemszinten igaz, ezért az egész **LM-görbe balra (felfelé) tolódik**. Így hat a restriktív monetáris politika, és ugyanígy hat az árszínvonal emelkedése.`);
    const m2 = dir(s.Y, b.Y, 'A jövedelem **nőtt**. Több a vásárlás, több pénz kell hozzá (tranzakciós pénzkereslet): a pénzkeresleti vonal jobbra tolódik. Pénzből nincs több, ezért a kamatláb **nő**. Az LM-görbe **nem tolódik**, csak feljebb lépünk rajta.',
      'A jövedelem **csökkent**. Kevesebb a vásárlás, kevesebb pénz kell: a pénzkeresleti vonal balra tolódik, a kamatláb **csökken**. Az LM-görbe **nem tolódik**, csak lejjebb lépünk rajta.');
    return {
      panels: [panel('Pénzpiac', a.svg()), panel('LM-görbe', c.svg())],
      explain: `Reálpénzkínálat: $\\frac{M^S}{P} = \\frac{${tn(s.MS)}}{${tn(s.P)}} = ${tn(mp, 0)}$. Pénzkereslet: $L = 0{,}5\\,Y + 200 - 20\\,r$.

A pénzpiac ott van egyensúlyban, ahol a két vonal metszi egymást: ${r < 0 ? 'itt annyi a pénz, hogy a kamatláb **nullára** esne (ennél lejjebb az ábrán nem megy).' : `$r = ${tn(r, 1)}\\%$.`} Az LM-görbe ezt a pontot rajzolja ki minden jövedelemszintre.

${m1}

${m2}

${(mp === mpb && s.Y === b.Y) ? 'Próbáld ki: a pénzkínálat és az árszínvonal az LM-görbét **eltolja**, a jövedelem csak a görbe **mentén mozgat**.' : ''}`
    };
  }
};

/* ───────── Pénzmultiplikátor ───────── */
CHARTS.multiplikator = {
  title: 'Pénzmultiplikátor',
  intro: 'A bankok a betétekből hitelt adnak, így a jegybanki pénzből többszörös pénzmennyiség lesz. A görbe megmutatja, hogyan függ ez a tartalékrátától.',
  defaults: { cr: 20, rr: 10, M0: 1000 },
  controls: () => [
    { k: 'rr', label: 'Tartalékráta (rr)', min: 5, max: 50, step: 1, fmt: v => num(v) + '%' },
    { k: 'cr', label: 'Készpénztartási ráta (cr)', min: 0, max: 100, step: 5, fmt: v => num(v) + '%' },
    { k: 'M0', label: 'Monetáris bázis (M₀)', min: 100, max: 2000, step: 100 }
  ],
  draw(s, b) {
    const mf = (rr, cr) => (cr / 100 + 1) / (rr / 100 + cr / 100), m = mf(s.rr, s.cr), ms = m * s.M0;
    const p = makePlot({ x: [0, 50], y: [0, 20], xl: 'tartalékráta (%)', yl: 'multiplikátor (m)', title: 'Pénzmultiplikátor' });
    const pts = cr => { const a = []; for (let r = 5; r <= 50; r += 1) a.push([r, mf(r, cr)]); return a; };
    if (s.cr !== b.cr) p.curve(pts(b.cr), 'svg-base');
    p.curve(pts(s.cr), 'svg-l1').guide(s.rr, m).dot(s.rr, m).text(s.rr, m, 'm = ' + num(m, 2), '', { dx: 9, dy: -9 });
    const W = 380, H = 120, max = Math.max(ms, s.M0), bw = v => Math.max(4, v / max * (W - 150));
    const bars = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Jegybanki pénz és pénzkínálat">
<text x="4" y="28" class="svg-lbl b">Jegybanki pénz (M₀)</text><rect x="4" y="34" width="${bw(s.M0)}" height="18" rx="5" class="t3"/><text x="${bw(s.M0) + 12}" y="48" class="svg-lbl b">${num(s.M0)}</text>
<text x="4" y="82" class="svg-lbl b">Pénzkínálat (Mˢ = m · M₀)</text><rect x="4" y="88" width="${bw(ms)}" height="18" rx="5" class="t1"/><text x="${bw(ms) + 12}" y="102" class="svg-lbl b">${num(ms, 0)}</text></svg>`;
    return {
      panels: [panel('A multiplikátor a tartalékráta függvényében', p.svg()), panel('Mennyi pénz lesz belőle?', bars)],
      explain: `$$m = \\frac{cr + 1}{rr + cr} = \\frac{${tn(s.cr / 100)} + 1}{${tn(s.rr / 100)} + ${tn(s.cr / 100)}} = ${tn(m, 2)} \\qquad M^S = ${tn(m, 2)} \\cdot ${tn(s.M0)} = ${tn(ms, 0)}$$

A jegybank ${num(s.M0)} egység pénzt bocsát ki, de a bankok hitelezése miatt összesen ${num(ms, 0)} egység pénz kering.

- **Tartalékráta** (${num(s.rr)}%): a betét ekkora részét a banknak félre kell tennie, nem adhatja kölcsön. Ha **nő**, kevesebb hitel lesz, a multiplikátor és a pénzkínálat **csökken** (restriktív lépés). Ha **csökken**, több pénz lesz (expanzív lépés). Ezért lejt lefelé a görbe.
- **Készpénztartási ráta** (${num(s.cr)}%): ha az emberek több pénzt tartanak a párnájuk alatt, kevesebb jut vissza a bankba, kevesebb hitel lesz belőle. A görbe lejjebb kerül.
- **Monetáris bázis**: ha a jegybank több pénzt bocsát ki, a pénzkínálat a multiplikátor arányában nő.`
    };
  }
};

/* ───────── Phillips-görbe ───────── */
CHARTS.phillips = {
  title: 'Phillips-görbe',
  intro: 'Rövid távon az infláció és a munkanélküliség ellentétesen mozog. A számok csak szemléltetnek, nem valós adatok.',
  defaults: { u: 5, sh: 0 },
  controls: () => [
    { k: 'u', label: 'Munkanélküliségi ráta', min: 2, max: 12, step: 0.5, fmt: v => num(v, 1) + '%' },
    { k: 'sh', label: 'Kínálati sokk (például olajválság)', min: 0, max: 6, step: 1, fmt: v => v ? '+' + num(v) : 'nincs' }
  ],
  draw(s, b) {
    const f = (u, sh) => 24 / u - 2 + sh, inf = f(s.u, s.sh), p = makePlot({ x: [0, 14], y: [0, 18], xl: 'munkanélküliség (%)', yl: 'infláció (%)', title: 'Phillips-görbe' });
    const pts = sh => { const a = []; for (let u = 1.2; u <= 14; u += 0.2) a.push([u, f(u, sh)]); return a; };
    if (s.sh) p.curve(pts(0), 'svg-base');
    p.curve(pts(s.sh), 'svg-l2').guide(s.u, inf).dot(s.u, inf).text(s.u, inf, `infláció ≈ ${num(inf, 1)}%`, '', { dx: 9, dy: -9 });
    return {
      panels: [panel('Infláció és munkanélküliség', p.svg())],
      explain: `Most a munkanélküliség ${num(s.u, 1)}%, az infláció körülbelül ${num(inf, 1)}%.

**Rövid távon** a kettő olyan, mint a mérleghinta: ha a munkanélküliséget lejjebb húzod (balra a görbén), az infláció felmegy. Ha az inflációt akarod letörni, jobbra kell lépned: **nő a munkanélküliség**. Ez a gazdaságpolitika „kegyetlen dilemmája".

${dir(s.u, b.u, 'Most jobbra léptél a görbén: kisebb infláció, de több munkanélküli.', 'Most balra léptél a görbén: kevesebb munkanélküli, de nagyobb infláció.')}

${s.sh ? '**Kínálati sokk:** megdrágult a termelés (például az olaj), ezért az egész görbe **feljebb tolódott**. Ugyanakkora munkanélküliség mellett most nagyobb az infláció. Ha közben a termelés is visszaesik, egyszerre magas az infláció és a munkanélküliség: ez a **stagfláció**. Az 1970-es években ez történt, ezért vetették el, hogy a Phillips-görbe tartósan érvényes.' : 'Told el a „kínálati sokk" csúszkát, hogy lásd, mi történt az 1970-es években.'}`
    };
  }
};

/* ───────── Árupiac és IS ───────── */
CHARTS.is = {
  title: 'Árupiaci egyensúly és az IS-görbe',
  intro: 'Bal oldalt az árupiac: ahol a keresleti vonal metszi a 45°-os egyenest, ott annyit termelünk, amennyit megvesznek. Jobb oldalt az ebből kirajzolódó IS-görbe.',
  wide: true,
  defaults: { r: 10, G: 300, T: 200 },
  controls: () => [
    { k: 'r', label: 'Kamatláb (r)', min: 0, max: 20, step: 1, fmt: v => num(v) + '%' },
    { k: 'G', label: 'Kormányzati vásárlás (G)', min: 100, max: 500, step: 20 },
    { k: 'T', label: 'Adó (T)', min: 0, max: 400, step: 20 }
  ],
  draw(s, b) {
    const C0 = 200, c = 0.75, TR = 100, I0 = 400, a = 10, A = q => C0 - c * q.T + c * TR + I0 - a * q.r + q.G, A0 = q => A(q) + a * q.r;
    const Y = 4 * A(s), Yb = 4 * A(b), fiscal = s.G !== b.G || s.T !== b.T;
    const k = makePlot({ x: [0, 5000], y: [0, 5000], xl: 'jövedelem (Y)', yl: 'kereslet (E)', title: 'Árupiac' });
    k.line(0, 0, 5000, 5000, 'svg-dash');
    if (Y !== Yb) k.line(0, A(b), 5000, A(b) + c * 5000, 'svg-base');
    k.line(0, A(s), 5000, A(s) + c * 5000, 'svg-l1').guide(Y, Y).dot(Y, Y).text(4500, A(s) + c * 4500, 'E = C + I + G', 't1', { dy: 18, anchor: 'end' }).text(3600, 3600, 'Y = E', '', { dx: -8, dy: -8, anchor: 'end' });
    const p = makePlot({ x: [0, 5000], y: [0, 25], xl: 'jövedelem (Y)', yl: 'kamatláb (r, %)', title: 'IS-görbe' });
    if (fiscal) p.line(4 * A0(b), 0, 4 * (A0(b) - a * 25), 25, 'svg-base');
    p.line(4 * A0(s), 0, 4 * (A0(s) - a * 25), 25, 'svg-l1').guide(Y, s.r).dot(Y, s.r).text(4 * (A0(s) - a * 20), 20, 'IS', 't1', { dx: 8, dy: -4 });
    const e1 = dir(s.r, b.r, `A kamatláb **nőtt**. Drágább a hitel, a vállalatok kevesebbet ruháznak be ($I = 400 - 10\\,r = ${tn(I0 - a * s.r)}$). Kisebb a kereslet, kevesebbet termelünk. Az IS-görbe **nem tolódik**: csak feljebb, balra **lépünk rajta**.`,
      `A kamatláb **csökkent**. Olcsóbb a hitel, a vállalatok többet ruháznak be ($I = 400 - 10\\,r = ${tn(I0 - a * s.r)}$). Nagyobb a kereslet, többet termelünk. Az IS-görbe **nem tolódik**: csak lejjebb, jobbra **lépünk rajta**.`);
    const e2 = dir(s.G, b.G, `A kormányzati vásárlás **nőtt** (expanzív fiskális politika). Az állam több megrendelést ad, nő a kereslet. Ugyanazon kamatláb mellett nagyobb a jövedelem, ezért az egész **IS-görbe jobbra tolódik**. A változás ${num(Math.abs(s.G - b.G))}, a jövedelemre gyakorolt hatása ennek ${num(1 / (1 - c))}-szerese (multiplikátor).`,
      `A kormányzati vásárlás **csökkent** (restriktív fiskális politika). Kevesebb az állami megrendelés, csökken a kereslet. Az egész **IS-görbe balra tolódik**.`);
    const e3 = dir(s.T, b.T, 'Az adó **nőtt** (restriktív fiskális politika). A családoknál kevesebb pénz marad, kevesebbet fogyasztanak. Az **IS-görbe balra tolódik**.',
      'Az adó **csökkent** (expanzív fiskális politika). A családoknál több pénz marad, többet fogyasztanak. Az **IS-görbe jobbra tolódik**.');
    return {
      panels: [panel('Árupiac (kereslet és kibocsátás)', k.svg()), panel('IS-görbe', p.svg())],
      explain: `Az egyensúlyi jövedelem most $Y = ${tn(Y)}$, a kamatláb $r = ${tn(s.r)}\\%$. (A példában $C_0 = 200$, $\\hat{c} = 0{,}75$, $TR = 100$, $I_0 = 400$, $a = 10$.)

${e1}

${e2}

${e3}

${(Y === Yb && !fiscal && s.r === b.r) ? 'Próbáld ki: a **kamatláb** változása csak a görbe **mentén mozgat**. A **G** és a **T** változása az egész görbét **eltolja**.' : ''}`
    };
  }
};

/* ───────── IS–LM és makrokereslet ───────── */
CHARTS.islm = {
  title: 'IS–LM modell és a makrokeresleti görbe',
  intro: 'A kiinduló számok a 34. dia példájából valók. Bal oldalt az IS és az LM metszéspontja adja az egyensúlyt. Jobb oldalt a makrokeresleti görbe: mekkora a jövedelem különböző árszínvonalak mellett.',
  wide: true,
  defaults: { C0: 250, c: 0.8, T: 250, TR: 200, G: 300, I0: 320, a: 10, L0: 1200, h: 10, k: 0.8, MS: 6000, P: 2 },
  controls: b => {
    const ms = b.MS >= 2000 ? 100 : 50, rd = (v, st) => Math.round(v / st) * st;
    return [
      { k: 'G', label: 'Kormányzati vásárlás (G)', min: 0, max: rd(b.G * 2, 10), step: 10 },
      { k: 'T', label: 'Adó (T)', min: 0, max: rd(b.T * 2, 10), step: 10 },
      { k: 'MS', label: 'Nominális pénzkínálat (Mˢ)', min: rd(b.MS * 0.6, ms), max: rd(b.MS * 1.4, ms), step: ms },
      { k: 'P', label: 'Árszínvonal (P)', min: clean(b.P * 0.5), max: clean(b.P * 2), step: clean(b.P / 20), fmt: v => num(v, 2) }
    ];
  },
  draw(s, b) {
    const nz = (x, d) => num(roundTo(x, d)), tz = (x, d) => tn(roundTo(x, d));
    const e = solveISLM(s), eb = solveISLM(b), X = niceMax(Math.max(eb.Y, e.Y) * 1.5), RM = niceMax(Math.max(eb.r * 2, e.r * 1.3, 10));
    const fiscal = s.G !== b.G || s.T !== b.T, money = Math.abs(e.MP - eb.MP) > 1e-9, rs = Math.max(e.r, 0);
    const p = makePlot({ x: [0, X], y: [0, RM], xl: 'jövedelem (Y)', yl: 'kamatláb (r, %)', title: 'IS–LM' });
    if (fiscal) p.line(eb.mA, 0, eb.mA - eb.ma * RM, RM, 'svg-base');
    if (money) p.line(0, eb.q, X, eb.kh * X + eb.q, 'svg-base');
    p.line(e.mA, 0, e.mA - e.ma * RM, RM, 'svg-l1').line(0, e.q, X, e.kh * X + e.q, 'svg-l4').guide(e.Y, rs).dot(e.Y, rs);
    p.text(e.mA - e.ma * RM * 0.12, RM * 0.12, 'IS', 't1', { dx: 8, dy: -4 }).text((RM * 0.9 - e.q) / e.kh, RM * 0.9, 'LM', 't4', { dx: 8, dy: 6 });
    const ad = q => { const d = solveAD(q); return P => d.alpha + d.beta / P; }, f = ad(s), fb = ad(b), PM = b.P * 2.2;
    const pts = g => { const arr = []; for (let i = 0; i <= 60; i++) { const P = b.P * 0.3 + (PM - b.P * 0.3) * i / 60; arr.push([g(P), P]); } return arr; };
    const d = makePlot({ x: [0, X], y: [0, PM], xl: 'jövedelem (Y)', yl: 'árszínvonal (P)', title: 'Makrokereslet' });
    if (fiscal || s.MS !== b.MS) d.curve(pts(fb), 'svg-base');
    d.curve(pts(f), 'svg-l2').guide(e.Y, s.P).dot(e.Y, s.P).text(f(b.P * 0.5), b.P * 0.5, 'AD (makrokereslet)', 't2', { dx: 8, dy: -6 });
    const ch = [];
    if (s.G !== b.G) ch.push(s.G > b.G ? '**G nőtt** (expanzív fiskális politika): az **IS jobbra** tolódott. A jövedelem **nő**, a kamatláb **nő**.' : '**G csökkent** (restriktív fiskális politika): az **IS balra** tolódott. A jövedelem **csökken**, a kamatláb **csökken**.');
    if (s.T !== b.T) ch.push(s.T > b.T ? '**Az adó nőtt** (restriktív fiskális politika): kevesebb a fogyasztás, az **IS balra** tolódott. A jövedelem **csökken**, a kamatláb **csökken**.' : '**Az adó csökkent** (expanzív fiskális politika): több a fogyasztás, az **IS jobbra** tolódott. A jövedelem **nő**, a kamatláb **nő**.');
    if (s.MS !== b.MS) ch.push(s.MS > b.MS ? '**A pénzkínálat nőtt** (expanzív monetáris politika): az **LM jobbra** tolódott. A kamatláb **csökken**, a jövedelem **nő**.' : '**A pénzkínálat csökkent** (restriktív monetáris politika): az **LM balra** tolódott. A kamatláb **nő**, a jövedelem **csökken**.');
    if (s.P !== b.P) ch.push(s.P > b.P ? '**Az árszínvonal nőtt**: ugyanannyi pénz kevesebbet ér (kisebb a reálpénzkínálat), az **LM balra** tolódott. A jobb oldali ábrán a makrokeresleti görbén **felfelé lépünk**: magasabb árak, kisebb jövedelem.' : '**Az árszínvonal csökkent**: ugyanannyi pénz többet ér (nagyobb a reálpénzkínálat), az **LM jobbra** tolódott. A jobb oldali ábrán a makrokeresleti görbén **lefelé lépünk**: alacsonyabb árak, nagyobb jövedelem.');
    if (fiscal || s.MS !== b.MS) ch.push('A fiskális és a monetáris politika a **makrokeresleti görbét eltolja**. Az árszínvonal változása csak a görbe **mentén mozgat**.');
    if (s.G > b.G && e.I < eb.I) ch.push(`**Kiszorító hatás:** a magasabb kamat miatt a beruházás ${nz(eb.I, 1)} egységről ${nz(e.I, 1)} egységre csökkent. Az állami költés a magánberuházás egy részének a helyére lépett.`);
    const row = (n, a0, a1, dec, u) => `- ${n}: ${nz(a0, dec)}${u || ''}${Math.abs(a1 - a0) > 1e-9 ? ' → **' + nz(a1, dec) + (u || '') + '**' : ''}`;
    return {
      panels: [panel('IS–LM', p.svg()), panel('Makrokeresleti görbe', d.svg())],
      explain: `IS: $Y = ${tz(e.mA, 1)} - ${tz(e.ma, 1)}\\,r$. LM: $r = ${tz(e.kh, 4)}\\,Y ${e.q < 0 ? '-' : '+'} ${tz(Math.abs(e.q), 1)}$. Reálpénzkínálat: $\\frac{M^S}{P} = ${tz(e.MP, 1)}$.

${row('Egyensúlyi jövedelem (Y)', eb.Y, e.Y, 1)}
${row('Egyensúlyi kamatláb (r)', eb.r, e.r, 1, '%')}
${row('Fogyasztás (C)', eb.C, e.C, 1)}
${row('Beruházás (I)', eb.I, e.I, 1)}

${e.r < 0 ? '(Itt annyi a pénz, hogy a számított kamatláb nulla alá menne. A valóságban a kamatláb nem megy tartósan nulla alá, ezért ez a beállítás már nem életszerű.)' : ''}

${ch.length ? ch.join('\n\n') : 'Ez a kiinduló helyzet. Told el a csúszkákat, és figyeld, melyik görbe mozdul: a **G** és a **T** az IS-t, a **pénzkínálat** és az **árszínvonal** az LM-et tolja el.'}`
    };
  }
};

/* ───────── Beillesztés az oldalba ───────── */
function mountChart(host, id, opts) {
  const def = CHARTS[id];
  if (!def) return null;
  opts = opts || {};
  const base = Object.assign({}, def.defaults, opts.state || {});
  let s = Object.assign({}, base);
  const ctrls = def.controls(base);
  const node = el(`<div class="chart">
    <h3>${esc(opts.title || def.title)}</h3>
    <p class="muted small">${esc(opts.intro || def.intro)}</p>
    <div class="chart-body${def.wide ? ' wide' : ''}">
      <div class="panels${def.wide ? ' two' : ''}"></div>
      <div class="chart-side">
        <div class="ctrls">${ctrls.map((c, i) => `<div class="ctrl"><label for="c${_plotId}_${id}_${i}"><span>${esc(c.label)}</span><output></output></label>
          <input type="range" id="c${_plotId}_${id}_${i}" min="${c.min}" max="${c.max}" step="${c.step}" value="${s[c.k]}" data-k="${c.k}"></div>`).join('')}</div>
        <button type="button" class="btn small ghost reset">↺ Kiinduló helyzet</button>
        <div class="chart-explain" aria-live="polite"></div>
      </div>
    </div>
  </div>`);
  const panels = $('.panels', node), explain = $('.chart-explain', node), inputs = $$('input[type=range]', node);
  function redraw() {
    const out = def.draw(s, base);
    panels.innerHTML = out.panels.join('');
    explain.innerHTML = rich(out.explain);
    inputs.forEach((inp, i) => { const c = ctrls[i]; inp.previousElementSibling.querySelector('output').textContent = c.fmt ? c.fmt(s[c.k]) : num(s[c.k]); });
  }
  inputs.forEach(inp => inp.addEventListener('input', () => { s[inp.dataset.k] = parseFloat(inp.value); redraw(); }));
  $('.reset', node).addEventListener('click', () => { s = Object.assign({}, base); inputs.forEach(inp => { inp.value = s[inp.dataset.k]; }); redraw(); });
  redraw();
  host.appendChild(node);
  return node;
}
