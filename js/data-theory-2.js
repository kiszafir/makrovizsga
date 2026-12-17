/* Elméleti kérdések 2/3 – a vizsgafelkészítő PDF 20–24., 30., 36–37., 41–42., 46–48. diájáról. */
'use strict';

THEORY.push(
/* ───────────── 5. Jövedelemáramlás és az állam szerepe ───────────── */
{
  id: 'e28', topic: 'allam', src: '20. dia', kind: 'single', basis: 'D',
  q: 'Melyik funkcióhoz sorolható a fogyasztók a piaci színtéren előforduló visszaélésekkel szembeni védelme jogszabályi eszközökkel?',
  opts: ['Allokációs', 'Redisztribúciós', 'Stabilizációs', 'Szabályozási'],
  ans: 3,
  ow: [
    'Nem jó: az allokációs funkció közszolgáltatást, infrastruktúrát jelent (utak, parkok).',
    'Nem jó: a redisztribúció adószedés és transzferfizetés.',
    'Nem jó: a stabilizáció a gazdaság ingadozásának simítása kamattal, költségvetéssel.',
    'Jó: a jogszabály = szabály. A dia is ide sorolja a fogyasztóvédelmet.'
  ],
  a: 'A tanár kimondja a szabályt, hogy a büfés nem adhat el lejárt szendvicset, és ellenőrzi is. Szabályt alkot és betartat.',
  b: 'A piac szabályok nélkül nem működik jól: a vevőt be lehetne csapni, a nagy cégek összebeszélhetnének.',
  c: 'Szabályozási funkció: az állam jogszabályokkal alakítja a piac működési kereteit, például antitröszt törvényekkel és fogyasztóvédelemmel (20. dia).',
  d: 'Tipikus hiba: a „védelem" szó miatt redisztribúcióra (segítség a gyengébbnek) gondolni. A kulcsszó a „jogszabályi eszközökkel".'
},
{
  id: 'e29', topic: 'allam', src: '20. dia', kind: 'multi', basis: 'D',
  q: 'Melyik sorolható az allokációs funkcióba?',
  opts: ['Közegészségügy', 'Közparkok működtetése', 'Vállalatok adóztatása', 'Jövedelem újra elosztása'],
  ans: [0, 1],
  warn: 'A kérdés „melyik"-et kérdez (ez a 4. dia szerint egy helyes választ jelent), de a 20. dia meghatározása alapján a közegészségügy és a közparkok működtetése is allokációs (közszolgáltatás). Itt mindkettőt helyesnek vettem. A vizsgán, ha csak egyet lehet jelölni, ez a kérdés bizonytalan.',
  ow: [
    'Jó: a közegészségügy közszolgáltatás, az állam erőforrást rendel hozzá.',
    'Jó: a közpark közjószág, amit a piac magától nem biztosítana.',
    'Nem jó: az adóztatás a redisztribúciós funkció része (adó beszedése).',
    'Nem jó: ez szó szerint a redisztribúció.'
  ],
  a: 'A közös kasszából játszóteret építenek, amit mindenki használhat. Ilyet egy cég magától nem építene, mert nem tud belépőt szedni.',
  b: 'Vannak dolgok (utak, parkok, közvilágítás), amiket a piac nem vagy nem eleget állít elő. Ezeket az állam biztosítja.',
  c: 'Allokációs funkció: az állam közszolgáltatásokat és infrastruktúrát biztosít (20. dia). A közegészségügy és a közparkok működtetése ide tartozik, az adóztatás és a jövedelem újraelosztása a redisztribúciós funkcióhoz.',
  d: 'Tipikus hiba: az allokáció (erőforrások elosztása termelésre) és a redisztribúció (jövedelmek ÚJRAelosztása) összekeverése a hasonló hangzás miatt.'
},
{
  id: 'e30', topic: 'allam', src: '21. dia', kind: 'classify', basis: 'P',
  q: 'A felsorolt tevékenységeket illessze a megfelelő állami funkció sorába!',
  cats: ['Allokációs', 'Redisztribúciós', 'Stabilizációs', 'Szabályozási'],
  items: [
    { t: '1. Álláskeresési járadék fizetése', cat: 1, why: 'Transzfer: az állam pénzt ad a rászorulónak. Újraelosztás.' },
    { t: '2. Árvízt követő helyreállítási feladatok', cat: 0, why: 'Közfeladat, infrastruktúra helyreállítása. Allokáció.' },
    { t: '3. Tudományos kutatások támogatása', cat: 0, why: 'Olyan közhasznú tevékenység, amire a piac keveset költene. Allokáció.' },
    { t: '4. Rendfenntartó erő működtetése', cat: 3, why: 'A szabályok betartatása. A dia megoldása szerint szabályozási funkció.' },
    { t: '5. Adócsökkentés', cat: 2, why: 'Fiskális politikai eszköz a gazdaság élénkítésére. Stabilizáció.' },
    { t: '6. Kamatláb csökkentése', cat: 2, why: 'Monetáris politikai eszköz. Stabilizáció.' },
    { t: '7. Közutak építése', cat: 0, why: 'Infrastruktúra. Allokáció.' },
    { t: '8. Többkulcsos jövedelemadó bevezetése', cat: 1, why: 'A többet keresőtől nagyobb arányban von el. Újraelosztás.' }
  ],
  a: 'Az állam négyféle sapkát visel. Építő sapka (allokáció): utat, parkot csinál. Osztó sapka (redisztribúció): elvesz és ad. Nyugtató sapka (stabilizáció): fékez vagy gázt ad a gazdaságnak. Bíró sapka (szabályozás): szabályt hoz és betartat.',
  b: 'A vizsgán konkrét tevékenységet kell funkcióhoz kötni, ezért a példákat érdemes megjegyezni.',
  c: 'A dia megoldása: allokációs funkció: 2, 3, 7. Redisztribúciós funkció: 8, 1. Stabilizációs funkció: 5, 6. Szabályozási funkció: 4.',
  d: 'Tipikus hibák: az adócsökkentést redisztribúciónak venni (az adó szó miatt), pedig itt a cél az élénkítés, tehát stabilizáció. A többkulcsos adó viszont redisztribúció, mert a cél az újraelosztás. A rendfenntartást sokan allokációnak (közszolgáltatás) gondolják, de a dia szerint szabályozási.'
},
{
  id: 'e31', topic: 'allam', src: '22. dia', kind: 'tf', basis: 'N',
  q: 'Ha a magánszféra szereplőinek kiadásai nagyobbak mint a bevételei akkor pozitív megtakarítók.',
  ans: false,
  fix: 'A megtakarítás = bevétel − kiadás. Ha a kiadás a nagyobb, a megtakarítás NEGATÍV (az illető hitelfelvevő).',
  a: 'Ha 5000 forint zsebpénzt kapsz és 6000-et költesz, nem tettél félre semmit, sőt 1000-rel tartozol. Ez negatív megtakarítás.',
  b: 'A jövedelemáramlásos feladatokban a megtakarítás az egyenlegező tétel, és lehet negatív is. A mínuszjelet a vizsgán ki kell írni.',
  c: 'Megtakarítás: a bevételek és a kiadások különbsége. Ha a kiadások meghaladják a bevételeket, a szereplő negatív megtakarító (nettó hitelfelvevő).',
  d: 'Tipikus hiba: a „nagyobb" szó miatt pozitívra gondolni. Azt nézd, MELYIK a nagyobb: a kiadás vagy a bevétel.'
},
{
  id: 'e32', topic: 'allam', src: '22. dia', kind: 'tf', basis: 'N',
  q: 'A közjavak előállításában a háztartások aktív szerepet vállalnak.',
  ans: false,
  fix: 'A közjavakat (közvilágítás, honvédelem, közpark) jellemzően az állam biztosítja. A háztartások maguktól nem állítják elő, mert fizetés nélkül is használhatók.',
  a: 'Az utcai lámpát senki nem veszi meg a saját pénzéből, mert úgyis világít annak is, aki nem fizetett. Ezért a város (az állam) állítja fel adópénzből.',
  b: 'Ez indokolja az állam allokációs funkcióját: amit a piac nem termel meg, azt az állam pótolja.',
  c: 'A közjavak előállítását az állam vállalja (allokációs funkció), mert a fogyasztásból senki nem zárható ki, így a magánszereplők nem érdekeltek az előállításban.',
  d: 'Tipikus hiba: abból, hogy a háztartások HASZNÁLJÁK és adójukkal FIZETIK a közjavakat, arra következtetni, hogy elő is állítják.'
},

/* ───────────── 6. Nemzetgazdasági mutatók ───────────── */
{
  id: 'e33', topic: 'mutatok', src: '24. dia', kind: 'single', basis: 'D',
  q: 'A GDP mindig kisebb, mint…',
  opts: ['a) a bruttó kibocsátás', 'b) a GNI', 'c) az NDP', 'd) a GNDI', 'e) egyik fenti válasz sem helyes'],
  ans: 0,
  ow: [
    'Jó: GDP = GO − termelő fogyasztás. Mivel a termelő fogyasztás pozitív, a GDP mindig kisebb.',
    'Nem jó: a GNI lehet nagyobb is, kisebb is a GDP-nél. Attól függ, a külföldiek itteni vagy a hazaiak külföldi jövedelme a nagyobb.',
    'Nem jó: az NDP = GDP − amortizáció, tehát éppen az NDP kisebb a GDP-nél.',
    'Nem jó: a GNDI is lehet nagyobb vagy kisebb, a jövedelmek és transzferek egyenlegétől függően.',
    'Nem jó, mert az a) válasz mindig igaz.'
  ],
  a: 'A pék bevétele 300, de ebből 100 a liszt ára. Az új érték, amit ő tett hozzá, csak 200. A teljes bevétel (300) mindig több, mint a hozzáadott érték (200).',
  b: 'A GO-ban többször szerepel ugyanaz (a liszt a malomnál és a kenyérben is). A GDP ezt a halmozódást szűri ki.',
  c: 'GDP = GO − termelő fogyasztás (23. dia). A bruttó kibocsátás tartalmazza a köztes termékek értékét is, ezért a GDP mindig kisebb nála.',
  d: 'Tipikus hiba: a GNI-t jelölni, mert „az nemzeti, tehát nagyobb". Ez nem törvényszerű. A „mindig" szó a kulcs: csak a GO-ra igaz minden esetben.'
},
{
  id: 'e34', topic: 'mutatok', src: '24. dia', kind: 'single', basis: 'D',
  q: 'A magyar nyugdíjas külföldi nyugdíja melyik mutató része',
  opts: ['Magyar GDP', 'Magyar GNI', 'Magyar GNDI', 'Külföldi GDP', 'Külföldi GNI'],
  ans: 2,
  ow: [
    'Nem jó: a nyugdíj nem termelés, nem új érték. Egyik ország GDP-jében sincs benne.',
    'Nem jó: a GNI az ELSŐDLEGES jövedelmeket (bér, tőkejövedelem) tartalmazza. A nyugdíj transzfer, vagyis másodlagos jövedelem.',
    'Jó: a külföldről kapott transzfer a GNI-hez hozzáadva adja a GNDI-t.',
    'Nem jó: a nyugdíj kifizetése nem termelés külföldön sem.',
    'Nem jó: a külföld számára ez KIFIZETETT transzfer, ami az ő GNDI-jét csökkenti. Elsődleges jövedelemként nem a nyugdíj jelenik meg.'
  ],
  a: 'A nagypapa Ausztriából kap nyugdíjat. Ezért most nem dolgozik semmit, egyszerűen megkapja. Az ilyen „ajándékba kapott" pénz a transzfer.',
  b: 'A GNDI mutatja meg, mennyi pénzből gazdálkodhatnak valójában az ország lakói, a külföldről kapott és oda küldött transzferekkel együtt.',
  c: 'A külföldről kapott nyugdíj nemzetközi transzfer (másodlagos jövedelem). GNDI = GNI + kapott nemzetközi transzfer − adott nemzetközi transzfer (23. dia), tehát a magyar GNDI része.',
  d: 'Tipikus hiba: a GNI-t választani, mert „magyar állampolgár jövedelme". A GNI csak a munkával és tőkével SZERZETT (elsődleges) jövedelmet tartalmazza, a transzfert nem.'
},
{
  id: 'e35', topic: 'mutatok', src: '24. dia', kind: 'multi', basis: 'D',
  q: 'Egy budapesti vállalat rendszeresen, munkaszerződés alapján, díjazás mellett igénybe veszi egy külföldi mérnök közreműködését a termelő tevékenységében. Mely nemzetgazdasági mutatókban jelenik meg a külföldi mérnök fizetése?',
  opts: ['a) Magyarország GDP-jében', 'b) Magyarország GNI-jában', 'c) Külföld GDP-jében', 'd) Külföld GNI-jában'],
  ans: [0, 3],
  ow: [
    'Jó: a munkát Magyarországon, magyar cég termelésében végzik. A GDP azt nézi, HOL termeltek.',
    'Nem jó: a GNI-ből a külföldiek belföldi jövedelmét le kell vonni.',
    'Nem jó: a termelés nem külföldön történt.',
    'Jó: a mérnök külföldi, az ő elsődleges jövedelme a saját országa GNI-jét növeli.'
  ],
  a: 'A GDP olyan, mint a „hol sütötték" címke: a budapesti pékségben sült, tehát magyar GDP. A GNI a „ki kapta a pénzt" címke: a külföldi mérnök kapta, tehát külföldi GNI.',
  b: 'Ezzel a két kérdéssel (hol termelték? ki kapta?) minden ilyen feladat megoldható.',
  c: 'A GDP területi elvű: a belföldön előállított jövedelmet méri, bárki is kapja. A GNI nemzeti elvű: GNI = GDP − külföldiek belföldi jövedelme + belföldiek külföldi jövedelme (23. dia). A mérnök fizetése Magyarország GDP-jében és külföld GNI-jában jelenik meg.',
  d: 'Tipikus hiba: csak egy választ jelölni. A „mely" szó több helyes választ jelez. Másik hiba: mindkét magyar mutatót bejelölni, pedig a magyar GNI-ből ez a tétel kiesik.'
},

/* ───────────── 7. Munkaerőpiac ───────────── */
{
  id: 'e36', topic: 'munka', src: '30. dia', kind: 'single', basis: 'N',
  q: 'A munkaerő nyugati országrészből a keleti országrészbe történő vándorlása mely típusú munkanélküliséghez járulhat hozzá?',
  opts: ['struktúrális munkanélküliség', 'ciklikus munkanélküliség', 'szezonális munkanélküliség', 'frikciós munkanélküliség'],
  ans: 3,
  warn: 'Bizonytalan válasz. A lakóhely- és munkahelyváltás közbeni átmeneti állástalanságot általában frikciós munkanélküliségnek hívják, ezért ezt jelöltem. Egyes tananyagok a területi eltéréseket a strukturális munkanélküliséghez sorolják. Érdemes a saját jegyzetedben vagy a tanárnál ellenőrizni.',
  ow: [
    'Valószínűleg nem ez: a strukturális munkanélküliség tartós eltérés a munkások tudása vagy lakóhelye és az állások között. A költözés ezt inkább csökkenti. (Lásd a figyelmeztetést.)',
    'Nem jó: a ciklikus munkanélküliség válság idején, a kereslet visszaesése miatt nő.',
    'Nem jó: a szezonális munkanélküliség az évszakokhoz kötődik.',
    'Jó: aki költözik, annak idő kell, míg az új helyen állást talál. Ez az átmeneti, „súrlódásos" munkanélküliség.'
  ],
  a: 'Ha új iskolába mész, az első napokban még nincs padtársad. Nem azért, mert nincs hely, csak idő kell, míg megtalálod. Aki másik országrészbe költözik, annak is idő kell az új álláshoz.',
  b: 'A típus megmutatja a megoldást is: a frikciós munkanélküliségen jobb álláskeresési információ segít, a ciklikuson gazdaságélénkítés.',
  c: 'Frikciós (súrlódásos) munkanélküliség: a munkahely- vagy lakóhelyváltással járó, átmeneti állástalanság, amíg a munkavállaló új állást talál.',
  d: 'Tipikus hiba: a strukturálissal összekeverni. A strukturálisnál a baj tartós (nem illik össze a tudás vagy a hely az állással), a frikciósnál csak az átmenet idejéről van szó.'
},

/* ───────────── 8. Fogyasztás, megtakarítás ───────────── */
{
  id: 'e37', topic: 'fogyasztas', src: '41. dia', kind: 'single', basis: 'D',
  q: 'Válassza ki az alábbiak közül, hogy melyik igaz',
  opts: ['a megtakarítási hányad és a megtakarítási határhajlandóság megegyezik egymással', 'a fogyasztási és a megtakarítási hányad összege 1', 'a megtakarítási határhajlandóság megmutatja, hogy a jövedelem mekkora részét takarítjuk meg'],
  ans: 1,
  ow: [
    'Nem jó: a hányad (S/Y) az egész jövedelemről szól, a határhajlandóság (ΔS/ΔY) a pótlólagosról. A 33. dia táblázatában a hányad soronként más (0,1; 0,15; …), a határhajlandóság végig 0,25.',
    'Jó: amit nem fogyasztunk el, azt megtakarítjuk, ezért c + s = 1 (40. dia).',
    'Nem jó: ez a megtakarítási HÁNYAD meghatározása. A határhajlandóság a PÓTLÓLAGOS jövedelem megtakarított részét mutatja.'
  ],
  a: 'A tortát kétfelé vágod: amit megeszel (fogyasztás) és amit elteszel (megtakarítás). A két rész együtt mindig az egész torta, vagyis 1.',
  b: 'Ha az egyik hányadot ismered, a másikat rögtön tudod: s = 1 − c. A számolós feladatokban ez gyors ellenőrzés.',
  c: 'c + s = 1, mert C + S = Y. Fogyasztási hányad: c = C/Y. Megtakarítási hányad: s = S/Y. Megtakarítási határhajlandóság: ŝ = ΔS/ΔY, a pótlólagos jövedelem megtakarított része.',
  d: 'Tipikus hiba: a hányad és a határhajlandóság összekeverése. A harmadik válasz ezért csapda: jól hangzik, de a hányadot írja le. Jegyezd meg: határ = pótlólagos, hányad = az egész.'
},
{
  id: 'e38', topic: 'fogyasztas', src: '41. dia', kind: 'multi', basis: 'D',
  q: 'Ha a magánszereplők pótlólagos jövedelmük 60%-át fogyasztják el, akkor',
  opts: ['a fogyasztási határhajlandóság 0,6', 'a fennmaradó 40%-ot a megtakarításokból vonják el fogyasztási céllal', 'a megtakarítási határhajlandóság 0,4'],
  ans: [0, 2],
  warn: 'Két válasz is igaz (0,6 és 0,4), mert a két határhajlandóság összege 1. Ezért több helyes válaszos kérdésként kezelem. Ha a vizsgán csak egyet lehet jelölni, a legközvetlenebb válasz az első (a fogyasztási határhajlandóság 0,6).',
  ow: [
    'Jó: a pótlólagos jövedelem elfogyasztott része maga a fogyasztási határhajlandóság: ĉ = 0,6.',
    'Nem jó: a maradék 40%-ot nem elvonják a megtakarításból, hanem éppen megtakarítják. (Megtakarításból elvont összeg az autonóm fogyasztás.)',
    'Jó: ĉ + ŝ = 1, ezért ŝ = 1 − 0,6 = 0,4.'
  ],
  a: 'Kapsz plusz 100 forint zsebpénzt. 60-at elköltesz cukorra, 40-et beteszel a perselybe. A 60 a fogyasztási, a 40 a megtakarítási határhajlandóság (0,6 és 0,4).',
  b: 'A fogyasztási határhajlandóságból jön a multiplikátor, ami megmutatja, mennyire erős a költekezés hatása a gazdaságra.',
  c: 'MPC (ĉ) = ΔC/ΔY = 0,6. MPS (ŝ) = ΔS/ΔY = 0,4. MPC + MPS = 1 (40. dia).',
  d: 'Tipikus hiba: a középső választ elfogadni, mert szerepel benne a „40%" és a „megtakarítás". Olvasd végig: az a mondat az autonóm fogyasztást írja le hibásan, nem a megtakarítási határhajlandóságot.'
},
{
  id: 'e39', topic: 'fogyasztas', src: '41. dia', kind: 'single', basis: 'D',
  q: 'A Keynes-i fogyasztási elmélet szerint a fogyasztás',
  opts: ['az adott évi jövedelem függvénye', 'az adott időszaki és a korábbi jövedelmek függvénye', 'a kamatláb függvénye'],
  ans: 0,
  ow: [
    'Jó: Keynes abszolút jövedelemhipotézise szerint a fogyasztás a folyó (adott időszaki) jövedelemtől függ.',
    'Nem jó: a korábbi jövedelmek a relatív és a permanens jövedelemhipotézisben számítanak.',
    'Nem jó: Keynesnél a fogyasztás a jövedelemtől függ. A kamatlábtól a beruházás függ.'
  ],
  a: 'Keynes szerint egyszerű: amennyit ebben a hónapban keresel, ahhoz igazítod, mennyit költesz. Nem a tavalyi fizetésedhez és nem a jövő évihez.',
  b: 'Erre épül a C = C₀ + ĉY fogyasztási függvény, amivel a számolós feladatok dolgoznak.',
  c: 'Keynes-i abszolút jövedelemhipotézis: lineáris kapcsolat van a rendelkezésre álló (adott időszaki) jövedelem és a fogyasztás között (40. dia).',
  d: 'Tipikus hiba: a középső választ jelölni, mert „az alaposabbnak hangzik". Az már más elmélet. Az „abszolút" szó itt azt jelenti: csak a mostani jövedelem számít.'
},
{
  id: 'e40', topic: 'fogyasztas', src: '42. dia', kind: 'single', basis: 'N',
  q: 'Az életciklus elmélet szerint Eszter fogyasztását',
  opts: ['úgy alakítja, hogy nyugdíjas éveiben is ugyanazon a megszokott életszínvonalon tudjon élni', 'az adott évi jövedelme függvényében alakítja', 'az elmúlt tíz év jövedelmeinek súlyozott átlaga alapján alakítja'],
  ans: 0,
  ow: [
    'Jó: az életciklus-elmélet szerint az ember az egész életére tervez, és kisimítja a fogyasztását.',
    'Nem jó: ez Keynes abszolút jövedelemhipotézise.',
    'Nem jó: ez a permanens jövedelemhipotézisre hasonlít (több év súlyozott átlaga).'
  ],
  a: 'A mókus nyáron és ősszel gyűjt, hogy télen is legyen mit ennie. Az ember is félretesz, amíg dolgozik, hogy nyugdíjasként se kelljen szegényebben élnie.',
  b: 'Megmagyarázza, miért takarítanak meg az emberek aktív korukban, és miért élik fel a megtakarítást idős korukban.',
  c: 'Életciklus-hipotézis: a fogyasztó az egész élettartamára várható jövedelme alapján tervezi a fogyasztását, aktív korában megtakarít, hogy nyugdíjas éveiben is fenntarthassa életszínvonalát.',
  d: 'Tipikus hiba: a permanens jövedelemmel keverni. Kulcsszavak: életciklus = egész élet, nyugdíj. Permanens = tartós jövedelem, több év átlaga.'
},
{
  id: 'e41', topic: 'fogyasztas', src: '42. dia', kind: 'single', basis: 'N',
  q: 'A relatív jövedelem hipotézis szerint Eszter fogyasztása',
  opts: ['az addig elért legmagasabb jövedelmétől is függ', 'a jövedelmével arányosan csökken', 'az adott időszaki jövedelem függvénye'],
  ans: 0,
  ow: [
    'Jó: a relatív jövedelemhipotézis szerint a korábbi csúcsjövedelemhez szokott életszínvonalat nehéz feladni.',
    'Nem jó: éppen az a lényeg, hogy ha csökken a jövedelem, a fogyasztás NEM csökken vele arányosan.',
    'Nem jó: ez megint Keynes abszolút jövedelemhipotézise.'
  ],
  a: 'Ha egyszer megszoktad a napi két gombóc fagyit, és kevesebb zsebpénzt kapsz, nem mondasz le róla rögtön. Inkább kevesebbet teszel félre.',
  b: 'Megmagyarázza, miért nem esik vissza azonnal a fogyasztás, amikor a jövedelmek csökkennek.',
  c: 'Relatív jövedelemhipotézis: a fogyasztás nemcsak a folyó jövedelemtől, hanem a korábban elért legmagasabb jövedelemtől (és mások fogyasztásához viszonyított helyzettől) is függ.',
  d: 'Tipikus hiba: a „relatív" szóból arányosságra gondolni, és a középső választ jelölni. A relatív itt azt jelenti: valamihez (a korábbi csúcshoz) VISZONYÍTVA.'
},
{
  id: 'e42', topic: 'fogyasztas', src: '42. dia', kind: 'tf', basis: 'N',
  q: 'A permanens jövedelem hipotézis szerint a fogyasztás alapját a tartós jövedelem súlyozott átlaga képezi.',
  ans: true,
  fix: 'A permanens jövedelemhipotézis szerint a fogyasztás a tartós (permanens) jövedelemhez igazodik, amit több időszak jövedelmének súlyozott átlagaként becsülnek.',
  a: 'Ha egyszer találsz 1000 forintot az utcán, attól nem kezdesz minden nap többet költeni. Ahhoz igazítod a költésed, amennyit rendszeresen, tartósan kapsz.',
  b: 'Megmagyarázza, miért nem változtat a fogyasztáson egy egyszeri nyeremény vagy egy rövid ideig tartó adókedvezmény.',
  c: 'Permanens jövedelemhipotézis: a fogyasztás a tartós jövedelemtől függ, amely a múltbeli (és jelenlegi) jövedelmek súlyozott átlagaként közelíthető. Az átmeneti jövedelem alig hat a fogyasztásra.',
  d: 'Tipikus hiba: összekeverni az életciklus-elmélettel. A permanens = tartós jövedelem, átlag. Az életciklus = egész életre tervezés, nyugdíj.'
},

/* ───────────── 9. Pénz, pénzkereslet, pénzkínálat, infláció ───────────── */
{
  id: 'e43', topic: 'penz', src: '36. dia (kitöltött minta)', kind: 'single', basis: 'P',
  q: 'A készpénz mennyisége 60 milliárd, a látraszóló bankbetétek állománya 100 milliárd, a rövidlejáratú betétek állománya 20 milliárd. Mekkora az M1?',
  opts: ['160 milliárd', '180 milliárd', '100 milliárd'],
  ans: 0,
  ow: [
    'Jó: M1 = készpénz + látra szóló betét = 60 + 100 = 160.',
    'Nem jó: a 180 az M2 lenne, mert abban már a rövid lejáratú betét (20) is benne van.',
    'Nem jó: ez csak a látra szóló betét, a készpénz kimaradt.'
  ],
  a: 'M1 az a pénz, amivel azonnal fizetni tudsz: ami a zsebedben van, és ami a bankkártyádon. A lekötött betéthez előbb hozzá kell nyúlni, az már nem M1.',
  b: 'A jegybank a pénzmennyiséget az M1-en keresztül szabályozza, ezért tudni kell, mi tartozik bele.',
  c: 'M1 (fizetési eszközök) = készpénz + látra szóló betét = 60 + 100 = 160 milliárd. M2 = M1 + rövid lejáratú betétek (43. dia).',
  d: 'Tipikus hiba: mindent összeadni (180). A rövid lejáratú betét csak az M2-be tartozik.'
},
{
  id: 'e44', topic: 'penz', src: '36. dia (kitöltött minta)', kind: 'single', basis: 'P',
  q: 'Az inflációt kiválthatja…',
  opts: ['a forgalomban lévő pénzmennyiség növelése.', 'a forgalomban lévő pénzmennyiség csökkenése.', 'a termelési költségek csökkenése.'],
  ans: 0,
  ow: [
    'Jó: ha több pénz jut ugyanannyi árura, az árak emelkednek.',
    'Nem jó: a kevesebb pénz inkább csökkenti az árakat (defláció felé hat).',
    'Nem jó: az olcsóbb termelés lefelé viszi az árakat. Inflációt a költségek NÖVEKEDÉSE okozhat.'
  ],
  a: 'Ha az osztályban mindenki dupla zsebpénzt kap, de a büfében ugyanannyi csoki van, a büfés hamar rájön, hogy drágábban is elviszik. Felmennek az árak.',
  b: 'Ezért figyel a jegybank a pénzmennyiségre: ezzel tudja fékezni vagy gyorsítani az áremelkedést.',
  c: 'A pénzmennyiség növelése inflációt válthat ki. A mennyiségi egyenlet szerint M·V = P·Y: ha V és Y állandó, M növekedése P növekedését okozza (44. dia).',
  d: 'Tipikus hiba: nem figyelni az irányra. A csökkenés szó mindkét másik válaszban az ellenkező hatást jelenti.'
},
{
  id: 'e45', topic: 'penz', src: '36. dia (kitöltött minta)', kind: 'single', basis: 'P',
  q: 'Ha a magánszereplők a vagyonukat a kamatnövekedés hatására államkötvénybe rakják…',
  opts: ['nő a spekulációs pénzkereslet.', 'csökken a spekulációs pénzkereslet.', 'nő a tranzakciós pénzkereslet.', 'csökken a tranzakciós pénzkereslet.'],
  ans: 1,
  ow: [
    'Nem jó: éppen kevesebb vagyont tartanak pénzben, mert átteszik kötvénybe.',
    'Jó: a vagyon pénzben tartott része csökken, ez a spekulációs (vagyontartási) pénzkereslet.',
    'Nem jó: a tranzakciós pénzkereslet a vásárlásokhoz kell, és a jövedelemtől függ, nem a kamattól.',
    'Nem jó: a mindennapi vásárlásokhoz ugyanannyi pénz kell, a kötvényvásárlás a vagyonról szól.'
  ],
  a: 'A perselyedben lévő pénz nem kamatozik. Ha a bank jó kamatot kínál, kiveszed a perselyből és beteszed a bankba. A perselyben (pénzben) tartott vagyonod csökken.',
  b: 'Ez a kapcsolat köti össze a kamatlábat a pénzpiaccal: magasabb kamat, kisebb pénzkereslet. Ebből lesz az LM-görbe.',
  c: 'A spekulációs (vagyontartási) pénzkereslet a kamatlábbal ellentétesen változik: ha nő a kamat, a szereplők pénz helyett kötvényben tartják a vagyonukat, a spekulációs pénzkereslet csökken (45. dia).',
  d: 'Tipikus hiba: a „kötvényt vesznek = spekulálnak, tehát nő a spekulációs pénzkereslet" gondolatmenet. A spekulációs PÉNZkereslet a pénzben TARTOTT vagyon. Ha kötvényt vesznek, az csökken.'
},
{
  id: 'e46', topic: 'penz', src: '37. dia (kitöltött minta)', kind: 'single', basis: 'P',
  q: 'Rövid távon az infláció visszaszorítása…',
  opts: ['növeli a munkanélküliséget.', 'csökkenti a munkanélküliséget.'],
  ans: 0,
  ow: [
    'Jó: a Phillips-görbe szerint rövid távon az alacsonyabb infláció ára a magasabb munkanélküliség.',
    'Nem jó: rövid távon a kettő ellentétesen mozog, nem lehet mindkettőt egyszerre javítani.'
  ],
  a: 'Mint a mérleghinta: ha az egyik oldal (infláció) lemegy, a másik (munkanélküliség) felmegy.',
  b: 'Ez a gazdaságpolitika „kegyetlen dilemmája": az infláció letörése rövid távon munkahelyekbe kerül.',
  c: 'A (módosított) Phillips-görbe szerint rövid távon az infláció és a munkanélküliségi ráta között fordított kapcsolat van: az infláció visszaszorítása növeli a munkanélküliséget (38. dia).',
  d: 'Tipikus hiba: azt gondolni, hogy ami „jó hír" (kisebb infláció), az más jó hírrel jár együtt. Figyelj a „rövid távon" kifejezésre is: a dia szerint az összefüggést ma már elvetik, a stagfláció megcáfolta.'
},
{
  id: 'e47', topic: 'penz', src: '37. dia (kitöltött minta)', kind: 'multi', basis: 'P',
  q: 'Melyek sorolhatók az infláció által okozott károk közé?',
  opts: ['cipőtalp költségek', 'menüköltségek', 'heterogén inflációs várakozások', 'adórendszer merevségéből fakadó költségek', 'nem szándékolt jövedelem újraelosztás'],
  ans: [0, 1, 3],
  warn: 'A helyes válaszok a dia bejelölt mintáját követik. Szokatlan, hogy a „nem szándékolt jövedelem újraelosztás" nincs bejelölve: ezt a legtöbb tankönyv az infláció költségei közé sorolja, és a 47. dián is ilyen összefüggésben szerepel. Lehet, hogy a dia képe egy nem tökéletes kitöltést mutat. Érdemes a tanárnál rákérdezni.',
  ow: [
    'Jó (a dia szerint): többet kell a bankba járni, mert a készpénz gyorsan veszít az értékéből.',
    'Jó (a dia szerint): az árak gyakori átírása pénzbe és időbe kerül.',
    'Nincs bejelölve a dián: ez az infláció kísérőjelensége, nem kárfajta.',
    'Jó (a dia szerint): az adósávok nem követik az árakat, ezért az emberek az inflációval magasabb adót fizetnek.',
    'A dián nincs bejelölve. (Lásd a figyelmeztetést: ez vitatható.)'
  ],
  a: 'Ha a büfében hetente drágul minden, a büfésnek mindig új ártáblát kell írnia (menüköltség), te pedig rohansz elkölteni a pénzed, mielőtt kevesebbet ér (cipőtalpköltség).',
  b: 'Az infláció nem csak annyi, hogy „minden drágább". Valódi veszteségeket okoz, ezért akarja a jegybank alacsonyan tartani.',
  c: 'A dia megoldása szerint az infláció által okozott károk: cipőtalpköltségek, menüköltségek, az adórendszer merevségéből fakadó költségek.',
  d: 'Tipikus hiba: a „melyek" szó ellenére csak egyet jelölni, vagy mindent bejelölni, ami az inflációval kapcsolatosnak hangzik. A „heterogén inflációs várakozások" nem kár, hanem az, hogy az emberek különbözőképpen számítanak az inflációra.'
},
{
  id: 'e48', topic: 'penz', src: '46. dia', kind: 'single', basis: 'D',
  q: 'Ha egységnyi pénzből háromszor annyi pénzt teremtenek a kereskedelmi bankok, akkor',
  opts: ['a pénz forgási sebessége 3', 'a pénzmultiplikátor 3', 'a pénzmultiplikátor 1/3'],
  ans: 1,
  ow: [
    'Nem jó: a forgási sebesség azt mutatja, hányszor cserél gazdát a pénz egy év alatt. Itt a pénz megsokszorozásáról van szó.',
    'Jó: a pénzmultiplikátor megmutatja, hányszorosára nő a jegybanki pénz. Háromszorosára, tehát m = 3.',
    'Nem jó: az 1/3 azt jelentené, hogy a pénz harmadára csökken.'
  ],
  a: 'Beteszel 100 forintot a bankba. A bank egy részét kölcsönadja, aki megkapja, megint beteszi, a bank megint kölcsönad belőle… A végén 300 forintnyi pénz kering. A szorzó 3.',
  b: 'Ebből látszik, hogy a pénzt nem csak a jegybank „csinálja": a bankok hitelezéssel megsokszorozzák.',
  c: 'Pénzmultiplikátor: megmutatja, hogy egységnyi jegybanki pénzből (monetáris bázisból) hányszoros pénzkínálat keletkezik. M^S = m·M₀ (44. dia). Itt m = 3.',
  d: 'Tipikus hiba: a forgási sebességgel keverni (az a mennyiségi egyenlet V-je), vagy a reciprokot venni.'
},
{
  id: 'e49', topic: 'penz', src: '46. dia', kind: 'single', basis: 'D',
  q: 'Az M1',
  opts: ['a kvázi pénz', 'a szűkebb értelemben vett pénz', 'a határidős vagy lekötött betétek összege'],
  ans: 1,
  ow: [
    'Nem jó: kvázi pénznek a nem azonnal fizetésre használható betéteket (lekötött betétek) hívják.',
    'Jó: a 43. dia szerint az M1 a szűk értelemben vett pénz.',
    'Nem jó: a lekötött betétek az M2-ben jelennek meg, nem ezek adják az M1-et.'
  ],
  a: 'M1: a pénztárcádban lévő pénz és a bankkártyádon lévő összeg. Ezzel most rögtön fizethetsz. Ez a „szűk" pénz.',
  b: 'A pénzmennyiség szabályozása az M1-re irányul, a mennyiségi egyenletben is ez szerepel.',
  c: 'M1 (fizetési eszközök) = készpénz + látra szóló betét. Ez a szűk értelemben vett pénz, a pénzmennyiség-szabályozás erre irányul (43. dia).',
  d: 'Tipikus hiba: a „kvázi pénz" kifejezést választani, mert ismeretlenül hangzik. A kvázi = „majdnem" pénz, vagyis éppen az, ami NEM M1.'
},
{
  id: 'e50', topic: 'penz', src: '46. dia', kind: 'tf', basis: 'N',
  q: 'A termékek értékének árban történő kifejezése a pénz értékmérő funkciójához kapcsolódik.',
  ans: true,
  fix: 'Az értékmérő funkció éppen azt jelenti, hogy a termékek értékét pénzben, árként fejezzük ki.',
  a: 'A pénz olyan, mint a vonalzó. A vonalzóval hosszt mérsz centiben, a pénzzel értéket mérsz forintban: a kifli 80, a csoki 400.',
  b: 'Közös mérce nélkül minden árut minden másikhoz kellene hasonlítani (hány kifli egy csoki?). A pénz ezt egyszerűsíti.',
  c: 'Értékmérő funkció: a pénz az áruk értékének mércéje, a termékek értékét árban, pénzben fejezzük ki. A pénz további funkciói: fizetési és forgalmi eszköz, vagyontartási eszköz (43. dia).',
  d: 'Tipikus hiba: a fizetési eszköz funkcióval keverni. Az értékmérésnél még senki nem fizet, csak az árcédulát írják ki.'
},
{
  id: 'e51', topic: 'penz', src: '47. dia', kind: 'single', basis: 'N',
  q: 'Az infláció miatti gyakori termék átárazást…… nevezzük',
  opts: ['Menüköltségnek', 'Cipőtalpköltségnek', 'Szándékolatlan jövedelemújraelosztásnak'],
  ans: 0,
  ow: [
    'Jó: az étterem étlapját (menüjét) újra kell nyomtatni, ha változnak az árak. Innen a név.',
    'Nem jó: a cipőtalpköltség a sok bankba járás költsége.',
    'Nem jó: ez azt jelenti, hogy az infláció miatt egyesek jól járnak (adósok), mások rosszul (megtakarítók).'
  ],
  a: 'Az étteremben minden áremelésnél új étlapot kell nyomtatni. A boltban át kell írni az összes árcédulát. Ez munka és pénz.',
  b: 'Megmutatja, hogy az inflációnak akkor is van költsége, ha a fizetések is nőnek vele együtt.',
  c: 'Menüköltség: az árak gyakori módosításának (átárazásnak) a költsége inflációs környezetben.',
  d: 'Tipikus hiba: a két furcsa nevű költség felcserélése. Menü = étlap = átárazás. Cipőtalp = sok gyaloglás a bankba.'
},
{
  id: 'e52', topic: 'penz', src: '47. dia', kind: 'single', basis: 'N',
  q: 'Az árszínvonal tartós növekedése',
  opts: ['infláció', 'defláció', 'stagfláció'],
  ans: 0,
  ow: [
    'Jó: az infláció az árszínvonal tartós emelkedése.',
    'Nem jó: a defláció az árszínvonal tartós CSÖKKENÉSE.',
    'Nem jó: a stagfláció infláció ÉS gazdasági pangás (növekvő munkanélküliség) együtt.'
  ],
  a: 'Ha a kifli tavaly 60, idén 70, jövőre 80 forint, és a többi áru is így drágul, az infláció.',
  b: 'Az infláció a makroökonómia egyik fő mutatója. A reál GDP számításánál is ezt szűrjük ki.',
  c: 'Infláció: az árszínvonal tartós emelkedése. Defláció: az árszínvonal tartós csökkenése. Stagfláció: infláció és stagnálás együttes jelenléte.',
  d: 'Tipikus hiba: a stagflációt választani, mert abban is benne van a „fláció". A kérdés csak az árak növekedéséről szól, pangásról nem.'
},
{
  id: 'e53', topic: 'penz', src: '47. dia', kind: 'single', basis: 'D',
  q: 'A mindennapos vásárlások lebonyolítása céljából jelentkező pénztartási igény',
  opts: ['a tranzakciós pénzkereslet', 'a spekulációs pénzkereslet', 'az óvatossági pénzkereslet'],
  ans: 0,
  ow: [
    'Jó: tranzakció = ügylet, vásárlás. A 45. dia szerint ez a mindennapos vásárlásokra szolgál.',
    'Nem jó: a spekulációs pénzkereslet a vagyon pénzben tartása.',
    'Nem jó: az óvatossági pénzkereslet a váratlan kiadásokra félretett pénz.'
  ],
  a: 'A pénztárcádban lévő pénz háromféle lehet: a mai uzsonnára (tranzakciós), „hátha kilyukad a bicikli kereke" (óvatossági), és amit csak úgy tartogatsz, mert még nem tudod, mibe fektesd (spekulációs).',
  b: 'A tranzakciós pénzkereslet a jövedelemmel együtt nő. Ezért lejt felfelé az LM-görbe.',
  c: 'Tranzakciós pénzkereslet: a mindennapos vásárlások lebonyolításához szükséges pénztartás, amely a jövedelemmel (Y) együtt nő (45. dia).',
  d: 'Tipikus hiba: az óvatosságival keverni. A különbség: a mindennapos kiadás várható, az óvatossági a váratlanra szól.'
},
{
  id: 'e54', topic: 'penz', src: '47. dia', kind: 'single', basis: 'D',
  q: 'A többi magánszereplőhöz hasonlóan a vagyonomat én is inkább kamatozó kötvényben tartom, akkor az a',
  opts: ['spekulációs pénzkereslet növekedéséhez vezet', 'spekulációs pénzkereslet csökkenéséhez vezet', 'tranzakciós pénzkereslet csökkenéséhez vezet', 'tranzakciós pénzkereslet növekedéséhez vezet'],
  ans: 1,
  ow: [
    'Nem jó: ha kötvényben tartom a vagyont, kevesebbet tartok pénzben.',
    'Jó: a vagyon pénzben tartott része csökken. Ugyanez a logika, mint a 36. dia államkötvényes kérdésénél.',
    'Nem jó: a napi vásárlásokhoz szükséges pénz nem változik attól, hogy miben tartom a vagyonom.',
    'Nem jó: a tranzakciós pénzkereslet a jövedelemtől függ.'
  ],
  a: 'A megtakarításodat vagy a perselyben tartod (pénz), vagy kötvényt veszel belőle. Ha mindenki kötvényt vesz, a perselyekben kevesebb pénz marad.',
  b: 'A spekulációs pénzkereslet és a kamat kapcsolata adja a pénzkeresleti függvény kamatérzékenységét (a számolós feladatokban a h).',
  c: 'Ha a szereplők a vagyonukat pénz helyett kamatozó kötvényben tartják, a spekulációs (vagyontartási) pénzkereslet csökken (45. dia).',
  d: 'Tipikus hiba: ugyanaz, mint a 36. dia kérdésénél. A spekulációs pénzkereslet PÉNZ iránti kereslet. A kötvényvásárlás csökkenti.'
},
{
  id: 'e55', topic: 'penz', src: '48. dia', kind: 'single', basis: 'D',
  q: 'Ha a jegybanki irányadó kamat csökken, akkor az a',
  opts: ['pénzkínálat növekedéséhez vezet', 'pénzkínálat csökkenéséhez vezet', 'a pénzkereslet növekedéséhez', 'a pénzkínálatot nem befolyásolja'],
  ans: 0,
  ow: [
    'Jó: a kamatcsökkentés expanzív monetáris politika, növeli a pénzmennyiséget (44. dia).',
    'Nem jó: a pénzkínálatot a kamat EMELÉSE csökkenti.',
    'Nem jó: a jegybanki kamat a pénzkínálat szabályozásának eszköze. A kérdés a jegybank lépésének közvetlen hatására vonatkozik.',
    'Nem jó: az irányadó kamat a pénzmennyiség szabályozásának egyik fő eszköze.'
  ],
  a: 'Ha a jegybank olcsóbban ad pénzt a bankoknak, a bankok is olcsóbban adnak hitelt. Többen vesznek fel hitelt, így több pénz kerül forgalomba.',
  b: 'Ez a monetáris politika leggyakrabban használt eszköze. A hírekben is ezt hallod: „a jegybank csökkentette az alapkamatot".',
  c: 'Expanzív monetáris politika: az irányadó kamat csökkentése, állampapír-vásárlás, a tartalékráta csökkentése. Ezek a pénzmennyiség növekedéséhez vezetnek (44. dia).',
  d: 'Tipikus hiba: fordítva gondolni („kisebb kamat = kevesebb pénz"). Az olcsóbb hitel több hitelt, több pénzt jelent.'
},
{
  id: 'e56', topic: 'penz', src: '48. dia', kind: 'single', basis: 'D',
  q: 'Mi okozhatja az LM-görbe jobbra tolódását?',
  opts: ['a jegybank irányadó kamat csökkentése', 'jegybanki irányadó kamat növelése', 'a jövedelem növekedése', 'a jövedelem csökkenése'],
  ans: 0,
  ow: [
    'Jó: a kamatcsökkentés növeli a pénzkínálatot, és az LM akkor tolódik jobbra, ha a reálpénzkínálat nő.',
    'Nem jó: a kamatemelés csökkenti a pénzkínálatot, az LM balra tolódik.',
    'Nem jó: a jövedelem az LM-görbe tengelyén van. Ha változik, a görbén MOZGUNK, a görbe nem tolódik.',
    'Nem jó: ez is csak mozgás a görbén.'
  ],
  a: 'A görbe olyan, mint egy csúszda. Ha te mész rajta fel-le (változik a jövedelem), a csúszda a helyén marad. Ahhoz, hogy a csúszda arrébb kerüljön, valakinek kívülről kell odébb tolnia: ez a jegybank a pénzkínálattal.',
  b: 'Az IS–LM feladatoknál mindig el kell dönteni, hogy egy változás eltolja-e a görbét, vagy csak a görbén mozgat.',
  c: 'Az LM-görbe akkor tolódik, ha M^S/P változik, ez pedig a monetáris politika hatására változik (45. dia). Expanzív monetáris politika (kamatcsökkentés) hatására az LM jobbra tolódik.',
  d: 'Tipikus hiba: a jövedelem változását jelölni. Ami a tengelyen van (Y vagy r), az soha nem tolja el a görbét, csak a görbe mentén mozgat.'
},
{
  id: 'e57', topic: 'penz', src: '48. dia', kind: 'single', basis: 'D',
  q: 'Mi okozhatja az LM-görbe balra tolódását?',
  opts: ['a pénzkínálat növekedése', 'a pénzkínálat csökkenése', 'a kamatláb csökkenése', 'pénzkereslet csökkenése'],
  ans: 1,
  ow: [
    'Nem jó: a pénzkínálat növekedése jobbra tolja az LM-et.',
    'Jó: ha kevesebb a pénz, minden jövedelemszinten magasabb kamat kell az egyensúlyhoz. Az LM balra (felfelé) tolódik.',
    'Nem jó: a kamatláb az LM tengelyén van, változása mozgás a görbén.',
    'Nem jó: ha kevesebb pénzt keresnek, alacsonyabb kamat is elég az egyensúlyhoz, ami jobbra (lefelé) tolná a görbét.'
  ],
  a: 'Ha kevesebb a kölcsönadható pénz, drágább lesz a kölcsön (nő a kamat), akármennyi is a jövedelem. Az egész görbe feljebb, vagyis balra kerül.',
  b: 'A restriktív monetáris politika így hat: kevesebb pénz, magasabb kamat, kisebb jövedelem.',
  c: 'A reálpénzkínálat (M^S/P) csökkenése az LM-görbét balra tolja: adott jövedelemhez magasabb egyensúlyi kamatláb tartozik (45. dia).',
  d: 'Tipikus hiba: a „csökkenés = balra" ökölszabályt a pénzkeresletre is alkalmazni. Az LM-nél a pénzKÍNÁLAT csökkenése tol balra.'
}
);
