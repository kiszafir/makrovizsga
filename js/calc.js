/* Számolós feladattípusok.
   basis: 'P' = a PDF megadja a megoldást; 'S' = a PDF-ben van feladat, de megoldás nincs (az app számol);
          'U' = a PDF csak vizsgatémaként sorolja fel (3. dia), mintafeladat nincs – saját összeállítás. */
'use strict';

function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function nf(id, label, ans, o) { return Object.assign({ id, label, kind: 'num', ans: clean(ans), dec: 0 }, o || {}); }
function cf(id, label, correct, wrongs, seed, fixed) {
  const set = [correct];
  for (const w of wrongs) if (!set.includes(w)) set.push(w);
  const opts = fixed ? set.slice().sort((a, b) => fixed.indexOf(a) - fixed.indexOf(b)) : makeRng(hashStr(seed + id)).shuffle(set);
  return { id, label, kind: 'choice', opts, ans: correct };
}
function linY(c0, c1) { return num(c0) + sgn(c1) + 'Y'; }           // 150 + 0,75Y
function isStr(a, b) { return num(a) + ' − ' + num(b) + 'r'; }        // 4150 − 50r
function lmStr(kh, q) { return num(kh) + 'Y' + sgn(q); }              // 0,08Y − 180

function solveISLM(p) {
  const m = 1 / (1 - p.c);
  const A = p.isGiven ? null : p.C0 - p.c * p.T + p.c * p.TR + p.I0 + p.G;
  const mA = p.isGiven ? p.isA : clean(m * A);
  const ma = p.isGiven ? p.isB : clean(m * p.a);
  const MP = p.MS / p.P, kh = p.k / p.h, q = (p.L0 - MP) / p.h;
  const den = 1 + ma * kh;
  const Y = clean((mA - ma * q) / den), r = clean(kh * Y + q);
  const out = { m, A, mA, ma, MP, kh, q, den, Y, r };
  if (!p.isGiven) { out.C = clean(p.C0 + p.c * (Y + p.TR - p.T)); out.I = clean(p.I0 - p.a * r); }
  return out;
}
function solveAD(p) {
  const m = 1 / (1 - p.c), A = p.C0 - p.c * p.T + p.c * p.TR + p.I0 + p.G;
  const mA = clean(m * A), ma = clean(m * p.a), kh = p.k / p.h, den = 1 + ma * kh;
  return { m, A, mA, ma, kh, den, l0h: p.L0 / p.h, msh: p.MS / p.h, alpha: clean((mA - ma * p.L0 / p.h) / den), beta: clean(ma * p.MS / p.h / den) };
}
function goodsText(p) {
  return `Egy gazdaság adatai a következők: A háztartások autonóm fogyasztása ${num(p.C0)}, a fogyasztási határhajlandóság ${num(p.c)}. Az állam által szedett egyösszegű adó ${num(p.T)} egység, a transzferjövedelem ${num(p.TR)} egység. Az állam közvetlen áruvásárlásokra ${num(p.G)} egységet költ. Az üzleti szféra autonóm beruházása ${num(p.I0)} egységnyi. A beruházások kamatérzékenysége ${num(p.a)}.`;
}

