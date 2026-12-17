/* Elméleti kérdések 1/3 – a vizsgafelkészítő PDF 7–18. és 22. diájáról.
   A kérdések és a válaszlehetőségek szövege az eredeti.
   basis: 'P' = a PDF megadja a választ, 'D' = a PDF összefoglaló diájából levezethető,
          'N' = a mappában nincs rá forrás, a válasz általános makroökonómiai tudásból származik. */
'use strict';

THEORY.push(
/* ───────────── 1. Közgazdász eszköztára ───────────── */
{
  id: 'e01', topic: 'eszkoztar', src: '7. dia', kind: 'multi', basis: 'N',
  q: 'Az alábbi témakörök közül melyeket tanulmányozzuk a makroökonómia eszközrendszerével?',
  opts: ['Magyarország kibocsátásának növekedése', 'Egy háztartás fogyasztása', 'Az AUDI piaci részesedése', 'Lajos megtakarítási szokásai', 'Az árupiac egyensúlya'],
  ans: [0, 4],
  ow: [
    'Jó: az egész ország termeléséről szól, ez makro.',
    'Nem jó: EGY háztartásról szól, az egyedi szereplő a mikroökonómia témája.',
    'Nem jó: EGY cég és egy piac részesedése, ez mikro.',
    'Nem jó: EGY ember döntése, ez mikro.',
    'Jó: az árupiac az ország összes árujának piaca egyben (összesített, aggregált piac), ez makro.'
  ],
  a: 'A mikro olyan, mint amikor nagyítóval egyetlen hangyát nézel. A makro olyan, mint amikor az egész hangyabolyt nézed messziről. Egy család vagy egy cég a „hangya", az egész ország a „boly".',
  b: 'Azért fontos, mert más kérdésre más eszköz kell. Az ország növekedését nem lehet egy család pénztárcájából megérteni.',
  c: 'A makroökonómia a gazdaság egészét, az összesített (aggregált) nagyságokat vizsgálja: kibocsátás, árupiac, pénzpiac, munkanélküliség, infláció. A mikroökonómia az egyes szereplők (háztartás, vállalat) döntéseit és az egyes termékek piacát.',
  d: 'Tipikus hiba: a fogyasztás és a megtakarítás szó láttán rögtön makrót jelölni. Az ország ÖSSZES fogyasztása makro, de EGY háztartásé vagy Lajosé mikro. A „melyeket" szó jelzi, hogy több jó válasz van.'
},
{
  id: 'e02', topic: 'eszkoztar', src: '8. dia', kind: 'classify', basis: 'N',
  q: 'Normatív vagy pozitív (leíró) állítások-e az alábbiak?',
  cats: ['Normatív', 'Pozitív (leíró)'],
  items: [
    { t: 'A gazdaságban a munkanélküliség minimális szintje (2-3%) szükséges', cat: 0, why: 'A „szükséges" szó értékítélet: azt mondja, minek KELL lennie.' },
    { t: 'Az elmúlt negyedévben a munkanélküliség szintje 7% volt', cat: 1, why: 'Tényt közöl, ami adatból ellenőrizhető.' },
    { t: 'Az erős belső kereslet miatt a lakossági fogyasztás is élénkült, annál is inkább, mivel járványügyi korlátozások már alig terhelték ezt az időszakot', cat: 1, why: 'Leírja, mi történt és miért. Nem mond véleményt arról, hogy ez jó-e.' },
    { t: 'A GDP-t korrigálni szükséges a munkanapok számával', cat: 0, why: 'Megint a „szükséges": előírja, mit kellene tenni.' }
  ],
  a: 'Pozitív állítás: „Kint esik az eső." Ki lehet nézni az ablakon, és eldől, igaz-e. Normatív állítás: „Esernyőt kellene vinned." Ez tanács, vélemény.',
  b: 'Azért fontos, mert a tényekről adatokkal lehet vitatkozni, a véleményekről nem. Egy közgazdásznak tudnia kell, mikor beszél tényről és mikor értékítéletről.',
  c: 'A pozitív (leíró) közgazdaságtan azt vizsgálja, mi van és miért. A normatív közgazdaságtan azt, minek kellene lennie, értékítéletet tartalmaz.',
  d: 'Tipikus hiba: azt hinni, hogy ami számot tartalmaz, az biztosan pozitív. Az első állításban is van szám (2-3%), mégis normatív, mert azt mondja, hogy „szükséges". A hosszú, bonyolult mondat (a harmadik) sem lesz ettől normatív.'
},
{
  id: 'e03', topic: 'eszkoztar', src: '8. dia', kind: 'single', basis: 'N',
  q: 'Melyik példa szemlélteti az erőforrások korlátozott mennyiségét?',
  opts: ['Egy városban csökken az utcai parkolóhelyek száma, és egyre nehezebb parkolót találni.', 'A háztartások egyre több élelmiszert vásárolnak az üzletekben.', 'A vállalatok növelik a termelésüket a növekvő kereslet kielégítésére.', 'Egyik sem'],
  ans: 0,
  ow: [
    'Jó: kevesebb parkoló van, mint amennyi autós szeretne parkolni. Ez a szűkösség.',
    'Nem jó: ez a fogyasztás növekedése, nem arról szól, hogy valamiből kevés van.',
    'Nem jó: itt éppen bővíteni tudják a termelést, tehát nem ütköznek korlátba.',
    'Nem jó, mert a parkolós példa pontosan a korlátozottságot mutatja.'
  ],
  a: 'Ha öt gyerek van és három szelet torta, valaki nem kap. A parkolóhely is ilyen: többen akarnak parkolni, mint ahány hely van.',
  b: 'A szűkösség a közgazdaságtan kiindulópontja. Ha mindenből végtelen sok lenne, nem kellene választani és gazdálkodni.',
  c: 'Szűkösség: a rendelkezésre álló erőforrások mennyisége kisebb, mint amennyi a szükségletek kielégítéséhez kellene. A parkolóhelyek fogyása ezt szemlélteti.',
  d: 'Tipikus hiba: a „több vásárlás" vagy „több termelés" mondatokban szűkösséget látni. Azok növekedésről szólnak, nem hiányról.'
},
{
  id: 'e04', topic: 'eszkoztar', src: '9. dia', kind: 'single', basis: 'N',
  q: 'Az alábbiak közül melyik sorolható a tőke erőforrásokhoz?',
  opts: ['Ipari ingatlan állomány', 'A rezidensek külföldi közvetlen tőkebefektetései', 'Szakképzett munkaerő-állomány', 'Mezőgazdasági földterületek'],
  ans: 0,
  ow: [
    'Jó: a gyárépület ember által készített, termelésre használt eszköz, vagyis tőke.',
    'Nem jó: ez pénzügyi befektetés külföldön. A neve „tőkebefektetés", de nem termelésre használt eszköz itthon.',
    'Nem jó: ez a munka erőforrás.',
    'Nem jó: a föld természeti erőforrás.'
  ],
  a: 'A pékségben a kemence és az épület a tőke: ezeket valaki megépítette, hogy sütni lehessen velük. A pék a munka, a búzaföld a természeti erőforrás.',
  b: 'A termelési tényezők csoportosítása minden későbbi modell alapja (például a beruházás a tőkeállományt növeli).',
  c: 'Tőke: a termelésben felhasznált, korábban megtermelt eszközök (gépek, épületek, berendezések). Az ipari ingatlan állomány ide tartozik.',
  d: 'Tipikus hiba: a „tőke" szóról pénzre gondolni, és a „tőkebefektetés" szót tartalmazó választ jelölni. A közgazdaságtani tőke nem pénz, hanem gép és épület. Az elnevezés a csapda.'
},
{
  id: 'e05', topic: 'eszkoztar', src: '9. dia', kind: 'single', basis: 'N',
  q: 'Laura egy vállalkozás jövedelmezőségét vizsgálja és arra keres választ, hogy mely tényezők befolyásolják azt. Melyik az alábbi tényezők közül exogén változó a jövedelmezőségi modelljében?',
  opts: ['A vállalkozás reklámköltségei.', 'A fogyasztók vásárlási szokásai.', 'A vállalkozás bevételei.', 'Egyik sem'],
  ans: 1,
  ow: [
    'Nem jó: a reklámköltségről a vállalkozás maga dönt, a modellen belül alakul.',
    'Jó: a vevők szokásai kívülről adottak, a vállalkozás nem maga határozza meg őket.',
    'Nem jó: a bevétel a modell eredménye, belül dől el (endogén).',
    'Nem jó, mert a vásárlási szokások külső adottság.'
  ],
  a: 'Ha limonádét árulsz, a modelled kiszámolja a bevételedet. Az viszont, hogy a szomszédok szeretik-e a limonádét, kívülről jön: ezt nem a te számolásod dönti el.',
  b: 'Minden modellnél tudni kell, mit kapunk készen (exogén) és mit számolunk ki (endogén). Az IS–LM-ben például a kormányzati vásárlás exogén, a jövedelem endogén.',
  c: 'Exogén változó: a modellen kívül meghatározott, adottságként kezelt változó. Endogén változó: értékét a modell határozza meg. A fogyasztók vásárlási szokásai a vállalkozás modelljében külső adottság.',
  d: 'Tipikus hiba: az exogént azzal keverni, ami „fontos" vagy „befolyásoló". A bevétel is befolyásolja a jövedelmezőséget, de a modellen belül alakul ki, ezért endogén.'
},
{
  id: 'e06', topic: 'eszkoztar', src: '9. dia', kind: 'single', basis: 'N',
  q: 'Melyik komparatív statikus elemzés?',
  opts: ['Egy vállalat negyedéves eredményjelentéseiben bekövetkezett éves változások tanulmányozása.', 'Az olajárak hirtelen emelkedésének a légitársaságok nyereségességére gyakorolt hatásának elemzése.', 'A piacon ma kapható különböző okostelefon-modellek árainak összehasonlítása.', 'Az elektromos járművek iránti jövőbeli kereslet előrejelzése a következő évtizedre.'],
  ans: 1,
  ow: [
    'Nem jó: ez időbeli folyamat követése negyedévről negyedévre, vagyis dinamikus elemzés.',
    'Jó: egy külső változás (olajár) előtti és utáni állapotot hasonlít össze.',
    'Nem jó: egyetlen időpont (ma) állapotát nézi, ez statikus elemzés. Nincs „előtte–utána".',
    'Nem jó: időbeli pályát jelez előre, ez dinamikus elemzés.'
  ],
  a: 'Két fénykép: az egyik az olajár-emelés előtt készült a légitársaságról, a másik utána. Összehasonlítod a kettőt. Nem érdekel, mi történt közben percről percre.',
  b: 'A makro feladatok nagy része ilyen: „Mi történik az egyensúllyal, ha nő a kormányzati vásárlás?" Ez mind komparatív statika.',
  c: 'Komparatív statika: két egyensúlyi állapot összehasonlítása egy exogén változó megváltozása előtt és után, az átmenet folyamatának vizsgálata nélkül.',
  d: 'Tipikus hiba: a „komparatív = összehasonlító" szó miatt a telefonárak összehasonlítását választani. Ott nincs változás, csak egy pillanatkép. A kulcs az „előtte és utána".'
},
{
  id: 'e07', topic: 'eszkoztar', src: '12. dia', kind: 'tf', basis: 'N',
  q: 'A gazdálkodás legfőbb oka a telítettség.',
  ans: false,
  fix: 'A gazdálkodás oka a szűkösség: kevesebb erőforrás van, mint amennyi kellene. A telítettség éppen az ellenkezője (már mindenből elég van).',
  a: 'Azért osztod be a zsebpénzed, mert kevés, nem azért, mert túl sok. Ha jóllaktál (telítődtél), már nem kell gondolkodnod, mire költs.',
  b: 'Ez a közgazdaságtan alapgondolata: mivel minden szűkös, választani kell.',
  c: 'A gazdálkodás legfőbb oka a szűkösség: a szükségletek meghaladják a rendelkezésre álló erőforrásokat.',
  d: 'Tipikus hiba: gyorsan átfutni a mondatot, és a „legfőbb oka a…" után automatikusan igazat jelölni. Egyetlen szó (telítettség a szűkösség helyett) teszi hamissá.'
},
{
  id: 'e08', topic: 'eszkoztar', src: '12. dia', kind: 'tf', basis: 'N',
  q: 'A vállalatok pénzügyi befektetései a nem a tőke termelési tényezők közé sorolhatók.',
  ans: true,
  warn: 'A dián a mondat elírást tartalmaz („a nem a tőke"). Úgy értelmeztem, hogy az állítás: a pénzügyi befektetések NEM a tőke termelési tényezők közé sorolhatók. Így az állítás igaz. Ha a tanár más mondatot akart írni, a válasz is más lehet.',
  fix: 'A pénzügyi befektetés (részvény, kötvény) nem termelési tényező. A tőke mint termelési tényező gépeket, épületeket jelent.',
  a: 'Ha a pékség részvényt vesz, attól nem lesz több kemencéje. A részvény papír, nem lehet vele kenyeret sütni.',
  b: 'A makróban a „beruházás" is mindig gépet, épületet, készletet jelent, nem részvényvásárlást. Ezt jó már az elején megjegyezni.',
  c: 'A tőke termelési tényező a termelésben felhasznált reáleszközöket jelenti. A pénzügyi befektetések nem tartoznak a tőke termelési tényezők közé.',
  d: 'Tipikus hiba: a hétköznapi szóhasználat miatt („tőkét fektet be") a pénzügyi befektetést tőkének gondolni.'
},

/* ───────────── 2. Termelési lehetőségek görbéje ───────────── */
{
  id: 'e09', topic: 'tlh', src: '10. dia', kind: 'single', basis: 'N',
  q: 'Ha Makroland rendelkezésre álló munkaerőállománya 100 fő és földterülete 200 ha, akkor melyik pontban termel Pareto-hatékonyan?',
  opts: ['Ha 80 fő 150 ha földet művel meg', 'Ha 100 fő 200 ha földet művel meg', 'Ha 100 fő 150 ha földet művel meg'],
  ans: 1,
  ow: [
    'Nem jó: 20 ember és 50 hektár kihasználatlan, ez pazarlás.',
    'Jó: minden ember dolgozik és minden föld művelés alatt áll.',
    'Nem jó: az emberek mind dolgoznak, de 50 hektár föld parlagon marad.'
  ],
  a: 'Ha a pékségben öt pék és öt kemence van, akkor sütnek a legtöbbet, ha mind az öt pék dolgozik és mind az öt kemence megy. Ha egy kemence hideg marad, lehetne többet sütni.',
  b: 'A hatékonyság azt jelenti, hogy nem hagyunk kihasználatlan lehetőséget. A TLH-görbe pontjai ilyenek.',
  c: 'Pareto-hatékony a termelés, ha minden rendelkezésre álló erőforrást teljesen kihasználnak, így az egyik termékből csak a másik rovására lehet többet termelni. Ez a TLH-görbe pontjaira igaz.',
  d: 'Tipikus hiba: csak a munkaerőt nézni. A harmadik válaszban mind a 100 fő dolgozik, de a föld nincs teljesen kihasználva, ezért nem hatékony. MINDEN erőforrást nézni kell.'
},
{
  id: 'e10', topic: 'tlh', src: '10. dia', kind: 'single', basis: 'N',
  q: 'A ország és B ország választhat, hogy búzát vagy kukoricát termeszt. Ha A ország úgy dönt, hogy búzát termeszt, mekkora ennek a választásnak az alternatív költsége?',
  opts: ['A búza ültetésének és betakarításának költsége.', 'A búza eladásából származó bevétel.', 'A kukorica termesztéséből származó elmaradt hozam és bevétel.', 'A búza és a kukorica termesztéséből származó potenciális nyereség.'],
  ans: 2,
  ow: [
    'Nem jó: ez a búza kifizetett (számviteli) költsége, nem az, amiről lemondtak.',
    'Nem jó: ez az, amit nyernek a búzával, nem az, amit feladnak érte.',
    'Jó: a kukoricáról mondtak le, az ebből kieső hozam az alternatív költség.',
    'Nem jó: a kettőt egyszerre nem lehet megkapni, és a búza nyeresége nem lemondás.'
  ],
  a: 'Ha a zsebpénzedből fagyit veszel, az alternatív költség a csoki, amit nem vettél meg. Nem a fagyi ára, hanem amiről lemondtál.',
  b: 'Minden döntésnek van „rejtett ára": a legjobb elszalasztott lehetőség. Ezzel lehet eldönteni, megéri-e valamit csinálni.',
  c: 'Alternatív költség: a választás miatt feláldozott legjobb másik lehetőség értéke. Ha A ország búzát termeszt, az alternatív költség a kukorica termesztéséből származó elmaradt hozam és bevétel.',
  d: 'Tipikus hiba: a „költség" szó miatt a pénzben kifizetett kiadást (ültetés, betakarítás) választani. Az alternatív költség mindig a MÁSIK lehetőségről szól.'
},
{
  id: 'e11', topic: 'tlh', src: '11. dia', kind: 'single', basis: 'N',
  q: 'Ha szombaton Eszternek a dolgozatok javítása és a családjával töltött kirándulás között kell választania, akkor mi lesz a dolgozatok javításának alternatív költsége',
  opts: ['A családjával eltöltött idő', 'A dolgozatok javításával eltöltött idő', 'Egyik sem'],
  ans: 0,
  ow: [
    'Jó: ha javít, a kirándulásról (a családdal töltött időről) mond le.',
    'Nem jó: ez maga a választott tevékenység, nem az, amiről lemond.',
    'Nem jó, mert van lemondás: a családi kirándulás.'
  ],
  a: 'Egy szombat van, kétfelé nem lehet menni. Ha Eszter javít, a kirándulás marad el. Az elmaradt kirándulás a javítás „ára".',
  b: 'Az alternatív költség nem csak pénzben mérhető. Az idő is szűkös erőforrás.',
  c: 'A dolgozatjavítás alternatív költsége a feláldozott másik lehetőség: a családjával eltöltött idő.',
  d: 'Tipikus hiba: azt jelölni, amit Eszter csinál (a javítás idejét). Az alternatív költség mindig az, amit NEM csinál.'
},
{
  id: 'e12', topic: 'tlh', src: '11. dia', kind: 'single', basis: 'N',
  q: 'Ha két ország esetében egyforma y mennyiség jelenti az x termék egységének alternatív költségét, akkor',
  opts: ['nincs egyik termékben sem abszolút előnyük egymással szemben', 'nincs egyik termékben sem komparatív előnyük egymással szemben', 'y gyártásához azonos termelési tényező mennyiséget használnak fel', 'x terméket kisebb tényezőráfordítással állítják elő'],
  ans: 1,
  ow: [
    'Nem jó: abszolút előny ettől még lehet. Az egyik ország mindkét termékből termelhet többet úgy, hogy az arány ugyanaz.',
    'Jó: a komparatív előny az alternatív költségek KÜLÖNBSÉGÉBŐL fakad. Ha egyformák, nincs komparatív előny.',
    'Nem jó: az alternatív költség arány, a tényleges ráfordításról semmit nem mond.',
    'Nem jó: ebből a ráfordítás nagysága nem derül ki.'
  ],
  a: 'Két pék közül mindkettőnek 2 zsemlébe „kerül" egy kifli. Hiába cserélnének, egyikük sem jár jobban, mert ugyanaz a cserearányuk. Az egyik ettől még lehet gyorsabb mindenben.',
  b: 'A nemzetközi kereskedelem haszna a komparatív előnyből jön. Ha nincs különbség az alternatív költségekben, a szakosodás nem hoz hasznot.',
  c: 'Komparatív előnye annak az országnak van, amelyiknél a termék alternatív költsége kisebb. Ha az alternatív költségek megegyeznek, egyik országnak sincs komparatív előnye egyik termékben sem.',
  d: 'Tipikus hiba: az abszolút és a komparatív előny összekeverése. Az abszolút előny a termelt mennyiségről szól, a komparatív az alternatív költségről. Az egyforma alternatív költség csak a komparatív előnyt zárja ki.'
},
{
  id: 'e13', topic: 'tlh', src: '12. dia', kind: 'tf', basis: 'N',
  q: 'Ha Béla kétszer akkora mennyiségű fát vág ki azonos idő alatt mint Lajos és a bérük azonos, akkor Lajosnak abszolút előnye van Lajossal szemben.',
  ans: false,
  warn: 'A dián a mondat elírást tartalmaz („Lajosnak … Lajossal szemben"). Szó szerint véve hamis: az abszolút előny Béláé. Ha a vizsgán „Bélának abszolút előnye van Lajossal szemben" szerepel, az igaz.',
  fix: 'Aki azonos idő alatt többet termel, annak van abszolút előnye. Ez Béla, nem Lajos.',
  a: 'Ha a testvéred egy óra alatt kétszer annyi almát szed, mint te, akkor ő a jobb almaszedő. Neki van abszolút előnye.',
  b: 'Az abszolút előny a legegyszerűbb összehasonlítás: ki termel többet ugyanannyi erőforrásból.',
  c: 'Abszolút előnye annak a termelőnek van, aki azonos ráfordítással többet (vagy ugyanannyit kisebb ráfordítással) állít elő. Itt Bélának van abszolút előnye Lajossal szemben.',
  d: 'Tipikus hiba: nem figyelni a nevekre. Mindig nézd meg, KINEK az előnyéről szól az állítás, és az egyezik-e azzal, aki többet termel.'
},
{
  id: 'e14', topic: 'tlh', src: '12. dia', kind: 'tf', basis: 'N',
  q: 'Ha egy termék alternatív költsége az egyik termelőnél 5y, a másiknál 4y, akkor az utóbbi a terméket relatív költségelőnnyel gyártja.',
  ans: true,
  fix: 'Az „utóbbi" a 4y-os termelő. Nála kisebb az alternatív költség, tehát neki van relatív (komparatív) költségelőnye.',
  a: 'Az egyik péknek 5 zsemléről kell lemondania egy kifliért, a másiknak csak 4-ről. A másodiknak „olcsóbb" a kifli, ő a jobb kiflisütő ebben az értelemben.',
  b: 'Ez dönti el, ki mire szakosodjon. Mindenki azt termelje, amiben kisebb az alternatív költsége.',
  c: 'Relatív (komparatív) költségelőnye annak a termelőnek van, akinél a termék alternatív költsége alacsonyabb. 4y kisebb, mint 5y, ezért az utóbbi termelő komparatív előnnyel gyárt.',
  d: 'Tipikus hiba: a nagyobb számot (5y) gondolni jobbnak. Költségnél a KISEBB a jobb. Figyelj az „utóbbi" szóra is: az a másodikként említett termelő.'
},
{
  id: 'e15', topic: 'tlh', src: '12. dia', kind: 'tf', basis: 'N',
  q: 'Ha Makrolandben a 100 ezer fős munkaerőállományból 100 ezer fő dolgozik, akkor Pareto-hatékonyan termel.',
  ans: false,
  warn: 'Bizonytalan: a válasz attól függ, hogy a tananyag szerint a Pareto-hatékonysághoz elég-e a munkaerő teljes foglalkoztatása. A 10. dia kérdése alapján (ott a föld teljes kihasználása is kellett) hamisnak vettem, de érdemes a tanárnál rákérdezni.',
  fix: 'A teljes foglalkoztatás csak az egyik erőforrásról (munka) szól. A Pareto-hatékonysághoz MINDEN erőforrás (föld, tőke) teljes kihasználása kell.',
  a: 'Hiába dolgozik mind az öt pék, ha a kemencék fele hideg. Attól, hogy mindenki dolgozik, még lehet pazarlás.',
  b: 'A hatékonyság több, mint a teljes foglalkoztatás. Ezt a különbséget a 10. dia kérdése is teszteli.',
  c: 'Pareto-hatékony a termelés, ha valamennyi erőforrást teljesen kihasználják. A munkaerő teljes foglalkoztatása önmagában ezt nem biztosítja.',
  d: 'Tipikus hiba: a „mindenki dolgozik" mondatból rögtön hatékonyságra következtetni. Nézd meg, szó van-e a többi erőforrásról is.'
},

/* ───────────── 3. Kereslet és kínálat ───────────── */
{
  id: 'e16', topic: 'piac', src: '15. dia', kind: 'single', basis: 'N',
  q: 'Egy kisvárosban csak egy pékség van, amely frissen sült kenyeret árul. Ha megnyílik egy második pékség, amely szélesebb választékot kínál versenyképesebb áron, mi történik?',
  opts: ['Megnő a kereslet az első pékség kenyere iránt.', 'Az első pékség kenyere iránti kereslet csökken.', 'Az első pékség kenyérkínálata nő.', 'Az első pékség kenyérkínálata csökken.'],
  ans: 1,
  ow: [
    'Nem jó: a vevők egy része átmegy az új, olcsóbb pékségbe, nem több, hanem kevesebb vevő marad.',
    'Jó: megjelent egy olcsóbb helyettesítő, ezért az első pékség kenyerét minden áron kevesebben keresik.',
    'Nem jó: a kínálat az első pék saját döntése (mennyit süt adott áron). Az új versenytárs a VEVŐKET viszi el, vagyis a keresletre hat.',
    'Nem jó: közvetlenül a kereslet változik, nem a kínálati görbe.'
  ],
  a: 'Ha az utcában nyílik egy második fagyizó, ahol olcsóbb a gombóc és több az íz, a régi fagyizónál rövidebb lesz a sor. A régi fagyis ugyanúgy árulna, csak kevesebben jönnek.',
  b: 'Meg kell tudni különböztetni, mi hat a vevőkre (kereslet) és mi az eladóra (kínálat). A versenytárs megjelenése a vevők döntését változtatja meg.',
  c: 'A helyettesítő termék megjelenése és alacsonyabb ára csökkenti az eredeti termék keresletét: a keresleti görbe balra tolódik.',
  d: 'Tipikus hiba: a keresletet és a kínálatot összekeverni. Kérdezd meg magadtól: kinek a viselkedése változott? Itt a vevőké, tehát a kereslet változik.'
},
{
  id: 'e17', topic: 'piac', src: '16. dia', kind: 'single', basis: 'N',
  q: 'Tegyük fel, hogy a kormány úgy döntött, hogy a benzin árát 500 Ft-ban kell maximálni literenként a jelenlegi 600 Ft-os ár helyett. Mihez vezet ez a piacon?',
  opts: ['Túlkereslethez', 'Túlkínálathoz'],
  ans: 0,
  ow: [
    'Jó: az olcsóbb benzinből többet akarnak venni, a kutak viszont kevesebbet akarnak eladni. Hiány lesz.',
    'Nem jó: túlkínálat akkor lenne, ha az árat az egyensúlyi ár FÖLÉ kényszerítenék.'
  ],
  a: 'Ha a büfében a szendvics árát a felére csökkentik rendelettel, mindenki szendvicset akar, a büfés viszont kevesebbet készít, mert nem éri meg. Hamar elfogy, és sokan üres kézzel maradnak.',
  b: 'Ez megmutatja, mi az ára a hatósági árszabásnak: az alacsony ár mellé hiány és sorban állás jár.',
  c: 'Az egyensúlyi ár alatt megállapított maximált ár mellett a keresett mennyiség meghaladja a kínált mennyiséget, a piacon túlkereslet (hiány) alakul ki.',
  d: 'Tipikus hiba: azt gondolni, hogy az alacsonyabb ár miatt „több benzin lesz". Az olcsóbb ár a VEVŐKNEK jó, az eladók kevesebbet kínálnak. Segít a rajz: az egyensúlyi ár alatt a keresleti görbe van jobbra.'
},
{
  id: 'e18', topic: 'piac', src: '16. dia', kind: 'single', basis: 'N',
  q: 'Mi történik a sífelszerelés keresletével télen?',
  opts: ['Nőni fog', 'Csökkenni fog', 'Változatlan marad', 'Egyik sem'],
  ans: 0,
  ow: [
    'Jó: télen van síszezon, minden áron többen akarnak sífelszerelést venni.',
    'Nem jó: nyáron csökken a kereslet, nem télen.',
    'Nem jó: a sífelszerelés szezonális termék, a kereslete évszakonként változik.',
    'Nem jó, mert a kereslet nő.'
  ],
  a: 'Nyáron senki nem vesz szánkót, télen viszont mindenki. A fagyinál pont fordítva van.',
  b: 'Megmutatja, hogy a keresletet nem csak az ár mozgatja. Az évszak, a divat, az ízlés az egész keresleti görbét eltolja.',
  c: 'A szezonális tényezők a keresletet változtatják meg: télen a sífelszerelés kereslete nő, a keresleti görbe jobbra tolódik.',
  d: 'Tipikus hiba: a „kereslet nő" és a „keresett mennyiség nő" összekeverése. Itt nem az ár változott, hanem egy külső tényező (évszak), ezért az egész görbe tolódik.'
},
{
  id: 'e19', topic: 'piac', src: '17. dia', kind: 'tf', basis: 'N',
  q: 'A kedvezményes kamatozású hitelek a kereslet csökkenéséhez vezetnek.',
  ans: false,
  fix: 'Az olcsó hitellel többen tudnak vásárolni (lakást, autót), ezért a kereslet NŐ.',
  a: 'Ha a szüleidtől kamat nélkül kérhetsz kölcsön biciklire, hamarabb megveszed. Az olcsó kölcsön több vásárlót jelent.',
  b: 'Ezen az elven működik a kamatpolitika: alacsonyabb kamat, több hitel, több vásárlás és beruházás.',
  c: 'A kedvezményes kamatozású hitelek növelik a vásárlók fizetőképességét, ezért a kereslet növekedéséhez vezetnek.',
  d: 'Tipikus hiba: a „kedvezményes" szóból árcsökkenésre gondolni, és összekeverni a hatásokat. A hitel a vevő pénztárcáját bővíti, ami több vásárlást jelent.'
},
{
  id: 'e20', topic: 'piac', src: '17. dia', kind: 'tf', basis: 'N',
  q: 'Az egyéni kereslet nominál nagyság.',
  ans: false,
  warn: 'Kevésbé biztos válasz: a mappában nincs hozzá definíció. Abból indultam ki, hogy a keresletet termékmennyiségben (darab, kg) mérjük, ami reálnagyság, nem pénzben kifejezett (nominál) nagyság.',
  fix: 'A kereslet azt mutatja, hány DARABOT (kilót, litert) vennének. Ez természetes mértékegységben mért, vagyis reálnagyság. Nominál az, amit pénzben fejezünk ki.',
  a: 'Ha azt mondod, „3 kiflit kérek", az darabszám. Ha azt mondod, „240 forintot költök", az pénzösszeg. A kereslet az elsőről szól.',
  b: 'A nominál (pénzben mért) és a reál (mennyiségben mért) megkülönböztetése végigkíséri a makrót: nominál és reál GDP, nominális és reálpénzkínálat.',
  c: 'Az egyéni kereslet a különböző árak mellett megvásárolni kívánt termékmennyiséget mutatja, vagyis mennyiségi (reál) nagyság.',
  d: 'Tipikus hiba: azért gondolni nominálnak, mert a kereslet az ártól függ. Az ár pénzben van, de amit a kereslet megad, az a mennyiség.'
},
{
  id: 'e21', topic: 'piac', src: '17. dia', kind: 'tf', basis: 'N',
  q: 'A piaci telítődési pont a piaci rezervációs árhoz tartozó mennyiség.',
  ans: false,
  fix: 'Pont fordítva: a rezervációs árnál a keresett mennyiség NULLA. A telítődési pont a nulla árhoz tartozó (legnagyobb) mennyiség.',
  a: 'Rezervációs ár: olyan drága a fagyi, hogy már senki nem vesz. Telítődési pont: ingyen osztják a fagyit, és ennyit esznek meg az emberek, többet akkor sem kérnének.',
  b: 'Ez a keresleti görbe két végpontja. A 13. dián a rezervációs ár az inverz függvény „A"-ja, a telítődési pont (Q max) a normál függvény „A"-ja.',
  c: 'A piaci rezervációs ár az az ár, amelynél a keresett mennyiség nulla. A piaci telítődési pont a nulla árhoz tartozó maximális keresett mennyiség.',
  d: 'Tipikus hiba: a két végpontot összekötni egymással. A rezervációs ár az ÁR-tengelyen van (mennyiség = 0), a telítődési pont a MENNYISÉG-tengelyen (ár = 0).'
},

/* ───────────── 4. Integrációs és koordinációs formák ───────────── */
{
  id: 'e22', topic: 'koord', src: '18. dia', kind: 'single', basis: 'D',
  q: 'Melyik domináns integrációs formája a redisztribúció?',
  opts: ['A hagyományos piaci tranzakciók', 'Az adók beszedése és ezek újraelosztása', 'A közvetlen csere barátok között', 'Az importált termékek értékesítése'],
  ans: 1,
  ow: [
    'Nem jó: a piaci tranzakció a csere (árucsere) formája.',
    'Jó: a redisztribúció újraelosztást jelent, és az állam pontosan ezt teszi az adókkal.',
    'Nem jó: a barátok közötti kölcsönös adás-kapás a reciprocitás.',
    'Nem jó: az értékesítés piaci csere.'
  ],
  a: 'Az osztálykasszába mindenki befizet, aztán a tanár ebből veszi meg a kirándulás buszjegyét mindenkinek. Begyűjtés középre, aztán szétosztás: ez a redisztribúció.',
  b: 'Az állam egyik fő feladata az újraelosztás (redisztribúciós funkció): adót szed és transzfert fizet.',
  c: 'Redisztribúció: a javak központba gyűjtése és onnan történő újraelosztása. Tipikus példája az adók beszedése és újraelosztása (20. dia: „adó beszedése, transzfer fizetése").',
  d: 'Tipikus hiba: a reciprocitással keverni. A reciprocitás két egyenrangú fél kölcsönös szívessége, a redisztribúcióhoz központ kell, amelyik begyűjt és szétoszt.'
},
{
  id: 'e23', topic: 'koord', src: '18. dia', kind: 'single', basis: 'N',
  q: 'Melyik gazdasági rendszerben határozza meg a központi kormányzat, hogy mely termékeket és szolgáltatásokat kell előállítani?',
  opts: ['Piacgazdaság', 'Tervgazdaság', 'Vegyes gazdaság'],
  ans: 1,
  ow: [
    'Nem jó: piacgazdaságban a vevők és eladók döntenek, az árak irányítanak.',
    'Jó: a tervgazdaságban központi terv írja elő, mit és mennyit kell termelni.',
    'Nem jó: a vegyes gazdaságban főleg a piac dönt, az állam csak részben szól bele.'
  ],
  a: 'Mintha az igazgató mondaná meg a büfének, hogy holnap pontosan 50 sajtos és 30 sonkás szendvics készüljön, akármit is kérnének a diákok.',
  b: 'A gazdasági rendszerek abban különböznek, ki hozza a döntéseket: a központ vagy a piac szereplői.',
  c: 'Tervgazdaságban a központi kormányzat (tervhivatal) határozza meg, hogy mit, mennyit és hogyan termeljenek.',
  d: 'Tipikus hiba: a vegyes gazdaságot jelölni, mert „ott is van állam". A vegyes gazdaságban az állam beavatkozik, de nem ő dönt minden termékről.'
},
{
  id: 'e24', topic: 'koord', src: '18. dia', kind: 'single', basis: 'N',
  q: 'Melyik gazdasági rendszerben határozza meg az árakat a kereslet és a kínálat kölcsönhatása?',
  opts: ['a) Piacgazdaság', 'b) Tervgazdaság', 'c) Vegyes gazdaság'],
  ans: 0,
  ow: [
    'Jó: a piacgazdaság lényege, hogy az ár a kereslet és kínálat találkozásából alakul ki.',
    'Nem jó: tervgazdaságban az árakat a központ szabja meg.',
    'Nem jó: a vegyes gazdaságban az árak nagyrészt piaciak, de az állam is alakítja őket. A tiszta piaci ármeghatározás a piacgazdaság jellemzője.'
  ],
  a: 'A piacon a néni annyiért adja az epret, amennyiért még elviszik. Ha sok az eper és kevés a vevő, olcsóbban adja. Senki nem írja elő az árat.',
  b: 'Az ár jelzés: megmutatja, miből van kevés és miből sok. A piacgazdaság ezzel a jelzéssel működik.',
  c: 'Piacgazdaságban az árakat a kereslet és a kínálat kölcsönhatása alakítja ki.',
  d: 'Tipikus hiba: a vegyes gazdaságot választani, mert a valóságban a legtöbb ország ilyen. A kérdés a tiszta típusra kérdez.'
},
{
  id: 'e25', topic: 'koord', src: '22. dia', kind: 'tf', basis: 'N',
  q: 'A vegyesgazdaságban az állam szerepe a szabályozási környezet megteremtésére korlátozódik.',
  ans: false,
  fix: 'A vegyes gazdaságban az állam sokkal többet tesz: közszolgáltatást nyújt (allokáció), újraoszt (redisztribúció) és stabilizál is, nem csak szabályoz.',
  a: 'A játékvezető csak a szabályokat figyeli. A vegyes gazdaságban az állam viszont nem csak bíró: pályát is épít (utak), és a gyengébb csapatnak is segít (segélyek).',
  b: 'Az állam négy funkciója (allokációs, redisztribúciós, stabilizációs, szabályozási) külön vizsgakérdés.',
  c: 'A vegyes gazdaságban az állam a szabályozás mellett allokációs, redisztribúciós és stabilizációs funkciót is ellát.',
  d: 'Tipikus hiba: nem észrevenni a „korlátozódik" szót. Az állítás első fele (az állam szabályoz) igaz lenne, de a „csak erre korlátozódik" teszi hamissá.'
},
{
  id: 'e26', topic: 'koord', src: '22. dia', kind: 'tf', basis: 'N',
  q: 'A bürokratikus koordinációt egyenjogúság, motiváció: a haszonszerzés jellemzik.',
  ans: false,
  fix: 'Az egyenjogúság és a haszonszerzés a PIACI koordináció jellemzője. A bürokratikus koordinációban alá-fölérendeltség van, utasítás és végrehajtás.',
  a: 'A hivatalban a főnök utasít, a beosztott végrehajt: ez bürokratikus. A piacon a vevő és az eladó egyenrangú, és mindkettő jól akar járni: ez piaci.',
  b: 'A koordinációs típusokat a felek viszonya (egyenrangú vagy alárendelt) és a motiváció alapján lehet megkülönböztetni.',
  c: 'Bürokratikus koordináció: alá-fölérendeltségi viszony, a koordináló szerv utasításai. Piaci koordináció: egyenrangú felek, a motiváció a haszonszerzés.',
  d: 'Tipikus hiba: a leírást nem összevetni a megnevezéssel. A jellemzés helyes, csak nem ahhoz a típushoz tartozik.'
},
{
  id: 'e27', topic: 'koord', src: '22. dia', kind: 'tf', basis: 'N',
  q: 'Az árucsere a javak külső kényszer nélküli átadása valamilyen ellenértékért.',
  ans: true,
  fix: 'Ez az árucsere meghatározása: önkéntes (nincs kényszer) és ellenértékért történik.',
  a: 'Odaadod a matricádat a barátodnak egy másikért, mert mindketten akarjátok. Senki nem kényszerít, és kapsz érte valamit. Ez csere.',
  b: 'A csere a piacgazdaság alapja. A másik két forma: a reciprocitás (kölcsönös szívesség) és a redisztribúció (központi újraelosztás).',
  c: 'Árucsere: a javak külső kényszer nélküli, önkéntes átadása valamilyen ellenértékért (más termékért vagy pénzért).',
  d: 'Tipikus hiba: túlgondolni. A két kulcsszó a „kényszer nélkül" és az „ellenértékért". Ha mindkettő megvan, az csere.'
}
);
