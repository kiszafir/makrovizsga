/* Elméleti kérdések 3/3 – a vizsgafelkészítő PDF 37., 39., 52–57. diájáról,
   valamint a mappa 6 képernyőképéről (Ismétlő kérdések_12). */
'use strict';

THEORY.push(
/* ───────────── 10. Árupiaci egyensúly, IS-görbe ───────────── */
{
  id: 'e58', topic: 'is', src: '52. dia', kind: 'tf', basis: 'D',
  q: 'A beruházási kereslet a piaci kamatlábbal ellentétes irányban mozog.',
  ans: true,
  fix: 'Ha nő a kamat, drágább a hitel, kevesebb a beruházás. Ha csökken a kamat, több a beruházás.',
  a: 'A pék új kemencét venne hitelből. Ha a banki kamat magas, túl drága lenne a törlesztés, ezért nem veszi meg. Ha alacsony, megveszi.',
  b: 'Ez a kapcsolat köti össze a pénzpiacot (ahol a kamat kialakul) az árupiaccal (ahol a beruházás a kereslet része).',
  c: 'A beruházás a kamatlábbal ellentétesen változik: I = I₀ − a·r (49. dia).',
  d: 'Tipikus hiba: a megtakarító szemével nézni („magas kamat = megéri befektetni"). A beruházás itt gépet, épületet jelent, amihez hitel kell. A hitelfelvevőnek a magas kamat rossz.'
},
{
  id: 'e59', topic: 'is', src: '52. dia (a 39. dián bejelölve)', kind: 'tf', basis: 'P',
  q: 'A bruttó beruházás a pótló és bővítő jellegű beruházásokat és a készletek növelését foglalja magába.',
  ans: true,
  fix: 'A 39. dia mintájában ez az állítás helyesként van bejelölve: bruttó beruházás = pótló + bővítő beruházás + készletnövelés.',
  a: 'A pék kicseréli az elromlott kemencét (pótló), vesz egy második kemencét is (bővítő), és több lisztet tart raktáron (készlet). Mindhárom beruházás.',
  b: 'A nemzeti számlákban a beruházás mindhárom részt tartalmazza. A pótló rész az amortizációt fedezi, a nettó beruházás a bővítés.',
  c: 'Bruttó beruházás = pótló beruházás + bővítő beruházás + készletek növelése (49. dia: „pótló + bővítő + készletek").',
  d: 'Tipikus hiba: a beruházást csak új gépek vásárlásának gondolni, és kihagyni a készletváltozást vagy a pótlást.'
},
{
  id: 'e60', topic: 'is', src: '52. dia', kind: 'tf', basis: 'N',
  q: 'A beruházási függvény meredekségét a piaci várakozások határozzák meg.',
  ans: false,
  warn: 'Kevésbé biztos válasz: a mappában nincs rá közvetlen forrás. Abból indultam ki, hogy az I = I₀ − a·r függvény meredekségét a beruházások kamatérzékenysége (a) adja, a várakozások pedig az autonóm beruházást (I₀), vagyis a függvény helyzetét befolyásolják.',
  fix: 'A beruházási függvény meredekségét a beruházások kamatérzékenysége (a) határozza meg. A várakozások a függvény helyzetét (az autonóm beruházást) mozgatják.',
  a: 'A meredekség azt mutatja, mennyire ijednek meg a cégek egy kamatemeléstől. A várakozás (bizakodók vagy borúlátók) azt mutatja, mennyit ruháznának be akkor is, ha a kamat nem változna.',
  b: 'A számolós feladatban is külön adat az autonóm beruházás (320) és a kamatérzékenység (10).',
  c: 'I = I₀ − a·r: a függvény meredekségét az a paraméter, a beruházások kamatérzékenysége határozza meg.',
  d: 'Tipikus hiba: mindent, ami a beruházásra hat, a meredekséghez kötni. A meredekség csak azt jelenti, mennyit változik a beruházás, ha a kamat egy egységgel változik.'
},
{
  id: 'e61', topic: 'is', src: '52. dia', kind: 'single', basis: 'D',
  q: 'A kormányzati vásárlások',
  opts: ['a kamatlábtól függnek', 'a jövedelemtől függnek', 'kormányzati döntésektől függnek', 'egyiktől sem függnek'],
  ans: 2,
  ow: [
    'Nem jó: a kamatlábtól a beruházás függ.',
    'Nem jó: a jövedelemtől a fogyasztás függ.',
    'Jó: a 49. dia szerint a kormányzati vásárlás a kormányzati döntésektől függ.',
    'Nem jó, mert a kormány döntésétől függnek.'
  ],
  a: 'Azt, hogy a város épít-e új játszóteret, a városi tanács dönti el. Nem a banki kamat és nem a családok fizetése.',
  b: 'Ezért exogén változó a G a modellben, és ezért tudja az állam vele eltolni az IS-görbét.',
  c: 'A kormányzati vásárlás (G) a kormányzati döntésektől függ, a modellben exogén változó (49. dia).',
  d: 'Tipikus hiba: az „egyiktől sem függnek" választ jelölni, mert G exogén. Az exogén azt jelenti, hogy a MODELLEN kívül dől el, de valamitől azért függ: a kormány döntésétől.'
},
{
  id: 'e62', topic: 'is', src: '53. dia', kind: 'single', basis: 'D',
  q: 'Milyen hatással van a kormányzati kiadások növelése az egyensúlyi kibocsátásra?',
  opts: ['növeli', 'csökkenti', 'nem módosítja'],
  ans: 0,
  ow: [
    'Jó: G a kereslet része. Ha nő, nő a kereslet, és a cégek többet termelnek.',
    'Nem jó: a kiadások csökkentése csökkentené a kibocsátást.',
    'Nem jó: G közvetlenül benne van a keresletben (E = C + I + G).'
  ],
  a: 'Ha a város megrendel 1000 kenyeret az iskoláknak, a péknek többet kell sütnie. Több megrendelés, több termelés.',
  b: 'Ez az expanzív fiskális politika alapja: válságban az állam a saját költésével pótolja a hiányzó keresletet.',
  c: 'Ha G nő (expanzív fiskális politika), akkor Y nő adott kamatláb mellett, az IS-görbe jobbra tolódik (51. dia).',
  d: 'Tipikus hiba: az állam költését „elpazarolt pénznek" tekinteni, ami nem növeli a termelést. A modellben minden kiadás valakinek bevétel és megrendelés.'
},
{
  id: 'e63', topic: 'is', src: '53. dia', kind: 'single', basis: 'D',
  q: 'Milyen hatással van az adócsökkentés az egyensúlyi kibocsátásra?',
  opts: ['növeli', 'csökkenti', 'nem módosítja'],
  ans: 0,
  ow: [
    'Jó: kisebb adó, több elkölthető jövedelem, több fogyasztás, nagyobb kereslet.',
    'Nem jó: az adóEMELÉS csökkentené.',
    'Nem jó: az adó a rendelkezésre álló jövedelmen keresztül hat a fogyasztásra.'
  ],
  a: 'Ha a szüleidnek kevesebb adót kell fizetniük, több pénz marad a családnál, és többet tudtok vásárolni. A boltok többet adnak el.',
  b: 'Az adó a fiskális politika második eszköze a kormányzati vásárlás mellett.',
  c: 'Az adócsökkentés növeli a rendelkezésre álló jövedelmet és így a fogyasztást. Ha T csökken, Y nő adott kamatláb mellett, az IS-görbe jobbra tolódik (49. és 51. dia).',
  d: 'Tipikus hiba: a „csökkentés" szó miatt a „csökkenti" választ jelölni. Az adó csökken, a kibocsátás nő.'
},
{
  id: 'e64', topic: 'is', src: '53. dia', kind: 'single', basis: 'D',
  q: 'Melyik okozhatja az IS-görbe balra tolódását?',
  opts: ['a kormányzati kiadások csökkenése', 'a fogyasztási határhajlandóság csökkenése', 'a beruházási kamatérzékenység csökkenése'],
  ans: 0,
  ow: [
    'Jó: restriktív fiskális politika. Ha G csökken, az IS balra tolódik (51. dia).',
    'Nem ez a várt válasz: a határhajlandóság változása a görbe MEREDEKSÉGÉT változtatja (elforgatja), nem párhuzamosan tolja el.',
    'Nem jó: a kamatérzékenység is a meredekséget változtatja, a görbe elfordul.'
  ],
  a: 'Ha a város lemondja a megrendeléseit, minden kamatszint mellett kevesebb a vásárlás. Az egész görbe balra, a kisebb jövedelem felé csúszik.',
  b: 'A megszorítás (restriktív fiskális politika) hatását mutatja: kevesebb állami költés, kisebb termelés.',
  c: 'Ha G csökken vagy T nő (restriktív fiskális politika), akkor Y csökken adott kamatláb mellett, az IS-görbe balra tolódik (51. dia).',
  d: 'Tipikus hiba: a tolódást és az elfordulást összekeverni. A görbét az autonóm tételek (G, T, TR) tolják el. A ĉ és az a paraméter a meredekséget alakítja.'
},
{
  id: 'e65', topic: 'is', src: '53. dia', kind: 'single', basis: 'D',
  q: 'Melyik okozhatja az IS-görbe jobbra tolódását?',
  opts: ['Adócsökkentés', 'Kamatláb csökkenése', 'Kamatláb növelése', 'Kormányzati kiadások csökkentése'],
  ans: 0,
  ow: [
    'Jó: expanzív fiskális politika, az IS jobbra tolódik.',
    'Nem jó: a kamatláb változása az IS-görbén való LÉPKEDÉS, nem tolódás (50. dia).',
    'Nem jó: ez is csak mozgás a görbén, ráadásul a kisebb jövedelem felé.',
    'Nem jó: ez balra tolja az IS-t.'
  ],
  a: 'A kamat a görbe tengelyén van: ha változik, a görbén csúszol fel-le. Az adócsökkentés viszont kívülről jön, és az egész görbét arrébb teszi.',
  b: 'A vizsgán gyakori csapda a mozgás és a tolódás megkülönböztetése.',
  c: 'Ha a kamatláb változik, lépkedünk az IS-görbén. Ha adott kamatláb mellett fiskális politikai beavatkozás történik, az IS-görbe tolódik (50. dia). Adócsökkentés: jobbra.',
  d: 'Tipikus hiba: a „kamatláb csökkenése" választ jelölni, mert az is növeli a jövedelmet. Növeli, de a görbe mentén, a görbe a helyén marad.'
},

/* ───────────── 11. IS–LM, gazdaságpolitika, államadósság ───────────── */
{
  id: 'e66', topic: 'islm', src: '39. dia (kitöltött minta)', kind: 'multi', basis: 'P',
  q: 'Az állam restriktív monetáris politikája…',
  opts: ['csökkenti a pénzkínálatot.', 'növeli a pénzkínálatot.', 'növeli az egyensúlyi kamatlábat a pénzpiacon.', 'csökkenti az egyensúlyi kamatlábat a pénzpiacon.'],
  ans: [0, 2],
  ow: [
    'Jó: restriktív = szigorító, a pénzmennyiséget csökkenti.',
    'Nem jó: ez az expanzív monetáris politika.',
    'Jó: kevesebb pénz, drágább hitel, magasabb kamat.',
    'Nem jó: a kamatot az expanzív politika csökkenti.'
  ],
  a: 'Ha a jegybank elzárja a pénzcsapot, kevesebb pénz kering. Ami ritka, az drága: a pénz „ára", a kamat felmegy.',
  b: 'Így fékezi a jegybank az inflációt: kevesebb pénz, magasabb kamat, kevesebb vásárlás.',
  c: 'Restriktív monetáris politika: irányadó kamat növelése, állampapír-eladás, tartalékráta növelése, ami a pénzmennyiséget csökkenti (44. dia). Hatása: nő a kamatláb, csökken az egyensúlyi kibocsátás (54. dia).',
  d: 'Tipikus hiba: csak egy választ jelölni. A pénzkínálat csökkenése és a kamat emelkedése együtt jár, mindkettő helyes.'
},
{
  id: 'e67', topic: 'islm', src: '39. és 55. dia (a 39. dián bejelölve)', kind: 'single', basis: 'P',
  q: 'Hogyan módosul a restriktív fiskális politika hatására az áru-és pénzpiac egyensúlya?',
  opts: ['Az egyensúlyi jövedelem csökken, az egyensúlyi kamatláb nő', 'Az egyensúlyi jövedelem csökken, az egyensúlyi kamatláb csökken', 'Az egyensúlyi jövedelem nő, az egyensúlyi kamatláb nő', 'Az egyensúlyi jövedelem nő, az egyensúlyi kamatláb csökken'],
  ans: 1,
  ow: [
    'Nem jó: ez a restriktív MONETÁRIS politika hatása (LM balra).',
    'Jó: az IS balra tolódik, a metszéspont lejjebb és balra kerül: kisebb jövedelem, kisebb kamat.',
    'Nem jó: ez az expanzív fiskális politika hatása.',
    'Nem jó: ez az expanzív monetáris politika hatása.'
  ],
  a: 'Az állam kevesebbet költ. Kevesebb a megrendelés, csökken a termelés és a jövedelem. Kisebb jövedelem mellett kevesebb pénz kell a vásárlásokhoz, ezért a pénz „ára", a kamat is lemegy.',
  b: 'A megszorítások hatását mutatja meg. A vizsgán a négy politika hatását biztosan kérdezik.',
  c: 'Restriktív fiskális politika: csökken az egyensúlyi jövedelem, csökken a kamatláb (54. dia). Az IS-görbe balra tolódik az LM mentén.',
  d: 'Tipikus hiba: a fiskális és a monetáris politika összekeverése. Fiskálisnál az IS mozog az LM mentén, ami felfelé lejt, ezért a jövedelem és a kamat EGY irányba megy.'
},
{
  id: 'e68', topic: 'islm', src: '55. dia', kind: 'single', basis: 'D',
  q: 'Hogyan módosul az expanzív fiskális politika hatására az áru-és pénzpiac egyensúlya?',
  opts: ['Az egyensúlyi jövedelem csökken, az egyensúlyi kamatláb nő', 'Az egyensúlyi jövedelem csökken, az egyensúlyi kamatláb csökken', 'Az egyensúlyi jövedelem nő, az egyensúlyi kamatláb nő', 'Az egyensúlyi jövedelem nő, az egyensúlyi kamatláb csökken'],
  ans: 2,
  ow: [
    'Nem jó: ez a restriktív monetáris politika hatása.',
    'Nem jó: ez a restriktív fiskális politika hatása.',
    'Jó: az IS jobbra tolódik, a metszéspont feljebb és jobbra kerül: nagyobb jövedelem, nagyobb kamat.',
    'Nem jó: ez az expanzív monetáris politika hatása.'
  ],
  a: 'Az állam többet költ. Több a megrendelés, nő a termelés és a jövedelem. Nagyobb jövedelem mellett több pénz kell a vásárlásokhoz, de a pénz mennyisége nem nőtt, ezért drágul: nő a kamat.',
  b: 'Megmutatja az élénkítés árát is: a magasabb kamat visszafogja a magánberuházásokat (kiszorító hatás).',
  c: 'Expanzív fiskális politika: nő az egyensúlyi jövedelem, nő a kamatláb (54. dia). Az IS-görbe jobbra tolódik.',
  d: 'Tipikus hiba: azt gondolni, hogy az „élénkítés" kamatcsökkenéssel jár. Az a monetáris élénkítés. A fiskális élénkítés a kamatot emeli.'
},
{
  id: 'e69', topic: 'islm', src: '56. dia', kind: 'single', basis: 'D',
  q: 'Hogyan módosul az expanzív monetáris politika hatására a pénz-és árupiac egyensúlya?',
  opts: ['Az egyensúlyi kamatláb csökken, az egyensúlyi jövedelem nő', 'Az egyensúlyi kamatláb csökken, az egyensúlyi jövedelem csökken', 'Az egyensúlyi kamatláb nő, az egyensúlyi jövedelem nő', 'Az egyensúlyi kamatláb nő, egyensúlyi jövedelem csökken'],
  ans: 0,
  ow: [
    'Jó: az LM jobbra tolódik. Több pénz, olcsóbb hitel, több beruházás, nagyobb jövedelem.',
    'Nem jó: ez a restriktív fiskális politika hatása.',
    'Nem jó: ez az expanzív fiskális politika hatása.',
    'Nem jó: ez a restriktív monetáris politika hatása.'
  ],
  a: 'A jegybank megnyitja a pénzcsapot. Több a pénz, ezért olcsóbb a hitel. A pék felveszi a hitelt új kemencére, többet termel, nő a jövedelem.',
  b: 'Így élénkíti a jegybank a gazdaságot. A hatás a kamaton keresztül jut el az árupiacra.',
  c: 'Expanzív monetáris politika hatása: csökken a kamatláb (megtisztul a pénzpiac), nő az egyensúlyi kibocsátás (54. dia). Az LM-görbe jobbra tolódik.',
  d: 'Tipikus hiba: a jövedelmet és a kamatot egy irányba mozgatni. Monetáris politikánál az LM mozog az IS mentén, ami lefelé lejt, ezért a kettő ELLENTÉTESEN változik.'
},
{
  id: 'e70', topic: 'islm', src: '56. dia', kind: 'single', basis: 'D',
  q: 'Hogyan módosul a restriktív monetáris politika hatására a pénz-és árupiac egyensúlya?',
  opts: ['Az egyensúlyi kamatláb csökken, az egyensúlyi jövedelem nő', 'Az egyensúlyi kamatláb csökken, az egyensúlyi jövedelem csökken', 'Az egyensúlyi kamatláb nő, az egyensúlyi jövedelem nő', 'Az egyensúlyi kamatláb nő, egyensúlyi jövedelem csökken'],
  ans: 3,
  ow: [
    'Nem jó: ez az expanzív monetáris politika hatása.',
    'Nem jó: ez a restriktív fiskális politika hatása.',
    'Nem jó: ez az expanzív fiskális politika hatása.',
    'Jó: az LM balra tolódik. Kevesebb pénz, drágább hitel, kevesebb beruházás, kisebb jövedelem.'
  ],
  a: 'A jegybank elzárja a pénzcsapot. Kevesebb a pénz, drágább a hitel. A pék nem vesz új kemencét, kevesebbet termel, csökken a jövedelem.',
  b: 'Így fékezi a jegybank az inflációt. Az ára a kisebb termelés.',
  c: 'Restriktív monetáris politika hatása: nő a kamatláb, csökken az egyensúlyi kibocsátás (54. dia). Az LM-görbe balra tolódik.',
  d: 'Tipikus hiba: a „restriktív" szó miatt mindent csökkenőnek jelölni. A pénz mennyisége csökken, de az ÁRA (a kamat) éppen nő.'
},
{
  id: 'e71', topic: 'islm', src: '56. dia', kind: 'single', basis: 'N',
  q: 'Mi történik ha a restriktív fiskális politikai beavatkozást egy expanzív monetáris politikai döntés követ?',
  opts: ['Az egyensúlyi jövedelem csökken, az egyensúlyi kamatláb csökken', 'Az egyensúlyi jövedelem csökken, az egyensúlyi kamatláb nő', 'Az egyensúlyi jövedelem nem változik, az egyensúlyi kamatláb csökken'],
  ans: 2,
  warn: 'Bizonytalan válasz. A kamatláb biztosan csökken (mindkét lépés csökkenti). A jövedelem változása viszont attól függ, melyik beavatkozás az erősebb: a fiskális szigorítás csökkenti, a monetáris élénkítés növeli. A feladat valószínűleg arra gondol, hogy a két hatás kiegyenlíti egymást, ezért a harmadik választ jelöltem. Az első válasz akkor lenne igaz, ha a fiskális hatás az erősebb.',
  ow: [
    'Csak akkor igaz, ha a fiskális szigorítás hatása erősebb a monetáris élénkítésénél. A kamat csökkenése rendben van.',
    'Nem jó: a kamatláb nem nőhet, mert mindkét beavatkozás lefelé viszi.',
    'Ez a valószínű várt válasz: a jövedelemre gyakorolt két ellentétes hatás kioltja egymást, a kamat pedig kétszer is csökken.'
  ],
  a: 'Az állam kevesebbet költ (fék), a jegybank viszont olcsóbbá teszi a hitelt (gáz). A termelésre az egyik lefelé, a másik felfelé hat, kioltják egymást. A kamatot viszont mindkettő lefelé húzza.',
  b: 'Így lehet a költségvetési hiányt úgy csökkenteni, hogy a gazdaság ne essen vissza: a jegybank ellensúlyozza a megszorítást.',
  c: 'Restriktív fiskális politika: Y csökken, r csökken. Expanzív monetáris politika: r csökken, Y nő (54. dia). Együtt: a kamatláb egyértelműen csökken, a jövedelemre gyakorolt hatások ellentétesek, kiegyenlíthetik egymást.',
  d: 'Tipikus hiba: csak az első lépést (a fiskálisat) figyelembe venni. Mindkét görbe mozog: az IS balra, az LM jobbra. Rajzold le, és nézd meg az új metszéspontot.'
},
{
  id: 'e72', topic: 'islm', src: '39. dia (kitöltött minta)', kind: 'tf', basis: 'P',
  q: 'Az állam által a magánszektornak eladott értékpapírok hatására a gazdaságban emelkedhet a kamatláb, ez pedig csökkenti a beruházásokat és a keresletet, érvényesülhet a kiszorító hatás.',
  ans: true,
  fix: 'A dia mintájában „igaz" szerepel. Ez a kiszorító hatás leírása: az állami hitelfelvétel megemeli a kamatot, ami visszafogja a magánberuházást.',
  a: 'Ha az állam sok kölcsönt kér (állampapírt ad el), a kölcsönadható pénzért verseny lesz, és drágul a hitel. A pék emiatt nem tud olcsón hitelt felvenni a kemencére: az állam „kiszorította".',
  b: 'Megmutatja, hogy az állami költekezés nem ingyen van: egy része a magánberuházások helyére lép.',
  c: 'Kiszorító hatás: az állam a hiány finanszírozására értékpapírt ad el a magánszektornak, ettől emelkedik a kamatláb, ami csökkenti a beruházásokat és a keresletet.',
  d: 'Tipikus hiba: a hosszú mondat valamelyik lépésénél elakadni. Kövesd a láncot: állampapír-eladás, kamat nő, beruházás csökken. Mindhárom lépés stimmel.'
},
{
  id: 'e73', topic: 'islm', src: '37. dia (kitöltött minta)', kind: 'single', basis: 'P',
  q: 'Az államadósság állománya megegyezik…',
  opts: ['az adott időszaki költségvetési deficittel.', 'a nemzetgazdaság magánszektorában mért adott időszaki adósságállománnyal.', 'a nem állami szektor állammal szembeni követeléseinek összértékével.', 'a költségvetés kiadásainak és adóbevételeinek különbségével.'],
  ans: 2,
  ow: [
    'Nem jó: a deficit egy időszak hiánya (flow). Az adósság az évek alatt felhalmozott tartozás (stock).',
    'Nem jó: ez a magánszektor saját adóssága, nem az államé.',
    'Jó: amivel az állam tartozik, azt valaki követeli tőle. A két összeg ugyanaz, csak két oldalról nézve.',
    'Nem jó: ez megint az egy időszaki hiány (deficit) leírása.'
  ],
  a: 'Ha tartozol a barátodnak 500 forinttal, akkor a barátodnak 500 forint követelése van veled szemben. Az állam adóssága ugyanígy mások követelése.',
  b: 'A deficit és az adósság megkülönböztetése alapvető: a deficit olyan, mint a csapból folyó víz, az adósság a kádban összegyűlt víz.',
  c: 'Az államadósság állománya megegyezik a nem állami szektor állammal szembeni követeléseinek összértékével. Állományi (stock) mutató, szemben a költségvetési deficittel, ami folyamat (flow).',
  d: 'Tipikus hiba: a deficitet és az adósságot összekeverni. Két válasz is a deficitet írja le („adott időszaki", „kiadások és bevételek különbsége"), ezek a csapdák.'
},

/* ───────────── 12. Zárt és nyitott gazdaság ───────────── */
{
  id: 'e74', topic: 'nyitott', src: '57. dia', kind: 'tf', basis: 'N',
  q: 'A zárt gazdaság kapcsolódik társadalmi-gazdasági szempontból a világgazdasághoz.',
  ans: false,
  fix: 'A zárt gazdaság éppen attól zárt, hogy NEM kapcsolódik a világgazdasághoz.',
  a: 'Mint egy sziget, ahova nem jár hajó: mindent maguknak termelnek, semmit nem adnak el és nem vesznek kívülről.',
  b: 'A makro modellek először a zárt gazdaságot nézik (háromszektoros modell), mert egyszerűbb. Utána jön a külföld.',
  c: 'A zárt gazdaság nem áll kapcsolatban a világgazdasággal: nincs export, import, nemzetközi tőke- és munkaerő-áramlás.',
  d: 'Tipikus hiba: figyelmetlenül olvasni, és a nyitott gazdaság meghatározását a zártra is igaznak venni.'
},
{
  id: 'e75', topic: 'nyitott', src: '57. dia', kind: 'tf', basis: 'N',
  q: 'A nyitott gazdaság nem vásárol én nem ad el részvényeket, kötvényeket, vagy más pénzügyi eszközöket más országoknak.',
  ans: false,
  fix: 'A nyitott gazdaság igenis kereskedik pénzügyi eszközökkel is a külfölddel. Az állítás a zárt gazdaságra lenne igaz.',
  a: 'A nyitott ország olyan, mint a nyitott piac: nemcsak almát, hanem „papírokat" (részvényt, kötvényt) is lehet adni-venni a szomszéd országgal.',
  b: 'A nyitottság nem csak áruforgalmat jelent. A tőke áramlása legalább annyira fontos.',
  c: 'A nyitott gazdaság árukat, szolgáltatásokat és pénzügyi eszközöket (részvényt, kötvényt) is ad el és vásárol más országoktól.',
  d: 'Tipikus hiba: a tagadást nem észrevenni a mondatban („nem vásárol és nem ad el"). (A dián elírás van: „én" az „és" helyett.)'
},
{
  id: 'e76', topic: 'nyitott', src: '57. dia', kind: 'tf', basis: 'N',
  q: 'A zárt gazdaság állampolgárai nem mehetnek más országokba dolgozni.',
  ans: true,
  fix: 'A zárt gazdaságban nincs semmilyen gazdasági kapcsolat a külfölddel, így munkaerő-áramlás sincs.',
  a: 'A szigetről nem megy hajó: nemcsak árut nem visznek ki, de dolgozni sem tud senki átmenni a másik szigetre.',
  b: 'Ebből következik, hogy zárt gazdaságban nincs külföldről származó jövedelem, tehát a GDP és a GNI megegyezik.',
  c: 'Zárt gazdaságban nincs nemzetközi áru-, tőke- és munkaerő-áramlás, az állampolgárok nem vállalnak munkát külföldön.',
  d: 'Tipikus hiba: a zártságot csak az árukereskedelemre érteni. A modellben a tényezők (munka, tőke) áramlása is hiányzik.'
},
{
  id: 'e77', topic: 'nyitott', src: '57. dia', kind: 'tf', basis: 'D',
  q: 'Zárt gazdaságban GDP≠GNI.',
  ans: false,
  fix: 'Zárt gazdaságban nincs külföldiek belföldi és belföldiek külföldi jövedelme, ezért GDP = GNI.',
  a: 'Ha a szigeten csak szigetlakók dolgoznak, és ők sem dolgoznak máshol, akkor amit a szigeten megtermeltek, pontosan az a szigetlakók jövedelme.',
  b: 'Megmutatja, miből adódik a GDP és a GNI különbsége: kizárólag a külfölddel kapcsolatos jövedelmekből.',
  c: 'GNI = GDP − külföldiek belföldi jövedelme + belföldiek külföldi jövedelme (23. dia). Zárt gazdaságban mindkét korrekciós tétel nulla, ezért GDP = GNI.',
  d: 'Tipikus hiba: nem észrevenni az áthúzott egyenlőségjelet (≠ = „nem egyenlő").'
},

/* ───── A mappa képernyőképeiről (Ismétlő kérdések_12) – nem a PDF-ből ───── */
{
  id: 'k01', topic: 'nyitott', src: 'Ismétlő kérdések_12, 1. kérdés (képernyőkép)', kind: 'tf', basis: 'N', extra: true,
  q: 'Az árfolyam egy külföldi fizetőeszköz ára hazai fizetőeszközben kifejezve.',
  ans: true,
  fix: 'Ez a (nominális) árfolyam meghatározása. Például 1 euró = 400 forint.',
  a: 'A pénzváltónál kiírják: 1 euró 400 forint. Ennyi forintot kell adnod egy euróért. Az euró „ára" forintban.',
  b: 'Az árfolyam dönti el, mennyibe kerül nekünk a külföldi áru, és a külföldieknek a miénk.',
  c: 'Nominális árfolyam: egy egység külföldi fizetőeszköz ára hazai fizetőeszközben kifejezve.',
  d: 'Tipikus hiba: a reálárfolyammal keverni. A nominális árfolyam PÉNZT vált pénzre, a reálárfolyam TERMÉKET termékre.'
},
{
  id: 'k02', topic: 'nyitott', src: 'Ismétlő kérdések_12, 2. kérdés (képernyőkép)', kind: 'tf', basis: 'N', extra: true,
  q: 'A nyitott gazdaságban a kiadások három összetevőre bonthatók: fogyasztás, beruházás, kormányzati vásárlások.',
  ans: false,
  fix: 'Nyitott gazdaságban NÉGY összetevő van: fogyasztás, beruházás, kormányzati vásárlások és a nettó export. A három összetevő a zárt gazdaságra igaz.',
  a: 'A pék kenyerét megveheti a család, egy másik cég, az állam, és nyitott gazdaságban egy külföldi vevő is. Ez a negyedik vásárló hiányzik a felsorolásból.',
  b: 'A nyitott gazdaság alapegyenlete: Y = C + I + G + NX. Ebből indul minden nyitott gazdasági levezetés.',
  c: 'Nyitott gazdaságban a kiadások négy összetevője: fogyasztás (C), beruházás (I), kormányzati vásárlások (G) és nettó export (NX = EX − IM).',
  d: 'Tipikus hiba: a zárt gazdaságnál megszokott C + I + G-t gondolkodás nélkül elfogadni. Figyeld a „nyitott" szót.'
},
{
  id: 'k03', topic: 'nyitott', src: 'Ismétlő kérdések_12, 3. kérdés (képernyőkép)', kind: 'tf', basis: 'N', extra: true,
  q: 'Kis nyitott gazdaság esetén a belföldi kamatláb megegyezik a nemzetközi kamatlábbal.',
  ans: true,
  fix: 'A kis nyitott gazdaság túl kicsi ahhoz, hogy a világpiaci kamatot befolyásolja. A tőke szabadon áramlik, ezért a belföldi kamat a nemzetközihez igazodik.',
  a: 'A kis zöldséges nem szabhat más árat, mint a nagy piac: ha drágábban adná, senki nem venne tőle, ha olcsóbban, mindent elvinnének. A kis ország ugyanígy „átveszi" a világ kamatát.',
  b: 'Emiatt a kis nyitott gazdaságban a kamat adottság, nem a belföldi pénzpiac alakítja ki, mint a zárt IS–LM modellben.',
  c: 'Kis nyitott gazdaságban, tökéletes tőkemobilitás mellett a belföldi kamatláb megegyezik a nemzetközi (világpiaci) kamatlábbal.',
  d: 'Tipikus hiba: a zárt gazdaság logikáját alkalmazni, ahol a kamatot a belföldi pénzkereslet és pénzkínálat határozza meg.'
},
{
  id: 'k04', topic: 'nyitott', src: 'Ismétlő kérdések_12, 4. kérdés (képernyőkép)', kind: 'tf', basis: 'N', extra: true,
  q: 'A nyitott gazdaságban a nettó export egyenlő a nettó külföldi beruházásokkal.',
  ans: true,
  fix: 'Amennyivel többet adunk el külföldre, mint amennyit veszünk, annyit fektetünk be (adunk kölcsön) külföldön. NX = nettó külföldi beruházás.',
  a: 'Ha a szomszédnak 1000 forintért adsz el almát, de tőle csak 700-ért veszel körtét, 300 forinttal tartozik neked. Ez a 300 a te „befektetésed" nála.',
  b: 'Ez köti össze az áruk és a tőke nemzetközi áramlását: a kereskedelmi többlet mindig tőkekivitellel jár együtt.',
  c: 'Nyitott gazdaságban a nettó export megegyezik a nettó külföldi beruházással (nettó tőkekiáramlással): NX = S − I.',
  d: 'Tipikus hiba: az áruk és a pénz áramlását külön dolognak tekinteni. A kettő egymás tükörképe.'
},
{
  id: 'k05', topic: 'nyitott', src: 'Ismétlő kérdések_12, 5. kérdés (képernyőkép)', kind: 'tf', basis: 'N', extra: true,
  q: 'Egy kis nyitott gazdaságban, ha az export 5 milliárd dollár, az import pedig 7 milliárd dollár, akkor tőkekiáramlás következik be.',
  ans: false,
  fix: 'NX = 5 − 7 = −2 milliárd. A nettó export negatív, vagyis az ország többet vesz, mint amennyit elad. A különbséget külföldi forrásból fedezi: tőke ÁRAMLIK BE, nem ki.',
  a: 'Ha 700-ért veszel a szomszédtól, de csak 500-ért adsz el neki, 200 forintot kölcsön kell kérned tőle. A pénz hozzád jön (beáramlik), nem tőled megy.',
  b: 'A kereskedelmi hiányt mindig valakinek finanszíroznia kell. Ezért jár együtt a külkereskedelmi deficit a külföldi eladósodással.',
  c: 'NX = EX − IM = 5 − 7 = −2 milliárd dollár. Mivel a nettó export egyenlő a nettó tőkekiáramlással, a negatív érték tőkebeáramlást jelent.',
  d: 'Tipikus hiba: azt gondolni, hogy „sok pénz megy ki importra, tehát tőke áramlik ki". Az import ára nem tőkekiáramlás. A hiányt külföldi tőke bejövetele fedezi.'
},
{
  id: 'k06', topic: 'nyitott', src: 'Ismétlő kérdések_12, 6. kérdés (képernyőkép)', kind: 'tf', basis: 'N', extra: true,
  q: 'A reálárfolyam megmutatja, hogy milyen arányban lehet az egyik ország termékeit a másik ország termékeire cserélni.',
  ans: true,
  fix: 'Ez a reálárfolyam meghatározása: a két ország termékeinek cserearánya.',
  a: 'Nem az a kérdés, hány forint egy euró, hanem az, hogy hány magyar kifliért kapsz egy osztrák kiflit.',
  b: 'A reálárfolyam mutatja meg, mennyire versenyképesek egy ország termékei külföldön.',
  c: 'Reálárfolyam: a két ország termékeinek relatív ára, vagyis az az arány, amelyben az egyik ország termékei a másik ország termékeire cserélhetők.',
  d: 'Tipikus hiba: a nominális árfolyammal keverni. Reál = termék termékre, nominális = pénz pénzre.'
}
);
