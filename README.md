# 🎯 WK Darts 2027 - Bracket & Scorito-planner

Interactieve bracket voor het PDC WK Darts 2026/27 (Alexandra Palace, 11 december 2026 t/m 3 januari 2027), met een darts-specifiek kansmodel en een planner voor je Scorito-team en aanvoerders.

Opvolger van de WK 2026-bracket, uitgebreid met alle functies van de US Open 2026-site.

## Functies

**Bracket**
- Klik winnaars aan per kwart (Q1-Q4) en de finales; winnaars schuiven automatisch door.
- Verander je een keuze, dan verdwijnt alleen de afvaller uit latere rondes. Keuzes in de andere helft blijven staan.
- Na elke klik scrolt de pagina naar de volgende open wedstrijd, met een korte highlight.
- Bij elke speler staan zijn Scorito-klasse, positie op de Order of Merit en zijn winkans in déze ronde.
- Kies je tegen het model in (winkans onder 40%), dan krijgt de speler een rood **Stunt**-label.
- Bijnamen aan/uit, voortgangsbalk (x/127), volledig met toetsenbord te bedienen (Tab + Enter).

**Slim invullen**
- Vult alle lege wedstrijden in door per wedstrijd te "dobbelen" met de modelkans. Je krijgt dus een realistisch toernooi met verrassingen, niet alleen favorieten.

**Scorito-advies & aanvoerdersplanner** (knop *Advies*)
- Aanbevolen team van 20 spelers (3 A, 3 B, 3 C, 3 D, 4 E, 4 F), op basis van de punten die spelers in jouw bracket pakken.
- Per speler: zeges, punten in jouw bracket en verwachte punten volgens het model.
- Aanvoerder per ronde (x3 in ronde 1-4, x4 vanaf de kwartfinale), met verwachte waarde, kans dat je pad klopt, tegenstander en een korte analyse.
- *Optimaliseer aanvoerders* kiest per ronde de hoogste verwachte waarde uit je team.
- De gekozen aanvoerder krijgt een gouden badge in de bracket.

**Simulatiepagina** (knop *Simulatie*)
- Exact doorgerekende kans per speler om elke ronde te winnen, plus verwachte Scorito-punten.
- Top 3 beste waarde per klasse, filters op klasse en kwart, zoeken, sorteren op elke kolom.

**Overig**
- NL/EN-schakelaar, donker/licht thema, alles wordt onthouden in de browser.
- Delen via link (inclusief aanvoerders) en exporteren naar tekstbestand (inclusief team en aanvoerders).

## Het kansmodel (model.js)

Er zijn twee modellen, te kiezen met het keuzemenu in de header (ook op de simulatiepagina):

- **Elo** (standaard): de Elo-ratings uit `elo.js`. Het Elo-verschil wordt gelezen als de winkans in een wedstrijd over best of 11 legs (het gebruikelijke vloerformat). Daaruit wordt de kans per leg teruggerekend. Namen worden slim gematcht (accenten, ł, ü/ue), dus "Białecki" vindt ook "Bialecki". Spelers die niet in de lijst staan, krijgen een schatting op basis van hun Scorito-klasse.
- **Ranking**: een rating afgeleid van de PDC Order of Merit (`seed` in data.js): `1800 - 60 × ln(positie)`.

Een `rating`-veld op een speler in data.js gaat altijd voor.

1. **Rating**: Elo of ranking, zie hierboven.
2. **Leg**: het ratingverschil wordt een kans per leg.
3. **Set**: first to 3 legs.
4. **Wedstrijd**: first to N sets, afhankelijk van de ronde:

| Ronde | Format |
|---|---|
| 1e en 2e ronde | Bo5 sets |
| 3e en 4e ronde | Bo7 sets |
| Kwartfinale | Bo9 sets |
| Halve finale | Bo11 sets |
| Finale | Bo13 sets |

Daardoor heeft dezelfde underdog in ronde 1 veel meer kans dan in de finale, net als in het echt.