CALC.push(
/* ════════════ Munkaerőpiac ════════════ */
{
  id: 'munkaero', topic: 'munka', title: 'Munkaerőpiaci adatok', src: '5. dia (minta)', basis: 'P',
  originals: [{ label: 'Eredeti feladat (5. dia)', p: { N: 12000000, nonW: 3500000, u: 9.8, inact: 45 } }],
  gen(r) {
    const W = r.step(3000000, 9500000, 100000), nonW = r.step(1000000, 4500000, 100000);
    return { N: W + nonW, nonW, u: r.int(30, 125) / 10, inact: r.int(28, 52) };
  },
  build(p) {
    const W = p.N - p.nonW, act = 100 - p.inact, A = W * act / 100, U = A * p.u / 100;
    return {
      text: `Egy gazdaságban a teljes lakosság ${num(p.N)} főt tesz ki. A nem munkaképes korúak száma ${num(p.nonW)} fő, míg a munkanélküliségi ráta ${num(p.u)}%. A 15-74 éves korosztály ${num(p.inact)}%-a inaktív. Határozza meg az alábbi értékeket!`,
      fields: [
        nf('w', 'munkaképes korú lakosság száma', W / 1000, { unit: 'ezer fő' }),
        nf('a', 'aktív lakosság száma', A / 1000, { unit: 'ezer fő' }),
        nf('un', 'munkanélküliek száma', U, { unit: 'fő' }),
        nf('ar', 'aktivitási ráta', act, { unit: '%', dec: 1 })
      ],
      hints: [
        'Kezdd a munkaképes korúakkal: a teljes lakosságból vedd ki azokat, akik nem munkaképes korúak.',
        `Ha a munkaképes korúak ${num(p.inact)}%-a inaktív, akkor a maradék rész aktív. Hány százalék az?`,
        'A munkanélküliségi ráta az AKTÍVAKHOZ viszonyít, nem a teljes lakossághoz. És nézd meg a mértékegységet: ezer fő vagy fő?'
      ],
      steps: [
        { for: ['w'], t: 'Munkaképes korú lakosság', why: 'A teljes lakosságból kivonjuk a nem munkaképes korúakat. Az eredményt ezer főben kérik, ezért 1000-rel osztunk.',
          tex: R`${tn(p.N)} - ${tn(p.nonW)} = ${tn(W)} \text{ fő} = ${tn(W / 1000)} \text{ ezer fő}` },
        { for: ['ar'], t: 'Aktivitási ráta', why: `A munkaképes korúak vagy aktívak, vagy inaktívak. Ha ${num(p.inact)}% inaktív, a többi aktív. Egy tizedesre írjuk.`,
          tex: R`100\% - ${tn(p.inact)}\% = ${tn(act, 1)}\%` },
        { for: ['a'], t: 'Aktív lakosság', why: 'A munkaképes korúak számát megszorozzuk az aktivitási rátával.',
          tex: R`${tn(W / 1000)} \cdot ${tn(act / 100)} = ${tn(A / 1000)} \text{ ezer fő}` },
        { for: ['un'], t: 'Munkanélküliek száma', why: 'A munkanélküliségi ráta = munkanélküliek / aktívak · 100. Ebből a munkanélküliek száma: aktívak · ráta. Ezt FŐBEN kérik, ezért az aktívakat főben írjuk be.',
          tex: R`${tn(A)} \cdot ${tn(p.u / 100)} = ${tn(U)} \text{ fő}` }
      ]
    };
  }
},

/* ════════════ Jövedelemáramlás ════════════ */
{
  id: 'jovedelem', topic: 'allam', title: 'Jövedelemáramlás', src: '5. dia (minta)', basis: 'P',
  originals: [{ label: 'Eredeti feladat (5. dia)', p: { Y: 6000, TJ: 5000, Th: 280, C: 4240, Tv: 600, TRh: 320, IM: 480, Sa: 20, EX: 400, TRv: 500 } }],
  gen(r) {
    for (let i = 0; i < 500; i++) {
      const Y = r.step(4000, 9000, 100), TJ = Math.round(Y * r.pick([0.75, 0.8, 0.85]) / 100) * 100;
      const Th = r.step(150, 500, 10), TRh = r.step(150, 500, 10), Sh = r.step(200, 900, 20);
      const C = TJ + TRh - Th - Sh, Tv = r.step(250, 700, 10), TRv = r.step(100, 550, 10);
      const G = r.step(20, 300, 10), EX = r.step(250, 900, 10), IM = r.step(250, 900, 10);
      const Sa = Th + Tv - TRh - TRv - G, Sv = Y - TJ - Tv + TRv, I = Sh + Sv + Sa + IM - EX;
      if (I > 100 && Sv > 0 && EX !== IM && G > 0) return { Y, TJ, Th, C, Tv, TRh, IM, Sa, EX, TRv };
    }
    return this.originals[0].p;
  },
  build(p) {
    const G = p.Th + p.Tv - p.TRh - p.TRv - p.Sa, Sh = p.TJ + p.TRh - p.Th - p.C, NX = p.EX - p.IM;
    const Sv = p.Y - p.TJ - p.Tv + p.TRv, Sk = p.IM - p.EX, I = Sh + Sv + p.Sa + Sk;
    return {
      text: `Egy gazdaságról egy adott időszakban az alábbi információk állnak rendelkezésre:
- Kibocsátás: ${num(p.Y)}
- Háztartások tényezőjövedelme: ${num(p.TJ)}
- Háztartások adója: ${num(p.Th)}
- Fogyasztás: ${num(p.C)}
- Vállalatok adója: ${num(p.Tv)}
- Háztartások transzferjövedelme: ${num(p.TRh)}
- Import: ${num(p.IM)}
- Költségvetés megtakarítása: ${num(p.Sa)}
- Export: ${num(p.EX)}
- Vállalatok transzfer jövedelme: ${num(p.TRv)}

Határozza meg az alábbiakat!`,
      fields: [
        nf('G', 'Kormányzati kiadások összege', G),
        nf('Sh', 'Háztartások megtakarítása', Sh),
        nf('NX', 'Nettó export', NX),
        nf('I', 'Beruházások nagysága', I),
        nf('Sv', 'Vállalatok megtakarítása', Sv)
      ],
      hints: [
        'Minden szereplőnél ugyanaz a logika: megtakarítás = bevételek − kiadások. Írd fel külön a háztartásra, a vállalatra és az államra.',
        'Az államnál a megtakarítást ismered, a kormányzati kiadást (G) nem. Írd fel: megtakarítás = összes adó − összes transzfer − G, és rendezd G-re.',
        'A beruházást a megtakarítások összege fedezi: háztartás + vállalat + állam + külföld. A külföld megtakarítása = import − export.'
      ],
      steps: [
        { for: ['NX'], t: 'Nettó export', why: 'Az exportból kivonjuk az importot. Ha az import a nagyobb, az eredmény negatív, a mínuszjelet ki kell írni.',
          tex: R`NX = EX - IM = ${tn(p.EX)} - ${tn(p.IM)} = ${tn(NX)}` },
        { for: ['Sh'], t: 'Háztartások megtakarítása', why: 'A háztartás bevétele a tényezőjövedelem és a transzfer. Kiadása az adó és a fogyasztás. Ami marad, az a megtakarítás.',
          tex: R`S_h = TJ + TR_h - T_h - C = ${tn(p.TJ)} + ${tn(p.TRh)} - ${tn(p.Th)} - ${tn(p.C)} = ${tn(Sh)}` },
        { for: ['Sv'], t: 'Vállalatok megtakarítása', why: 'A vállalat bevétele a kibocsátás értéke és a kapott transzfer. Ebből kifizeti a tényezőjövedelmet a háztartásoknak és az adót az államnak.',
          tex: R`S_v = Y - TJ - T_v + TR_v = ${tn(p.Y)} - ${tn(p.TJ)} - ${tn(p.Tv)} + ${tn(p.TRv)} = ${tn(Sv)}` },
        { for: ['G'], t: 'Kormányzati kiadások', why: 'Az állam megtakarítása = összes adó − összes transzfer − kormányzati kiadás. A megtakarítás adott, ezért G-re rendezünk.',
          tex: R`S_á = (T_h + T_v) - (TR_h + TR_v) - G \;\Rightarrow\; G = (${tn(p.Th)} + ${tn(p.Tv)}) - (${tn(p.TRh)} + ${tn(p.TRv)}) - (${tn(p.Sa)}) = ${tn(G)}` },
        { for: ['I'], t: 'Beruházás', why: 'A beruházást a négy szereplő megtakarítása fedezi. A külföld megtakarítása az import és az export különbsége (a nettó export ellentettje).',
          tex: R`I = S_h + S_v + S_á + S_k = ${tn(Sh)} + ${tn(Sv)} + (${tn(p.Sa)}) + (${tn(Sk)}) = ${tn(I)}` },
        { for: [], t: 'Ellenőrzés', why: 'A kibocsátást valaki megveszi: a háztartások, a vállalatok, az állam és a külföld. Ha a végösszeg kiadja a kibocsátást, jól számoltunk.',
          tex: R`C + I + G + NX = ${tn(p.C)} + ${tn(I)} + ${tn(G)} + (${tn(NX)}) = ${tn(p.C + I + G + NX)} = Y` }
      ]
    };
  }
},

/* ════════════ TLH ════════════ */
{
  id: 'tlh', topic: 'tlh', title: 'TLH-görbe', src: '6. dia (minta)', basis: 'P',
  note: 'A 6. dián csak a kérdések és a válaszok látszanak, a feladat bevezető szövege le van vágva. Az egyenletes megfogalmazás rekonstrukció: olyan TLH-egyenletet írtam fel, amelyre a dia mind az öt válasza kijön.',
  originals: [{ label: 'Eredeti feladat (6. dia, rekonstruált szöveggel)', p: { ymax: 90, k: 1.5, px: 6, py: 81 } }],
  gen(r) {
    for (let i = 0; i < 500; i++) {
      const k = r.pick([0.4, 0.5, 0.75, 0.8, 1.25, 1.5, 2, 2.5, 3, 4]), xmax = r.step(20, 120, 10), ymax = k * xmax;
      if (!isInt(ymax)) continue;
      const px = r.int(2, xmax - 2), on = ymax - k * px;
      if (!isInt(on) || on < 2) continue;
      const mode = r.pick(['on', 'on', 'in', 'out']);
      const py = mode === 'on' ? on : mode === 'in' ? Math.max(1, Math.round(on) - r.int(2, 9)) : Math.round(on) + r.int(2, 9);
      return { ymax, k, px, py };
    }
    return this.originals[0].p;
  },
  build(p) {
    const xmax = clean(p.ymax / p.k), lineY = clean(p.ymax - p.k * p.px), on = Math.abs(lineY - p.py) < 1e-9;
    const where = on ? 'pontosan a határon van' : (p.py < lineY ? 'a határ ALATT van' : 'a határ FÖLÖTT van');
    return {
      text: R`Egy gazdaság két terméket állít elő: x-et és y-t. A termelési lehetőségek határát (TLH) az alábbi egyenlet írja le:

$$y = ${tn(p.ymax)} - ${tn(p.k)}\,x$$`,
      fields: [
        nf('ymax', 'Mennyi y termékből a maximális termelési mennyiség?', p.ymax),
        nf('xmax', 'Mennyi x termékből a maximális termelési mennyiség?', xmax),
        nf('ax', 'Mennyi az x termék alternatív költsége a másik termékben kifejezve?', p.k, { dec: 2 }),
        nf('ay', 'Mennyi az y termék alternatív költsége x termékben kifejezve?', 1 / p.k, { dec: 2 }),
        cf('par', `Pareto-hatékonynak tekinthető-e az alábbi jószágkombináció: x=${num(p.px)}, y=${num(p.py)}?`, on ? 'igen' : 'nem', ['igen', 'nem'], '', ['igen', 'nem'])
      ],
      hints: [
        'A legtöbb y akkor készül, ha x-ből semmit nem termelünk (x = 0). A legtöbb x akkor, ha y = 0.',
        'Az alternatív költség azt mutatja, hány darab másik termékről kell lemondani egy darabért. Oszd el egymással a két maximumot. A két alternatív költség egymás reciproka.',
        'Pareto-hatékony az a pont, amelyik rajta van a határon. Helyettesítsd be az x-et az egyenletbe, és nézd meg, pont a megadott y jön-e ki.'
      ],
      steps: [
        { for: ['ymax'], t: 'Legtöbb y', why: 'Ha minden erőforrást y-ra fordítunk, x-ből nulla készül. Behelyettesítjük: x = 0.',
          tex: R`y_{max} = ${tn(p.ymax)} - ${tn(p.k)} \cdot 0 = ${tn(p.ymax)}` },
        { for: ['xmax'], t: 'Legtöbb x', why: 'Ha minden erőforrást x-re fordítunk, y-ból nulla készül. Az egyenletbe y = 0-t írunk, és x-re rendezünk.',
          tex: R`0 = ${tn(p.ymax)} - ${tn(p.k)}\,x \;\Rightarrow\; x_{max} = \frac{${tn(p.ymax)}}{${tn(p.k)}} = ${tn(xmax)}` },
        { for: ['ax'], t: 'Az x alternatív költsége', why: 'Egy darab x-ért ennyi y-ról kell lemondani. Ez a két maximum hányadosa (az egyenes meredeksége).',
          tex: R`\frac{y_{max}}{x_{max}} = \frac{${tn(p.ymax)}}{${tn(xmax)}} = ${tn(p.k)} \text{ darab y}` },
        { for: ['ay'], t: 'Az y alternatív költsége', why: 'Fordítva: egy darab y-ért ennyi x-ről kell lemondani. Ez az előző szám reciproka. Két tizedesre kerekítünk.',
          tex: R`\frac{x_{max}}{y_{max}} = \frac{${tn(xmax)}}{${tn(p.ymax)}} \approx ${tn(1 / p.k, 2)} \text{ darab x}` },
        { for: ['par'], t: 'Pareto-hatékony-e a pont?', why: `Megnézzük, mennyi y termelhető legfeljebb, ha x = ${num(p.px)}. A megadott pont ${where}. ${on ? 'A határon lévő pont Pareto-hatékony: nincs pazarlás.' : (p.py < lineY ? 'Itt több is termelhető lenne, tehát van pazarlás: nem Pareto-hatékony.' : 'Ennyit a meglévő erőforrásokkal nem lehet megtermelni, a pont elérhetetlen: nem Pareto-hatékony kombináció.')}`,
          tex: R`y = ${tn(p.ymax)} - ${tn(p.k)} \cdot ${tn(p.px)} = ${tn(lineY)} \quad ${on ? '=' : (p.py < lineY ? '>' : '<')} \quad ${tn(p.py)}` }
      ],
      chart: { id: 'tlh', state: { ymax: p.ymax, xmax: xmax, px: p.px, py: p.py } }
    };
  }
},

/* ════════════ Komparatív előny (új típus) ════════════ */
{
  id: 'komparativ', topic: 'tlh', title: 'Komparatív előny (vagy-vagy)', src: '3. dia (csak témaként)', basis: 'U',
  note: 'Ehhez a típushoz a PDF nem ad mintafeladatot, csak a 3. dia sorolja fel vizsgatémaként („Komparatív előny (vagy-vagy szituáció)"). A feladat saját összeállítás a 10–12. dia fogalmai alapján, ezért a vizsgán más formában is jöhet.',
  originals: [],
  gen(r) {
    const pairs = [['búza', 'kukorica'], ['ruha', 'bor'], ['autó', 'számítógép'], ['sajt', 'alma']];
    for (let i = 0; i < 500; i++) {
      const g = r.pick(pairs), ax = r.step(20, 200, 10), ay = r.step(20, 200, 10), bx = r.step(20, 200, 10), by = r.step(20, 200, 10);
      if (ax === bx || ay === by) continue;
      const ca = ay / ax, cb = by / bx;
      if (Math.abs(ca - cb) < 0.03 && r() > 0.12) continue;
      if (Math.abs(ca - cb) < 0.03 && Math.abs(ca - cb) > 1e-9) continue;
      return { gx: g[0], gy: g[1], ax, ay, bx, by };
    }
    return { gx: 'búza', gy: 'kukorica', ax: 100, ay: 50, bx: 80, by: 20 };
  },
  build(p) {
    const ca = p.ay / p.ax, cb = p.by / p.bx, same = Math.abs(ca - cb) < 1e-9;
    const o = ['A ország', 'B ország', 'egyik sem'];
    const absX = p.ax > p.bx ? o[0] : p.bx > p.ax ? o[1] : o[2], absY = p.ay > p.by ? o[0] : p.by > p.ay ? o[1] : o[2];
    const compX = same ? o[2] : ca < cb ? o[0] : o[1], compY = same ? o[2] : ca < cb ? o[1] : o[0];
    return {
      text: `Két ország ugyanannyi erőforrással egy év alatt a következőket tudja előállítani (vagy az egyiket, vagy a másikat):
- A ország: vagy ${num(p.ax)} egység ${p.gx} (x), vagy ${num(p.ay)} egység ${p.gy} (y)
- B ország: vagy ${num(p.bx)} egység ${p.gx} (x), vagy ${num(p.by)} egység ${p.gy} (y)

Az alternatív költségeket két tizedesjegyre kerekítve adja meg!`,
      fields: [
        nf('ca', `A országban 1 egység ${p.gx} (x) alternatív költsége`, ca, { dec: 2, unit: 'y' }),
        nf('cb', `B országban 1 egység ${p.gx} (x) alternatív költsége`, cb, { dec: 2, unit: 'y' }),
        cf('absx', `Kinek van abszolút előnye a ${p.gx} (x) termelésében?`, absX, o, '', o),
        cf('absy', `Kinek van abszolút előnye a ${p.gy} (y) termelésében?`, absY, o, '', o),
        cf('cx', `Kinek van komparatív előnye a ${p.gx} (x) termelésében?`, compX, o, '', o),
        cf('cy', `Kinek van komparatív előnye a ${p.gy} (y) termelésében?`, compY, o, '', o)
      ],
      hints: [
        'Abszolút előny: egyszerűen az, aki többet tud termelni az adott termékből. Hasonlítsd össze a két számot.',
        'Alternatív költség: ha egy ország csak x-et termel, lemond az összes y-ról. Egy x-re jutó lemondás = y mennyiség / x mennyiség.',
        'Komparatív előnye annak van x-ben, akinél az x alternatív költsége KISEBB. A másik terméknél a másik országnak lesz komparatív előnye.'
      ],
      steps: [
        { for: ['absx', 'absy'], t: 'Abszolút előny', why: `Ugyanannyi erőforrásból ki termel többet? ${p.gx}: A ${num(p.ax)}, B ${num(p.bx)}. ${p.gy}: A ${num(p.ay)}, B ${num(p.by)}. A nagyobb szám nyer.`,
          tex: R`x: \; ${tn(p.ax)} \;${p.ax > p.bx ? '>' : '<'}\; ${tn(p.bx)} \Rightarrow \text{${absX}} \qquad y: \; ${tn(p.ay)} \;${p.ay > p.by ? '>' : '<'}\; ${tn(p.by)} \Rightarrow \text{${absY}}` },
        { for: ['ca'], t: 'Az x alternatív költsége A országban', why: 'Ha A ország csak x-et termel, lemond az összes y-ról. Egy x-re ennyi y lemondás jut.',
          tex: R`\frac{${tn(p.ay)}}{${tn(p.ax)}} ${decOk(ca, 2) ? '=' : R`\approx`} ${tn(ca, 2)} \text{ y}` },
        { for: ['cb'], t: 'Az x alternatív költsége B országban', why: 'Ugyanez B országra.',
          tex: R`\frac{${tn(p.by)}}{${tn(p.bx)}} ${decOk(cb, 2) ? '=' : R`\approx`} ${tn(cb, 2)} \text{ y}` },
        { for: ['cx', 'cy'], t: 'Komparatív előny', why: same ? 'A két alternatív költség egyforma, ezért egyik országnak sincs komparatív előnye egyik termékben sem.' : `Az x-ben annak van komparatív előnye, akinél az x alternatív költsége kisebb: ez ${compX}. A másik termékben (y) a másik országnak van komparatív előnye: ez ${compY}. (Az y alternatív költsége az x-é reciproka, ezért ott fordul a sorrend.)`,
          tex: R`${tn(ca, 2)} \;${same ? '=' : ca < cb ? '<' : '>'}\; ${tn(cb, 2)}` }
      ]
    };
  }
},

/* ════════════ SNA mutatók ════════════ */
{
  id: 'sna', topic: 'mutatok', title: 'GDP, GNI, GNDI számítás', src: '25–26. dia', basis: 'P',
  originals: [{ label: 'Eredeti feladat (25. dia)', p: { GO: 4800, TF: 3150, AM: 180, kb: 320, bk: 250, trKi: 40, trBe: 90 } }],
  gen(r) {
    const GO = r.step(3000, 9000, 100), TF = Math.round(GO * r.pick([0.5, 0.55, 0.6, 0.65]) / 50) * 50;
    return { GO, TF, AM: r.step(100, 400, 10), kb: r.step(100, 500, 10), bk: r.step(100, 500, 10), trKi: r.step(20, 150, 10), trBe: r.step(20, 150, 10) };
  },
  build(p) {
    const GDP = p.GO - p.TF, NDP = GDP - p.AM, GNI = GDP + p.bk - p.kb, NNI = GNI - p.AM, GNDI = GNI + p.trBe - p.trKi, NNDI = GNDI - p.AM;
    return {
      text: `Egy országban egy adott évben az alábbi adatok ismertek (az adatok milliárd dollárban értendők):
- bruttó kibocsátás: ${num(p.GO)}
- folyó ráfordítások (másnéven: folyó termelő felhasználás): ${num(p.TF)}
- amortizáció (másnéven: értékcsökkenés): ${num(p.AM)}
- külföldiek belföldön realizált elsődleges jövedelme: ${num(p.kb)}
- belföldiek külföldön realizált elsődleges jövedelme: ${num(p.bk)}
- külföldre utalt transzferek: ${num(p.trKi)}
- külföldről kapott transzferek: ${num(p.trBe)}

Számítsa ki az SNA mutatóit! (GDP, GNI, NDP, NNI, GNDI, NNDI)`,
      fields: [nf('GDP', 'GDP', GDP), nf('GNI', 'GNI', GNI), nf('NDP', 'NDP', NDP), nf('NNI', 'NNI', NNI), nf('GNDI', 'GNDI', GNDI), nf('NNDI', 'NNDI', NNDI)],
      hints: [
        'Haladj lépcsőnként: GO → GDP → GNI → GNDI. Mindig az előző eredményből indulj.',
        'GDP-ből GNI: ami a külföldieké lett itthon, azt levonjuk, amit a mieink kerestek külföldön, azt hozzáadjuk. GNI-ből GNDI: a kapott transzfert hozzáadjuk, az adottat levonjuk.',
        'A nettó mutató mindig a bruttó párja mínusz az amortizáció: NDP = GDP − AM, NNI = GNI − AM, NNDI = GNDI − AM.'
      ],
      steps: [
        { for: ['GDP'], t: 'GDP', why: 'A bruttó kibocsátásból kivonjuk a termelés közben felhasznált köztes termékeket (termelő felhasználás), hogy semmit ne számoljunk kétszer.',
          tex: R`GDP = GO - TF = ${tn(p.GO)} - ${tn(p.TF)} = ${tn(GDP)}` },
        { for: ['NDP'], t: 'NDP', why: 'A nettó mutatóhoz levonjuk a gépek, épületek kopását (amortizáció).',
          tex: R`NDP = GDP - AM = ${tn(GDP)} - ${tn(p.AM)} = ${tn(NDP)}` },
        { for: ['GNI'], t: 'GNI', why: 'Áttérünk arra, hogy KI kapta a jövedelmet: hozzáadjuk, amit a belföldiek külföldön kerestek, és levonjuk, amit a külföldiek itt kerestek.',
          tex: R`GNI = GDP + ${tn(p.bk)} - ${tn(p.kb)} = ${tn(GDP)} + ${tn(p.bk)} - ${tn(p.kb)} = ${tn(GNI)}` },
        { for: ['NNI'], t: 'NNI', why: 'A GNI nettó párja.',
          tex: R`NNI = GNI - AM = ${tn(GNI)} - ${tn(p.AM)} = ${tn(NNI)}` },
        { for: ['GNDI'], t: 'GNDI', why: 'A transzfereket is figyelembe vesszük: a külföldről kapottat hozzáadjuk, a külföldre utaltat levonjuk.',
          tex: R`GNDI = GNI + ${tn(p.trBe)} - ${tn(p.trKi)} = ${tn(GNDI)}` },
        { for: ['NNDI'], t: 'NNDI', why: 'A GNDI nettó párja.',
          tex: R`NNDI = GNDI - AM = ${tn(GNDI)} - ${tn(p.AM)} = ${tn(NNDI)}` }
      ]
    };
  }
},

/* ════════════ Nominál és reál GDP ════════════ */
{
  id: 'gdp', topic: 'mutatok', title: 'Nominál és reál GDP', src: '27. dia (és 6. dia mintája)', basis: 'S',
  note: 'A 27. dia feladatához a PDF nem ad megoldást, az eredményeket az app számolja. A 6. dia mintája (630 000; −43,1%; 390 000; csökkent) egy másik, a dián nem látható adatsorhoz tartozik, ezért az csak a válaszok formáját mutatja.',
  originals: [{ label: 'Eredeti feladat (27. dia)', p: { rows: [['A', 2300, 100, 2400, 120], ['B', 2550, 150, 2600, 160], ['C', 2600, 200, 2550, 220]] } }],
  gen(r) {
    for (let i = 0; i < 200; i++) {
      const down = r() < 0.4;
      const rows = ['A', 'B', 'C'].map(n => {
        const q0 = r.step(800, 3000, 50), p0 = r.step(50, 300, 10);
        const q1 = Math.max(100, Math.round(q0 * (down ? r.pick([0.5, 0.6, 0.7, 0.8, 0.9]) : r.pick([0.9, 1, 1.05, 1.1, 1.2])) / 50) * 50);
        const p1 = Math.max(10, Math.round(p0 * r.pick(down ? [0.8, 0.9, 1, 1.1] : [1, 1.05, 1.1, 1.2]) / 10) * 10);
        return [n, q0, p0, q1, p1];
      });
      const n0 = rows.reduce((s, x) => s + x[1] * x[2], 0), r1 = rows.reduce((s, x) => s + x[3] * x[2], 0);
      if (r1 !== n0) return { rows };
    }
    return this.originals[0].p;
  },
  build(p) {
    const s = f => p.rows.reduce((a, x) => a + f(x), 0);
    const n0 = s(x => x[1] * x[2]), n1 = s(x => x[3] * x[4]), r1 = s(x => x[3] * x[2]);
    const gr = (n1 / n0 - 1) * 100, dir = r1 > n0 ? 'nőtt' : r1 < n0 ? 'csökkent' : 'nem változott';
    const sum = (f, g) => p.rows.map(x => tn(x[f]) + R` \cdot ` + tn(x[g])).join(' + ');
    return {
      text: 'Vegyünk egy olyan gazdaságot, amelyben három terméket állítanak elő (A-t, B-t és C-t). Az egyes termékek kibocsátási mennyiségeit és árait mutatja az alábbi táblázat két egymást követő évben. Határozza meg az alábbi értékeket!',
      table: '<table class="data"><tr><th rowspan="2">Termék</th><th colspan="2">0. év</th><th colspan="2">1. év</th></tr><tr><th>Mennyiség (Q₀)</th><th>Ár (P₀)</th><th>Mennyiség (Q₁)</th><th>Ár (P₁)</th></tr>' +
        p.rows.map(x => `<tr><td>${x[0]}</td><td>${num(x[1])}</td><td>${num(x[2])}</td><td>${num(x[3])}</td><td>${num(x[4])}</td></tr>`).join('') + '</table>',
      fields: [
        nf('n0', 'Határozza meg a 0. évben a nominális kibocsátás nagyságát!', n0),
        nf('gr', 'Hány százalékos a nominális kibocsátás (nominális GDP) növekedése? (Az eredményt egy tizedesjegyre kerekítve adja meg!)', gr, { dec: 1, unit: '%' }),
        nf('r1', 'Határozza meg az 1. évben a reál kibocsátás nagyságát!', r1),
        cf('dir', 'A reál GDP a 0. évről az 1. évre …', dir, ['nőtt', 'csökkent', 'nem változott'], '', ['nőtt', 'csökkent', 'nem változott'])
      ],
      hints: [
        'Nominális kibocsátás: minden terméknél mennyiség · ár, ugyanabból az évből, aztán összeadod.',
        'A növekedéshez az 1. év nominális kibocsátása is kell (1. évi mennyiség · 1. évi ár). Változás = (új − régi) / régi · 100. Ha csökkent, negatív lesz.',
        'Reál kibocsátás: az 1. év MENNYISÉGEIT a 0. év ÁRAIVAL szorzod. Ezt hasonlítsd a 0. év kibocsátásához.'
      ],
      steps: [
        { for: ['n0'], t: 'Nominális kibocsátás a 0. évben', why: 'Minden terméknél összeszorozzuk a 0. évi mennyiséget a 0. évi árral, és összeadjuk.',
          tex: R`\sum Q_0 P_0 = ${sum(1, 2)} = ${tn(n0)}` },
        { for: ['gr'], t: 'Nominális kibocsátás az 1. évben', why: 'Ugyanez az 1. év mennyiségeivel és az 1. év áraival. Ez kell a növekedés kiszámításához.',
          tex: R`\sum Q_1 P_1 = ${sum(3, 4)} = ${tn(n1)}` },
        { for: ['gr'], t: 'A nominális GDP változása', why: 'Megnézzük, az új érték hány százalékkal tér el a régitől. Egy tizedesre kerekítünk, és ha csökkenés, kiírjuk a mínuszjelet.',
          tex: R`\frac{${tn(n1)} - ${tn(n0)}}{${tn(n0)}} \cdot 100 ${decOk(gr, 1) ? '=' : R`\approx`} ${tn(gr, 1)}\%` },
        { for: ['r1'], t: 'Reál kibocsátás az 1. évben', why: 'A reál GDP-hez az 1. év mennyiségeit a 0. év (bázisév) áraival szorozzuk. Így kiszűrjük az árváltozást.',
          tex: R`\sum Q_1 P_0 = ${sum(3, 2)} = ${tn(r1)}` },
        { for: ['dir'], t: 'Nőtt vagy csökkent a reál GDP?', why: 'A 0. év reál GDP-je megegyezik a 0. év nominális GDP-jével (mert a bázisév árait használjuk). Ezzel hasonlítjuk össze az 1. év reál GDP-jét.',
          tex: R`${tn(r1)} \;${r1 > n0 ? '>' : '<'}\; ${tn(n0)} \;\Rightarrow\; \text{${dir}}` }
      ]
    };
  }
},

/* ════════════ Fogyasztási függvény – 5 soros lyukas tábla ════════════ */
{
  id: 'fogy5', topic: 'fogyasztas', title: 'Fogyasztás, megtakarítás (lyukas tábla)', src: '32–33. dia (Bock 34/2.)', basis: 'P',
  note: 'A g) kérdésre (Y = C, ha az autonóm fogyasztás megnő) a 33. dián nem látszik megoldás, azt az app számolja.',
  originals: [{ label: 'Eredeti feladat (32. dia)', p: { Ys: [500, 1000, 1500, 2000, 2500], C0: 150, c: 0.75, gC: 1, gS: 3, d: 60 } }],
  gen(r) {
    for (let i = 0; i < 500; i++) {
      const c = r.pick([0.5, 0.6, 0.75, 0.8, 0.9]), st = r.pick([200, 400, 500, 1000]), C0 = r.step(50, 600, 10), d = r.step(20, 100, 10);
      const Ys = [1, 2, 3, 4, 5].map(k => k * st);
      if (!isInt(C0 / (1 - c)) || !isInt((C0 + d) / (1 - c))) continue;
      let gC = r.int(0, 4), gS = r.int(0, 4);
      if (gC === gS) continue;
      return { Ys, C0, c, gC, gS, d };
    }
    return this.originals[0].p;
  },
  build(p) {
    const C = y => clean(p.C0 + p.c * y), S = y => clean(y - C(y)), s1 = clean(1 - p.c);
    const fields = [
      cf('cf', 'a) Adja meg a fogyasztási függvényt! C =', linY(p.C0, p.c), [linY(p.C0, s1), linY(-p.C0, p.c), linY(p.C0 * 2, p.c), linY(p.C0, p.c / 2)], JSON.stringify(p)),
      cf('sf', 'b) Adja meg a megtakarítási függvényt! S =', linY(-p.C0, s1), [linY(p.C0, s1), linY(-p.C0, p.c), linY(-p.C0 * 2, s1), linY(0, s1)], JSON.stringify(p))
    ];
    const rows = p.Ys.map((y, i) => {
      const row = [{ v: num(y) }];
      const add = (id, val, given, o) => { if (given) row.push({ v: num(val) }); else { fields.push(nf(id + i, id + ' (Y=' + num(y) + ')', val, Object.assign({ grid: true }, o))); row.push({ f: id + i }); } };
      add('C', C(y), i === p.gC); add('S', S(y), i === p.gS);
      add('c', C(y) / y, false, { dec: 3, tol: 0.006 }); add('s', S(y) / y, false, { dec: 3, tol: 0.006 });
      return row;
    });
    const y0 = clean(p.C0 / s1), yg = clean((p.C0 + p.d) / s1);
    fields.push(nf('y0', 'd) Milyen kibocsátási szinten válik nullává a megtakarítás? Y =', y0));
    fields.push(nf('yg', `g) Mekkora jövedelem mellett áll fenn az Y=C egyenlőség, ha változatlan fogyasztási határhajlandóság mellett ${num(p.d)}-${suffixNal(p.d)} megnő az autonóm fogyasztás? Y =`, yg));
    const ya = p.Ys[p.gC], yb = p.Ys[p.gS], Cb = C(yb), ex = p.Ys[0];
    return {
      text: 'Egy gazdaságban a fogyasztási függvény lineáris. Az alábbi lyukas tábla különböző kibocsátási szinteken mutatja a fogyasztást és a megtakarítást. (c = fogyasztási hányad, s = megtakarítási hányad.)\n\nc) Töltse ki a táblázat üres rovatát! e) Számolja ki a fogyasztási és megtakarítási hányadokat! (A hányadokat tizedes törtként írd be, például 0,825.) f) A függvények ábráját a megoldásnál találod.',
      grid: { head: ['Y', 'C', 'S', 'c', 's'], rows },
      fields,
      hints: [
        'Keresd meg azt a sort, ahol a megtakarítás (S) adott. Ott a fogyasztás könnyen kijön: C = Y − S. Így már két jövedelemszinten ismered a fogyasztást.',
        'Két pontból megvan a meredekség: ĉ = (fogyasztás változása) / (jövedelem változása). Utána az egyik pontba visszahelyettesítve megkapod C₀-t.',
        'A megtakarítási függvény a fogyasztási „tükörképe": S = −C₀ + (1 − ĉ)·Y. A hányad pedig egyszerű osztás: c = C/Y, s = S/Y.'
      ],
      steps: [
        { for: [], t: 'Második fogyasztási adat', why: `Ahol a megtakarítás adott (Y = ${num(yb)}), ott a fogyasztás a jövedelem és a megtakarítás különbsége, mert amit nem takarítunk meg, azt elfogyasztjuk.`,
          tex: R`C = Y - S = ${tn(yb)} - ${tn(S(yb))} = ${tn(Cb)}` },
        { for: ['cf'], t: 'Fogyasztási határhajlandóság', why: 'Két pont között megnézzük, mennyivel nőtt a fogyasztás és mennyivel a jövedelem. A kettő hányadosa a függvény meredeksége.',
          tex: R`\hat{c} = \frac{\Delta C}{\Delta Y} = \frac{${tn(Cb)} - ${tn(C(ya))}}{${tn(yb)} - ${tn(ya)}} = ${tn(p.c)}` },
        { for: ['cf'], t: 'a) Autonóm fogyasztás és a fogyasztási függvény', why: `Az egyik ismert pontot (Y = ${num(ya)}, C = ${num(C(ya))}) behelyettesítjük a C = C₀ + ĉ·Y képletbe, és kiszámoljuk C₀-t.`,
          tex: R`${tn(C(ya))} = C_0 + ${tn(p.c)} \cdot ${tn(ya)} \;\Rightarrow\; C_0 = ${tn(p.C0)} \qquad C = ${tn(p.C0)} + ${tn(p.c)}\,Y` },
        { for: ['sf'], t: 'b) Megtakarítási függvény', why: 'A megtakarítás az, ami a jövedelemből a fogyasztás után marad. Az autonóm rész előjelet vált, a meredekség 1 − ĉ lesz.',
          tex: R`S = -C_0 + (1 - \hat{c})\,Y = -${tn(p.C0)} + ${tn(s1)}\,Y` },
        { for: fields.filter(f => f.grid && /^[CS]/.test(f.id)).map(f => f.id), t: 'c) A táblázat kitöltése', why: `Minden jövedelemszintet behelyettesítünk a két függvénybe. Például Y = ${num(ex)} esetén:`,
          tex: R`C = ${tn(p.C0)} + ${tn(p.c)} \cdot ${tn(ex)} = ${tn(C(ex))} \qquad S = ${tn(ex)} - ${tn(C(ex))} = ${tn(S(ex))}` },
        { for: ['y0'], t: 'd) Hol nulla a megtakarítás?', why: 'A megtakarítási függvényt nullával tesszük egyenlővé, és Y-ra rendezünk. Ezen a ponton mindent elfogyasztunk (Y = C).',
          tex: R`0 = -${tn(p.C0)} + ${tn(s1)}\,Y \;\Rightarrow\; Y = \frac{${tn(p.C0)}}{${tn(s1)}} = ${tn(y0)}` },
        { for: fields.filter(f => f.grid && /^[cs]\d/.test(f.id)).map(f => f.id), t: 'e) Hányadok', why: `A fogyasztási hányad azt mutatja, a teljes jövedelem mekkora részét fogyasztjuk el. A megtakarítási hányad ugyanez a megtakarításra. A kettő összege mindig 1. Például Y = ${num(ex)} esetén:`,
          tex: R`c = \frac{C}{Y} = \frac{${tn(C(ex))}}{${tn(ex)}} = ${tn(C(ex) / ex)} \qquad s = \frac{S}{Y} = \frac{${tn(S(ex))}}{${tn(ex)}} = ${tn(S(ex) / ex)}` },
        { for: ['yg'], t: 'g) Új autonóm fogyasztás', why: `Az autonóm fogyasztás ${num(p.d)}-${suffixNal(p.d)} nő, a határhajlandóság marad. Az Y = C feltételbe az új függvényt írjuk, és Y-ra rendezünk.`,
          tex: R`Y = ${tn(p.C0 + p.d)} + ${tn(p.c)}\,Y \;\Rightarrow\; Y = \frac{${tn(p.C0 + p.d)}}{${tn(s1)}} = ${tn(yg)}` }
      ],
      chart: { id: 'fogy', state: { C0: p.C0, c: p.c } }
    };
  }
},

/* ════════════ Fogyasztási függvény – 2 soros minta ════════════ */
{
  id: 'fogy2', topic: 'fogyasztas', title: 'Fogyasztás, megtakarítás (kétsoros tábla)', src: '31. dia (minta)', basis: 'P',
  originals: [{ label: 'Eredeti feladat (31. dia)', p: { Y1: 5000, Y2: 7000, C0: 200, c: 0.8, Yq: 8000 } }],
  gen(r) {
    for (let i = 0; i < 500; i++) {
      const c = r.pick([0.5, 0.6, 0.75, 0.8, 0.9]), C0 = r.step(100, 900, 50);
      const Y1 = r.step(2000, 6000, 1000), Y2 = Y1 + r.pick([1000, 2000, 3000]), Yq = r.pick([Y2 + 1000, Y2 + 2000, Y1 + 500, Y1 - 1000].filter(v => v > 0 && v !== Y1 && v !== Y2));
      if (!decOk((C0 + c * Yq) / Yq * 100, 1) || Y1 - (C0 + c * Y1) <= 0) continue;
      return { Y1, Y2, C0, c, Yq };
    }
    return this.originals[0].p;
  },
  build(p) {
    const C = y => clean(p.C0 + p.c * y), s1 = clean(1 - p.c), C1 = C(p.Y1), C2 = C(p.Y2), S1 = p.Y1 - C1, S2 = p.Y2 - C2;
    const hq = C(p.Yq) / p.Yq * 100, mult = 1 / s1, seed = JSON.stringify(p);
    return {
      text: 'Egy gazdaságban a fogyasztási függvény lineáris. Az alábbi „lyukas" táblázat különböző kibocsátási szinteken mutatja a fogyasztást és a megtakarítást. Töltse ki a táblázat üres sorait! Határozza meg az alábbiakat!',
      grid: { head: ['Y', 'C', 'S'], rows: [[{ v: num(p.Y1) }, { v: num(C1) }, { f: 'S1' }], [{ v: num(p.Y2) }, { f: 'C2' }, { v: num(S2) }]] },
      fields: [
        nf('S1', 'S (Y=' + num(p.Y1) + ')', S1, { grid: true }),
        nf('C2', 'C (Y=' + num(p.Y2) + ')', C2, { grid: true }),
        cf('cf', 'Adja meg a vonatkozó fogyasztási függvényt! C =', linY(p.C0, p.c), [linY(p.C0, s1), linY(-p.C0, p.c), linY(p.C0 * 2, p.c), linY(p.C0, p.c / 2)], seed),
        nf('mpc', 'A fogyasztási határhajlandóság értéke:', p.c, { dec: 2 }),
        nf('hq', `A fogyasztási hányad Y=${num(p.Yq)} jövedelem esetén:`, hq, { dec: 1, unit: '%' }),
        cf('sf', 'Adja meg a vonatkozó megtakarítási függvényt! S =', linY(-p.C0, s1), [linY(p.C0, s1), linY(-p.C0, p.c), linY(-p.C0 * 2, s1), linY(0, s1)], seed),
        nf('mult', 'A kiadási multiplikátor értéke:', mult, { dec: 2 })
      ],
      hints: [
        'A táblázat minden sorában igaz: C + S = Y. Ezzel a két hiányzó cella rögtön kitölthető.',
        'Ha már két sorban ismered a fogyasztást, a határhajlandóság: ĉ = (fogyasztás változása) / (jövedelem változása). Utána C₀ visszahelyettesítéssel jön ki.',
        'A fogyasztási hányad az adott jövedelemnél: előbb számold ki a fogyasztást a függvényből, aztán oszd el a jövedelemmel, és szorozd 100-zal. A multiplikátor: 1 / (1 − ĉ).'
      ],
      steps: [
        { for: ['S1', 'C2'], t: 'A táblázat hiányzó cellái', why: 'Amit nem fogyasztunk el, azt megtakarítjuk: C + S = Y. Az első sorban S, a másodikban C hiányzik.',
          tex: R`S = ${tn(p.Y1)} - ${tn(C1)} = ${tn(S1)} \qquad C = ${tn(p.Y2)} - ${tn(S2)} = ${tn(C2)}` },
        { for: ['mpc', 'cf'], t: 'Fogyasztási határhajlandóság', why: 'A két sor között megnézzük, mennyivel nőtt a fogyasztás, és mennyivel a jövedelem. A hányadosuk a függvény meredeksége. Két tizedesre adjuk meg.',
          tex: R`\hat{c} = \frac{\Delta C}{\Delta Y} = \frac{${tn(C2)} - ${tn(C1)}}{${tn(p.Y2)} - ${tn(p.Y1)}} = ${tn(p.c, 2)}` },
        { for: ['cf'], t: 'A fogyasztási függvény', why: 'Az első sort behelyettesítjük a C = C₀ + ĉ·Y képletbe, és kiszámoljuk az autonóm fogyasztást.',
          tex: R`${tn(C1)} = C_0 + ${tn(p.c)} \cdot ${tn(p.Y1)} \;\Rightarrow\; C_0 = ${tn(p.C0)} \qquad C = ${tn(p.C0)} + ${tn(p.c)}\,Y` },
        { for: ['hq'], t: 'Fogyasztási hányad', why: `Kiszámoljuk a fogyasztást Y = ${num(p.Yq)} mellett, és elosztjuk a jövedelemmel. Százalékban kérik, ezért 100-zal szorzunk.`,
          tex: R`C = ${tn(p.C0)} + ${tn(p.c)} \cdot ${tn(p.Yq)} = ${tn(C(p.Yq))} \qquad c = \frac{${tn(C(p.Yq))}}{${tn(p.Yq)}} \cdot 100 = ${tn(hq, 1)}\%` },
        { for: ['sf'], t: 'A megtakarítási függvény', why: 'A megtakarítás a jövedelem fogyasztás utáni maradéka. Az autonóm rész negatív lesz, a meredekség 1 − ĉ.',
          tex: R`S = -C_0 + (1 - \hat{c})\,Y = -${tn(p.C0)} + ${tn(s1)}\,Y` },
        { for: ['mult'], t: 'Kiadási multiplikátor', why: 'Megmutatja, hogy egységnyi többletkiadás hányszoros jövedelemnövekedést okoz. Két tizedesre adjuk meg.',
          tex: R`\frac{1}{1 - \hat{c}} = \frac{1}{1 - ${tn(p.c)}} = ${tn(mult, 2)}` }
      ],
      chart: { id: 'fogy', state: { C0: p.C0, c: p.c } }
    };
  }
},

/* ════════════ Nominális pénzkínálat (új típus) ════════════ */
{
  id: 'penzkinalat', topic: 'penz', title: 'Nominális pénzkínálat', src: '3. dia (csak témaként), képlet: 44. dia', basis: 'U',
  note: 'Ehhez a típushoz a PDF nem ad mintafeladatot, csak a 3. dia sorolja fel vizsgatémaként. A feladat saját összeállítás a 44. dia képlete alapján (M^S = m·M₀, m = (cr+1)/(rr+cr)), ezért a vizsgán más formában is jöhet.',
  originals: [],
  gen(r) {
    for (let i = 0; i < 2000; i++) {
      const cr = r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.6]), rr = r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3]), rr2 = r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4]);
      if (rr === rr2) continue;
      const m = (1 + cr) / (rr + cr), m2 = (1 + cr) / (rr2 + cr);
      if (!decOk(m, 2) || !decOk(m2, 2)) continue;
      return { M0: r.step(500, 6000, 100), cr, rr, rr2 };
    }
    return { M0: 2000, cr: 0.2, rr: 0.1, rr2: 0.2 };
  },
  build(p) {
    const m = (1 + p.cr) / (p.rr + p.cr), MS = m * p.M0, m2 = (1 + p.cr) / (p.rr2 + p.cr), MS2 = m2 * p.M0, up = p.rr2 > p.rr;
    return {
      text: `Egy gazdaságban a monetáris bázis (jegybanki pénzmennyiség) ${num(p.M0)} egység. A készpénztartási ráta ${num(p.cr * 100)}%, a tartalékráta ${num(p.rr * 100)}%.

A pénzmultiplikátort két tizedesjegyre kerekítve adja meg!`,
      fields: [
        nf('m', 'A pénzmultiplikátor értéke:', m, { dec: 2 }),
        nf('MS', 'A nominális pénzkínálat nagysága:', MS),
        nf('MS2', `Mekkora lesz a nominális pénzkínálat, ha a jegybank a tartalékrátát ${num(p.rr2 * 100)}%-ra ${up ? 'emeli' : 'csökkenti'}?`, MS2)
      ],
      hints: [
        'A rátákat tizedes törtként írd be a képletbe: 20% = 0,2.',
        'Pénzmultiplikátor: m = (cr + 1) / (rr + cr). A számlálóban a készpénztartási ráta plusz 1, a nevezőben a két ráta összege.',
        'Nominális pénzkínálat = multiplikátor · monetáris bázis. Az új tartalékrátánál előbb az új multiplikátort számold ki.'
      ],
      steps: [
        { for: ['m'], t: 'Pénzmultiplikátor', why: 'Megmutatja, hogy a bankok hitelezése hányszorosára növeli a jegybanki pénzt. A százalékokat tizedes törtként írjuk be.',
          tex: R`m = \frac{cr + 1}{rr + cr} = \frac{${tn(p.cr)} + 1}{${tn(p.rr)} + ${tn(p.cr)}} = ${tn(m, 2)}` },
        { for: ['MS'], t: 'Nominális pénzkínálat', why: 'A monetáris bázist megszorozzuk a multiplikátorral.',
          tex: R`M^S = m \cdot M_0 = ${tn(m, 2)} \cdot ${tn(p.M0)} = ${tn(MS)}` },
        { for: ['MS2'], t: 'Új tartalékráta', why: `Ha a tartalékráta ${up ? 'nő, a bankok kevesebb hitelt tudnak adni, a multiplikátor és a pénzkínálat csökken (restriktív lépés)' : 'csökken, a bankok több hitelt tudnak adni, a multiplikátor és a pénzkínálat nő (expanzív lépés)'}.`,
          tex: R`m' = \frac{${tn(p.cr)} + 1}{${tn(p.rr2)} + ${tn(p.cr)}} = ${tn(m2, 2)} \qquad M^{S\prime} = ${tn(m2, 2)} \cdot ${tn(p.M0)} = ${tn(MS2)}` }
      ]
    };
  }
},

