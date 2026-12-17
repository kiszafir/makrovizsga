/* Témakörök és a Tanulás mód fogalomkártyái.
   A témakörök és a fogalomnevek a vizsgafelkészítő PDF diáit követik. */
'use strict';

const TOPICS = [
  { id: 'eszkoztar', title: 'Közgazdász eszköztára', icon: '🧰', pages: '7–9., 12. dia' },
  { id: 'tlh', title: 'Termelési lehetőségek görbéje, munkamegosztás', icon: '📈', pages: '6., 10–12. dia' },
  { id: 'piac', title: 'Kereslet és kínálat', icon: '🥖', pages: '13–17. dia' },
  { id: 'koord', title: 'Integrációs és koordinációs formák', icon: '🤝', pages: '18., 22. dia' },
  { id: 'allam', title: 'Jövedelemáramlás és az állam szerepe', icon: '🏛️', pages: '5., 19–22. dia' },
  { id: 'mutatok', title: 'Nemzetgazdasági mutatók', icon: '📊', pages: '6., 23–27. dia' },
  { id: 'munka', title: 'Munkaerőpiac', icon: '👷', pages: '5., 28–30. dia' },
  { id: 'fogyasztas', title: 'Fogyasztás, megtakarítás', icon: '🐷', pages: '31–33., 40–42. dia' },
  { id: 'penz', title: 'Pénz, pénzkereslet, pénzkínálat, infláció', icon: '💶', pages: '36–38., 43–48. dia' },
  { id: 'is', title: 'Árupiaci egyensúly, IS-görbe', icon: '🏭', pages: '49–53. dia' },
  { id: 'islm', title: 'IS–LM, gazdaságpolitika, államadósság', icon: '⚖️', pages: '31., 34–35., 37., 39., 54–56. dia' },
  { id: 'nyitott', title: 'Zárt és nyitott gazdaság', icon: '🌍', pages: '57. dia + Ismétlő kérdések_12' }
];
const TOPIC = Object.fromEntries(TOPICS.map(t => [t.id, t]));