De Scorito-puntentabel en de aanvoerdersfactor (x3 in ronde 1-4, x4 vanaf de kwartfinale) staan in `model.js`. Ze zijn op 29 november 2026 gecontroleerd met de officiële spelregels in de Scorito Dartsmanager.

## Scorito-veld (scorito.js)

`scorito.js` bevat het officiële veld uit de Scorito Dartsmanager (opgehaald 29 november 2026): 121 van de 128 spelers, met klasse, Order of Merit-positie, vlag, bijnaam en Scorito-ID. Verdeling: A 5, B 8, C 8, D 13, E 47, F 40. De laatste 7 plekken volgen via late kwalificaties.

`data.js` haalt klasse, ranking, vlag en bijnaam automatisch uit dit bestand. Andere schrijfwijzen (bijv. "Mickey Mansell" / "Michael Mansell") staan in `NAME_ALIASES` in data.js en in `ELO_ALIASES` in elo.js.

## ✅ Na de loting: data vervangen

De loting is naar verwachting op **maandag 30 november 2026**. Tot die tijd draait de site op de loting van het WK 2026 als testdata (met een gele banner).

1. Open `data.js`.
2. Zet in `DRAW_2027` de 128 namen in lotingvolgorde: wedstrijd 1 boven, wedstrijd 1 onder, wedstrijd 2 boven, enzovoort. Elke 32 namen is één kwart. Alleen de naam is genoeg.
3. Zodra er precies 128 namen staan, schakelt de site vanzelf over: de banner verdwijnt en oude testvoorspellingen worden genegeerd.
4. Open de console (F12): bij *Niet (of nog niet) in het Scorito-veld* zie je namen die niet gekoppeld konden worden. Voeg die toe aan `NAME_ALIASES`, of zet ze als object in `DRAW_2027` met een eigen klasse.
5. Spelers zonder Elo hebben een `~` voor hun getal in de bracket; voeg zo nodig een alias toe in `elo.js`.

## Lokaal draaien & deployen

Geen build nodig: open `index.html` in je browser, of draai `npx serve .`. Voor Netlify/Vercel/GitHub Pages: build command leeg, publish directory `.`.

## Bestanden

| Bestand | Inhoud |
|---|---|
| `index.html` | Bracketpagina |
| `app.js` | Bracketlogica, advies, aanvoerdersplanner, delen, export, vertalingen |
| `model.js` | Kansmodel, toernooiformat, Scorito-punten (gedeeld door beide pagina's) |
| `data.js` | Loting (DRAW_2027) en testloting, verrijkt met scorito.js |
| `scorito.js` | Officieel Scorito-veld: klassen, ranking, bijnamen (29 november 2026) |
| `elo.js` | Elo-ratings (277 spelers, 29 november 2026) |
| `stats.html` + `stats.js` | Simulatiepagina |
| `styles.css` | Vormgeving (dartsbord rood/groen, licht en donker) |

## Links en pop-up voor feedback of Tikkie

De links voor Feedback (X) en Tikkie staan bovenaan `app.js` in `CONFIG.LINKS`. Een Tikkie-verzoek verloopt na een tijdje; zet dan een nieuwe link in `CONFIG.LINKS.TIKKIE`.

Bezoekers krijgen af en toe een pop-up met de vraag om feedback te geven op X of een kleine donatie via Tikkie te doen:
- zodra hun bracket helemaal is ingevuld (met de hand of via Slim invullen), of
- vanaf hun 3e bezoek, na 20 seconden.

De pop-up verschijnt nooit bovenop een andere pop-up en niet bij het openen van een gedeelde link. Klikt iemand op X of Tikkie, dan komt hij nooit meer terug; bij "Later" komt hij na 12 uur terug (het toernooi duurt maar een paar weken). Je stelt dit in bij `CONFIG.SUPPORT_PROMPT` in `app.js`.

---

MIT-licentie · Erik Bouwhuis