/* ════════════ IS–LM ════════════ */
{
  id: 'islm', topic: 'islm', title: 'IS–LM egyensúly', src: '34. dia (és 31. dia mintája)', basis: 'P',
  originals: [
    { label: 'Eredeti feladat (34. dia)', p: { C0: 250, c: 0.8, T: 250, TR: 200, G: 300, I0: 320, a: 10, L0: 1200, h: 10, k: 0.8, MS: 6000, P: 2 } },
    { label: 'Eredeti minta (31. dia, részben levágva)', p: { isGiven: true, isA: 5100, isB: 40, L0: 850, h: 20, k: 0.25, MS: 4000, P: 4 } }
  ],
  gen(r) {
    for (let i = 0; i < 40000; i++) {
      const c = r.pick([0.5, 0.6, 0.75, 0.8]), P = r.pick([1, 2, 4, 5]), MP = r.step(500, 4000, 100);
      const p = { C0: r.step(100, 400, 10), c, T: r.step(100, 400, 20), TR: r.step(100, 300, 20), G: r.step(200, 600, 10), I0: r.step(200, 600, 10),
        a: r.pick([5, 10, 20, 25, 40, 50]), L0: r.step(200, 1500, 50), h: r.pick([5, 10, 20, 25, 40, 50]), k: r.pick([0.2, 0.25, 0.4, 0.5, 0.8]), MS: MP * P, P };
      const s = solveISLM(p);
      if (isInt(s.mA) && isInt(s.ma) && isInt(s.Y) && s.Y > 0 && decOk(s.r, 1) && s.r >= 1 && s.r <= 60 && s.I > 0 && isInt(s.C) && decOk(s.kh, 4) && decOk(s.q, 2) && s.q !== 0 && (p.P !== 1 || r() < 0.3)) return p;
    }
    return this.originals[0].p;
  },
  build(p) {
    const s = solveISLM(p), seed = JSON.stringify(p), g = p.isGiven;
    const money = `A pénzpiacon az alábbiak figyelhetők meg: az autonóm pénzkereslet ${num(p.L0)}, a vagyontartási célú pénzkereslet kamatérzékenysége ${num(p.h)}. Tranzakciós pénzkereslet a jövedelem függvényében ${num(p.k * 100)}%. A jegybank nominális pénzkínálata ${num(p.MS)}. Az aktuális árszínvonal ${num(p.P)}.`;
    const lmF = cf('lm', 'Írja fel az LM-görbe egyenletét! r =', lmStr(s.kh, s.q), [lmStr(s.kh, -s.q), lmStr(s.kh, (p.L0 - p.MS) / p.h), lmStr(p.k, p.L0 - s.MP), lmStr(s.kh, p.L0 / p.h)], seed);
    const fields = [], steps = [];
    if (!g) {
      const wrongA = clean(s.m * (p.C0 - p.T + p.TR + p.I0 + p.G));
      fields.push(cf('is', 'Írja fel az IS-görbe egyenletét! Y =', isStr(s.mA, s.ma), [num(s.mA) + ' + ' + num(s.ma) + 'r', isStr(s.A, p.a), isStr(wrongA, s.ma), isStr(s.mA, p.a)], seed));
      steps.push({ for: ['is'], t: 'IS-görbe', why: 'Az árupiaci egyensúly képletébe behelyettesítjük az adatokat. Figyelj: az adót és a transzfert a fogyasztási határhajlandósággal (ĉ) szorozzuk, mert csak ennyi részük hat a fogyasztásra. A szögletes zárójelet a végén megszorozzuk a multiplikátorral.',
        tex: R`Y = \frac{1}{1-\hat{c}}\left[C_0 - \hat{c}\,T + \hat{c}\,TR + I_0 - a\,r + G\right] = \frac{1}{1-${tn(p.c)}}\left[${tn(p.C0)} - ${tn(p.c)} \cdot ${tn(p.T)} + ${tn(p.c)} \cdot ${tn(p.TR)} + ${tn(p.I0)} - ${tn(p.a)}\,r + ${tn(p.G)}\right] = ${tn(s.mA)} - ${tn(s.ma)}\,r` });
    }
    fields.push(nf('mp', 'Mekkora a reálpénzkínálat?', s.MP), lmF, nf('Y', 'egyensúlyi jövedelem: Y =', s.Y), nf('r', 'egyensúlyi kamatláb:', s.r, { dec: 1, unit: '%' }));
    steps.push(
      { for: ['mp'], t: 'Reálpénzkínálat', why: 'A nominális pénzkínálatot elosztjuk az árszínvonallal. Így azt kapjuk, mennyit ér a pénz árukban.',
        tex: R`\frac{M^S}{P} = \frac{${tn(p.MS)}}{${tn(p.P)}} = ${tn(s.MP)}` },
      { for: ['lm'], t: 'LM-görbe', why: 'A pénzpiaci egyensúly képletébe helyettesítünk. A tranzakciós pénzkereslet százalékát tizedes törtként írjuk (például 80% = 0,8). A kamatlábat r-rel jelöljük.',
        tex: R`r = \frac{1}{h}\left[k\,Y + L_0 - \frac{M^S}{P}\right] = \frac{1}{${tn(p.h)}}\left[${tn(p.k)}\,Y + ${tn(p.L0)} - ${tn(s.MP)}\right] = ${tn(s.kh)}\,Y ${tsgn(s.q)}` },
      { for: ['Y'], t: 'Egyensúlyi jövedelem', why: 'Mindkét piacnak egyszerre kell egyensúlyban lennie. Az LM-ből kapott r-t beírjuk az IS-be, így csak Y marad ismeretlen.',
        tex: R`Y = ${tn(s.mA)} - ${tn(s.ma)}\left(${tn(s.kh)}\,Y ${tsgn(s.q)}\right) \;\Rightarrow\; ${tn(s.den)}\,Y = ${tn(clean(s.mA - s.ma * s.q))} \;\Rightarrow\; Y = ${tn(s.Y)}` },
      { for: ['r'], t: 'Egyensúlyi kamatláb', why: 'A kapott jövedelmet visszaírjuk az LM-görbébe. Az eredményt százalékként, egy tizedesre adjuk meg.',
        tex: R`r = ${tn(s.kh)} \cdot ${tn(s.Y)} ${tsgn(s.q)} = ${tn(s.r, 1)}` }
    );
    if (!g) {
      fields.push(nf('C', 'egyensúlyi fogyasztás:', s.C), nf('I', 'egyensúlyi beruházás:', s.I));
      steps.push(
        { for: ['C'], t: 'Egyensúlyi fogyasztás', why: 'A fogyasztás a rendelkezésre álló jövedelemtől függ: a jövedelemhez hozzáadjuk a transzfert és levonjuk az adót.',
          tex: R`C = C_0 + \hat{c}\,(Y + TR - T) = ${tn(p.C0)} + ${tn(p.c)} \cdot (${tn(s.Y)} + ${tn(p.TR)} - ${tn(p.T)}) = ${tn(s.C)}` },
        { for: ['I'], t: 'Egyensúlyi beruházás', why: 'A beruházási függvénybe beírjuk az egyensúlyi kamatlábat.',
          tex: R`I = I_0 - a\,r = ${tn(p.I0)} - ${tn(p.a)} \cdot ${tn(s.r)} = ${tn(s.I)}` },
        { for: [], t: 'Ellenőrzés', why: 'Az árupiacon a kibocsátás megegyezik a kereslettel. Ha kijön az egyensúlyi jövedelem, jól számoltunk.',
          tex: R`C + I + G = ${tn(s.C)} + ${tn(s.I)} + ${tn(p.G)} = ${tn(s.C + s.I + p.G)} = Y` }
      );
    }
    return {
      text: g
        ? `(A 31. dián a feladat árupiaci adatai nem látszanak, csak az IS-görbe kész egyenlete, ezért itt azt adottnak vesszük.)\n\nAz IS-görbe egyenlete: Y = ${isStr(p.isA, p.isB)}.\n\n${money}\n\nHatározza meg az egyensúlyi jövedelem és az egyensúlyi kamatláb értékét!`
        : `${goodsText(p)}\n\n${money}\n\nHatározza meg az egyensúlyi jövedelem, az egyensúlyi kamatláb, az egyensúlyi fogyasztás és az egyensúlyi beruházás értékét! (Az egyensúlyi kamatlábat %-os formában adja meg.)`,
      fields,
      hints: [
        g ? 'Kezdd a reálpénzkínálattal: nominális pénzkínálat osztva az árszínvonallal.' : 'Az IS-görbéhez gyűjtsd össze a szögletes zárójelbe az autonóm tételeket: C₀ − ĉ·T + ĉ·TR + I₀ + G, aztán szorozd meg a multiplikátorral, 1/(1 − ĉ)-vel. A kamatos tagot (a·r) is.',
        'LM-görbe: r = (1/h)·[k·Y + L₀ − M/P]. Előbb számold ki a reálpénzkínálatot (M/P), a százalékot pedig írd tizedes törtként.',
        'Az egyensúlyhoz írd be az LM-ből kapott r-t az IS egyenletébe. Így egy egyismeretlenes egyenletet kapsz Y-ra.'
      ],
      steps,
      chart: g ? null : { id: 'islm', state: { C0: p.C0, c: p.c, T: p.T, TR: p.TR, G: p.G, I0: p.I0, a: p.a, L0: p.L0, h: p.h, k: p.k, MS: p.MS, P: p.P }, fixed: true }
    };
  }
},

