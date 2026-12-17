/* Igazi vizsga – a két mintavizsga (Impera) feladatai eredeti sorrendben és szöveggel.
   A feladatok formátuma megegyezik a többi kérdésével:
   - elméleti kérdés: mint a data-theory-*.js-ben (kind: single | multi | tf | classify), plusz
       pts  = a feladat pontszáma,
       x    = részletes magyarázat (a négy megszokott blokk előtt jelenik meg),
       fig  = opcionális ábra vagy táblázat (nyers HTML/SVG),
       stem = a több részkérdéshez közös bevezető szöveg, no = sorszám, ha a feladat részkérdés (pl. '5b'),
       title = rövid cím a listákhoz;
   - számolós feladat: realCalc({...}) – ugyanaz a szerkezet, amit a calc.js build() ad vissza
       (text, table, fields, hints, steps), fix számokkal.
   basis: 'H' = a mintavizsga megmutatja a helyes választ, 'K' = saját megoldás a tananyag alapján,
          'M' = ⚠ nem hivatalos megoldás (bizonytalan). */
'use strict';

function realCalc(o) {
  return {
    id: o.id, pts: o.pts, kind: 'calc', topic: o.topic, origLabel: 'Eredeti vizsgafeladat',
    type: { id: o.id, topic: o.topic, title: o.title, src: '', basis: o.basis || 'K', note: o.note || '' },
    title: o.short || '', no: o.no, text: o.text, table: o.table || '', grid: o.grid || null, fields: o.fields, hints: o.hints || [], steps: o.steps || []
  };
}