const LESSONS = {
  eszkoztar: {
    intro: 'Ebben a témakörben azokat az alapszavakat tanulod meg, amikkel a közgazdászok beszélnek. Olyan ez, mint a szerszámosláda: előbb megnézzük, mi van benne, utána dolgozunk vele.',
    cards: [
      { e: '🍫', t: 'Szükséglet és szűkösség', body: R`**Szükséglet**: valami, amire vágysz (étel, lakás, mozi). **Szűkösség**: mindenből kevesebb van, mint amennyit az emberek szeretnének. A zsebpénzed is szűkös: nem jut belőle csokira, mozira és új cipőre egyszerre.

Emiatt kell **gazdálkodni**, vagyis beosztani, amink van. A gazdálkodás oka tehát a szűkösség, nem a telítettség (a telítettség azt jelentené, hogy már mindenből elég van).` },
      { e: '🔭', t: 'Mikroökonómia és makroökonómia', body: R`**Mikroökonómia**: egy-egy szereplőt néz közelről. Például egy család, egy bolt, egy cég (az AUDI) döntéseit.

**Makroökonómia**: az egész országot nézi egyben, messziről. Például az ország teljes termelését (kibocsátását), az összes ember munkanélküliségét, az összes áru piacát (árupiac).

Ökölszabály: ha „egy" háztartásról, „egy" cégről vagy egy névvel megnevezett emberről van szó, az mikro. Ha az egész országról vagy egy egész piac összegéről, az makro.` },
      { e: '⚖️', t: 'Pozitív (leíró) és normatív állítás', body: R`**Pozitív (leíró) állítás**: azt mondja meg, mi VAN vagy mi VOLT, és miért. Adatokkal ellenőrizhető. Például: „Tegnap 3 fok volt."

**Normatív állítás**: azt mondja meg, minek KELLENE lennie. Értékítélet, vélemény. Például: „Melegebbnek kellene lennie."

Árulkodó szavak a normatívnál: szükséges, kell, kellene, jobb lenne, helyes.` },
      { e: '🏗️', t: 'Erőforrások (termelési tényezők)', body: R`Amiből és amivel termelünk. A pékségnél:
- **Munka**: a pék és a tudása (a szakképzett munkaerő is munka).
- **Tőke**: az ember által készített eszközök, amikkel termelnek: kemence, gép, épület (például ipari ingatlan).
- **Természeti erőforrás (föld)**: a búzaföld, a víz.
- **Vállalkozó**: aki megszervezi az egészet.

Figyelem: a közgazdaságtanban a **tőke nem pénzt jelent**. A részvény, a kötvény és más pénzügyi befektetés nem termelési tényező.` },
      { e: '🧩', t: 'Modell: endogén és exogén változó', body: R`A **modell** a valóság leegyszerűsített rajza, mint egy térkép.

**Endogén változó**: amit a modell maga számol ki, a modellen BELÜL dől el (például a bolt bevétele).

**Exogén változó**: kívülről kapott adottság, amit a modell nem magyaráz, csak felhasznál (például az időjárás vagy a vevők szokásai).` },
      { e: '🛁', t: 'Stock és flow', body: R`**Stock (állomány)**: egy adott pillanatban mérjük. Mennyi víz van most a kádban? Mennyi pénz van most a malacperselyben? Ilyen az államadósság vagy a tőkeállomány.

**Flow (áramlás)**: egy időszak alatt mérjük. Mennyi víz folyt be egy perc alatt? Mennyi zsebpénzt kaptál egy hónapban? Ilyen a GDP, a jövedelem vagy a költségvetési hiány.` },
      { e: '📸', t: 'Statikus, dinamikus és komparatív statikus elemzés', body: R`**Statikus elemzés**: egy fénykép. Egy adott pillanat állapotát nézzük.

**Dinamikus elemzés**: egy film. Azt nézzük, hogyan változik valami az időben, lépésről lépésre.

**Komparatív statika**: két fénykép összehasonlítása. Megnézzük az egyensúlyt egy külső változás ELŐTT és UTÁN, és azt kérdezzük: mit okozott a változás? Az utat, ahogy odajutottunk, nem vizsgáljuk.` }
    ],
    charts: []
  },

  tlh: {
    intro: 'Itt azt tanulod meg, hogy mennyit lehet legfeljebb termelni, mi az ára annak, ha valamit választunk, és miért éri meg cserélni egymással.',
    cards: [
      { e: '📈', t: 'Termelési lehetőségek határa (TLH-görbe)', body: R`Egy pékség adott idő alatt vagy kiflit, vagy zsemlét süt. A **TLH-görbe** megmutatja az összes olyan kifli–zsemle párost, amit a pékség akkor tud megsütni, ha minden erőforrását (pék, kemence, liszt) teljesen kihasználja.

A görbe **alatt** lévő pontok elérhetők, de pazarlók. A görbe **fölötti** pontok a mai erőforrásokkal elérhetetlenek.

A számolós feladatokban a határ egyenes: $y = y_{max} - a \cdot x$. Itt $y_{max}$ a legtöbb y, amit termelni lehet, és $a$ azt mutatja, hány y-ról kell lemondani egy x-ért.` },
      { e: '✅', t: 'Pareto-hatékonyság', body: R`Egy helyzet **Pareto-hatékony**, ha az egyik termékből csak úgy lehet többet termelni, hogy a másikból kevesebb lesz. Ilyenkor nincs pazarlás.

A TLH-görbén lévő pontok Pareto-hatékonyak: itt **minden** erőforrás teljesen ki van használva. Ha akár egy ember vagy egy darab föld kihasználatlan, a pont a görbe alatt van, és nem hatékony.` },
      { e: '🔀', t: 'Alternatív költség', body: R`Az **alternatív költség** az, amiről lemondasz, amikor választasz. Ha a szombatodat tanulással töltöd, az alternatív költség a kimaradt kirándulás.

Számolva: ha a pékség legfeljebb 90 zsemlét (y) vagy 60 kiflit (x) tud sütni, akkor
$$\text{1 kifli alternatív költsége} = \frac{90}{60} = 1{,}5 \text{ zsemle}$$
$$\text{1 zsemle alternatív költsége} = \frac{60}{90} = 0{,}67 \text{ kifli}$$
A két szám egymás reciproka (fordítottja).` },
      { e: '💪', t: 'Abszolút előny', body: R`**Abszolút előnye** annak van, aki ugyanannyi erőforrásból (például ugyanannyi idő alatt) **többet** tud termelni. Ha Béla egy óra alatt kétszer annyi fát vág, mint Lajos, akkor Bélának van abszolút előnye a favágásban.` },
      { e: '🏅', t: 'Komparatív előny (relatív költségelőny)', body: R`**Komparatív előnye** annak van, akinél **kisebb az alternatív költség**. Vagyis aki kevesebb másik termékről mond le ugyanazért.

Ha egy kifli az egyik péknek 5 zsemlébe „kerül", a másiknak 4-be, akkor a másodiknak van komparatív előnye a kifliben.

Ha a két országnál az alternatív költség **egyforma**, akkor egyiknek sincs komparatív előnye, és a cseréből sincs haszon. Abszolút előny ettől még lehet.` }
    ],
    charts: ['tlh']
  },

  piac: {
    intro: 'A piac olyan, mint a vásár: vevők és eladók találkoznak. Itt megtanulod, mitől függ, hogy mennyit vesznek és mennyit adnak el, és hogyan alakul ki az ár.',
    cards: [
      { e: '🛒', t: 'Kereslet és keresett mennyiség', body: R`**Keresett mennyiség**: ennyit akarnak a vevők megvenni EGY adott áron.

**Kereslet**: az egész táblázat (vagy görbe), ami minden árhoz megmondja a keresett mennyiséget.

**A kereslet törvénye**: ha drágább valami, kevesebbet vesznek belőle. Ezért a keresleti görbe lefelé lejt.

Ha csak az ár változik, a görbén **mozgunk** (a keresett mennyiség változik). Ha más változik (divat, jövedelem, a versenytárs ára, évszak, olcsó hitel), akkor az egész görbe **eltolódik** (a kereslet változik).` },
      { e: '🏪', t: 'Kínálat és kínált mennyiség', body: R`**Kínált mennyiség**: ennyit akarnak az eladók eladni EGY adott áron.

**Kínálat**: az egész görbe.

**A kínálat törvénye**: magasabb áron az eladók többet kínálnak. Ezért a kínálati görbe felfelé lejt.` },
      { e: '🧮', t: 'A függvények alakja', body: R`**Inverz keresleti függvény** (az árat fejezi ki):
$$P = A - B \cdot Q$$
Itt $P$ az ár, $Q$ a mennyiség, $A = P^D_{rez}$ a **rezervációs ár** (e fölött senki nem vesz, a keresett mennyiség nulla), $B$ a meredekség.

**Normál keresleti függvény** (a mennyiséget fejezi ki):
$$Q = A - B \cdot P$$
Itt $A = Q^D_{max}$ a **telítődési pont**: ennyit vinnének el, ha a termék ingyen lenne ($P = 0$).

**Inverz kínálati függvény**: $P = A + B \cdot Q$, ahol $A = P^S_{rez}$ az eladók legkisebb ára (minimál vagy bekerülési ár).

Megjegyzés: a 14. dián a normál kínálati függvény képlete hibásan jelenik meg, ezért azt nem vettem át.` },
      { e: '⚖️', t: 'Egyensúly, túlkereslet, túlkínálat', body: R`**Egyensúlyi ár**: ahol a keresett és a kínált mennyiség megegyezik. Itt mindenki, aki ezen az áron venni akar, tud venni, és aki eladni akar, el tud adni.

**Túlkereslet (hiány)**: az ár az egyensúlyi alatt van. Többen akarnak venni, mint amennyi áru van. Ilyet okoz a hatósági **maximált ár**, ha az egyensúlyi ár alatt van.

**Túlkínálat (felesleg)**: az ár az egyensúlyi fölött van. Több az áru, mint a vevő.` }
    ],
    charts: ['piac']
  },

  koord: {
    intro: 'Hogyan jutnak el a javak az emberekhez? Ki dönti el, mit termeljünk? Erre többféle megoldás létezik.',
    cards: [
      { e: '🔄', t: 'Integrációs formák: reciprocitás, redisztribúció, csere', body: R`Három módon kerülhet valami egyik embertől a másikhoz:
- **Reciprocitás (kölcsönösség)**: szívességet teszek, mert te is tettél vagy tenni fogsz. Például a szomszédok segítenek egymásnak építkezni.
- **Redisztribúció (újraelosztás)**: egy központ begyűjt, aztán szétoszt. Például az állam **adót szed be, és újraosztja** (nyugdíj, segély).
- **Csere (árucsere)**: külső kényszer nélkül adok valamit **ellenértékért**. Például pénzért kiflit veszek.` },
      { e: '🗺️', t: 'Gazdasági rendszerek', body: R`- **Tervgazdaság**: a központi kormányzat mondja meg, mit, mennyit és milyen áron kell termelni.
- **Piacgazdaság**: az árakat a kereslet és a kínálat kölcsönhatása alakítja ki, a döntéseket a vevők és eladók hozzák.
- **Vegyes gazdaság**: a kettő keveréke. Főleg a piac működik, de az állam is fontos szerepet játszik, és nem csak szabályoz: közszolgáltatást nyújt, újraoszt, stabilizál.` },
      { e: '🧭', t: 'Koordinációs típusok', body: R`- **Bürokratikus koordináció**: alá-fölérendeltség. A főnök (hivatal) utasít, a beosztott végrehajt.
- **Piaci koordináció**: egyenrangú felek (vevő és eladó) állapodnak meg, a motiváció a haszonszerzés.
- **Etikai koordináció**: egyenrangú felek, a motiváció a segítőkészség, a szokás (például adományozás).
- **Agresszív koordináció**: erőszakkal kényszerítik ki, jog és erkölcs nélkül (például rablás).` }
    ],
    charts: []
  },

  allam: {
    intro: 'Kövesd a pénz útját! A családok, a cégek, az állam és a külföld között folyamatosan áramlik a jövedelem. Itt megtanulod, ki kinek fizet, és mit csinál az állam.',
    cards: [
      { e: '🏘️', t: 'Szereplők, zárt és nyitott gazdaság', body: R`A gazdaság szereplői (szektorai): **háztartások** (családok), **vállalatok** (cégek), **állam**, és a **külföld**.

**Zárt gazdaság**: nincs kapcsolata a külfölddel. Három szektoros modell (háztartás, vállalat, állam).

**Nyitott gazdaság**: kereskedik a külfölddel. Négyszektoros modell.` },
      { e: '💸', t: 'Jövedelemáramlási tételek', body: R`- $Y$: makrojövedelem, vagyis a kibocsátás (az összes megtermelt áru) értéke.
- $TJ$: munka- és tőkejövedelmek (tényezőjövedelem), amit a cégek a háztartásoknak fizetnek (bér, osztalék).
- $T$: adó, amit az állam beszed. $TR$: transzfer, amit az állam ellenszolgáltatás nélkül ad (nyugdíj, segély, támogatás).
- $C$: a háztartások fogyasztása. $G$: kormányzati vásárlások. $I$: beruházás.
- $EX$: export (kivitel). $IM$: import (behozatal).` },
      { e: '🐖', t: 'Megtakarítások: az egyenlegező tételek', body: R`A **megtakarítás** az, ami a bevételből a kiadások után megmarad. Mindegyik szereplőnek ki lehet számolni:
$$S_h = TJ + TR_h - T_h - C$$
$$S_v = Y - TJ - T_v + TR_v$$
$$S_á = T - TR - G$$
$$S_k = IM - EX$$
A betűk: $S_h$ a háztartások, $S_v$ a vállalatok, $S_á$ az állam, $S_k$ a külföld megtakarítása. A $h$ és $v$ index azt jelöli, hogy a háztartások vagy a vállalatok adója, transzfere.

A megtakarításokból lesz a beruházás:
$$I = S_h + S_v + S_á + S_k$$
Ha valakinek a kiadása nagyobb, mint a bevétele, akkor a megtakarítása **negatív** (hitelt vesz fel).` },
      { e: '📦', t: 'Szufficit, deficit, nettó export', body: R`**Szufficit (többlet)**: a bevétel nagyobb, mint a kiadás. **Deficit (hiány)**: a kiadás nagyobb.

**Nettó export** (a külkereskedelmi mérleg egyenlege):
$$NX = EX - IM$$
Ha az import nagyobb, a nettó export negatív. A vizsgán a mínuszjelet ki kell írni!` },
      { e: '🏛️', t: 'Az állam négy funkciója', body: R`- **Allokációs**: olyat nyújt, amit a piac nem vagy nem eleget. Közszolgáltatás, infrastruktúra (utak, közpark, kutatás támogatása).
- **Redisztribúciós**: újraoszt. Adót szed, transzfert fizet (álláskeresési járadék, többkulcsos adó).
- **Stabilizációs**: simítja a gazdaság hullámzását. Monetáris politika (alapkamat) és fiskális politika (kormányzati vásárlás, adócsökkentés).
- **Szabályozási**: szabályokat hoz és betartat. Antitröszt törvények, fogyasztóvédelem, rendfenntartás.` }
    ],
    charts: []
  },

  mutatok: {
    intro: 'Hogyan mérjük meg, mekkora egy ország gazdasága? Úgy, mint amikor a család összeadja, mennyit keresett egy évben, csak sokkal nagyobban.',
    cards: [
      { e: '🥖', t: 'Bruttó kibocsátás (GO), termelő fogyasztás, GDP', body: R`A pék 100-ért vesz lisztet, és 300-ért ad el kenyeret. Ha a lisztet is, a kenyeret is beszámolnánk, a lisztet kétszer számolnánk.
- **GO (bruttó kibocsátás)**: az összes termék és szolgáltatás értéke, halmozódással együtt.
- **Termelő fogyasztás (folyó termelő felhasználás)**: a termelés közben felhasznált **köztes termékek** (liszt, áram).
- **GDP (bruttó hazai termék)**: a **végtermékek** értéke. Az **ország területén** egy év alatt megtermelt új érték, bárki is termelte.
$$GDP = GO - \text{termelő fogyasztás}$$
Ezért a GDP mindig kisebb, mint a GO.` },
      { e: '🌐', t: 'GNI és GNDI', body: R`A GDP azt nézi, **hol** termelték. A GNI azt, **ki** kapta a jövedelmet.
$$GNI = GDP - \text{külföldiek belföldi jövedelme} + \text{belföldiek külföldi jövedelme}$$
**GNI (bruttó nemzeti jövedelem)**: a mi állampolgáraink **elsődleges jövedelme** (bér, tőkejövedelem, kamat), akárhol dolgoztak is.
$$GNDI = GNI + \text{kapott nemzetközi transzfer} - \text{adott nemzetközi transzfer}$$
**GNDI (bruttó nemzeti rendelkezésre álló jövedelem)**: ehhez jön a **másodlagos jövedelem**, vagyis a transzfer (például külföldről kapott nyugdíj, segély, hazautalás).` },
      { e: '🔧', t: 'Nettó mutatók és az amortizáció', body: R`**Amortizáció (értékcsökkenés)**: a gépek, épületek kopása. A kemence minden évben ér egy kicsit kevesebbet.

A nettó mutató = bruttó mutató − amortizáció:
$$NDP = GDP - AM \qquad NNI = GNI - AM \qquad NNDI = GNDI - AM$$` },
      { e: '🏷️', t: 'Nominál és reál GDP', body: R`**Nominál GDP**: az adott év mennyiségei az **adott év árain**.
$$GDP^{nom}_1 = \sum Q_1 \cdot P_1$$
**Reál GDP**: az adott év mennyiségei a **bázisév (0. év) árain**. Így kiszűrjük az áremelkedést, és csak az látszik, tényleg többet termeltünk-e.
$$GDP^{reál}_1 = \sum Q_1 \cdot P_0$$
A dián: reál GDP = nominál GDP / árindex.

Változás százalékban:
$$\frac{\text{új} - \text{régi}}{\text{régi}} \cdot 100$$` },
      { e: '🧱', t: 'További fogalmak', body: R`**A GDP három megközelítése**: termelési (mennyi új értéket állítottak elő), jövedelmi (mennyi jövedelem keletkezett), felhasználási (mire költötték: $C + I + G + NX$). Mindhárom ugyanazt az összeget adja.

**Bruttó beruházás**: pótló beruházás (a kopás pótlása) + bővítő beruházás + készletváltozás.` }
    ],
    charts: []
  },

  munka: {
    intro: 'Ki számít munkanélkülinek? Nem mindenki, akinek nincs munkája! Itt megtanulod a csoportokat és a rátákat.',
    cards: [
      { e: '👨‍👩‍👧‍👦', t: 'Ki melyik csoportba tartozik?', body: R`Képzeld el az ország lakóit egy nagy teremben. Először kétfelé válnak:
- **Nem munkaképes korúak** (például a kisgyerekek).
- **Munkaképes korú népesség** (15 éves kortól, a statisztikában 15–74 évesek).

A munkaképes korúak megint kétfelé:
- **Gazdaságilag inaktívak**: nem dolgoznak és nem is keresnek munkát (nappali tagozatos diák, nyugdíjas).
- **Gazdaságilag aktívak**: a foglalkoztatottak és a munkanélküliek együtt.

**Foglalkoztatott**: aki az elmúlt 1 hétben legalább 1 órát keresőtevékenységgel töltött (vagy csak szabadság, betegszabadság miatt volt távol).

**Munkanélküli**: aki nem foglalkoztatott, de 2 héten belül munkába tudna állni, vagyis akar dolgozni.` },
      { e: '➗', t: 'A három ráta', body: R`$$\text{Aktivitási ráta} = \frac{\text{gazdaságilag aktívak}}{\text{munkaképes korú népesség}} \cdot 100$$
$$\text{Munkanélküliségi ráta} = \frac{\text{munkanélküliek}}{\text{gazdaságilag aktívak}} \cdot 100$$
$$\text{Foglalkoztatottsági ráta} = \frac{\text{foglalkoztatottak}}{\text{munkaképes korú népesség}} \cdot 100$$
A legfontosabb csapda: a munkanélküliségi rátát az **aktívakhoz** viszonyítjuk, a másik kettőt a **munkaképes korúakhoz**.

A vizsgán figyeld, hogy **főben** vagy **ezer főben** kérik-e az eredményt, és a százalékot egy tizedesre kerekítsd.` },
      { e: '🧑‍🔧', t: 'A munkanélküliség típusai', body: R`- **Frikciós (súrlódásos)**: átmeneti. Valaki munkahelyet vagy lakóhelyet vált, és idő kell, míg új állást talál.
- **Strukturális (szerkezeti)**: a munkások tudása vagy lakóhelye nem illik a szabad állásokhoz (bezár a bánya, de programozót keresnek).
- **Ciklikus (konjunkturális)**: válság idején kevesebb a munka.
- **Szezonális**: évszaktól függ (télen nincs strandmunka).` }
    ],
    charts: []
  },

  fogyasztas: {
    intro: 'Ha több zsebpénzt kapsz, egy részét elköltöd, egy részét félreteszed. A családok ugyanígy tesznek. Ezt írja le a fogyasztási és a megtakarítási függvény.',
    cards: [
      { e: '🛍️', t: 'A fogyasztási függvény', body: R`**Keynes abszolút jövedelemhipotézise**: a fogyasztás az adott időszak (rendelkezésre álló) jövedelmétől függ, és a kapcsolat egyenes vonal:
$$C = C_0 + \hat{c} \cdot Y$$
- $C$: fogyasztás. $Y$: jövedelem.
- $C_0$: **autonóm fogyasztás**. Ennyit akkor is elköltünk, ha nincs jövedelmünk (enni akkor is kell). Ezt a megtakarításból vesszük el.
- $\hat{c}$: **fogyasztási határhajlandóság (MPC)**. Megmutatja, hogy 1 forint **pótlólagos** jövedelemből mennyit költünk el: $\hat{c} = \frac{\Delta C}{\Delta Y}$. Ez a függvény meredeksége.` },
      { e: '🐷', t: 'A megtakarítási függvény', body: R`Amit nem költünk el, azt megtakarítjuk: $C + S = Y$. Ebből:
$$S = -C_0 + (1 - \hat{c}) \cdot Y$$
- $\hat{s} = 1 - \hat{c}$: **megtakarítási határhajlandóság (MPS)**, vagyis 1 forint pótlólagos jövedelemből mennyit teszünk félre. $\hat{c} + \hat{s} = 1$.
- $-C_0$: **autonóm megtakarítás**. Negatív, mert nulla jövedelemnél a megtakarításunkat éljük fel.

A megtakarítás ott nulla, ahol $Y = C$ (mindent elköltünk): $Y = \frac{C_0}{1 - \hat{c}}$.` },
      { e: '🍰', t: 'Hányad és határhajlandóság: nem ugyanaz!', body: R`**Fogyasztási hányad**: a TELJES jövedelem mekkora részét költjük el: $c = \frac{C}{Y}$.

**Megtakarítási hányad**: a teljes jövedelem mekkora részét tesszük félre: $s = \frac{S}{Y}$. Mindig igaz: $c + s = 1$.

A **határhajlandóság** ($\hat{c}$, $\hat{s}$, kalappal) a PÓTLÓLAGOS jövedelemről szól. A **hányad** ($c$, $s$, kalap nélkül) az EGÉSZ jövedelemről. A hányad jövedelemszintenként más, a határhajlandóság egyenes függvénynél állandó.` },
      { e: '✖️', t: 'Kiadási multiplikátor', body: R`Ha valaki 100 forinttal többet költ, az másnak jövedelem, aki annak egy részét megint elkölti, és így tovább. A teljes hatás ezért nagyobb, mint 100.
$$\text{kiadási multiplikátor} = \frac{1}{1 - \hat{c}}$$
Ha $\hat{c} = 0{,}8$, a multiplikátor $\frac{1}{0{,}2} = 5$.` },
      { e: '📚', t: 'Négy fogyasztási elmélet', body: R`- **Abszolút jövedelemhipotézis (Keynes)**: a fogyasztás az adott évi jövedelemtől függ.
- **Relatív jövedelemhipotézis**: a fogyasztás a korábban elért **legmagasabb** jövedelemtől is függ. Ha csökken a fizetésed, nem akarod rögtön feladni a megszokott életszínvonalat.
- **Permanens jövedelemhipotézis**: a fogyasztás a **tartós** jövedelemhez igazodik, amit több év jövedelmének súlyozott átlagaként becsülünk. Az egyszeri nyeremény alig változtat rajta.
- **Életciklus-hipotézis**: az ember az egész életére tervez. Aktív korában megtakarít, hogy nyugdíjasként is a megszokott szinten élhessen.` }
    ],
    charts: ['fogy']
  },

  penz: {
    intro: 'Mi a pénz, ki csinálja, mennyi kell belőle, és mi történik, ha túl sok lesz? Ez a témakör a pénzről és az inflációról szól.',
    cards: [
      { e: '💵', t: 'A pénz és funkciói', body: R`A mai pénz **bizalmi pénz**: a papírnak nincs belső értéke, azért ér valamit, mert mindenki elfogadja.

Funkciói:
- **Értékmérő**: árban fejezzük ki vele, mi mennyit ér (a kifli 80 forint).
- **Forgalmi és fizetési eszköz**: ezzel fizetünk.
- **Vagyontartási (felhalmozási) eszköz**: félre lehet tenni.` },
      { e: '🧺', t: 'Pénzmennyiségek: M1, M2, M3', body: R`A pénzt aszerint csoportosítjuk, milyen gyorsan lehet vele fizetni (likviditás):
- **Készpénz**: papírpénz és érme.
- **M1** = készpénz + látra szóló betét (a folyószámlád). Ez a **szűk értelemben vett pénz**, a pénzmennyiség szabályozása erre irányul.
- **M2** = M1 + rövid lejáratú (lekötött) betétek.
- **M3** = M2 + forgatható pénzeszközök.` },
      { e: '🏦', t: 'Pénzkínálat és pénzmultiplikátor', body: R`A jegybank pénzt bocsát ki, a kereskedelmi bankok pedig hitelezéssel megsokszorozzák: a betétből hitel lesz, a hitelből megint betét.
$$M^S = m \cdot M_0 \qquad m = \frac{cr + 1}{rr + cr}$$
- $M^S$: nominális pénzkínálat (ennyi pénz van összesen).
- $M_0$: monetáris bázis, vagyis a jegybanki pénz.
- $m$: **pénzmultiplikátor**. Megmutatja, hányszorosára nő a jegybanki pénz.
- $cr$: készpénztartási ráta (mennyi pénzt tartanak az emberek készpénzben a betéthez képest).
- $rr$: tartalékráta (a betét mekkora részét kell a banknak tartalékolnia).` },
      { e: '🎛️', t: 'Monetáris politika', body: R`A jegybank eszközei: **irányadó kamat**, **nyíltpiaci műveletek** (állampapír vétele és eladása), **kötelező tartalékráta**.

**Expanzív (élénkítő)**: kamatcsökkentés, állampapír-vásárlás, tartalékráta-csökkentés. A pénzmennyiség **nő**.

**Restriktív (szigorító)**: kamatemelés, állampapír-eladás, tartalékráta-emelés. A pénzmennyiség **csökken**.` },
      { e: '👛', t: 'Pénzkereslet', body: R`Miért tartunk magunknál pénzt?
- **Tranzakciós**: a mindennapi vásárlásokra. Ha nő a jövedelem ($Y$), ez is nő.
- **Óvatossági**: váratlan kiadásokra.
- **Spekulációs (vagyontartási)**: a vagyon egy részét pénzben tartjuk. Ha **nő a kamatláb** ($r$), megéri inkább kötvényt venni, ezért a spekulációs pénzkereslet **csökken**.` },
      { e: '🔗', t: 'A pénzpiac egyensúlya és az LM-görbe', body: R`A pénzpiac akkor van egyensúlyban, ha a reálpénzkínálat egyenlő a pénzkereslettel:
$$\frac{M^S}{P} = L^D$$
Itt $P$ az árszínvonal, és $\frac{M^S}{P}$ a **reálpénzkínálat** (mennyit ér a pénz árukban).

Az **LM-görbe** minden jövedelemszinthez megmutatja azt a kamatlábat, amelynél a pénzpiac egyensúlyban van. Felfelé lejt: nagyobb jövedelem, több vásárlás, több pénz kell, ezért nő a kamat.

A számolós feladatokban:
$$r = \frac{1}{h}\left[k \cdot Y + L_0 - \frac{M^S}{P}\right]$$
$k$: a tranzakciós pénzkereslet jövedelemérzékenysége, $L_0$: autonóm pénzkereslet, $h$: a vagyontartási pénzkereslet kamatérzékenysége.

Ha $\frac{M^S}{P}$ nő, az LM **jobbra** tolódik. Ha csökken, **balra**. Ha csak a jövedelem változik, a görbén mozgunk.` },
      { e: '🔥', t: 'Infláció és társai', body: R`- **Infláció**: az árszínvonal **tartós** emelkedése. **Defláció**: tartós csökkenése. **Stagfláció**: infláció és gazdasági pangás (növekvő munkanélküliség) egyszerre.
- **Kereslet által generált infláció**: túl sok pénz „üldöz" kevés árut. **Kínálat (költség) által generált**: drágul a termelés.
- **Mennyiségi egyenlet**: $M \cdot V = P \cdot Y$, ahol $V$ a pénz forgási sebessége. Ha $V$ és $Y$ állandó, a több pénz magasabb árakat jelent.

Az infláció költségei:
- **Menüköltség**: az árak gyakori átírásának költsége (új étlap, új árcédula).
- **Cipőtalpköltség**: többet kell a bankba járni, mert nem éri meg készpénzt tartani.
- Az adórendszer merevségéből fakadó költségek.
- Szándékolatlan jövedelem-újraelosztás.

**Phillips-görbe**: rövid távon az alacsonyabb infláció magasabb munkanélküliséggel jár, és fordítva („kegyetlen dilemma"). Az 1970-es évek stagflációja ezt megcáfolta.` }
    ],
    charts: ['penzpiac', 'multiplikator', 'phillips']
  },

  is: {
    intro: 'Az árupiacon akkor van egyensúly, ha pontosan annyit termelünk, amennyit meg akarnak venni. Az IS-görbe megmutatja, hogyan függ ez a kamatlábtól.',
    cards: [
      { e: '🧺', t: 'Az árupiaci kereslet elemei', body: R`Zárt gazdaságban hárman vásárolnak: $E = C + I + G$.
- $C$: a háztartások **fogyasztása**. A **rendelkezésre álló jövedelemtől** függ: ez a jövedelem, mínusz az adó, plusz a transzfer ($Y - T + TR$). Adóemelés csökkenti, transzfer növeli.
- $I$: a vállalatok **beruházása**. A **kamatlábbal ellentétesen** mozog.
- $G$: a **kormányzati vásárlások**. Csak a kormány döntésétől függnek.` },
      { e: '🏗️', t: 'Beruházás és kamatláb', body: R`A beruházáshoz hitel kell. Ha drága a hitel (magas a kamat), kevesebb gépet és épületet vesznek a cégek.
$$I = I_0 - a \cdot r$$
- $I_0$: autonóm beruházás (a kamattól független rész).
- $a$: a beruházások **kamatérzékenysége**, ez adja a függvény meredekségét.
- $r$: kamatláb.

**Bruttó beruházás** = pótló + bővítő beruházás + a készletek növelése.` },
      { e: '⚖️', t: 'Árupiaci egyensúly és az IS-görbe', body: R`Egyensúly: a kibocsátás megegyezik a kereslettel, $Y = E$.

Ha a kamat csökken, nő a beruházás, nő a kereslet, és magasabb jövedelemnél lesz egyensúly. Az **IS-görbe** minden kamatlábhoz megadja az egyensúlyi jövedelmet. Lefelé lejt.

A számolós feladatokban:
$$Y = \frac{1}{1 - \hat{c}}\left[C_0 - \hat{c}\,T + \hat{c}\,TR + I_0 - a \cdot r + G\right]$$
Ha a **kamatláb** változik, az IS-görbén **lépkedünk**. Ha a **fiskális politika** változik ($G$, $T$, $TR$), az egész görbe **eltolódik**.` },
      { e: '🏛️', t: 'Fiskális politika', body: R`Eszközei: kormányzati vásárlás, adók, transzferek.

**Expanzív**: $G$ nő, adó csökken, transzfer nő. A kereslet nő, az IS **jobbra** tolódik.

**Restriktív**: $G$ csökken, adó nő, transzfer csökken. A kereslet csökken, az IS **balra** tolódik.` }
    ],
    charts: ['is']
  },

  islm: {
    intro: 'Most összerakjuk az árupiacot és a pénzpiacot. Ahol az IS és az LM metszi egymást, ott mindkét piac egyszerre van egyensúlyban.',
    cards: [
      { e: '✂️', t: 'Az IS–LM modell', body: R`**IS**: minden kamatlábhoz megadja az árupiaci egyensúlyi jövedelmet. **LM**: minden jövedelemhez megadja a pénzpiaci egyensúlyi kamatlábat.

A két görbe **metszéspontja** adja az egyensúlyi jövedelmet ($Y^*$) és az egyensúlyi kamatlábat ($r^*$). A két piacot a kamat és a jövedelem köti össze.

A görbéket az **exogén** változók tolják el: $G$, $T$, $TR$ (IS) és $\frac{M^S}{P}$ (LM).` },
      { e: '🧭', t: 'A négy alapeset', body: R`- **Expanzív fiskális politika** (IS jobbra): a jövedelem **nő**, a kamatláb **nő**.
- **Restriktív fiskális politika** (IS balra): a jövedelem **csökken**, a kamatláb **csökken**.
- **Expanzív monetáris politika** (LM jobbra): a kamatláb **csökken**, a jövedelem **nő**.
- **Restriktív monetáris politika** (LM balra): a kamatláb **nő**, a jövedelem **csökken**.

Megjegyzéshez: a fiskális politikánál a jövedelem és a kamat **egy irányba** megy. A monetárisnál **ellentétes** irányba.` },
      { e: '🚪', t: 'Kiszorító hatás', body: R`Ha az állam többet költ és ehhez hitelt vesz fel (állampapírt ad el a magánszektornak), akkor nő a kamatláb. A drágább hitel miatt a cégek **kevesebbet ruháznak be**. Az állami költés tehát „kiszorítja" a magánberuházás egy részét.` },
      { e: '📉', t: 'Makrokeresleti függvény', body: R`Ha az LM-görbében az árszínvonalat ($P$) nem számként, hanem betűként hagyjuk, és megoldjuk az IS–LM rendszert, megkapjuk, hogy mekkora az egyensúlyi jövedelem különböző árszínvonalak mellett:
$$Y = \alpha + \frac{\beta}{P}$$
Ha magasabb az árszínvonal, kevesebbet ér a pénz (kisebb a reálpénzkínálat), nő a kamat, csökken a beruházás és a jövedelem. Ezért a makrokeresleti görbe lefelé lejt.` },
      { e: '🧾', t: 'Költségvetési egyenleg és államadósság', body: R`**Költségvetési egyenleg**: az állam bevételei mínusz a kiadásai. A dia jelöléseivel az állam megtakarítása: $S_á = T - TR - G$. Ha pozitív: **szufficit**. Ha negatív: **deficit**.

**Államadósság**: az állam összes tartozása egy adott pillanatban (stock). Megegyezik a nem állami szektor állammal szembeni követeléseinek összértékével. A hiány (flow) minden évben növeli az adósságot (stock), mint amikor a kádba tovább folyik a víz.` }
    ],
    charts: ['islm']
  },

  nyitott: {
    intro: 'Mi a különbség aközött, ha egy ország elzárkózik, vagy ha kereskedik a világgal?',
    cards: [
      { e: '🚧', t: 'Zárt és nyitott gazdaság', body: R`**Zárt gazdaság**: semmilyen gazdasági kapcsolata nincs a külfölddel. Nincs export és import, nem áramlik a tőke, és az emberek sem dolgoznak külföldön. Emiatt zárt gazdaságban $GDP = GNI$.

**Nyitott gazdaság**: árukat, szolgáltatásokat, pénzügyi eszközöket (részvényt, kötvényt) ad el és vesz a külföldtől.` },
      { e: '🚢', t: 'Nettó export és tőkeáramlás', body: R`Nyitott gazdaságban a kiadásoknak **négy** összetevője van:
$$Y = C + I + G + NX$$
ahol $NX = EX - IM$ a nettó export.

A nettó export megegyezik a **nettó külföldi beruházással** (nettó tőkekiáramlással). Ha többet adunk el külföldre, mint amennyit veszünk ($NX > 0$), a különbözetet külföldön fektetjük be: tőke **áramlik ki**. Ha többet importálunk ($NX < 0$), külföldről kapunk hitelt: tőke **áramlik be**.` },
      { e: '💱', t: 'Árfolyam és reálárfolyam', body: R`**(Nominális) árfolyam**: egy külföldi pénz ára hazai pénzben. Például 1 euró 400 forint.

**Reálárfolyam**: azt mutatja meg, milyen arányban lehet az egyik ország **termékeit** a másik ország termékeire cserélni.

**Kis nyitott gazdaság**: olyan kicsi a világpiachoz képest, hogy a kamatlábat nem tudja befolyásolni. Nála a belföldi kamatláb megegyezik a nemzetközi kamatlábbal.` }
    ],
    charts: []
  }
};
