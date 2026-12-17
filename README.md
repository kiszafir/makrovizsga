# Makrovizsga

Interaktív makroökonómia vizsgafelkészítő. Statikus weboldal: szerver nélkül, az `index.html` megnyitásával is működik.

**Élő oldal:** https://kiszafir.github.io/makrovizsga/

## Mit tud?

- **Tanulás mód:** 12 témakör, fogalmak egyszerű szavakkal és hétköznapi példákkal, minden vizsgakérdés négy lépésben elmagyarázva (egyszerűen, miért fontos, mit várnak a vizsgán, tipikus hibák).
- **Elmélet gyakorlás:** 83 tesztkérdés az eredeti válaszlehetőségekkel, azonnali magyarázattal.
- **Számolás gyakorlás:** 13 feladattípus, eredeti feladatok és új számokkal generált változatok, segítség gombbal és lépésenkénti megoldással.
- **Igazi vizsga:** a két mintavizsga feladatai eredeti sorrendben és pontszámmal, gyakorló és vizsgaszerű módban, minden feladathoz részletes magyarázattal.
- **Vegyes mód** és **vizsgaszimuláció** (időre, a végén értékeléssel).
- **Haladáskövetés** a böngészőben, gyenge pontok, hibák újragyakorlása.
- **Interaktív ábrák** csúszkákkal (TLH, kereslet–kínálat, fogyasztási függvény, pénzpiac és LM, pénzmultiplikátor, Phillips-görbe, IS, IS–LM és makrokereslet).
- Sötét és világos mód, mobilbarát felület.

Az oldalon a „Kérdéslista és források" menüpont mutatja meg, melyik kérdés honnan származik, és mennyire biztos a helyes válasz.

## Technika

Tiszta HTML, CSS és JavaScript, build lépés nélkül. A képleteket a [KaTeX](https://katex.org/) rajzolja ki (a `vendor/katex` mappában, MIT licenc).