/* ════════════ Makrokereslet ════════════ */
{
  id: 'ad', topic: 'islm', title: 'Makrokeresleti függvény', src: '35. dia', basis: 'P',
  originals: [{ label: 'Eredeti feladat (35. dia)', p: { C0: 250, c: 0.8, T: 250, TR: 200, G: 300, I0: 320, a: 10, L0: 600, h: 10, k: 0.8, MS: 6000, orig: true } }],
  gen(r) {
    for (let i = 0; i < 40000; i++) {
      const p = { C0: r.step(100, 400, 10), c: r.pick([0.5, 0.6, 0.75, 0.8]), T: r.step(100, 400, 20), TR: r.step(100, 300, 20), G: r.step(200, 600, 10), I0: r.step(200, 600, 10),
        a: r.pick([5, 10, 20, 25, 40, 50]), L0: r.step(200, 1200, 50), h: r.pick([5, 10, 20, 25, 40, 50]), k: r.pick([0.2, 0.25, 0.4, 0.5, 0.8]), MS: r.step(1000, 9000, 500) };
      const s = solveAD(p);
      if (isInt(s.mA) && isInt(s.ma) && isInt(s.alpha) && s.alpha > 0 && isInt(s.beta) && decOk(s.kh, 4) && decOk(s.l0h, 2) && decOk(s.msh, 2)) return p;
    }
    return this.originals[0].p;
  },
  build(p) {
    const s = solveAD(p);
    const money = `az autonóm pénzkereslet ${num(p.L0)}, a vagyontartási célú pénzkereslet kamatérzékenysége ${num(p.h)}. Tranzakciós pénzkereslet a jövedelem függvényében ${num(p.k * 100)}%. A jegybank nominális pénzkínálata ${num(p.MS)}.`;
    return {
      text: p.orig
        ? `(Az előző, 34. diás IS–LM példa adatai:) ${goodsText(p)} A pénzpiacon a vagyontartási célú pénzkereslet kamatérzékenysége ${num(p.h)}, a tranzakciós pénzkereslet a jövedelem függvényében ${num(p.k * 100)}%, a jegybank nominális pénzkínálata ${num(p.MS)}.\n\nLegyen az előző példában az autonóm pénzkereslet ${num(p.L0)} egység. Adja meg ebben az esetben a Makrokeresleti függvényt! (Az árszínvonal most nem adott, P-vel jelöljük.)`
        : `${goodsText(p)}\n\nA pénzpiacon: ${money} Az árszínvonal nem adott, P-vel jelöljük.\n\nAdja meg a Makrokeresleti függvényt!`,
      fields: [
        nf('al', 'A makrokeresleti függvény Y = α + β/P alakú. Mekkora az α (a konstans tag)?', s.alpha),
        nf('be', 'Mekkora a β (az 1/P együtthatója)?', s.beta)
      ],
      hints: [
        'Ugyanúgy indulj, mint az IS–LM feladatnál: írd fel az IS-görbét (Y = … − …r).',
        'Az LM-görbében most ne számold ki a reálpénzkínálatot, hanem hagyd benne a P-t: r = (1/h)·[k·Y + L₀ − M/P].',
        'Írd be az LM-ből kapott r-t az IS-be, és rendezd Y-ra. Az Y-os tagokat vidd egy oldalra, aztán ossz le az együtthatóval. A végén Y = szám + szám/P marad.'
      ],
      steps: [
        { for: [], t: 'IS-görbe', why: 'Az árupiaci egyensúly ugyanaz, mint az IS–LM feladatban: a szögletes zárójelbe az autonóm tételek kerülnek, és megszorozzuk a multiplikátorral.',
          tex: R`Y = \frac{1}{1-${tn(p.c)}}\left[${tn(p.C0)} - ${tn(p.c)} \cdot ${tn(p.T)} + ${tn(p.c)} \cdot ${tn(p.TR)} + ${tn(p.I0)} - ${tn(p.a)}\,r + ${tn(p.G)}\right] = ${tn(s.mA)} - ${tn(s.ma)}\,r` },
        { for: [], t: 'LM-görbe, P-vel', why: 'Az árszínvonalat most betűként hagyjuk, mert azt keressük, hogyan függ tőle a jövedelem.',
          tex: R`r = \frac{1}{${tn(p.h)}}\left[${tn(p.k)}\,Y + ${tn(p.L0)} - \frac{${tn(p.MS)}}{P}\right] = ${tn(s.kh)}\,Y + ${tn(s.l0h)} - \frac{${tn(s.msh)}}{P}` },
        { for: [], t: 'Behelyettesítés', why: 'Az LM-ből kapott r-t beírjuk az IS-be, és felbontjuk a zárójelet. Vigyázz az előjelekre: a mínusz szor mínusz pluszt ad.',
          tex: R`Y = ${tn(s.mA)} - ${tn(s.ma)}\left(${tn(s.kh)}\,Y + ${tn(s.l0h)} - \frac{${tn(s.msh)}}{P}\right) = ${tn(s.mA)} - ${tn(clean(s.ma * s.kh))}\,Y - ${tn(clean(s.ma * s.l0h))} + \frac{${tn(clean(s.ma * s.msh))}}{P}` },
        { for: ['al', 'be'], t: 'Rendezés Y-ra', why: 'Az Y-os tagot átvisszük a bal oldalra, összevonunk, aztán mindkét oldalt elosztjuk Y együtthatójával.',
          tex: R`${tn(s.den)}\,Y = ${tn(clean(s.mA - s.ma * s.l0h))} + \frac{${tn(clean(s.ma * s.msh))}}{P} \;\Rightarrow\; Y = ${tn(s.alpha)} + \frac{${tn(s.beta)}}{P}` }
      ]
    };
  }
},