const REAL_EXAMS = [
  { n: 1, id: 'iv1', title: '1. igazi vizsga', minutes: null, tasks: [
/* ───────────── 1. ───────────── */
{
  id: 'iv1-01', pts: 1, topic: 'penz', kind: 'single',
  q: 'Válassza ki a megadott lehetőségek közül a kihagyott helyre illő lehetőséget! A kereslettúlsúlyos vagy túlfűtött gazdaság esetén … jobbra felfelé tolódik.',
  opts: ['a kínálati görbe', 'a keresleti és a kínálati görbe', 'a keresleti görbe'],
  ans: 2,
  ow: [
    'Nem jó: a kínálati görbe a költségsokknál mozdul, és akkor balra felfelé tolódik (lásd a 6. feladatot).',
    'Nem jó: túlfűtöttségnél csak a kereslet nő meg. A kínálat a helyén marad, éppen ezért mennek fel az árak.',
    'Jó: kereslettúlsúlynál többet akarnak venni minden árszinten, ezért az összkeresleti görbe tolódik jobbra felfelé.'
  ],
  x: 'Túlfűtött a gazdaság, ha a háztartások, a cégek és az állam együtt többet akarnak vásárolni, mint amennyit a gazdaság meg tud termelni. Ilyenkor az **összkereslet** nő: minden árszinten több terméket keresnek, ezért a **keresleti görbe jobbra felfelé tolódik**.\n\nA kínálati görbe közben a helyén marad. Az új metszéspont magasabb árszínvonalnál van, vagyis az árak emelkednek. Ezt hívjuk **keresleti (keresletoldali) inflációnak**.',
  a: 'Koncertjegy: ha hirtelen kétszer annyian akarnak jegyet, mint ahány hely van, a jegy ára felmegy. Nem a terem lett kisebb (az a kínálat), hanem a vevők lettek többen (ez a kereslet).',
  b: 'Ebből látszik, mi okozza az inflációt, és mit lehet tenni ellene. Keresleti inflációnál a keresletet kell hűteni, például kamatemeléssel.',
  c: 'Kereslettúlsúlyos, túlfűtött gazdaság → az összkeresleti görbe tolódik jobbra felfelé → nő az árszínvonal (keresleti infláció).',
  d: 'Tipikus hiba összekeverni a költségsokkal: ott a **kínálat** tolódik **balra felfelé**. A „keresleti és kínálati görbe” válasz csábító, de itt csak az egyik görbe mozdul.'
},
/* ───────────── 2. ───────────── */
{
  id: 'iv1-02', pts: 1, topic: 'penz', kind: 'single',
  q: 'Válassza ki a megadott lehetőségek közül a megfelelő mondatbefejezést! Az M1 pénz…',
  opts: ['a készpénz és a látra szóló betét összege.', 'készpénz és a jegybanki betét összege.', 'a monetáris bázis.'],
  ans: 0,
  ow: [
    'Jó: az M1 az a pénz, amivel azonnal fizetni lehet: a készpénz és a folyószámlán lévő (látra szóló) betét.',
    'Nem jó: a készpénz és a bankok jegybanknál tartott betéte (tartaléka) együtt a monetáris bázis (M0), nem az M1.',
    'Nem jó: a monetáris bázis az M0, vagyis a jegybankpénz. Az M1 ennél tágabb, a kereskedelmi bankok számlapénzét is tartalmazza.'
  ],
  x: 'A pénzmennyiséget „rétegekben” mérjük, a legkönnyebben elkölthető pénztől a nehezebben elkölthető felé:\n\n- **M0 (monetáris bázis)**: a jegybankpénz, vagyis a készpénz és a bankok jegybanki tartalékai.\n- **M1**: készpénz + **látra szóló betétek** (folyószámla). Ezzel azonnal lehet fizetni.\n- **M2**: M1 + lekötött betétek.\n- **M3**: M2 + a pénzhez közeli értékpapírok (például takaréklevelek).\n\nA kérdés az M1-et kéri, tehát a készpénz és a látra szóló betét összege a jó válasz.',
  a: 'M1 = ami a zsebedben van és ami a bankkártyádon van. Mindkettővel most rögtön tudsz fizetni a boltban.',
  b: 'A jegybank ezekkel a mutatókkal méri, mennyi pénz van a gazdaságban. Ha túl gyorsan nő, infláció lehet belőle.',
  c: 'M1 = készpénz + látra szóló betétek. M2 = M1 + lekötött betétek. M3 = M2 + értékpapírok, takaréklevelek. A monetáris bázis (M0) a jegybankpénz.',
  d: 'Tipikus hiba a „jegybanki betét” és a „látra szóló betét” összekeverése. A jegybanki betét a bankok pénze a jegybanknál, a látra szóló betét a te pénzed a bankodnál.'
},
/* ───────────── 3. ───────────── */
{
  id: 'iv1-03', pts: 1, topic: 'tlh', kind: 'single',
  q: 'Válassza ki a megadott lehetőségek közül a megfelelő mondatbefejezést! Semleges a technikai haladás, ha:',
  opts: ['a növekvő tőke közömbös a munka mennyiségének alakulására.', 'lassan nő a munka aránya a tőkével szemben.', 'a munka – tőke aránya nem változik'],
  ans: 2,
  ow: [
    'Nem jó: ez csak úgy hangzik, mintha a „semleges” szót magyarázná. A semlegesség a két tényező ARÁNYÁRA vonatkozik, nem arra, hogy az egyik közömbös a másikra.',
    'Nem jó: ha a munka aránya nő a tőkéhez képest, az tőketakarékos (munkaigényes) technikai haladás, nem semleges.',
    'Jó: semleges a technikai haladás, ha a tőkét és a munkát ugyanolyan mértékben teszi hatékonyabbá, ezért a kettő aránya változatlan marad.'
  ],
  x: 'A technikai haladást aszerint csoportosítjuk, hogyan változtatja meg a két termelési tényező, a **tőke és a munka arányát**:\n\n- **Semleges**: mindkettőt ugyanúgy teszi hatékonyabbá, ezért a munka–tőke arány **nem változik**.\n- **Munkatakarékos**: a tőke aránya nő a munkához képest (gép váltja ki az embert).\n- **Tőketakarékos**: a munka aránya nő a tőkéhez képest.\n\nA kérdés a semlegeset kéri, tehát az arány változatlansága a jó válasz.',
  a: 'Egy pékségben eddig 2 kemence és 4 pék dolgozott. Ha az új technológiával ugyanúgy 2 kemence és 4 pék kell, csak több kenyér lesz belőle, az semleges haladás. Ha 2 kemencéhez már csak 2 pék kell, az munkatakarékos.',
  b: 'Ettől függ, hogy a fejlődés elvesz-e munkahelyeket, vagy mindenkinek egyformán hoz többet.',
  c: 'Semleges technikai haladás: a munka és a tőke aránya változatlan. Munkatakarékos: a tőke aránya nő. Tőketakarékos: a munka aránya nő.',
  d: 'Tipikus hiba a „semleges” szóból a „közömbös” válaszra ugrani. A vizsgán az ARÁNY szót keresd.'
},
/* ───────────── 4. ───────────── */
{
  id: 'iv1-04', pts: 1, topic: 'is', kind: 'single',
  q: 'Válassza ki a megadott lehetőségek közül a megfelelő mondatbefejezést! Ha a várakozások optimisták, …',
  opts: ['akkor célszerű elhalasztani a beruházást.', 'akkor legtöbb vállalt beruházás mellett dönt.', 'akkor dekonjunktúra várható.'],
  ans: 1,
  ow: [
    'Nem jó: elhalasztani akkor érdemes, ha a kilátások rosszak (pesszimista várakozások).',
    'Jó: ha a cégek jó üzletmenetre és növekvő keresletre számítanak, megéri bővíteni, ezért beruháznak. (A vizsgában elírás van: „vállalt” helyett „vállalat” értendő.)',
    'Nem jó: a dekonjunktúra visszaesést jelent. Optimista várakozásoknál éppen fellendülés (konjunktúra) várható.'
  ],
  x: 'A beruházás a jövőnek szól: a cég ma költ gépre, épületre, hogy holnap többet tudjon eladni. Ezért a döntés azon múlik, mit **vár** a jövőtől.\n\n- **Optimista várakozások**: nőni fog a kereslet és a profit → **a legtöbb vállalat beruház**.\n- **Pesszimista várakozások**: bizonytalan a jövő → a cégek elhalasztják a beruházást, ami visszaeséshez (dekonjunktúrához) vezethet.\n\nA beruházást tehát nemcsak a kamatláb, hanem a várakozások is mozgatják.',
  a: 'Ha a fagyizós úgy látja, hogy forró nyár jön és sok turista lesz, vesz még egy fagyigépet. Ha esős nyarat jósolnak, inkább vár vele.',
  b: 'A beruházás a kereslet legingadozóbb része, és a hangulat erősen mozgatja. Ezért tudnak a várakozások fellendülést vagy válságot okozni.',
  c: 'Optimista várakozások → nő a beruházási hajlandóság → fellendülés. Pesszimista várakozások → a beruházások elhalasztása → dekonjunktúra.',
  d: 'Tipikus hiba az elírás miatt elbizonytalanodni („vállalt beruházás”). A másik két válasz a pesszimista esetet írja le, tehát kizárásos alapon is ez marad.'
},
/* ───────────── 5. ───────────── */
{
  id: 'iv1-05', pts: 1, topic: 'islm', kind: 'single',
  q: 'Válassza ki a megadott lehetőségek közül a kihagyott helyre illő lehetőséget! Ha a bérek, a nyugdíjak, a szociális juttatások nőnek, az adók csökkennek az összkereslet … tolódik.',
  opts: ['először balra le, majd jobbra felfelé', 'jobbra felfelé', 'balra lefele'],
  ans: 1,
  ow: [
    'Nem jó: nincs olyan hatás, ami előbb csökkentené a keresletet. A több jövedelem azonnal több vásárlást jelent.',
    'Jó: mindegyik felsorolt változás több elkölthető pénzt hagy az embereknél, ezért nő az összkereslet, a görbe jobbra felfelé tolódik.',
    'Nem jó: balra lefelé akkor tolódna, ha a jövedelmek csökkennének vagy az adók nőnének (megszorítás).'
  ],
  x: 'Nézzük végig, mi történik az emberek pénztárcájával:\n\n- nő a **bér** → több a jövedelem,\n- nő a **nyugdíj és a szociális juttatás** (ezek transzferek) → több a jövedelem,\n- csökken az **adó** → több marad a jövedelemből.\n\nMind a négy ugyanabba az irányba hat: nő a **rendelkezésre álló jövedelem**, ebből nő a fogyasztás, vagyis minden árszinten többet akarnak venni. Az **összkeresleti görbe jobbra felfelé tolódik**. Ez élénkítő (expanzív) hatás.',
  a: 'Ha több zsebpénzt kapsz és kevesebbet kell belőle leadnod, többet fogsz költeni. Egy egész országban ugyanez történik, csak nagyban.',
  b: 'Így élénkíti az állam a gazdaságot: transzferek emelésével és adócsökkentéssel növeli a keresletet. A túlzásba vitt élénkítés viszont inflációt okoz (lásd az 1. feladatot).',
  c: 'Jövedelmek, transzferek nőnek, adók csökkennek → nő a rendelkezésre álló jövedelem → nő a fogyasztás → az összkereslet jobbra felfelé tolódik.',
  d: 'Tipikus hiba az adócsökkentést keresletcsökkentésnek olvasni a „csökken” szó miatt. Az adó csökkenése a keresletet NÖVELI.'
},
/* ───────────── 6. ───────────── */
{
  id: 'iv1-06', pts: 1, topic: 'penz', kind: 'single',
  q: 'Válassza ki a megadott lehetőségek közül a kihagyott helyre illő lehetőséget! A költség- vagy kínálatsokkos gazdaság esetén az összkínálat … tolódik.',
  opts: ['jobbra lefelé', 'balra lefelé', 'balra felfelé'],
  ans: 2,
  ow: [
    'Nem jó: jobbra lefelé akkor tolódna, ha a termelés olcsóbb lenne (például olcsóbb energia). A sokk éppen drágulást jelent.',
    'Nem jó: a kínálati görbe emelkedő, ezért balra tolódva feljebb kerül, nem lejjebb. Ilyen irány a kínálatnál nincs.',
    'Jó: a drágább termelés miatt a cégek ugyanazt csak magasabb áron adják, vagy kevesebbet termelnek. A kínálati görbe balra felfelé tolódik.'
  ],
  x: 'Költségsokk az, amikor hirtelen megdrágul a termelés: például emelkedik az olaj, a gáz vagy a nyersanyagok ára.\n\nA cégek ilyenkor ugyanazt a mennyiséget csak **magasabb áron** hajlandók eladni, vagy ugyanazon az áron **kevesebbet** termelnek. Mindkettő ugyanazt jelenti: az **összkínálati görbe balra felfelé tolódik**.\n\nAz eredmény a legrosszabb párosítás: **nő az árszínvonal és csökken a kibocsátás** egyszerre. Ez a költséginfláció, tartós formájában stagfláció.',
  a: 'Ha a péknek kétszer annyiba kerül a liszt és a gáz, drágábban adja a kenyeret, és kevesebbet süt.',
  b: 'A költségsokk ellen nehéz védekezni: ha a jegybank az infláció miatt hűti a gazdaságot, a termelés még tovább esik.',
  c: 'Költség- vagy kínálati sokk → az összkínálat balra felfelé tolódik → az árszínvonal nő, a kibocsátás csökken (költséginfláció, stagfláció).',
  d: 'Tipikus hiba összekeverni az 1. feladattal. Keresleti sokk: a KERESLET megy JOBBRA felfelé. Kínálati sokk: a KÍNÁLAT megy BALRA felfelé. Az árak mindkétszer nőnek, de a termelés csak az elsőnél.'
},
/* ───────────── 7. ───────────── */
{
  id: 'iv1-07', pts: 1, topic: 'is', kind: 'single',
  q: 'Válassza ki a megadott lehetőségek közül a megfelelő mondatbefejezést! A bruttó beruházás…',
  opts: ['a bővítő beruházás.', 'a bővítő és a nettó beruházás.', 'a bővítő és a pótló beruházás.'],
  ans: 2,
  ow: [
    'Nem jó: a bővítő beruházás csak az egyik fele, ez a nettó beruházás. Hiányzik belőle a pótlás.',
    'Nem jó: a bővítő és a nettó beruházás ugyanazt jelenti, tehát ez kétszer mondja ugyanazt, a pótlás pedig kimarad.',
    'Jó: bruttó beruházás = bővítő (nettó) beruházás + pótló beruházás (az elhasznált eszközök pótlása, vagyis az amortizáció).'
  ],
  x: 'A beruházásnak két része van:\n\n- **Pótló beruházás**: az elhasználódott gépek, épületek pótlása. Ettől nem lesz több tőke, csak nem lesz kevesebb. Nagysága az **amortizáció**.\n- **Bővítő beruházás** = **nettó beruházás**: ettől tényleg nő a tőkeállomány.\n\nA kettő együtt a **bruttó beruházás**:\n\n$$\\text{bruttó beruházás} = \\text{nettó (bővítő)} + \\text{pótló (amortizáció)}$$',
  a: 'Egy taxis cégnek 10 autója van. Idén vesz 3 újat: 2 a tönkrement autók helyére megy (pótló), 1 pedig pluszban (bővítő). A bruttó beruházás 3 autó, a nettó csak 1.',
  b: 'Ugyanez a különbség a bruttó és a nettó mutatók között is: GDP − amortizáció = NDP.',
  c: 'Bruttó beruházás = nettó (bővítő) beruházás + pótló beruházás (amortizáció).',
  d: 'Tipikus hiba a „bővítő és a nettó” választ bejelölni, mert két külön dolognak hangzik. A bővítő és a nettó ugyanaz.'
},
/* ───────────── 8. ───────────── */
{
  id: 'iv1-08', pts: 1, topic: 'allam', kind: 'single',
  q: 'Válassza ki a megadott lehetőségek közül a megfelelő mondatbefejezést! Ha a G + TR > T, akkor…',
  opts: ['deficites a költségvetés, negatív az állami megtakarítás.', 'deficites a költségvetés, pozitív az állami megtakarítás.', 'szufficites a költségvetés.'],
  ans: 0,
  ow: [
    'Jó: az állam többet költ (G + TR), mint amennyi adót beszed (T). Ez hiány (deficit), az állami megtakarítás pedig negatív.',
    'Nem jó: a deficit és a pozitív megtakarítás kizárja egymást. Aki többet költ, mint amennyit keres, az nem takarít meg.',
    'Nem jó: szufficit (többlet) akkor lenne, ha a bevétel lenne nagyobb: T > G + TR.'
  ],
  x: 'A betűk jelentése: **G** = az állam áruvásárlása (kormányzati kiadás), **TR** = transzferek (nyugdíj, segély), **T** = adók.\n\nAz állam kiadása G + TR, a bevétele T. Az **állami megtakarítás**:\n\n$$S_G = T - G - TR$$\n\nHa G + TR > T, akkor $S_G < 0$: a megtakarítás **negatív**, a költségvetés **deficites** (hiányos). A hiányt az állam hitelből fedezi, ebből lesz az államadósság.',
  a: 'Ha havonta 300 ezret keresel és 350 ezret költesz, 50 ezer a hiányod. A megtakarításod −50 ezer, amit kölcsönből kell pótolnod.',
  b: 'A deficit évről évre halmozódik: ebből lesz az államadósság. A deficit flow (egy évre szól), az adósság stock (egy adott napon mérjük).',
  c: 'G + TR > T → deficit, $S_G = T - G - TR < 0$. G + TR < T → szufficit, pozitív állami megtakarítás. G + TR = T → egyensúlyi költségvetés.',
  d: 'Tipikus hiba a relációs jel irányát rosszul olvasni, vagy a deficit és a szufficit szót felcserélni. Deficit = hiány, szufficit = többlet.'
},
/* ───────────── 9. ───────────── */
{
  id: 'iv1-09', pts: 1, topic: 'is', kind: 'single',
  q: 'Válassza ki a megadott lehetőségek közül a megfelelő mondatbefejezést! Beruházni nem érdemes…',
  opts: ['ha a beruházás hozadéka minden más befektetésnél többet ígér.', 'ha a vállalat adott ágazatában kedvezőek a kilátások.', 'ha a banki betétek kamatösszege nagyobb, mint a beruházás várható profithozadéka.'],
  ans: 2,
  ow: [
    'Nem jó: ha a beruházás hozza a legtöbbet, akkor éppen megéri beruházni.',
    'Nem jó: a kedvező kilátások a beruházás mellett szólnak (lásd a 4. feladatot).',
    'Jó: ha a pénz a bankban kockázat nélkül többet hoz, mint a beruházás, akkor a beruházás rosszabb üzlet.'
  ],
  x: 'A kérdésben ott a **nem** szó: azt keressük, mikor NEM éri meg beruházni.\n\nA cég a pénzét kétfelé teheti: beruház belőle, vagy bankba teszi (kamatért). A banki kamat a beruházás **alternatív költsége**: ennyiről mond le, ha beruház.\n\n- Ha a várható profit **nagyobb**, mint a kamat → megéri beruházni.\n- Ha a banki **kamat nagyobb**, mint a várható profit → **nem érdemes** beruházni.\n\nEzért csökken a beruházás, ha nő a kamatláb. Ezt fejezi ki a beruházási függvény: $I = I_0 - a \\cdot r$.',
  a: 'Van 1 millió forintod. A bank évi 100 ezret fizet rá, a tervezett büféd várhatóan 60 ezret hozna. Jobban jársz, ha bankba teszed.',
  b: 'Ez a kapcsolat a kamatláb és a beruházás között: magas kamat mellett kevés a beruházás. Erre épül az IS-görbe negatív meredeksége.',
  c: 'A beruházás akkor éri meg, ha a várható hozama meghaladja a kamatot. Ha a kamat magasabb, a beruházás elmarad. A kamatláb és a beruházás fordítottan mozog.',
  d: 'Tipikus hiba átsiklani a „nem” szón, és azt jelölni, amikor megéri beruházni. Az első két válasz a beruházás MELLETT szól.'
},
/* ───────────── 10. ───────────── */
{
  id: 'iv1-10', pts: 1, topic: 'penz', kind: 'single',
  q: 'Válassza ki a megadott lehetőségek közül a megfelelő mondatbefejezést! Az M3 pénz…',
  opts: ['az összes jegybanki hitel.', 'az M2 és a takaréklevelek.', 'monetáris bázis + készpénz.'],
  ans: 1,
  ow: [
    'Nem jó: a jegybanki hitel nem pénzmennyiségi mutató, hanem a jegybank egyik eszköze.',
    'Jó: az M3 a legtágabb mutató. Az M2-re épül, és hozzájönnek a pénzhez közeli értékpapírok, például a takaréklevelek.',
    'Nem jó: a monetáris bázis (M0) már tartalmazza a készpénzt, tehát ez kétszer számolná. Ráadásul a legszűkebb körről szól, az M3 pedig a legtágabb.'
  ],
  x: 'A pénzmennyiségi mutatók egymásra épülnek, mint a matrjoska babák:\n\n- **M1** = készpénz + látra szóló betétek (2. feladat),\n- **M2** = M1 + lekötött betétek,\n- **M3** = **M2 + a pénzhez közeli értékpapírok (takaréklevelek)**.\n\nMinél nagyobb a szám, annál tágabb a kör, és annál nehezebben költhető el azonnal a benne lévő pénz. A kérdés az M3-at kéri, tehát az M2 és a takaréklevelek a jó válasz.',
  a: 'M1: a zsebed és a bankkártyád. M2: plusz a lekötött betéted. M3: plusz a takarékleveled. Egyre több benne a pénz, de egyre lassabban tudod elkölteni.',
  b: 'A tágabb mutatók azt mutatják, mennyi pénz válhat rövid időn belül költéssé. Ezt a jegybank az infláció miatt figyeli.',
  c: 'M3 = M2 + értékpapírok, takaréklevelek. M2 = M1 + lekötött betétek. M1 = készpénz + látra szóló betétek.',
  d: 'Tipikus hiba a 2. és a 10. feladat összekeverése: ugyanaz a téma, csak M1, illetve M3 a kérdés. A „monetáris bázis” mindkét feladatban csapda.'
},
/* ───────────── 11. ───────────── */
{
  id: 'iv1-11', pts: 20, topic: 'eszkoztar', kind: 'classify', basis: 'M',
  q: 'Döntse el az alábbi állításokról, hogy igaz vagy hamis!',
  cats: ['Igaz', 'Hamis'],
  warn: 'Három állítás (az 1., az 5. és a 10.) a tankönyved saját megfogalmazására kérdez rá. Ezeknél a megoldás nem hivatalos, a jegyzetedben nézd meg. A feladat pontszáma a képen nem látszott: a 2. vizsga mintájára állításonként 2 ponttal (összesen 20 pont) számolok.',
  items: [
    { t: 'A pro- és kontraciklusok arra épülnek, hogy minden születés valaminek a halála (pl. ha a mag kikel, a mag elhal).', cat: 0, why: '⚠ nem hivatalos megoldás. Ez a tankönyv saját hasonlata a ciklusokra: ami felfelé megy (prociklus), az egyben valami másnak a leépülése (kontraciklus). Szó szerinti idézetnek tűnik, ezért igaznak vettem.' },
    { t: 'Monetáris expanzióról van szó, ha a vállalatok olcsón (csökkenő kamatláb mellett) jutnak pénzhez.', cat: 0, why: 'Monetáris expanzió = a jegybank növeli a pénzmennyiséget, ettől csökken a kamatláb, olcsóbb a hitel. Ennek az ellentéte a monetáris restrikció (szűkítés).' },
    { t: 'Az IS-függvény meredeksége pozitív.', cat: 1, why: 'Az IS-görbe NEGATÍV meredekségű: ha nő a kamatláb, csökken a beruházás, így csökken az egyensúlyi jövedelem. Pozitív meredekségű az LM-görbe.' },
    { t: 'A kutatások során felhasznált kategóriák, törvények mindig egzaktak és igazak.', cat: 1, why: 'A „mindig” szó árulkodó. A közgazdasági modellek egyszerűsítenek, a törvényeik tendenciák, nem természettudományos pontosságú igazságok.' },
    { t: 'Az alternatív közgazdaságtan minden olyan tényezővel is számol, amellyel az uralkodó közgazdaságtan.', cat: 1, why: '⚠ nem hivatalos megoldás. Az alternatív közgazdaságtan lényege, hogy olyan tényezőkkel is számol, amelyekkel az uralkodó NEM (etika, környezet, közösség). Az állítás ezt fordítva mondja, ezért hamisnak vettem.' },
    { t: 'A fogyasztási hányad és a megtakarítási hányad általában megegyezik.', cat: 1, why: 'A két hányad összege 1 (100%), de nem egyformák: a jövedelem nagy részét elfogyasztjuk, a kisebb részét takarítjuk meg. Csak akkor egyeznének, ha mindkettő 50% lenne.' },
    { t: 'A fogyasztás a javak végső felhasználása, szükségletkielégítés, az élet egyik létfontosságú tevékenysége.', cat: 0, why: 'Ez a fogyasztás definíciója: a javak végső felhasználása, amivel a szükségleteinket elégítjük ki.' },
    { t: 'Magas, növekvő jövedelem mellett a fogyasztási hányad csökken.', cat: 0, why: 'A fogyasztási hányad $C/Y = C_0/Y + \\hat{c}$. Ha Y nő, a $C_0/Y$ tag egyre kisebb, tehát a hányad csökken. A gazdagabbak a jövedelmük kisebb részét költik el.' },
    { t: 'Rövid távon a gazdaságban a készletváltozásokból (készletberuházásokból) nem lehet semmi lényegre következtetni.', cat: 1, why: 'Éppen fordítva: a készletek változása fontos jelzés. Ha a raktárak megtelnek, kevés a kereslet, a cégek vissza fogják fogni a termelést. Ha kiürülnek, fellendülés jön.' },
    { t: 'A gazdaság outputja az életvilágnak a jövedelem és a jószágok.', cat: 0, why: '⚠ nem hivatalos megoldás. A tankönyv modelljében a gazdaság az életvilágtól munkát és erőforrást kap (input), cserébe jövedelmet és javakat (jószágokat) ad (output). Ez alapján igaznak vettem.' }
  ],
  x: 'Tíz külön állítás, a pontot állításonként kapod. Minden állítás alatt ott a rövid indoklás. Ami biztos, az a tananyag képleteiből és definícióiból következik:\n\n- **IS-görbe**: negatív meredekségű (magasabb kamat → kevesebb beruházás → kisebb jövedelem).\n- **Monetáris expanzió**: több pénz, alacsonyabb kamat, olcsóbb hitel.\n- **Fogyasztási hányad**: a jövedelem növekedésével csökken, és nem egyenlő a megtakarítási hányaddal (az összegük 1).\n- **Készletváltozás**: rövid távon fontos konjunktúrajelző.\n\nHárom állítás (1., 5., 10.) a tankönyv saját szövegére kérdez rá, ezeknél a megoldás nem hivatalos.',
  a: 'Az igaz–hamis feladatnál egyetlen szó is megfordíthatja az állítást: „mindig”, „semmi”, „általában megegyezik”, „pozitív”. Ezeket a szavakat keresd először.',
  b: 'Ez a feladat egymaga annyi pontot érhet, mint az első tíz együtt, ezért megéri állításonként lassan elolvasni.',
  c: 'A tankönyvi definíciók szó szerinti ismeretét kérik. Ha egy állítás a tankönyv mondata, igaz. Ha egy szót kicseréltek benne (negatív → pozitív, nem → is), hamis.',
  d: 'Tipikus hiba: az IS meredekségét összekeverni az LM-ével, és a túl általános állításokat („mindig”, „semmi lényegre”) igaznak jelölni. Ezek szinte mindig hamisak.'
},
/* ───────────── 12. ───────────── */
realCalc({
  id: 'iv1-12', pts: 10, topic: 'fogyasztas', basis: 'K',
  title: 'Kétszektoros gazdaság: egyensúlyi kibocsátás, fogyasztási és megtakarítási függvény',
  text: 'Egy kétszektoros gazdaságban az autonóm fogyasztás 400 egységnyi, a fogyasztási határhajlandóság 0,6, a beruházás rögzített kamatláb mellett 100 egységnyi.',
  fields: [
    nf('y', 'Számítsa ki az egyensúlyi kibocsátás szintjét! $Y =$', 1250),
    nf('c', 'Számítsa ki a fogyasztást az egyensúlyi kibocsátás szintjén! $C =$', 1150),
    nf('y1', 'Számítsa ki azt a kibocsátási szintet, ahol a fogyasztási hányad 100%! $c = 1$, $Y(c = 1) =$', 1000),
    nf('c0', 'Adja meg a fogyasztási függvényt! (Egy tizedesig számoljon!) $C(Y) = \\square + \\ldots\\, Y$: az első szám', 400),
    nf('c1', '$C(Y) = \\ldots + \\square\\, Y$: az $Y$ szorzója', 0.6, { dec: 1 }),
    nf('s0', 'Adja meg a megtakarítási függvényt! $S(Y) = \\square + \\ldots\\, Y$: az első szám', -400),
    nf('s1', '$S(Y) = \\ldots + \\square\\, Y$: az $Y$ szorzója', 0.4, { dec: 1 })
  ],
  hints: [
    'Kezdd a fogyasztási függvénnyel: $C(Y) = C_0 + \\hat{c} \\cdot Y$. Az autonóm fogyasztás a $C_0$, a határhajlandóság a $\\hat{c}$.',
    'Kétszektoros gazdaságban (háztartás és vállalat, nincs állam) az egyensúly feltétele: $Y = C + I$. Írd be a fogyasztási függvényt, és rendezd Y-ra.',
    'A megtakarítás az, amit nem fogyasztunk el: $S = Y - C$. Figyelj az előjelre: az első szám negatív lesz. A 100%-os fogyasztási hányadnál $C = Y$.'
  ],
  steps: [
    { for: ['c0', 'c1'], t: 'Fogyasztási függvény', why: 'A fogyasztás két részből áll: az autonóm fogyasztásból (ennyit akkor is elköltünk, ha nincs jövedelem) és a jövedelemtől függő részből. A határhajlandóság azt mutatja, hogy minden plusz 1 egység jövedelemből mennyit költünk el.',
      tex: R`C(Y) = C_0 + \hat{c} \cdot Y = 400 + 0{,}6\,Y` },
    { for: ['s0', 's1'], t: 'Megtakarítási függvény', why: 'Amit nem fogyasztunk el, azt megtakarítjuk. Az első szám az autonóm fogyasztás ellentettje (negatív!), a szorzó pedig 1 mínusz a fogyasztási határhajlandóság.',
      tex: R`S(Y) = Y - C(Y) = Y - 400 - 0{,}6\,Y = -400 + 0{,}4\,Y` },
    { for: ['y'], t: 'Egyensúlyi kibocsátás', why: 'Kétszektoros gazdaságban a megtermelt jövedelmet fogyasztásra és beruházásra költik. Egyensúlyban a kibocsátás éppen ennyi. Az Y-okat egy oldalra rendezzük.',
      tex: R`Y = C + I = 400 + 0{,}6\,Y + 100 \;\Rightarrow\; 0{,}4\,Y = 500 \;\Rightarrow\; Y = \frac{500}{0{,}4} = 1250` },
    { for: ['c'], t: 'Fogyasztás az egyensúlyban', why: 'Az egyensúlyi jövedelmet behelyettesítjük a fogyasztási függvénybe. Ellenőrzés: C + I = 1150 + 100 = 1250 = Y.',
      tex: R`C = 400 + 0{,}6 \cdot 1250 = 400 + 750 = 1150` },
    { for: ['y1'], t: 'Ahol a fogyasztási hányad 100%', why: 'A fogyasztási hányad a fogyasztás és a jövedelem aránya (C/Y). Ha ez 100%, akkor a teljes jövedelmet elfogyasztják: C = Y, a megtakarítás nulla. Ugyanide jutsz, ha az S(Y) = 0 egyenletet oldod meg.',
      tex: R`C = Y \;\Rightarrow\; 400 + 0{,}6\,Y = Y \;\Rightarrow\; 400 = 0{,}4\,Y \;\Rightarrow\; Y = 1000` }
  ]
})
  ] },
  { n: 2, id: 'iv2', title: '2. igazi vizsga', minutes: null, tasks: [
/* ───────────── 1. ───────────── */
{
  id: 'iv2-01', no: '1', pts: 10, topic: 'mutatok', kind: 'classify', basis: 'M',
  q: 'Döntse el az alábbi állításokról, hogy igaz vagy hamis!',
  cats: ['Igaz', 'Hamis'],
  warn: 'Az 1. állítás (GDP) megfogalmazása pontatlan, ezért a megoldása nem hivatalos. A másik négy a tananyag definícióiból következik.',
  items: [
    { t: 'Bruttó hazai termék (GDP) az országban adott évben előállított termékek és szolgáltatások összértéke.', cat: 0, why: '⚠ nem hivatalos megoldás. A GDP alapdefiníciója: az ország területén egy év alatt előállított termékek és szolgáltatások értéke. Pontosan a VÉGSŐ felhasználásra szánt termékeké (GDP = GO − termelő fogyasztás). Ha a tanárod szigorúan veszi a „végső” szó hiányát, hamisnak is számíthat. Tankönyvi definícióként igaznak vettem.' },
    { t: 'A nomináljövedelem az a pénzösszeg, amennyit realizálunk.', cat: 0, why: 'A nominál = pénzben kifejezett. A nomináljövedelem az a pénzösszeg, amit ténylegesen megkapunk. A reáljövedelem azt mutatja, mennyi árut tudunk venni belőle.' },
    { t: 'A fogyasztásnak a jövedelemtől függő részét a fogyasztási határhajlandóság határozza meg.', cat: 0, why: 'A fogyasztási függvény: $C = C_0 + \\hat{c} \\cdot Y$. Az autonóm rész ($C_0$) független a jövedelemtől, a jövedelemtől függő rész a $\\hat{c} \\cdot Y$, ahol $\\hat{c}$ a határhajlandóság.' },
    { t: 'A háztartások az egyéni fogyasztás színterei.', cat: 0, why: 'A háztartási szektor a fogyasztó szereplő: itt zajlik az egyéni (személyes) fogyasztás. A közösségi fogyasztás színtere az állam.' },
    { t: 'Az endogén változók alakulását a modell működése határozza meg.', cat: 0, why: 'Endogén = belső: az értékét a modell számolja ki (például az egyensúlyi jövedelem). Exogén = külső: kívülről adjuk meg (például az adó vagy a kormányzati kiadás).' }
  ],
  x: 'Öt állítás, mindegyik 2 pont. Ebben a feladatban mind az öt igaznak adódott, mert mind tankönyvi definíció:\n\n- **GDP**: az országban egy év alatt előállított (végső) termékek és szolgáltatások értéke.\n- **Nomináljövedelem**: a kapott pénzösszeg. **Reáljövedelem**: amennyit ér.\n- **Fogyasztási függvény**: $C = C_0 + \\hat{c} \\cdot Y$, a jövedelemfüggő rész a $\\hat{c} \\cdot Y$.\n- **Háztartás**: az egyéni fogyasztás helye.\n- **Endogén változó**: a modell határozza meg. **Exogén**: kívülről adott.',
  a: 'Endogén és exogén: a sütemény íze (endogén) a recepttől függ. A sütő hőfoka (exogén) az, amit te állítasz be.',
  b: 'Ezek az alapfogalmak, minden számolós feladat ezekre épül. Aki tudja a fogyasztási függvény két részét, az a 5. és a 6. feladatot is meg tudja oldani.',
  c: 'Definíciók szó szerint: GDP, nominál- és reáljövedelem, autonóm és jövedelemfüggő fogyasztás, endogén és exogén változó.',
  d: 'Tipikus hiba azt gondolni, hogy egy igaz–hamis blokkban biztosan van hamis is. Nem kötelező. Másik hiba: az endogént és az exogént felcserélni (endo = belső, exo = külső).'
},
/* ───────────── 2. ───────────── */
{
  id: 'iv2-02', no: '2', pts: 10, topic: 'penz', kind: 'classify',
  q: 'Döntse el az alábbi állításokról, hogy igaz vagy hamis!',
  cats: ['Igaz', 'Hamis'],
  items: [
    { t: 'A tranzakciós pénzkereslet a jövedelem növekedése esetén csökken.', cat: 1, why: 'Fordítva: ha több a jövedelem, többet vásárolunk, ehhez több pénz kell. A tranzakciós pénzkereslet a jövedelemmel együtt NŐ.' },
    { t: 'A vagyontartási céllal tartott pénzkészlet a piaci kamatláb függvénye, azzal ellentétes irányban változik.', cat: 0, why: 'Ha magas a kamat, nem éri meg pénzt tartani, inkább befektetjük: a vagyontartási (spekulációs) pénzkereslet csökken. Alacsony kamatnál nő. Tehát ellentétesen mozog a kamattal.' },
    { t: 'A fizetési eszköz funkció a pénz egyik alapfunkciója.', cat: 0, why: 'A pénz funkciói: értékmérő, forgalmi eszköz, fizetési eszköz, felhalmozási (kincsképző) eszköz, világpénz. A fizetési eszköz köztük van.' },
    { t: 'A Fisher féle pénzforgalmi egyenlet a pénzmennyiség, az árszínvonal és a kibocsátás kapcsolatának összefüggését mutatja.', cat: 0, why: 'A Fisher-egyenlet: $M \\cdot V = P \\cdot Y$. M a pénzmennyiség, V a forgási sebesség, P az árszínvonal, Y a kibocsátás. Az állítás ezeket köti össze.' },
    { t: 'A reálkamatláb a nominális kamatláb az inflációval korrigálva.', cat: 0, why: 'Reálkamat ≈ nominális kamat − infláció. Ha a bank 10%-ot fizet és 6% az infláció, valójában kb. 4%-kal érsz többet.' }
  ],
  x: 'Öt állítás, mindegyik 2 pont. Egy hamis van köztük, az első.\n\nA pénzkeresletnek két fő része van, és **ellentétesen viselkednek**:\n\n- **Tranzakciós pénzkereslet**: a vásárlásokhoz kell. A **jövedelemtől** függ, azzal **együtt** nő.\n- **Vagyontartási (spekulációs) pénzkereslet**: a **kamatlábtól** függ, azzal **ellentétesen** mozog.\n\nEbből lesz a pénzkeresleti függvény: $L = k \\cdot Y - h \\cdot r$. A 6. feladatban pontosan ezt kell használni (ott $k = 0{,}75$ és $h = 120$).',
  a: 'Ha többet keresel, több pénzt tartasz a számládon a kiadásaidra (tranzakciós). Ha a bank magas kamatot ad a lekötésre, kevesebbet hagysz a folyószámlán (vagyontartási).',
  b: 'Ez a két mondat adja az LM-görbét, és ebből számolod ki az egyensúlyi kamatot a 6. feladatban.',
  c: 'Tranzakciós pénzkereslet: a jövedelem növekvő függvénye. Vagyontartási pénzkereslet: a kamatláb csökkenő függvénye. Fisher: $M \\cdot V = P \\cdot Y$. Reálkamat = nominális kamat − infláció.',
  d: 'Tipikus hiba a két pénzkeresletet összekeverni: az elsőnél a „csökken” szó a csapda. Jegyezd meg: jövedelem ↑ → pénzkereslet ↑, kamat ↑ → pénzkereslet ↓.'
},
/* ───────────── 3. ───────────── */
{
  id: 'iv2-03', no: '3', pts: 8, topic: 'islm', kind: 'classify', basis: 'M',
  q: 'Döntse el az alábbi állításokról, hogy igaz vagy hamis!',
  cats: ['Igaz', 'Hamis'],
  warn: 'Az 1. állítás (a munkakínálat elméleti határa) megoldása nem hivatalos, a jegyzetedben nézd meg. A másik három a tananyagból következik.',
  items: [
    { t: 'A munkakínálat elméleti határa az ország állampolgárainak összlétszáma.', cat: 1, why: '⚠ nem hivatalos megoldás. Dolgozni csak a munkaképes korúak tudnak, ezért a munkakínálat felső határa a munkaképes korú népesség, nem az összes állampolgár (a gyerekek és az idősek nem számítanak bele). Ezért hamisnak vettem.' },
    { t: 'Ha a központi bank csökkenti a pénzkínálatot az a reálpénzkínálatot is csökkenti, így változatlan kereslet mellett a kamat nő és az LM görbe felfelé tolódik.', cat: 0, why: 'Kevesebb pénz ($M$) változatlan árak mellett kisebb reálpénzkínálat ($M/P$). Ha a pénz iránti kereslet nem változik, a pénz „ára”, a kamat nő. Minden jövedelemszinthez magasabb kamat tartozik: az LM felfelé (balra) tolódik.' },
    { t: 'A rögzített nominálbérek esetén az áru-, pénz- és értékpapírpiac egyensúlya mellett a munkanélküliség esélye minimális.', cat: 1, why: 'Éppen a rögzített (merev) bérek miatt lehet tartós munkanélküliség: a bér nem tud lemenni, így a munkapiac nem tisztul ki, hiába van egyensúlyban a többi piac. Ez a keynesi modell fő állítása.' },
    { t: 'Az állami költségvetés egyenlege nem befolyásolja a piaci kamatlábat.', cat: 1, why: 'Befolyásolja. Ha az állam hiányt csinál és hitelt vesz fel, nő a hitel iránti kereslet, ettől nő a kamat. A magasabb kamat visszafogja a magánberuházásokat: ez a kiszorítási hatás.' }
  ],
  x: 'Négy állítás, mindegyik 2 pont. Egy igaz (az LM-görbés), három hamis.\n\n**Az igaz állítás lépésről lépésre:** jegybank csökkenti a pénzkínálatot → kisebb a reálpénzkínálat ($M/P$) → a pénz szűkösebb → **nő a kamat** → az **LM-görbe felfelé (balra) tolódik**. Ez a monetáris szűkítés (restrikció).\n\n**A hamisak:**\n- A munkakínálat határa a munkaképes korú népesség, nem az összes állampolgár.\n- Rögzített nominálbérnél a munkanélküliség esélye nem minimális, hanem éppen ez okozza.\n- A költségvetés hiánya emeli a kamatot (kiszorítási hatás).',
  a: 'Kiszorítási hatás: ha az állam nagyon sok kölcsönt akar felvenni, a bankok drágábban adják a pénzt mindenkinek. A cégek a drága hitel miatt kevesebbet ruháznak be.',
  b: 'Ezek a mondatok kötik össze a piacokat: mit tesz a jegybank a kamattal, mit a költségvetés, és miért lehet munkanélküliség akkor is, ha az árupiac egyensúlyban van.',
  c: 'Pénzkínálat ↓ → LM felfelé (balra), kamat ↑. Költségvetési hiány ↑ → kamat ↑ → magánberuházás ↓ (kiszorítás). Merev nominálbér → kényszerű munkanélküliség.',
  d: 'Tipikus hiba a „nem befolyásolja” és a „minimális” szavakon átsiklani. A hosszú, szakszerűen hangzó mondat (a 2.) itt éppen az igaz.'
},
/* ───────────── 4. ───────────── */
realCalc({
  id: 'iv2-04', no: '4', pts: 6, topic: 'allam', basis: 'K',
  title: 'Négyszektoros jövedelemáramlás: a hiányzó adatok',
  text: 'Egy négyszektoros makrogazdasági modellben egy meghatározott évben a makroszintű jövedelem 1400 egység volt. Ismerjük továbbá a következő jövedelemáramlások nagyságát: a kormányzati kiadások 90, a háztartás megtakarítása 0, a vállalati szektor megtakarítása 350, a háztartás adója 50, a vállalati szféra adója 110, az államtól a háztartásnak juttatott transzfer 30, míg a vállalatoké 40 volt. Az import 370 egységet ért el, és a külföld megtakarítása −60.\n\n**Számítsa ki a hiányzó adatokat!**',
  fields: [
    nf('C', 'fogyasztás:', 960),
    nf('X', 'export:', 430),
    nf('I', 'beruházások:', 290),
    nf('Sg', 'az állami megtakarítás:', 0),
    nf('W', 'a háztartásoknak kifizetett tényezőjövedelmek nagysága:', 980),
    nf('Ydi', 'rendelkezésre álló jövedelem:', 960)
  ],
  hints: [
    'Minden szereplőnél ugyanaz a szabály: bevétel = kiadás + megtakarítás. Kezdd azzal a szereplővel, akinél csak egy ismeretlen van: az állammal és a külfölddel.',
    'A külföld megtakarítása = import − export. Az állam megtakarítása = beszedett adók − transzferek − kormányzati kiadás. A beruházást a négy megtakarítás összege fedezi.',
    'A vállalat bevétele a jövedelem (Y) és a kapott transzfer, ebből fizeti a tényezőjövedelmet, az adót, a maradék a megtakarítása. A fogyasztás az $Y = C + I + G + X - IM$ egyenletből jön ki.'
  ],
  steps: [
    { for: ['Sg'], t: 'Állami megtakarítás', why: 'Az állam bevétele a két adó (háztartás és vállalat). Kiadása a két transzfer és a kormányzati vásárlás. A különbség a megtakarítás. Itt éppen nulla, a költségvetés egyensúlyban van.',
      tex: R`S_G = (50 + 110) - (30 + 40) - 90 = 160 - 70 - 90 = 0` },
    { for: ['X'], t: 'Export', why: 'A külföld megtakarítása az, amennyivel többet adott el nekünk (import), mint amennyit vett tőlünk (export). Mivel ez negatív, az export nagyobb az importnál.',
      tex: R`S_K = IM - X \;\Rightarrow\; -60 = 370 - X \;\Rightarrow\; X = 430` },
    { for: ['I'], t: 'Beruházások', why: 'A beruházást a megtakarítások fedezik: háztartás + vállalat + állam + külföld.',
      tex: R`I = S_H + S_V + S_G + S_K = 0 + 350 + 0 + (-60) = 290` },
    { for: ['C'], t: 'Fogyasztás', why: 'A megtermelt jövedelmet négyfelé költik el: fogyasztás, beruházás, kormányzati kiadás és nettó export (export − import). Ebből a fogyasztás az egyetlen ismeretlen.',
      tex: R`Y = C + I + G + X - IM \;\Rightarrow\; 1400 = C + 290 + 90 + 430 - 370 \;\Rightarrow\; C = 960` },
    { for: ['W'], t: 'A háztartásoknak kifizetett tényezőjövedelem', why: 'A vállalat bevétele a kibocsátás értéke (Y) és az államtól kapott transzfer. Ebből fizeti a háztartásoknak a tényezőjövedelmet (bér, kamat, profit), az államnak az adót, a maradék a megtakarítása.',
      tex: R`Y + TR_V = W + T_V + S_V \;\Rightarrow\; 1400 + 40 = W + 110 + 350 \;\Rightarrow\; W = 980` },
    { for: ['Ydi'], t: 'Rendelkezésre álló jövedelem', why: 'Amit a háztartás ténylegesen elkölthet: a tényezőjövedelem és a kapott transzfer, mínusz az adó. Ellenőrzés: ez pontosan a fogyasztás és a háztartás megtakarításának összege (960 + 0).',
      tex: R`Y_{DI} = W + TR_H - T_H = 980 + 30 - 50 = 960 = C + S_H` }
  ]
}),
/* ───────────── 5. ───────────── */
realCalc({
  id: 'iv2-05a', no: '5a', pts: 2, topic: 'fogyasztas', basis: 'K',
  title: 'Lyukas táblázat: fogyasztás és megtakarítás', short: 'Lyukas táblázat: fogyasztás és megtakarítás különböző kibocsátási szinteken',
  text: 'Egy gazdaságban a fogyasztási függvény lineáris. Az alábbi lyukas táblázat különböző kibocsátási szinteken mutatja a fogyasztást és a megtakarítást.',
  grid: { head: ['Y', 'C', 'S'], rows: [[{ v: '1500' }, { v: '1325' }, { f: 's1' }], [{ v: '3000' }, { f: 'c2' }, { f: 's2' }], [{ v: '5000' }, { v: '3950' }, { f: 's3' }]] },
  fields: [
    nf('s1', 'S, ha Y = 1500', 175, { grid: true }),
    nf('c2', 'C, ha Y = 3000', 2450, { grid: true }),
    nf('s2', 'S, ha Y = 3000', 550, { grid: true }),
    nf('s3', 'S, ha Y = 5000', 1050, { grid: true })
  ],
  hints: [
    'A megtakarítás mindig az, amit nem fogyasztunk el: $S = Y - C$. Két sorban ez azonnal kiszámolható.',
    'A középső sorhoz kell a fogyasztási függvény. Lineáris, tehát a két ismert pontból kiszámolható a meredeksége: mennyivel nő a fogyasztás, ha a jövedelem 1500-ról 5000-re nő?',
    'A meredekség a határhajlandóság: $(3950 - 1325) / (5000 - 1500)$. Utána az autonóm fogyasztás: $C_0 = 1325 - \\hat{c} \\cdot 1500$.'
  ],
  steps: [
    { for: ['s1', 's3'], t: 'Megtakarítás a két teljes sorban', why: 'A jövedelemből kivonjuk a fogyasztást.',
      tex: R`S = Y - C:\quad 1500 - 1325 = 175, \qquad 5000 - 3950 = 1050` },
    { for: ['c2'], t: 'Fogyasztási határhajlandóság', why: 'Lineáris függvénynél a meredekség két pontból számolható: a fogyasztás változása osztva a jövedelem változásával.',
      tex: R`\hat{c} = \frac{\Delta C}{\Delta Y} = \frac{3950 - 1325}{5000 - 1500} = \frac{2625}{3500} = 0{,}75` },
    { for: ['c2'], t: 'Autonóm fogyasztás és a függvény', why: 'Az egyik ismert pontot behelyettesítjük: a fogyasztásból kivonjuk a jövedelemtől függő részt, a maradék az autonóm fogyasztás.',
      tex: R`C_0 = 1325 - 0{,}75 \cdot 1500 = 1325 - 1125 = 200 \;\Rightarrow\; C = 200 + 0{,}75\,Y` },
    { for: ['c2', 's2'], t: 'A középső sor', why: 'A függvénybe behelyettesítjük a 3000-et, a megtakarítás pedig megint a különbség.',
      tex: R`C(3000) = 200 + 0{,}75 \cdot 3000 = 2450, \qquad S = 3000 - 2450 = 550` }
  ]
}),
{
  id: 'iv2-05b', no: '5b', pts: 2, topic: 'fogyasztas', kind: 'single',
  title: 'Melyik a vonatkozó fogyasztási függvény?',
  stem: 'Egy gazdaságban a fogyasztási függvény lineáris. Az alábbi lyukas táblázat különböző kibocsátási szinteken mutatja a fogyasztást és a megtakarítást.',
  fig: '<div class="tablewrap"><table class="data"><tr><th>Y</th><th>C</th><th>S</th></tr><tr><td>1500</td><td>1325</td><td>?</td></tr><tr><td>3000</td><td>?</td><td>?</td></tr><tr><td>5000</td><td>3950</td><td>?</td></tr></table></div>',
  q: 'A következők közül melyik a vonatkozó fogyasztási függvény?',
  opts: ['$C = 300 + 0{,}7Y$', '$C = 300 + 0{,}8Y$', '$C = 200 + 0{,}8Y$', '$C = 200 + 0{,}75Y$'],
  ans: 3,
  ow: [
    'Nem jó. Próba: $300 + 0{,}7 \\cdot 1500 = 1350$, de a táblázatban 1325 áll.',
    'Nem jó. Próba: $300 + 0{,}8 \\cdot 1500 = 1500$, de a táblázatban 1325 áll.',
    'Nem jó. Próba: $200 + 0{,}8 \\cdot 1500 = 1400$, de a táblázatban 1325 áll. Az autonóm rész stimmel, a meredekség nem.',
    'Jó. Mindkét ismert pontra igaz: $200 + 0{,}75 \\cdot 1500 = 1325$ és $200 + 0{,}75 \\cdot 5000 = 3950$.'
  ],
  x: 'Két módon is megoldható.\n\n**1. Számolással.** A meredekség (határhajlandóság) a két ismert pontból:\n\n$$\\hat{c} = \\frac{3950 - 1325}{5000 - 1500} = \\frac{2625}{3500} = 0{,}75$$\n\nAz autonóm fogyasztás: $C_0 = 1325 - 0{,}75 \\cdot 1500 = 200$. Tehát $C = 200 + 0{,}75Y$.\n\n**2. Próbálgatással (vizsgán gyorsabb).** Helyettesítsd be az 1500-at mind a négy függvénybe. Csak az utolsó ad 1325-öt. Ellenőrzésnek az 5000-et is: $200 + 3750 = 3950$. Stimmel.',
  a: 'Olyan, mint amikor két pontra egyenest húzol: két pont már egyértelműen megadja az egyenest.',
  b: 'A fogyasztási függvényből jön minden más: a megtakarítás, a hányadok, és az egyensúlyi jövedelem is.',
  c: '$\\hat{c} = \\Delta C / \\Delta Y$, majd $C_0 = C - \\hat{c} \\cdot Y$ egy ismert pontból. Feleletválasztósnál elég behelyettesíteni a táblázat adatait.',
  d: 'Tipikus hiba csak az egyik pontot ellenőrizni. Mindig próbáld ki mindkettőt, mert egy rossz függvény is átmehet az egyik ponton.'
},
realCalc({
  id: 'iv2-05c', no: '5c', pts: 2, topic: 'fogyasztas', basis: 'K',
  title: 'Fogyasztási és megtakarítási hányad', short: 'Fogyasztási és megtakarítási hányad 5000 egységnyi jövedelemnél',
  text: 'Egy gazdaságban a fogyasztási függvény lineáris. Az alábbi lyukas táblázat különböző kibocsátási szinteken mutatja a fogyasztást és a megtakarítást.',
  table: '<table class="data"><tr><th>Y</th><th>C</th><th>S</th></tr><tr><td>1500</td><td>1325</td><td>?</td></tr><tr><td>3000</td><td>?</td><td>?</td></tr><tr><td>5000</td><td>3950</td><td>?</td></tr></table>',
  fields: [
    nf('ch', 'A fogyasztási hányad 5000 egységnyi jövedelem esetén:', 79, { unit: '%' }),
    nf('sh', 'A megtakarítási hányad 5000 egységnyi jövedelem esetén:', 21, { unit: '%' })
  ],
  hints: [
    'A hányad ÁTLAGOS mutató: a teljes fogyasztás osztva a teljes jövedelemmel. Nem ugyanaz, mint a határhajlandóság (0,75).',
    'Az 5000-es sorból: C = 3950. A fogyasztási hányad $C/Y$, százalékban.',
    'A két hányad összege mindig 100%.'
  ],
  steps: [
    { for: ['ch'], t: 'Fogyasztási hányad', why: 'A jövedelem mekkora részét fogyasztják el. Az 5000-es sor adataival számolunk, és százalékban adjuk meg.',
      tex: R`\frac{C}{Y} = \frac{3950}{5000} = 0{,}79 = 79\%` },
    { for: ['sh'], t: 'Megtakarítási hányad', why: 'A jövedelem mekkora részét takarítják meg. A megtakarítás 5000 − 3950 = 1050. Gyorsabban: 100% − 79%.',
      tex: R`\frac{S}{Y} = \frac{1050}{5000} = 0{,}21 = 21\% \qquad (100\% - 79\%)` }
  ]
}),
/* ───────────── 6. ───────────── */
{
  id: 'iv2-06a', no: '6a', pts: 2, topic: 'is', kind: 'single',
  title: 'Az IS-függvény Y-ra rendezett egyenlete',
  stem: 'Egy gazdaság adatai a következők: a háztartások autonóm fogyasztása 250. Megszerzett pótlólagos jövedelmükből fogyasztásra 80%-ot költenek. Egyösszegű adóként 300 egységet szednek be tőlük. Az üzleti szféra autonóm beruházása 300 egységnyi. A beruházások kamatérzékenysége 20. Az állam közvetlen áruvásárlásokra 450 egységet költ.\n\nA pénzpiacon az alábbiak figyelhetők meg: a tranzakciós pénzkereslet a jövedelem függvényében 75%, a vagyontartási célú pénzkereslet kamatérzékenysége 120. Az autonóm pénzkereslet 0. A jegybank nominális pénzkínálata: 2700. Az árszínvonal P= 3.',
  q: 'A következők közül melyik az IS-függvény Y-ra rendezett egyenlete?',
  opts: ['$Y = 3800 - 100r$', '$Y = 5400 - 200r$', '$Y = 7900 - 125r$', '$Y = 3800 - 50r$'],
  ans: 0,
  ow: [
    'Jó: az autonóm tagok összege 760, a multiplikátor 5, tehát $5 \\cdot 760 = 3800$ és $5 \\cdot 20 = 100$.',
    'Nem jó: sem a 760-ból, sem a 20-ból nem jön ki 5-ös szorzóval. Tipikusan akkor adódik hasonló, ha az adót elfelejted levonni vagy rossz multiplikátorral számolsz.',
    'Nem jó: a 125 nem lehet a kamat együtthatója, mert az $5 \\cdot 20 = 100$.',
    'Nem jó: a 3800 stimmel, de a kamat együtthatója $5 \\cdot 20 = 100$, nem 50. A beruházás kamatérzékenységét is szorozni kell a multiplikátorral.'
  ],
  x: 'Az IS-görbe az **árupiac egyensúlya**: $Y = C + I + G$.\n\n**1. Írd fel a részeket.**\n- Fogyasztás: $C = 250 + 0{,}8 \\cdot (Y - 300)$ (az adót levonjuk a jövedelemből),\n- Beruházás: $I = 300 - 20r$,\n- Kormányzati kiadás: $G = 450$.\n\n**2. Helyettesíts be.**\n\n$$Y = 250 + 0{,}8(Y - 300) + 300 - 20r + 450$$\n\n$$Y = 0{,}8Y + 250 - 240 + 300 + 450 - 20r = 0{,}8Y + 760 - 20r$$\n\n**3. Rendezd Y-ra.**\n\n$$0{,}2Y = 760 - 20r \\;\\Rightarrow\\; Y = 3800 - 100r$$\n\nA 0,2-vel osztás ugyanaz, mint az 5-tel szorzás. Az 5 a kiadási multiplikátor: $1 / (1 - 0{,}8)$.',
  a: 'Az IS azt mondja meg: adott kamat mellett mekkora jövedelemnél költik el pontosan azt, amit megtermeltek. Magasabb kamat → kevesebb beruházás → kisebb jövedelem, ezért negatív az r előjele.',
  b: 'Ez az első lépés minden IS–LM feladatban. Ha ez megvan, a 6c feladat már csak egy egyenletrendszer.',
  c: '$Y = C_0 + \\hat{c}(Y - T) + I_0 - a \\cdot r + G$, ebből $Y = \\dfrac{C_0 - \\hat{c}T + I_0 + G}{1 - \\hat{c}} - \\dfrac{a}{1 - \\hat{c}} \\cdot r$.',
  d: 'Tipikus hibák: az adót nem szorzod meg 0,8-del (240 helyett 300-at vonsz le), vagy a 20r-t elfelejted 5-tel szorozni (így jön ki a hibás $3800 - 50r$ jellegű válasz).'
},
{
  id: 'iv2-06b', no: '6b', pts: 1, topic: 'is', kind: 'single',
  title: 'Az adómultiplikátor értéke',
  stem: 'Egy gazdaság adatai a következők: a háztartások autonóm fogyasztása 250. Megszerzett pótlólagos jövedelmükből fogyasztásra 80%-ot költenek. Egyösszegű adóként 300 egységet szednek be tőlük. Az üzleti szféra autonóm beruházása 300 egységnyi. A beruházások kamatérzékenysége 20. Az állam közvetlen áruvásárlásokra 450 egységet költ.\n\nA pénzpiacon az alábbiak figyelhetők meg: a tranzakciós pénzkereslet a jövedelem függvényében 75%, a vagyontartási célú pénzkereslet kamatérzékenysége 120. Az autonóm pénzkereslet 0. A jegybank nominális pénzkínálata: 2700. Az árszínvonal P= 3.',
  q: 'Mekkora ebben a gazdaságban az adómultiplikátor értéke?',
  opts: ['−3', '5', '2', '−4'],
  ans: 3,
  ow: [
    'Nem jó: −3 akkor lenne, ha a határhajlandóság 0,75 volna ($-0{,}75 / 0{,}25$). Itt 0,8.',
    'Nem jó: az 5 a kiadási multiplikátor ($1 / (1 - 0{,}8)$), nem az adóé. Az adómultiplikátor mindig negatív.',
    'Nem jó: az adómultiplikátor negatív, és a 2 semmilyen képletből nem jön ki ezekkel az adatokkal.',
    'Jó: $-\\hat{c} / (1 - \\hat{c}) = -0{,}8 / 0{,}2 = -4$. Ha az adó 1 egységgel nő, a jövedelem 4 egységgel csökken.'
  ],
  x: 'Az adómultiplikátor azt mutatja meg, **mennyivel változik az egyensúlyi jövedelem, ha az adó 1 egységgel nő**.\n\n$$\\text{adómultiplikátor} = \\frac{-\\hat{c}}{1 - \\hat{c}} = \\frac{-0{,}8}{1 - 0{,}8} = \\frac{-0{,}8}{0{,}2} = -4$$\n\n**Miért negatív?** Mert az adóemelés elvesz az emberek jövedelméből, kevesebbet fogyasztanak, csökken a jövedelem.\n\n**Miért kisebb (abszolút értékben), mint a kiadási multiplikátor (5)?** Mert 1 egység adóból az emberek csak 0,8 egységnyi fogyasztásról mondanak le (a többit a megtakarításukból „fizetik”), így az első lökés csak 0,8, nem 1.\n\nA 6a feladatban is látszik: az IS-ben az adó $-0{,}8 \\cdot 300 = -240$-nel szerepel, ezt szorozza az 5-ös multiplikátor.',
  a: 'Ha havi 10 ezerrel több adót vonnak tőled, nem 10 ezerrel költesz kevesebbet, csak 8 ezerrel. De ez a 8 ezer hiányzik a boltosnak, aki ezért szintén kevesebbet költ, és így tovább.',
  b: 'A kormány ebből tudja, mekkora adócsökkentés kell egy adott élénkítéshez. Az is látszik belőle, hogy a kiadásnövelés (5) erősebb eszköz, mint az adócsökkentés (4).',
  c: 'Kiadási multiplikátor: $1 / (1 - \\hat{c})$. Adómultiplikátor: $-\\hat{c} / (1 - \\hat{c})$. Transzfermultiplikátor: $\\hat{c} / (1 - \\hat{c})$.',
  d: 'Tipikus hiba az 5-öt jelölni (az a kiadási multiplikátor), vagy lehagyni a negatív előjelet. Az adó és a jövedelem ellentétesen mozog.'
},
realCalc({
  id: 'iv2-06c', no: '6c', pts: 7, topic: 'islm', basis: 'K',
  title: 'IS–LM egyensúly: jövedelem, kamatláb, fogyasztás, beruházás', short: 'IS–LM egyensúly: jövedelem, kamatláb, fogyasztás, beruházás',
  text: 'Egy gazdaság adatai a következők: a háztartások autonóm fogyasztása 250. Megszerzett pótlólagos jövedelmükből fogyasztásra 80%-ot költenek. Egyösszegű adóként 300 egységet szednek be tőlük. Az üzleti szféra autonóm beruházása 300 egységnyi. A beruházások kamatérzékenysége 20. Az állam közvetlen áruvásárlásokra 450 egységet költ.\n\nA pénzpiacon az alábbiak figyelhetők meg: a tranzakciós pénzkereslet a jövedelem függvényében 75%, a vagyontartási célú pénzkereslet kamatérzékenysége 120. Az autonóm pénzkereslet 0. A jegybank nominális pénzkínálata: 2700. Az árszínvonal P= 3.\n\n**Számítsa ki az egyensúlyi helyzetre vonatkozó alábbi adatokat!**',
  fields: [
    nf('Y', 'egyensúlyi jövedelem:', 2800),
    nf('r', 'egyensúlyi kamatláb:', 10, { unit: '%' }),
    nf('C', 'egyensúlyi fogyasztás:', 2250),
    nf('I', 'egyensúlyi beruházás:', 100)
  ],
  hints: [
    'Két egyenlet kell: az IS (árupiac) és az LM (pénzpiac). Az IS a 6a feladatból: $Y = 3800 - 100r$.',
    'LM: a reálpénzkínálat egyenlő a pénzkereslettel. A reálpénzkínálat $M/P = 2700/3$. A pénzkereslet $0{,}75Y - 120r$.',
    'Helyettesítsd az IS-t az LM-be, így csak r marad. Ha megvan a kamat, abból jön a jövedelem, a fogyasztás és a beruházás.'
  ],
  steps: [
    { for: ['Y', 'r'], t: 'IS-görbe (árupiac)', why: 'Az árupiac egyensúlya: Y = C + I + G. A fogyasztásnál az adót levonjuk a jövedelemből. Ez ugyanaz, mint a 6a feladat.',
      tex: R`Y = 250 + 0{,}8(Y - 300) + 300 - 20r + 450 \;\Rightarrow\; 0{,}2Y = 760 - 20r \;\Rightarrow\; Y = 3800 - 100r` },
    { for: ['Y', 'r'], t: 'LM-görbe (pénzpiac)', why: 'A reálpénzkínálat (a nominális pénzkínálat osztva az árszínvonallal) egyenlő a pénzkereslettel. A pénzkereslet a jövedelemmel nő (tranzakciós, 75%), a kamattal csökken (vagyontartási, 120).',
      tex: R`\frac{M}{P} = \frac{2700}{3} = 900 = 0{,}75\,Y - 120\,r` },
    { for: ['r'], t: 'Egyensúlyi kamatláb', why: 'Az IS-ből kifejezett Y-t beírjuk az LM-be. Így egyetlen ismeretlen marad, a kamat.',
      tex: R`0{,}75(3800 - 100r) - 120r = 900 \;\Rightarrow\; 2850 - 195r = 900 \;\Rightarrow\; r = \frac{1950}{195} = 10\,\%` },
    { for: ['Y'], t: 'Egyensúlyi jövedelem', why: 'A kamatot visszaírjuk az IS-be.',
      tex: R`Y = 3800 - 100 \cdot 10 = 2800` },
    { for: ['C'], t: 'Egyensúlyi fogyasztás', why: 'A fogyasztás a rendelkezésre álló jövedelemtől függ: a jövedelemből levonjuk az adót.',
      tex: R`C = 250 + 0{,}8 \cdot (2800 - 300) = 250 + 2000 = 2250` },
    { for: ['I'], t: 'Egyensúlyi beruházás', why: 'A beruházási függvénybe beírjuk a kamatot. Ellenőrzés: C + I + G = 2250 + 100 + 450 = 2800 = Y, és a pénzpiacon 0,75 · 2800 − 120 · 10 = 900.',
      tex: R`I = 300 - 20 \cdot 10 = 100` }
  ]
})
  ] }
];

REAL_EXAMS.forEach(x => x.tasks.forEach((t, i) => {
  t.no = String(t.no || i + 1);
  const src = `${x.title} · ${t.no}. feladat`; t.pts = t.pts || 1; if (!t.title) delete t.title; if (!t.grid) delete t.grid;
  if (t.kind === 'calc') t.type.src = src; else { t.src = src; t.basis = t.basis || 'K'; }
}));
