# Design - WK Darts 2027

Opgeschoond met [unslop](https://github.com/heydamir/unslop) van Damir Sokolovsky (@heydamir), CC BY 4.0.

## Richting
- **Product:** een bracket en Scorito-planner waarmee je het WK Darts voorspelt en je team en aanvoerders kiest op basis van winkansen.
- **Karakter:** rekenend, nuchter, een tikje kroeg.
- **Wereld:** de oche in Alexandra Palace: het sisal van het bord, het krijtscorebord, zaallicht.
- **Momenten:** de winkansbalk bij elke wedstrijd en de kansentabel op de simulatiepagina. Alleen daar zit rijke kleur.
- **Signatuur:** alle cijfers (percentages, Elo, Bo-format, punten) in JetBrains Mono, als op een scorebord.

## Kleur
- Licht: warme ramp. Achtergrond `#F7F4EE`, kaart `#FDFBF7`, verhoogd `#EFE9DF`, tekst `#1F1B16` / `#5E554A` / `#7B7266`.
- Donker: grafiet. Achtergrond `#141415`, kaart `#19191B`, verhoogd `#232325`, tekst `#EDEDED` / `#A1A1A6` / `#85858B`.
- Lijnen: tekstkleur op 8% (14% voor invoervelden).
- Eén accent: bordrood `#C8102E` (donker `#E5484D`). Alleen voor Slim invullen, de actieve tab, de voortgang, stunts en het ene cijfer dat telt.
- Groen `#15803D` (donker `#4CC38A`) betekent alleen: winnaar.
- Klassen A-F hebben elk een rustige eigen kleur, omdat het categorieën zijn.
- Geen verlopen, gloed of gekleurde schaduwen.

## Typografie
- Inter 400/500/600 voor de interface, JetBrains Mono voor cijfers.
- Zinsopbouw overal, geen hoofdletters met spatiëring, geen cursief.

## Maten
- Alles op een 4px-raster. Radius: tag 4, knop 8, kaart 12, paneel 16.
- Iconen: lucide, 16px, lijndikte 1.5, kleur van de tekst.

## Beweging
- Eén curve `cubic-bezier(0.22, 1, 0.36, 1)`, 150 ms voor hover, 320 ms voor binnenkomen.
- Alleen kleur, achtergrond, rand, opacity en transform animeren. Geen sprongetjes bij hover.
