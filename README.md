# Web SDH Záhoří

Statický web (HTML + CSS + JS), bez databáze a bez programování. Hostuje se zdarma na GitHub Pages.

## Soubory
- `index.html` – úvod: aktuálně (plakáty + Facebook), o nás, akce, požární sport, užitečné, kontakt
- `historie.html` – celá historie sboru, znak a prapor
- `mapa-zasahu.html` + `mapa.js` + `zasahy.json` – mapa zásahů od roku 2006
- `akce.json` + složka `plakaty/` – plakáty aktuálních akcí
- `style.css`, `site.js`, `img/` – vzhled, skripty, obrázky

## Jak přidat plakát akce
1. Plakát (JPG/PNG, ideálně na výšku, do 500 kB) nahrajte do složky `plakaty/`, např. `plakaty/ples-2027.jpg`.
2. V souboru `akce.json` do seznamu `"plakaty": [ ]` přidejte řádek (víc plakátů oddělte čárkou):
   `{"nazev": "Hasičský ples", "datum": "2027-02-13", "misto": "sál Agro družstva", "obrazek": "plakaty/ples-2027.jpg", "do": "2027-02-13"}`
3. Po datu `do` plakát z webu sám zmizí. Staré obrázky můžete ze složky smazat.

## Jak přidat zásah do mapy
V `zasahy.json` přidejte na začátek seznamu záznam:
`{"d":"2026-12-20","t":"Požár komína","c":"fire","la":49.3441,"lo":14.2142,"n":"Horní Záhoří","new":1},`
Druhy (`c`): fire = požár, dn = dopravní nehoda, asist = asistence a dozor, tree = stromy, water = voda a čištění,
bug = obtížný hmyz, tech = technická pomoc, rescue = záchrana osob a zvířat, drill = cvičení.
Souřadnice zjistíte na mapy.com nebo v Google Mapách (pravým tlačítkem na místo).

## Zveřejnění na GitHub Pages (jednou)
1. Na github.com vpravo nahoře **+ → New repository**, název např. `sdh-zahori`, nastavte **Public**, Create.
2. **Add file → Upload files**, přetáhněte sem všechny soubory a složky webu, **Commit changes**.
3. **Settings → Pages → Branch: main, složka / (root) → Save**.
4. Za minutu je web na `https://<vas-ucet>.github.io/sdh-zahori/`.
5. Vlastní doménu (např. www.hasicizahori.cz) lze nastavit tamtéž v poli *Custom domain*.

Úpravy pak děláte přímo na GitHubu: otevřete soubor → ikona tužky → Commit changes.