/* ════════════ Költségvetési egyenleg (új típus) ════════════ */
{
  id: 'koltsegvetes', topic: 'islm', title: 'Költségvetési egyenleg', src: '3. dia (csak témaként)', basis: 'U',
  note: 'Ehhez a típushoz a PDF nem ad mintafeladatot, csak a 3. dia sorolja fel vizsgatémaként. A feladat saját összeállítás a 19. és 49. dia fogalmai alapján (az állam megtakarítása: adó − transzfer − kormányzati vásárlás; autonóm és jövedelemtől függő adó), ezért a vizsgán más formában is jöhet.',
  originals: [],
  gen(r) {
    for (let i = 0; i < 500; i++) {
      const t = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4]), T0 = r.step(0, 400, 50), Y = r.step(2000, 9000, 500), TR = r.step(100, 800, 50), G = r.step(300, 2500, 50);
      const T = T0 + t * Y, Ys = (TR + G - T0) / t;
      if (!isInt(T) || !isInt(Ys) || Ys <= 0 || Math.abs(T - TR - G) > 0.35 * T) continue;
      return { T0, t, Y, TR, G };
    }
    return { T0: 200, t: 0.2, Y: 5000, TR: 400, G: 900 };
  },
  build(p) {
    const T = clean(p.T0 + p.t * p.Y), B = clean(T - p.TR - p.G), Ys = clean((p.TR + p.G - p.T0) / p.t);
    const kind = B > 0 ? 'szufficit (többlet)' : B < 0 ? 'deficit (hiány)' : 'egyensúly';
    const o = ['szufficit (többlet)', 'deficit (hiány)', 'egyensúly'];
    return {
      text: `Egy gazdaságban az állam autonóm (jövedelemtől független) adóbevétele ${num(p.T0)} egység, a jövedelemtől függő adó kulcsa ${num(p.t * 100)}%. A jövedelem (kibocsátás) ${num(p.Y)} egység. Az állam ${num(p.TR)} egység transzfert fizet, és ${num(p.G)} egységet költ kormányzati vásárlásokra.

Ha az egyenleg negatív, a mínuszjelet ne felejtse el!`,
      fields: [
        nf('T', 'Az állam összes adóbevétele:', T),
        nf('B', 'A költségvetés egyenlege (az állam megtakarítása):', B),
        cf('kind', 'A költségvetés helyzete:', kind, o, '', o),
        nf('Ys', 'Mekkora jövedelem mellett lenne éppen egyensúlyban a költségvetés (változatlan kiadások mellett)? Y =', Ys)
      ],
      hints: [
        'Az adóbevétel két részből áll: az autonóm adóból és a jövedelem adókulccsal szorzott részéből.',
        'Egyenleg = bevétel − kiadás. Az állam bevétele az adó, kiadása a transzfer és a kormányzati vásárlás.',
        'Az egyensúlyhoz az egyenleget nullával kell egyenlővé tenni: T₀ + t·Y − TR − G = 0, és ezt Y-ra rendezni.'
      ],
      steps: [
        { for: ['T'], t: 'Adóbevétel', why: 'Az autonóm adóhoz hozzáadjuk a jövedelemtől függő részt. A kulcsot tizedes törtként írjuk.',
          tex: R`T = T_0 + t \cdot Y = ${tn(p.T0)} + ${tn(p.t)} \cdot ${tn(p.Y)} = ${tn(T)}` },
        { for: ['B', 'kind'], t: 'Költségvetési egyenleg', why: `A bevételből (adó) kivonjuk a kiadásokat (transzfer és kormányzati vásárlás). Az eredmény ${B > 0 ? 'pozitív, tehát többlet (szufficit) van' : B < 0 ? 'negatív, tehát hiány (deficit) van' : 'nulla, a költségvetés egyensúlyban van'}.`,
          tex: R`S_á = T - TR - G = ${tn(T)} - ${tn(p.TR)} - ${tn(p.G)} = ${tn(B)}` },
        { for: ['Ys'], t: 'Egyensúlyi költségvetéshez tartozó jövedelem', why: 'Azt keressük, mekkora jövedelemnél fedezi az adó pontosan a kiadásokat. Az egyenleget nullává tesszük, és Y-ra rendezünk.',
          tex: R`${tn(p.T0)} + ${tn(p.t)}\,Y - ${tn(p.TR)} - ${tn(p.G)} = 0 \;\Rightarrow\; Y = \frac{${tn(p.TR)} + ${tn(p.G)} - ${tn(p.T0)}}{${tn(p.t)}} = ${tn(Ys)}` }
      ]
    };
  }
},

