/* Igazi vizsga – a két mintavizsga (Impera) feladatai eredeti sorrendben és szöveggel.
   A feladatok formátuma megegyezik a többi kérdésével:
   - elméleti kérdés: mint a data-theory-*.js-ben (kind: single | multi | tf | classify), plusz
       pts  = a feladat pontszáma,
       x    = részletes magyarázat (a négy megszokott blokk előtt jelenik meg),
       fig  = opcionális ábra vagy táblázat (nyers HTML/SVG);
   - számolós feladat: realCalc({...}) – ugyanaz a szerkezet, amit a calc.js build() ad vissza
       (text, table, fields, hints, steps), fix számokkal.
   basis: 'H' = a mintavizsga megmutatja a helyes választ, 'K' = saját megoldás a tananyag alapján,
          'M' = ⚠ nem hivatalos megoldás (bizonytalan). */
'use strict';

function realCalc(o) {
  return {
    id: o.id, pts: o.pts, kind: 'calc', topic: o.topic, origLabel: 'Eredeti vizsgafeladat',
    type: { id: o.id, topic: o.topic, title: o.title, src: '', basis: o.basis || 'K', note: o.note || '' },
    text: o.text, table: o.table || '', fields: o.fields, hints: o.hints || [], steps: o.steps || []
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
  { n: 2, id: 'iv2', title: '2. igazi vizsga', minutes: null, tasks: [] }
];

REAL_EXAMS.forEach(x => x.tasks.forEach((t, i) => {
  const src = `${x.title} · ${i + 1}. feladat`;
  t.no = i + 1; t.pts = t.pts || 1;
  if (t.kind === 'calc') t.type.src = src; else { t.src = src; t.basis = t.basis || 'K'; }
}));
