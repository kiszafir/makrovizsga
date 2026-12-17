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


/* Minden leckében: intro (1 mondat), key (a legfontosabb, amit meg kell jegyezni),
   cards (fogalmak röviden), charts (interaktív ábrák). */
const LESSONS = {
  eszkoztar: {
    intro: 'Az alapszavak, amikkel a közgazdászok beszélnek. Ez a szerszámosláda: előbb megnézzük, mi van benne.',
    key: R`- A gazdálkodás oka a **szűkösség**, nem a telítettség.
- **Mikro** = egy szereplő (egy család, egy cég). **Makro** = az egész ország.
- **Pozitív** állítás: mi VAN. **Normatív** állítás: mi KELLENE.
- A **tőke nem pénz**: a részvény és a kötvény nem termelési tényező.
- **Stock** = egy pillanatban mérjük (adósság). **Flow** = egy időszak alatt (GDP, jövedelem, hiány).`,
    cards: [
      { e: '🍫', t: 'Szükséglet és szűkösség', body: R`- **Szükséglet**: amire vágysz (étel, lakás, mozi).
- **Szűkösség**: mindenből kevesebb van, mint amennyit szeretnénk. A zsebpénzed sem elég csokira, mozira és cipőre egyszerre.

Ezért kell **gazdálkodni**, vagyis beosztani, amink van. A gazdálkodás oka a szűkösség, nem a telítettség (az azt jelentené, hogy mindenből elég van).` },
      { e: '🔭', t: 'Mikroökonómia és makroökonómia', body: R`- **Mikroökonómia**: egy szereplőt néz közelről. Egy család, egy bolt, egy cég (például az AUDI).
- **Makroökonómia**: az egész országot nézi. A teljes termelést (kibocsátást), a munkanélküliséget, az összes áru piacát (árupiac).

Ökölszabály: „egy" háztartás, „egy" cég vagy névvel megnevezett ember: mikro. Az egész ország vagy egy egész piac összege: makro.` },
      { e: '⚖️', t: 'Pozitív (leíró) és normatív állítás', body: R`- **Pozitív (leíró)**: mi VAN vagy mi VOLT, és miért. Adatokkal ellenőrizhető. „Tegnap 3 fok volt."
- **Normatív**: minek KELLENE lennie. Vélemény, értékítélet. „Melegebbnek kellene lennie."

Árulkodó szavak a normatívnál: szükséges, kell, kellene, jobb lenne, helyes.` },
      { e: '🏗️', t: 'Erőforrások (termelési tényezők)', body: R`Amivel termelünk. A pékségnél:
- **Munka**: a pék és a tudása (a szakképzett munkaerő is munka).
- **Tőke**: ember készítette termelőeszköz: kemence, gép, épület (például ipari ingatlan).
- **Természeti erőforrás (föld)**: búzaföld, víz.
- **Vállalkozó**: aki megszervezi az egészet.

Figyelem: a **tőke nem pénzt jelent**. A részvény, a kötvény és más pénzügyi befektetés nem termelési tényező.` },
      { e: '🧩', t: 'Modell: endogén és exogén változó', body: R`A **modell** a valóság leegyszerűsített rajza, mint egy térkép.
- **Endogén változó**: a modellen BELÜL dől el, a modell számolja ki (például a bolt bevétele).
- **Exogén változó**: KÍVÜLRŐL kapott adottság, a modell csak felhasználja (például az időjárás, a vevők szokásai).` },
      { e: '🛁', t: 'Stock és flow', body: R`- **Stock (állomány)**: egy **pillanatban** mérjük. Mennyi víz van most a kádban? Ilyen az államadósság, a tőkeállomány.
- **Flow (áramlás)**: egy **időszak alatt** mérjük. Mennyi víz folyt be egy perc alatt? Ilyen a GDP, a jövedelem, a költségvetési hiány.` },
      { e: '📸', t: 'Statikus, dinamikus és komparatív statikus elemzés', body: R`- **Statikus**: fénykép. Egy pillanat állapota.
- **Dinamikus**: film. Hogyan változik valami az időben, lépésről lépésre.
- **Komparatív statika**: két fénykép összehasonlítása. Az egyensúly egy külső változás ELŐTT és UTÁN. Az odavezető utat nem vizsgálja.` }
    ],
    charts: []
  },

  tlh: {
    intro: 'Mennyit lehet legfeljebb termelni, mi az ára egy választásnak, és miért éri meg cserélni.',
    key: R`- A **TLH-görbén** minden erőforrás ki van használva (Pareto-hatékony). Alatta pazarlás, fölötte elérhetetlen.
- **Alternatív költség** = amiről lemondasz. 1 darab x ára $\frac{y_{max}}{x_{max}}$ darab y, a másik ennek a fordítottja.
- **Abszolút előny**: aki többet termel. **Komparatív előny**: akinél kisebb az alternatív költség.
- Ha az alternatív költség egyforma, nincs komparatív előny, és a cseréből sincs haszon.`,
    cards: [
      { e: '📈', t: 'Termelési lehetőségek határa (TLH-görbe)', body: R`Egy pékség vagy kiflit, vagy zsemlét süt. A **TLH-görbe** azokat a kifli–zsemle párosokat mutatja, amiket akkor tud megsütni, ha minden erőforrását (pék, kemence, liszt) teljesen kihasználja.
- A görbe **alatt**: elérhető, de pazarló.
- A görbe **fölött**: a mai erőforrásokkal elérhetetlen.

A feladatokban a határ egyenes: $y = y_{max} - a \cdot x$. Itt $y_{max}$ a legtöbb y, amit termelni lehet, $a$ pedig azt mutatja, hány y-ról kell lemondani egy x-ért.` },
      { e: '✅', t: 'Pareto-hatékonyság', body: R`**Pareto-hatékony** a helyzet, ha az egyik termékből csak úgy lehet többet termelni, hogy a másikból kevesebb lesz. Nincs pazarlás.

A TLH-görbe pontjai ilyenek: **minden** erőforrás ki van használva. Ha akár egy ember vagy egy darab föld kihasználatlan, a pont a görbe alatt van, és nem hatékony.` },
      { e: '🔀', t: 'Alternatív költség', body: R`Az, amiről **lemondasz**, amikor választasz. Ha szombaton tanulsz, az alternatív költség a kimaradt kirándulás.

Ha a pékség legfeljebb 90 zsemlét (y) vagy 60 kiflit (x) tud sütni:
$$\text{1 kifli alternatív költsége} = \frac{90}{60} = 1{,}5 \text{ zsemle}$$
$$\text{1 zsemle alternatív költsége} = \frac{60}{90} = 0{,}67 \text{ kifli}$$
A két szám egymás reciproka (fordítottja).` },
      { e: '💪', t: 'Abszolút előny', body: R`Annak van, aki ugyanannyi erőforrásból (ugyanannyi idő alatt) **többet** termel. Ha Béla egy óra alatt kétszer annyi fát vág, mint Lajos, Bélának abszolút előnye van a favágásban.` },
      { e: '🏅', t: 'Komparatív előny (relatív költségelőny)', body: R`Annak van, akinél **kisebb az alternatív költség**, vagyis aki kevesebb másik termékről mond le ugyanazért.

Ha egy kifli az egyik péknek 5 zsemlébe „kerül", a másiknak 4-be, a másodiknak van komparatív előnye a kifliben.

Ha az alternatív költség a két országnál **egyforma**, egyiknek sincs komparatív előnye, és a cseréből sincs haszon. Abszolút előny ettől még lehet.` }
    ],
    charts: ['tlh']
  },

  piac: {
    intro: 'A piac olyan, mint a vásár: vevők és eladók találkoznak. Mitől függ, mennyit vesznek, mennyit adnak el, és hogyan lesz ár?',
    key: R`- Ha drágább: **kevesebbet vesznek** (kereslet törvénye), de **többet kínálnak** (kínálat törvénye).
- Csak az **ár** változik: a görbén **mozgunk** (a keresett mennyiség változik). Bármi más változik: a görbe **eltolódik** (a kereslet változik).
- **Rezervációs ár**: e fölött senki nem vesz. **Telítődési pont**: ennyit vinnének el ingyen.
- Ár az egyensúlyi **alatt**: túlkereslet (hiány). Ár az egyensúlyi **fölött**: túlkínálat (felesleg).`,
    cards: [
      { e: '🛒', t: 'Kereslet és keresett mennyiség', body: R`- **Keresett mennyiség**: ennyit akarnak venni EGY adott áron.
- **Kereslet**: az egész görbe, ami minden árhoz megadja a keresett mennyiséget.
- **A kereslet törvénye**: ha drágább, kevesebbet vesznek. A görbe lefelé lejt.

Ha csak az **ár** változik, a görbén **mozgunk** (a keresett mennyiség változik). Ha más változik (divat, jövedelem, a versenytárs ára, évszak, olcsó hitel), az egész görbe **eltolódik** (a kereslet változik).` },
      { e: '🏪', t: 'Kínálat és kínált mennyiség', body: R`- **Kínált mennyiség**: ennyit akarnak eladni EGY adott áron.
- **Kínálat**: az egész görbe.
- **A kínálat törvénye**: magasabb áron többet kínálnak. A görbe felfelé lejt.` },
      { e: '🧮', t: 'A függvények alakja', body: R`**Inverz keresleti függvény** (az árat fejezi ki):
$$P = A - B \cdot Q$$
$P$ az ár, $Q$ a mennyiség, $B$ a meredekség. $A = P^D_{rez}$ a **rezervációs ár**: e fölött senki nem vesz (a keresett mennyiség nulla).

**Normál keresleti függvény** (a mennyiséget fejezi ki):
$$Q = A - B \cdot P$$
$A = Q^D_{max}$ a **telítődési pont**: ennyit vinnének el, ha a termék ingyen lenne ($P = 0$).

**Inverz kínálati függvény**: $P = A + B \cdot Q$, ahol $A = P^S_{rez}$ az eladók legkisebb ára (minimál vagy bekerülési ár).

Megjegyzés: a 14. dián a normál kínálati függvény képlete hibásan jelenik meg, ezért azt nem vettem át.` },
      { e: '⚖️', t: 'Egyensúly, túlkereslet, túlkínálat', body: R`- **Egyensúlyi ár**: ahol a keresett és a kínált mennyiség megegyezik. Aki ezen az áron venni vagy eladni akar, az tud.
- **Túlkereslet (hiány)**: az ár az egyensúlyi **alatt** van. Többen vennének, mint amennyi áru van. Ilyet okoz a hatósági **maximált ár**, ha az egyensúlyi ár alatt van.
- **Túlkínálat (felesleg)**: az ár az egyensúlyi **fölött** van. Több az áru, mint a vevő.` }
    ],
    charts: ['piac']
  },

  koord: {
    intro: 'Hogyan jutnak el a javak az emberekhez, és ki dönti el, mit termeljünk?',
    key: R`- **Reciprocitás**: kölcsönös szívesség. **Redisztribúció**: a központ begyűjt és szétoszt (adó). **Csere**: kényszer nélkül, ellenértékért.
- **Bürokratikus** koordináció: alá-fölérendeltség. **Piaci**: egyenrangú felek, haszonszerzés.
- **Etikai**: egyenrangú felek, segítőkészség. **Agresszív**: erőszak.
- **Vegyes gazdaság**: főleg a piac működik, de az állam nem csak szabályoz.`,
    cards: [
      { e: '🔄', t: 'Integrációs formák: reciprocitás, redisztribúció, csere', body: R`Három módon kerülhet valami egyik embertől a másikhoz:
- **Reciprocitás (kölcsönösség)**: szívességet teszek, mert te is tettél vagy tenni fogsz. A szomszédok segítenek egymásnak építkezni.
- **Redisztribúció (újraelosztás)**: egy központ begyűjt, aztán szétoszt. Az állam **adót szed be, és újraosztja** (nyugdíj, segély).
- **Csere (árucsere)**: külső kényszer nélkül adok valamit **ellenértékért**. Pénzért kiflit veszek.` },
      { e: '🗺️', t: 'Gazdasági rendszerek', body: R`- **Tervgazdaság**: a központi kormányzat mondja meg, mit, mennyit és milyen áron kell termelni.
- **Piacgazdaság**: az árakat a kereslet és a kínálat alakítja ki, a vevők és az eladók döntenek.
- **Vegyes gazdaság**: a kettő keveréke. Főleg a piac működik, de az állam nem csak szabályoz: közszolgáltatást nyújt, újraoszt, stabilizál.` },
      { e: '🧭', t: 'Koordinációs típusok', body: R`- **Bürokratikus**: alá-fölérendeltség. A főnök (hivatal) utasít, a beosztott végrehajt.
- **Piaci**: egyenrangú felek (vevő és eladó) állapodnak meg, a motiváció a haszonszerzés.
- **Etikai**: egyenrangú felek, a motiváció a segítőkészség, a szokás (adományozás).
- **Agresszív**: erőszakkal kényszerítik ki, jog és erkölcs nélkül (rablás).` }
    ],
    charts: []
  },

  allam: {
    intro: 'Kövesd a pénz útját! A családok, a cégek, az állam és a külföld között folyamatosan áramlik a jövedelem.',
    key: R`- **Megtakarítás** = bevétel − kiadás. Ha a kiadás nagyobb, a megtakarítás **negatív**.
- $S_á = T - TR - G$, $S_k = IM - EX$, $NX = EX - IM$. A mínuszjelet ki kell írni!
- A megtakarításokból lesz a beruházás: $I = S_h + S_v + S_á + S_k$.
- Az állam négy funkciója: **allokációs** (közszolgáltatás), **redisztribúciós** (adó, transzfer), **stabilizációs** (kamat, költségvetés), **szabályozási** (törvények).`,
    cards: [
      { e: '🏘️', t: 'Szereplők, zárt és nyitott gazdaság', body: R`A gazdaság szereplői (szektorai): **háztartások**, **vállalatok**, **állam**, **külföld**.
- **Zárt gazdaság**: nincs kapcsolata a külfölddel. Három szektor (háztartás, vállalat, állam).
- **Nyitott gazdaság**: kereskedik a külfölddel. Négy szektor.` },
      { e: '💸', t: 'Jövedelemáramlási tételek', body: R`- $Y$: makrojövedelem, a kibocsátás (az összes megtermelt áru) értéke.
- $TJ$: munka- és tőkejövedelem (tényezőjövedelem), amit a cégek a háztartásoknak fizetnek (bér, osztalék).
- $T$: adó, amit az állam beszed. $TR$: transzfer, amit az állam ellenszolgáltatás nélkül ad (nyugdíj, segély, támogatás).
- $C$: a háztartások fogyasztása. $G$: kormányzati vásárlások. $I$: beruházás.
- $EX$: export (kivitel). $IM$: import (behozatal).` },
      { e: '🐖', t: 'Megtakarítások: az egyenlegező tételek', body: R`A **megtakarítás** az, ami a bevételből a kiadások után megmarad:
$$S_h = TJ + TR_h - T_h - C$$
$$S_v = Y - TJ - T_v + TR_v$$
$$S_á = T - TR - G$$
$$S_k = IM - EX$$
$S_h$ a háztartások, $S_v$ a vállalatok, $S_á$ az állam, $S_k$ a külföld megtakarítása. A $h$ és $v$ index: a háztartások vagy a vállalatok adója, transzfere.

A megtakarításokból lesz a beruházás:
$$I = S_h + S_v + S_á + S_k$$
Ha valakinek a kiadása nagyobb, mint a bevétele, a megtakarítása **negatív** (hitelt vesz fel).` },
      { e: '📦', t: 'Szufficit, deficit, nettó export', body: R`- **Szufficit (többlet)**: a bevétel nagyobb, mint a kiadás.
- **Deficit (hiány)**: a kiadás nagyobb.
- **Nettó export** (a külkereskedelmi mérleg egyenlege): $NX = EX - IM$.

Ha az import nagyobb, a nettó export negatív. A vizsgán a mínuszjelet ki kell írni!` },
      { e: '🏛️', t: 'Az állam négy funkciója', body: R`- **Allokációs**: azt nyújtja, amit a piac nem vagy nem eleget. Közszolgáltatás, infrastruktúra (utak, közpark, kutatás támogatása).
- **Redisztribúciós**: újraoszt. Adót szed, transzfert fizet (álláskeresési járadék, többkulcsos adó).
- **Stabilizációs**: simítja a gazdaság hullámzását. Monetáris politika (alapkamat) és fiskális politika (kormányzati vásárlás, adócsökkentés).
- **Szabályozási**: szabályokat hoz és betartat. Antitröszt törvények, fogyasztóvédelem, rendfenntartás.` }
    ],
    charts: []
  },

  mutatok: {
    intro: 'Hogyan mérjük meg, mekkora egy ország gazdasága? Mint amikor a család összeadja, mennyit keresett egy évben, csak sokkal nagyobban.',
    key: R`- $GDP = GO - \text{termelő fogyasztás}$. A GDP mindig kisebb, mint a GO.
- **GDP**: HOL termelték (az ország területén). **GNI**: KI kapta (az állampolgáraink elsődleges jövedelme). **GNDI**: GNI és a transzferek.
- **Nettó** mutató = bruttó mutató − amortizáció.
- **Nominál** GDP: az adott év árain. **Reál** GDP: a bázisév árain.`,
    cards: [
      { e: '🥖', t: 'Bruttó kibocsátás (GO), termelő fogyasztás, GDP', body: R`A pék 100-ért vesz lisztet, és 300-ért ad el kenyeret. Ha mindkettőt beszámolnánk, a lisztet kétszer számolnánk.
- **GO (bruttó kibocsátás)**: az összes termék és szolgáltatás értéke, halmozódással együtt.
- **Termelő fogyasztás (folyó termelő felhasználás)**: a termelés közben felhasznált **köztes termékek** (liszt, áram).
- **GDP (bruttó hazai termék)**: a **végtermékek** értéke. Az **ország területén** egy év alatt megtermelt új érték, bárki is termelte.
$$GDP = GO - \text{termelő fogyasztás}$$
Ezért a GDP mindig kisebb, mint a GO.` },
      { e: '🌐', t: 'GNI és GNDI', body: R`A GDP azt nézi, **hol** termelték. A GNI azt, **ki** kapta a jövedelmet.
$$GNI = GDP - \text{külföldiek belföldi jövedelme} + \text{belföldiek külföldi jövedelme}$$
**GNI (bruttó nemzeti jövedelem)**: az állampolgáraink **elsődleges jövedelme** (bér, tőkejövedelem, kamat), akárhol dolgoztak.
$$GNDI = GNI + \text{kapott nemzetközi transzfer} - \text{adott nemzetközi transzfer}$$
**GNDI (bruttó nemzeti rendelkezésre álló jövedelem)**: ehhez jön a **másodlagos jövedelem**, a transzfer (külföldről kapott nyugdíj, segély, hazautalás).` },
      { e: '🔧', t: 'Nettó mutatók és az amortizáció', body: R`**Amortizáció (értékcsökkenés)**: a gépek, épületek kopása. A kemence minden évben kicsit kevesebbet ér.

Nettó mutató = bruttó mutató − amortizáció:
$$NDP = GDP - AM \qquad NNI = GNI - AM \qquad NNDI = GNDI - AM$$` },
      { e: '🏷️', t: 'Nominál és reál GDP', body: R`**Nominál GDP**: az adott év mennyiségei az **adott év árain**.
$$GDP^{nom}_1 = \sum Q_1 \cdot P_1$$
**Reál GDP**: az adott év mennyiségei a **bázisév (0. év) árain**. Így kiszűrjük az áremelkedést: csak az látszik, tényleg többet termeltünk-e.
$$GDP^{reál}_1 = \sum Q_1 \cdot P_0$$
A dián: reál GDP = nominál GDP / árindex.

Változás százalékban:
$$\frac{\text{új} - \text{régi}}{\text{régi}} \cdot 100$$` },
      { e: '🧱', t: 'További fogalmak', body: R`**A GDP három megközelítése** (mindhárom ugyanazt az összeget adja):
- termelési: mennyi új értéket állítottak elő,
- jövedelmi: mennyi jövedelem keletkezett,
- felhasználási: mire költötték ($C + I + G + NX$).

**Bruttó beruházás** = pótló beruházás (a kopás pótlása) + bővítő beruházás + készletváltozás.` }
    ],
    charts: []
  },

  munka: {
    intro: 'Ki számít munkanélkülinek? Nem mindenki, akinek nincs munkája!',
    key: R`- **Aktív** = foglalkoztatott + munkanélküli. A nappali tagozatos diák és a nyugdíjas **inaktív**.
- Munkanélküliségi ráta: az **aktívakhoz** viszonyítunk. Aktivitási és foglalkoztatottsági ráta: a **munkaképes korúakhoz**.
- Állás- vagy lakóhelyváltás: **frikciós**. A tudás nem illik az álláshoz: **strukturális**. Válság: **ciklikus**. Évszak: **szezonális**.
- Figyeld, hogy **főben** vagy **ezer főben** kérik-e. A százalék egy tizedesre kerekítve kell.`,
    cards: [
      { e: '👨‍👩‍👧‍👦', t: 'Ki melyik csoportba tartozik?', body: R`Az ország lakói először kétfelé válnak:
- **Nem munkaképes korúak** (például a kisgyerekek).
- **Munkaképes korú népesség** (15 éves kortól, a statisztikában 15–74 évesek).

A munkaképes korúak megint kétfelé:
- **Gazdaságilag inaktívak**: nem dolgoznak, és nem is keresnek munkát (nappali tagozatos diák, nyugdíjas).
- **Gazdaságilag aktívak**: a foglalkoztatottak és a munkanélküliek együtt.

**Foglalkoztatott**: az elmúlt 1 hétben legalább 1 órát keresőtevékenységgel töltött (vagy csak szabadság, betegszabadság miatt volt távol).

**Munkanélküli**: nem foglalkoztatott, de 2 héten belül munkába tudna állni, vagyis akar dolgozni.` },
      { e: '➗', t: 'A három ráta', body: R`$$\text{Aktivitási ráta} = \frac{\text{gazdaságilag aktívak}}{\text{munkaképes korú népesség}} \cdot 100$$
$$\text{Munkanélküliségi ráta} = \frac{\text{munkanélküliek}}{\text{gazdaságilag aktívak}} \cdot 100$$
$$\text{Foglalkoztatottsági ráta} = \frac{\text{foglalkoztatottak}}{\text{munkaképes korú népesség}} \cdot 100$$
A legfontosabb csapda: a munkanélküliségi rátát az **aktívakhoz** viszonyítjuk, a másik kettőt a **munkaképes korúakhoz**.

A vizsgán figyeld, hogy **főben** vagy **ezer főben** kérik-e az eredményt. A százalékot egy tizedesre kerekítsd.` },
      { e: '🧑‍🔧', t: 'A munkanélküliség típusai', body: R`- **Frikciós (súrlódásos)**: átmeneti. Valaki munkahelyet vagy lakóhelyet vált, és idő kell, míg új állást talál.
- **Strukturális (szerkezeti)**: a munkások tudása vagy lakóhelye nem illik a szabad állásokhoz (bezár a bánya, de programozót keresnek).
- **Ciklikus (konjunkturális)**: válság idején kevesebb a munka.
- **Szezonális**: évszaktól függ (télen nincs strandmunka).` }
    ],
    charts: []
  },

  fogyasztas: {
    intro: 'Ha több zsebpénzt kapsz, egy részét elköltöd, egy részét félreteszed. A családok is így tesznek.',
    key: R`- $C = C_0 + \hat{c} \cdot Y$ és $S = -C_0 + (1 - \hat{c}) \cdot Y$.
- **Határhajlandóság** (kalappal: $\hat{c}$, $\hat{s}$): a PÓTLÓLAGOS jövedelemből mennyi. **Hányad** (kalap nélkül: $c$, $s$): a TELJES jövedelemből mennyi.
- $\hat{c} + \hat{s} = 1$ és $c + s = 1$.
- Kiadási multiplikátor: $\frac{1}{1 - \hat{c}}$.
- Keynes: az adott évi jövedelem. Relatív: a korábbi legmagasabb is. Permanens: a tartós jövedelem. Életciklus: az egész életre tervez.`,
    cards: [
      { e: '🛍️', t: 'A fogyasztási függvény', body: R`**Keynes abszolút jövedelemhipotézise**: a fogyasztás az adott időszak (rendelkezésre álló) jövedelmétől függ, egyenes vonal mentén:
$$C = C_0 + \hat{c} \cdot Y$$
- $C$: fogyasztás. $Y$: jövedelem.
- $C_0$: **autonóm fogyasztás**. Ennyit akkor is elköltünk, ha nincs jövedelmünk (enni akkor is kell). A megtakarításból vesszük el.
- $\hat{c}$: **fogyasztási határhajlandóság (MPC)**. 1 forint **pótlólagos** jövedelemből mennyit költünk el: $\hat{c} = \frac{\Delta C}{\Delta Y}$. Ez a függvény meredeksége.` },
      { e: '🐷', t: 'A megtakarítási függvény', body: R`Amit nem költünk el, azt megtakarítjuk: $C + S = Y$. Ebből:
$$S = -C_0 + (1 - \hat{c}) \cdot Y$$
- $\hat{s} = 1 - \hat{c}$: **megtakarítási határhajlandóság (MPS)**. 1 forint pótlólagos jövedelemből mennyit teszünk félre. $\hat{c} + \hat{s} = 1$.
- $-C_0$: **autonóm megtakarítás**. Negatív, mert nulla jövedelemnél a megtakarításunkat éljük fel.

A megtakarítás ott nulla, ahol mindent elköltünk ($Y = C$): $Y = \frac{C_0}{1 - \hat{c}}$.` },
      { e: '🍰', t: 'Hányad és határhajlandóság: nem ugyanaz!', body: R`- **Fogyasztási hányad**: a TELJES jövedelem mekkora részét költjük el. $c = \frac{C}{Y}$.
- **Megtakarítási hányad**: a teljes jövedelem mekkora részét tesszük félre. $s = \frac{S}{Y}$. Mindig igaz: $c + s = 1$.

A **határhajlandóság** ($\hat{c}$, $\hat{s}$, kalappal) a PÓTLÓLAGOS jövedelemről szól. A **hányad** ($c$, $s$, kalap nélkül) az EGÉSZ jövedelemről. A hányad jövedelemszintenként más, a határhajlandóság egyenes függvénynél állandó.` },
      { e: '✖️', t: 'Kiadási multiplikátor', body: R`Ha valaki 100 forinttal többet költ, az másnak jövedelem, aki egy részét megint elkölti, és így tovább. A teljes hatás ezért nagyobb, mint 100.
$$\text{kiadási multiplikátor} = \frac{1}{1 - \hat{c}}$$
Ha $\hat{c} = 0{,}8$, a multiplikátor $\frac{1}{0{,}2} = 5$.` },
      { e: '📚', t: 'Négy fogyasztási elmélet', body: R`- **Abszolút jövedelemhipotézis (Keynes)**: a fogyasztás az adott évi jövedelemtől függ.
- **Relatív jövedelemhipotézis**: a korábban elért **legmagasabb** jövedelemtől is függ. Ha csökken a fizetésed, nem adod fel rögtön a megszokott életszínvonalat.
- **Permanens jövedelemhipotézis**: a **tartós** jövedelemhez igazodik, amit több év jövedelmének súlyozott átlagaként becsülünk. Az egyszeri nyeremény alig változtat rajta.
- **Életciklus-hipotézis**: az ember az egész életére tervez. Aktív korában megtakarít, hogy nyugdíjasként is a megszokott szinten élhessen.` }
    ],
    charts: ['fogy']
  },

  penz: {
    intro: 'Mi a pénz, ki csinálja, mennyi kell belőle, és mi történik, ha túl sok lesz?',
    key: R`- **M1** = készpénz + látra szóló betét (a szűk értelemben vett pénz). **M2** = M1 + lekötött betétek.
- $M^S = m \cdot M_0$, ahol $m = \frac{cr + 1}{rr + cr}$ a pénzmultiplikátor.
- **Expanzív** monetáris politika: kamat le, a pénzmennyiség **nő**, az LM **jobbra** tolódik. **Restriktív**: fordítva.
- Ha a **kamat nő**, a **spekulációs** pénzkereslet csökken. Ha a **jövedelem nő**, a **tranzakciós** pénzkereslet nő.
- **Menüköltség**: gyakori átárazás. **Cipőtalpköltség**: gyakori bankba járás.
- **Phillips-görbe**: rövid távon kisebb infláció nagyobb munkanélküliséggel jár.`,
    cards: [
      { e: '💵', t: 'A pénz és funkciói', body: R`A mai pénz **bizalmi pénz**: a papírnak nincs belső értéke, azért ér valamit, mert mindenki elfogadja.
- **Értékmérő**: árban fejezzük ki vele, mi mennyit ér (a kifli 80 forint).
- **Forgalmi és fizetési eszköz**: ezzel fizetünk.
- **Vagyontartási (felhalmozási) eszköz**: félre lehet tenni.` },
      { e: '🧺', t: 'Pénzmennyiségek: M1, M2, M3', body: R`A pénzt aszerint csoportosítjuk, milyen gyorsan lehet vele fizetni (likviditás):
- **Készpénz**: papírpénz és érme.
- **M1** = készpénz + látra szóló betét (a folyószámlád). Ez a **szűk értelemben vett pénz**, a pénzmennyiség szabályozása erre irányul.
- **M2** = M1 + rövid lejáratú (lekötött) betétek.
- **M3** = M2 + forgatható pénzeszközök.` },
      { e: '🏦', t: 'Pénzkínálat és pénzmultiplikátor', body: R`A jegybank pénzt bocsát ki, a kereskedelmi bankok hitelezéssel megsokszorozzák: a betétből hitel lesz, a hitelből megint betét.
$$M^S = m \cdot M_0 \qquad m = \frac{cr + 1}{rr + cr}$$
- $M^S$: nominális pénzkínálat (ennyi pénz van összesen).
- $M_0$: monetáris bázis, a jegybanki pénz.
- $m$: **pénzmultiplikátor**. Hányszorosára nő a jegybanki pénz.
- $cr$: készpénztartási ráta (mennyi készpénzt tartanak az emberek a betéthez képest).
- $rr$: tartalékráta (a betét mekkora részét kell a banknak tartalékolnia).` },
      { e: '🎛️', t: 'Monetáris politika', body: R`A jegybank eszközei: **irányadó kamat**, **nyíltpiaci műveletek** (állampapír vétele és eladása), **kötelező tartalékráta**.
- **Expanzív (élénkítő)**: kamatcsökkentés, állampapír-vásárlás, tartalékráta-csökkentés. A pénzmennyiség **nő**.
- **Restriktív (szigorító)**: kamatemelés, állampapír-eladás, tartalékráta-emelés. A pénzmennyiség **csökken**.` },
      { e: '👛', t: 'Pénzkereslet', body: R`Miért tartunk magunknál pénzt?
- **Tranzakciós**: a mindennapi vásárlásokra. Ha nő a jövedelem ($Y$), ez is nő.
- **Óvatossági**: váratlan kiadásokra.
- **Spekulációs (vagyontartási)**: a vagyon egy részét pénzben tartjuk. Ha **nő a kamatláb** ($r$), megéri inkább kötvényt venni, ezért ez **csökken**.` },
      { e: '🔗', t: 'A pénzpiac egyensúlya és az LM-görbe', body: R`A pénzpiac akkor van egyensúlyban, ha a reálpénzkínálat egyenlő a pénzkereslettel:
$$\frac{M^S}{P} = L^D$$
$P$ az árszínvonal, $\frac{M^S}{P}$ a **reálpénzkínálat** (mennyit ér a pénz árukban).

Az **LM-görbe** minden jövedelemhez megadja azt a kamatlábat, amelynél a pénzpiac egyensúlyban van. Felfelé lejt: nagyobb jövedelem, több vásárlás, több pénz kell, ezért nő a kamat.

A számolós feladatokban:
$$r = \frac{1}{h}\left[k \cdot Y + L_0 - \frac{M^S}{P}\right]$$
$k$: a tranzakciós pénzkereslet jövedelemérzékenysége. $L_0$: autonóm pénzkereslet. $h$: a vagyontartási pénzkereslet kamatérzékenysége.

Ha $\frac{M^S}{P}$ nő, az LM **jobbra** tolódik. Ha csökken, **balra**. Ha csak a jövedelem változik, a görbén mozgunk.` },
      { e: '🔥', t: 'Infláció és társai', body: R`- **Infláció**: az árszínvonal **tartós** emelkedése. **Defláció**: tartós csökkenése. **Stagfláció**: infláció és pangás (növekvő munkanélküliség) egyszerre.
- **Kereslet által generált infláció**: túl sok pénz „üldöz" kevés árut. **Kínálat (költség) által generált**: drágul a termelés.
- **Mennyiségi egyenlet**: $M \cdot V = P \cdot Y$, ahol $V$ a pénz forgási sebessége. Ha $V$ és $Y$ állandó, a több pénz magasabb árakat jelent.

Az infláció költségei:
- **Menüköltség**: az árak gyakori átírása (új étlap, új árcédula).
- **Cipőtalpköltség**: többet kell a bankba járni, mert nem éri meg készpénzt tartani.
- Az adórendszer merevségéből fakadó költségek.
- Szándékolatlan jövedelem-újraelosztás.

**Phillips-görbe**: rövid távon az alacsonyabb infláció magasabb munkanélküliséggel jár, és fordítva („kegyetlen dilemma"). Az 1970-es évek stagflációja ezt megcáfolta.` }
    ],
    charts: ['penzpiac', 'multiplikator', 'phillips']
  },

  is: {
    intro: 'Az árupiacon akkor van egyensúly, ha pontosan annyit termelünk, amennyit meg akarnak venni. Az IS-görbe megmutatja, hogyan függ ez a kamatlábtól.',
    key: R`- Kereslet: $E = C + I + G$. Egyensúly: $Y = E$.
- A beruházás a kamatlábbal **ellentétesen** mozog: $I = I_0 - a \cdot r$.
- Ha a **kamat** változik, az IS-görbén **lépkedünk**. Ha $G$, $T$ vagy $TR$ változik, a görbe **eltolódik**.
- **Expanzív** fiskális politika ($G$ nő, adó csökken): az IS **jobbra** tolódik. **Restriktív**: **balra**.`,
    cards: [
      { e: '🧺', t: 'Az árupiaci kereslet elemei', body: R`Zárt gazdaságban hárman vásárolnak: $E = C + I + G$.
- $C$: a háztartások **fogyasztása**. A **rendelkezésre álló jövedelemtől** függ ($Y - T + TR$: jövedelem, mínusz adó, plusz transzfer). Az adóemelés csökkenti, a transzfer növeli.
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
- **Expanzív**: $G$ nő, adó csökken, transzfer nő. A kereslet nő, az IS **jobbra** tolódik.
- **Restriktív**: $G$ csökken, adó nő, transzfer csökken. A kereslet csökken, az IS **balra** tolódik.` }
    ],
    charts: ['is']
  },

  islm: {
    intro: 'Összerakjuk az árupiacot és a pénzpiacot. Ahol az IS és az LM metszi egymást, ott mindkét piac egyszerre van egyensúlyban.',
    key: R`- Az IS és az LM **metszéspontja** adja az egyensúlyi jövedelmet és kamatlábat.
- **Fiskális** politika: a jövedelem és a kamat **egy irányba** megy (expanzív: mindkettő nő).
- **Monetáris** politika: **ellentétes** irányba (expanzív: a kamat csökken, a jövedelem nő).
- **Kiszorító hatás**: az állami költés miatt nő a kamat, ezért csökken a magánberuházás.
- A hiány **flow**, az államadósság **stock**.`,
    cards: [
      { e: '✂️', t: 'Az IS–LM modell', body: R`- **IS**: minden kamatlábhoz megadja az árupiaci egyensúlyi jövedelmet.
- **LM**: minden jövedelemhez megadja a pénzpiaci egyensúlyi kamatlábat.

A két görbe **metszéspontja** adja az egyensúlyi jövedelmet ($Y^*$) és az egyensúlyi kamatlábat ($r^*$). A két piacot a kamat és a jövedelem köti össze.

A görbéket az **exogén** változók tolják el: $G$, $T$, $TR$ (IS) és $\frac{M^S}{P}$ (LM).` },
      { e: '🧭', t: 'A négy alapeset', body: R`- **Expanzív fiskális** (IS jobbra): a jövedelem **nő**, a kamatláb **nő**.
- **Restriktív fiskális** (IS balra): a jövedelem **csökken**, a kamatláb **csökken**.
- **Expanzív monetáris** (LM jobbra): a kamatláb **csökken**, a jövedelem **nő**.
- **Restriktív monetáris** (LM balra): a kamatláb **nő**, a jövedelem **csökken**.

Így jegyezd meg: a fiskális politikánál a jövedelem és a kamat **egy irányba** megy. A monetárisnál **ellentétes** irányba.` },
      { e: '🚪', t: 'Kiszorító hatás', body: R`Ha az állam többet költ, és ehhez hitelt vesz fel (állampapírt ad el a magánszektornak), nő a kamatláb. A drágább hitel miatt a cégek **kevesebbet ruháznak be**. Az állami költés „kiszorítja" a magánberuházás egy részét.` },
      { e: '📉', t: 'Makrokeresleti függvény', body: R`Ha az LM-görbében az árszínvonalat ($P$) betűként hagyjuk, és megoldjuk az IS–LM rendszert, megkapjuk az egyensúlyi jövedelmet különböző árszínvonalak mellett:
$$Y = \alpha + \frac{\beta}{P}$$
Magasabb árszínvonalnál kevesebbet ér a pénz (kisebb a reálpénzkínálat), nő a kamat, csökken a beruházás és a jövedelem. Ezért a makrokeresleti görbe lefelé lejt.` },
      { e: '🧾', t: 'Költségvetési egyenleg és államadósság', body: R`**Költségvetési egyenleg**: az állam bevételei mínusz a kiadásai. A dia jelöléseivel az állam megtakarítása: $S_á = T - TR - G$. Ha pozitív: **szufficit**. Ha negatív: **deficit**.

**Államadósság**: az állam összes tartozása egy adott pillanatban (stock). Megegyezik a nem állami szektor állammal szembeni követeléseinek összértékével.

A hiány (flow) minden évben növeli az adósságot (stock), mint amikor a kádba tovább folyik a víz.` }
    ],
    charts: ['islm']
  },

  nyitott: {
    intro: 'Mi a különbség aközött, ha egy ország elzárkózik, vagy ha kereskedik a világgal?',
    key: R`- **Zárt gazdaság**: nincs külföldi kapcsolata, ezért $GDP = GNI$.
- **Nyitott gazdaság**: $Y = C + I + G + NX$, ahol $NX = EX - IM$.
- Nettó export = nettó külföldi beruházás (nettó tőkekiáramlás).
- **Kis nyitott gazdaság**: a belföldi kamatláb megegyezik a nemzetközivel.`,
    cards: [
      { e: '🚧', t: 'Zárt és nyitott gazdaság', body: R`- **Zárt gazdaság**: semmilyen gazdasági kapcsolata nincs a külfölddel. Nincs export és import, nem áramlik a tőke, az emberek sem dolgoznak külföldön. Emiatt $GDP = GNI$.
- **Nyitott gazdaság**: árukat, szolgáltatásokat, pénzügyi eszközöket (részvényt, kötvényt) ad el és vesz a külföldtől.` },
      { e: '🚢', t: 'Nettó export és tőkeáramlás', body: R`Nyitott gazdaságban a kiadásoknak **négy** összetevője van:
$$Y = C + I + G + NX$$
ahol $NX = EX - IM$ a nettó export.

A nettó export megegyezik a **nettó külföldi beruházással** (nettó tőkekiáramlással):
- $NX > 0$ (többet adunk el, mint veszünk): a különbözetet külföldön fektetjük be, tőke **áramlik ki**.
- $NX < 0$ (többet importálunk): külföldről kapunk hitelt, tőke **áramlik be**.` },
      { e: '💱', t: 'Árfolyam és reálárfolyam', body: R`- **(Nominális) árfolyam**: egy külföldi pénz ára hazai pénzben. Például 1 euró 400 forint.
- **Reálárfolyam**: milyen arányban lehet az egyik ország **termékeit** a másik ország termékeire cserélni.
- **Kis nyitott gazdaság**: olyan kicsi a világpiachoz képest, hogy a kamatlábat nem tudja befolyásolni. Nála a belföldi kamatláb megegyezik a nemzetközi kamatlábbal.` }
    ],
    charts: []
  }
};