/* ════════════ Államadósság (új típus) ════════════ */
{
  id: 'allamadossag', topic: 'islm', title: 'Államadósság', src: '3. dia (csak témaként)', basis: 'U',
  note: 'Ehhez a típushoz a PDF nem ad mintafeladatot, csak a 3. dia sorolja fel vizsgatémaként. A feladat saját összeállítás (a 37. dia szerint az adósság állomány, a deficit pedig az adott időszak hiánya), ezért a vizsgán más formában és más jelölésekkel is jöhet.',
  originals: [],
  gen(r) {
    for (let i = 0; i < 500; i++) {
      const D0 = r.step(4000, 30000, 1000), i_ = r.pick([2, 3, 4, 5, 6, 8, 10]), T = r.step(2000, 9000, 100), E = T + r.step(-600, 900, 100), Y = r.step(10000, 50000, 5000);
      const D1 = D0 + D0 * i_ / 100 + E - T;
      if (E <= 0 || D1 <= 0 || D1 / Y > 1.5 || D1 / Y < 0.2) continue;
      return { D0, i: i_, T, E, Y };
    }
    return { D0: 12000, i: 5, T: 4500, E: 4300, Y: 20000 };
  },
  build(p) {
    const K = clean(p.D0 * p.i / 100), B = clean(p.T - p.E - K), D1 = clean(p.D0 - B), rate = D1 / p.Y * 100;
    return {
      text: `Egy ország államadóssága az év elején ${num(p.D0)} egység. Az adósság után fizetendő kamatláb ${num(p.i)}%. Az állam ebben az évben ${num(p.T)} egység adóbevételt szed be. Kamatok nélküli (elsődleges) kiadásai, vagyis a kormányzati vásárlások és a transzferek együtt ${num(p.E)} egységet tesznek ki. Az ország éves GDP-je ${num(p.Y)} egység.

Ha az egyenleg negatív (hiány), a mínuszjelet ne felejtse el! Az adósságrátát egy tizedesjegyre kerekítse!`,
      fields: [
        nf('K', 'Az éves kamatkiadás:', K),
        nf('B', 'A költségvetés egyenlege (kamatkiadással együtt):', B),
        nf('D1', 'Az államadósság állománya az év végén:', D1),
        nf('rate', 'Az év végi adósságráta (államadósság a GDP százalékában):', rate, { dec: 1, unit: '%' })
      ],
      hints: [
        'A kamatot az év eleji adósság után kell fizetni: adósság · kamatláb.',
        'Egyenleg = bevétel − összes kiadás. A kiadások közé a kamat is beletartozik.',
        'A hiány növeli az adósságot, a többlet csökkenti: év végi adósság = év eleji adósság − egyenleg. Az adósságráta: adósság / GDP · 100.'
      ],
      steps: [
        { for: ['K'], t: 'Kamatkiadás', why: 'A felhalmozott adósság után kamatot kell fizetni, mint egy banki hitelnél. A kamatlábat tizedes törtként írjuk.',
          tex: R`${tn(p.D0)} \cdot ${tn(p.i / 100)} = ${tn(K)}` },
        { for: ['B'], t: 'Költségvetési egyenleg', why: `A bevételből kivonjuk az elsődleges kiadásokat és a kamatot is. Az eredmény ${B < 0 ? 'negatív: ez deficit (hiány)' : B > 0 ? 'pozitív: ez szufficit (többlet)' : 'nulla'}.`,
          tex: R`${tn(p.T)} - ${tn(p.E)} - ${tn(K)} = ${tn(B)}` },
        { for: ['D1'], t: 'Év végi államadósság', why: 'Az adósság állomány (stock), a hiány folyamat (flow). Az éves hiány hozzáadódik a meglévő adóssághoz, a többlet csökkenti.',
          tex: R`${tn(p.D0)} - (${tn(B)}) = ${tn(D1)}` },
        { for: ['rate'], t: 'Adósságráta', why: 'Az adósságot a GDP-hez viszonyítjuk, így összehasonlítható más országokkal. Egy tizedesre kerekítünk.',
          tex: R`\frac{${tn(D1)}}{${tn(p.Y)}} \cdot 100 ${decOk(rate, 1) ? '=' : R`\approx`} ${tn(rate, 1)}\%` }
      ]
    };
  }
}
);

function suffixNal(n) {
  // -nal / -nel rag a számhoz (60-nal, 50-nel, 100-zal helyett egyszerűsítve)
  const last = Math.abs(n) % 10, tens = Math.abs(n) % 100;
  if (n % 1000 === 0) return 'rel';
  if (tens === 0) return 'zal';
  if (last === 0) return ({ 10: 'zel', 20: 'szal', 30: 'cal', 40: 'nel', 50: 'nel', 60: 'nal', 70: 'nel', 80: 'nal', 90: 'nel' })[tens] || 'nal';
  return ({ 1: 'gyel', 2: 'vel', 3: 'mal', 4: 'gyel', 5: 'tel', 6: 'tal', 7: 'tel', 8: 'cal', 9: 'cel' })[last];
}

const CALC_BY_ID = Object.fromEntries(CALC.map(c => [c.id, c]));
function calcInstance(typeId, params) {
  const type = CALC_BY_ID[typeId];
  const task = type.build(params);
  task.type = type; task.params = params;
  return task;
}
function calcNew(typeId, seed) {
  const type = CALC_BY_ID[typeId];
  return calcInstance(typeId, type.gen(makeRng(seed)));
}
