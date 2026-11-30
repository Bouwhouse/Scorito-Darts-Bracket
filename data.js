/**
 * WK Darts 2027 (PDC World Darts Championship 2026/27) - Loting & spelers
 *
 * ┌──────────────────────────────────────────────────────────────────┐
 * │ NA DE LOTING (ma 30 november 2026):                              │
 * │ Zet in DRAW_2027 de 128 namen in lotingvolgorde:                 │
 * │ wedstrijd 1 boven, wedstrijd 1 onder, wedstrijd 2 boven, ...     │
 * │ Elke 32 namen vormen één kwart (Q1 t/m Q4).                      │
 * │ Klasse, ranking, vlag en bijnaam komen automatisch uit           │
 * │ scorito.js. Staat een naam daar niet in, gebruik dan een object: │
 * │   { name: "...", class: "F", seed: null, flag: "🏳️", nickname: "" } │
 * │ Zodra er 128 namen staan, schakelt de site vanzelf over.         │
 * └──────────────────────────────────────────────────────────────────┘
 *
 * Tot die tijd draait de site op de loting van het WK 2026 (TEST_DRAW_2026),
 * maar met de officiële Scorito-klassen van 2027 waar de speler al bekend is.
 *
 * Velden per speler (na verrijking):
 *  - name      Volledige naam (uniek)
 *  - seed      Positie op de PDC Order of Merit, of null
 *  - class     Scorito-klasse A t/m F
 *  - flag      Vlag-emoji
 *  - nickname  Bijnaam
 *  - rating    OPTIONEEL: eigen rating; gaat voor op Elo en ranking
 *  - inScorito true als de speler in het officiële Scorito-veld van 2027 staat
 */

const DRAW_2027 = [
    // Loting 30 november 2026 (bron: Scorito Dartsmanager), per regel één wedstrijd uit ronde 1
    // Kwart 1
    "Luke Littler", "Christian Kist",
    "Maik Kuivenhoven", "Adam Sevada",
    "Joe Cullen", "Tommy Morris",
    "Scott Williams", "Jeffrey de Zwaan",
    "Chris Dobey", "Cor Dekker",
    "Ian White", "Kam Weng Cheng",
    "Kevin Doets", "Dawid Herberg",
    "Connor Scutt", "Carl Wilson",
    "James Wade", "Beau Greaves",
    "Gabriel Clemens", "Mal Cuming",
    "Cameron Menzies", "Jack Drayton",
    "Jeffrey de Graaf", "David Fidler",
    "Nathan Aspinall", "Jimmy van Schie",
    "Callan Rydz", "Kaya Baysal",
    "Rob Cross", "Derek Coulson",
    "Ricardo Pietreczko", "Daniel Klose",
    // Kwart 2
    "Luke Humphries", "Owen Bates",
    "Bradley Brooks", "Paul Krohne",
    "William O'Connor", "Lihao Wen",
    "Ritchie Edhouse", "Darius Labanauskas",
    "Josh Rock", "Adam Gawlas",
    "James Hurrell", "Charlie Manby",
    "Jermaine Wattimena", "Jesus Salate",
    "Ricky Evans", "Darryl Pilgrim",
    "Jonny Clayton", "Joe Hunt",
    "Cristo Reyes", "Archie Self",
    "Andrew Gilding", "Lok-Yin Lee",
    "Kim Huybrechts", "Haruki Muramatsu",
    "Martin Schindler", "Mario Vandenbogaerde",
    "Karel Sedlacek", "David Munyua",
    "Krzysztof Ratajski", "Jim Long",
    "Sebastian Bialecki", "Christian Perez",
    // Kwart 3
    "Gian van Veen", "Fred Krueger",
    "Peter Wright", "Henry Coates",
    "Daryl Gurney", "András Borbély",
    "Mensur Suljovic", "Stef Kosters",
    "Danny Noppert", "Brayden Hall",
    "Justin Hood", "Daniel Larsson",
    "Gary Anderson", "Jurjen van der Velde",
    "Michael Smith", "Brody Klinge",
    "Ross Smith", "Rusty-Jake Rodriguez",
    "Robert Owen", "David Cameron",
    "Niels Zonneveld", "Gary Mawson",
    "Madars Razma", "Paolo Nebrida",
    "Stephen Bunting", "Motomu Sakai",
    "Lukas Wenig", "Vicky Pruim",
    "Dirk van Duijvenbode", "Rudie van Staden",
    "Raymond van Barneveld", "Gemma Hayter",
    // Kwart 4
    "Gerwyn Price", "Raymond Smith",
    "Alan Soutar", "Alexander Merkx",
    "Niko Springer", "Tom Bissell",
    "Brendan Dolan", "Ryuta Arihara",
    "Ryan Searle", "Tom Sykes",
    "Michael Mansell", "Cameron Crabtree",
    "Luke Woodhouse", "Ben Robb",
    "Richard Veenstra", "Man-Lok Leung",
    "Michael van Gerwen", "José Marques",
    "Keane Barry", "Fallon Sherrock",
    "Ryan Joyce", "Leon Weber",
    "Mike De Decker", "Nitin Kumar",
    "Wessel Nijman", "Jamai van den Herik",
    "Max Hopp", "Greg Ritchie",
    "Damon Heta", "Anton Östlund",
    "Dave Chisnall", "Lisa Ashton"
];

const TEST_DRAW_2026 = [
    // Quarter 1
    { name: "Luke Littler", seed: 1, class: "A", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "The Nuke" }, { name: "Darius Labanauskas", seed: 95, class: "E", flag: "🇱🇹", nickname: "Lucky D" },
    { name: "Mario Vandenbogaerde", seed: 68, class: "E", flag: "🇧🇪", nickname: "Super Mario" }, { name: "David Davies", seed: null, class: "F", flag: "🏴󠁧󠁢󠁷󠁬󠁳󠁿", nickname: "" },
    { name: "Joe Cullen", seed: 32, class: "D", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "The Rockstar" }, { name: "Bradley Brooks", seed: null, class: "E", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "Bam Bam" },
    { name: "Mensur Suljovic", seed: 55, class: "E", flag: "🇦🇹", nickname: "The Gentle" }, { name: "David Cameron", seed: null, class: "F", flag: "🇨🇦", nickname: "Excalibur" },
    { name: "Damon Heta", seed: 16, class: "C", flag: "🇦🇺", nickname: "The Heat" }, { name: "Steve Lennon", seed: 78, class: "E", flag: "🇮🇪", nickname: "Scuba" },
    { name: "Raymond van Barneveld", seed: 33, class: "E", flag: "🇳🇱", nickname: "Barney" }, { name: "Stefan Bellmont", seed: null, class: "F", flag: "🇨🇭", nickname: "Belli" },
    { name: "Rob Cross", seed: 17, class: "C", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "Voltage" }, { name: "Cor Dekker", seed: null, class: "E", flag: "🇳🇱", nickname: "The Sheriff" },
    { name: "Ian White", seed: 60, class: "E", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "Diamond" }, { name: "Mervyn King", seed: 75, class: "F", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "The King" },
    { name: "Chris Dobey", seed: 8, class: "B", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "Hollywood" }, { name: "Xiaochen Zong", seed: null, class: "F", flag: "🇨🇳", nickname: "The Pandaman" },
    { name: "Andrew Gilding", seed: 45, class: "E", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "Goldfinger" }, { name: "Cam Crabtree", seed: null, class: "E", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "" },
    { name: "Luke Woodhouse", seed: 25, class: "D", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "Woody" }, { name: "Boris Krcmar", seed: 62, class: "F", flag: "🇭🇷", nickname: "The Biggest" },
    { name: "Martin Lukeman", seed: 40, class: "E", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "Smash" }, { name: "Max Hopp", seed: null, class: "E", flag: "🇩🇪", nickname: "Maximiser" },
    { name: "Gerwyn Price", seed: 9, class: "B", flag: "🏴󠁧󠁢󠁷󠁬󠁳󠁿", nickname: "The Iceman" }, { name: "Adam Gawlas", seed: 70, class: "F", flag: "🇨🇿", nickname: "" },
    { name: "Lukas Wenig", seed: 85, class: "E", flag: "🇩🇪", nickname: "Luu" }, { name: "Wesley Plaisier", seed: null, class: "E", flag: "🇳🇱", nickname: "" },
    { name: "Ryan Joyce", seed: 24, class: "D", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "Relentless" }, { name: "Owen Bates", seed: null, class: "E", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "The Master" },
    { name: "Krzysztof Ratajski", seed: 35, class: "E", flag: "🇵🇱", nickname: "The Polish Eagle" }, { name: "Alexis Toylo", seed: null, class: "F", flag: "🇵🇭", nickname: "" },

    // Quarter 2
    { name: "Stephen Bunting", seed: 4, class: "A", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "The Bullet" }, { name: "Sebastian Bialecki", seed: null, class: "E", flag: "🇵🇱", nickname: "Bolt" },
    { name: "Richard Veenstra", seed: 48, class: "E", flag: "🇳🇱", nickname: "Flyers" }, { name: "Nitin Kumar", seed: null, class: "F", flag: "🇮🇳", nickname: "The Royal Bengal" },
    { name: "Dirk van Duijvenbode", seed: 29, class: "D", flag: "🇳🇱", nickname: "Aubergenius" }, { name: "Andy Baetens", seed: null, class: "F", flag: "🇧🇪", nickname: "The Beast" },
    { name: "James Hurrell", seed: 80, class: "E", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "Hillbilly" }, { name: "Stowe Buntz", seed: null, class: "F", flag: "🇺🇸", nickname: "Buntzy" },
    { name: "Martin Schindler", seed: 13, class: "C", flag: "🇩🇪", nickname: "The Wall" }, { name: "Stephen Burton", seed: null, class: "F", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "Bertie" },
    { name: "Keane Barry", seed: 58, class: "E", flag: "🇮🇪", nickname: "Dynamite" }, { name: "Tim Pusey", seed: null, class: "F", flag: "🇦🇺", nickname: "" },
    { name: "Ryan Searle", seed: 20, class: "C", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "Heavy Metal" }, { name: "Chris Landman", seed: null, class: "E", flag: "🇳🇱", nickname: "The Countryman" },
    { name: "Brendan Dolan", seed: 38, class: "E", flag: "🇬🇧", nickname: "The History Maker" }, { name: "Tavis Dudeney", seed: null, class: "F", flag: "🇦🇺", nickname: "" },
    { name: "Jonny Clayton", seed: 5, class: "B", flag: "🏴󠁧󠁢󠁷󠁬󠁳󠁿", nickname: "The Ferret" }, { name: "Adam Lipscombe", seed: null, class: "E", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "" },
    { name: "Dom Taylor", seed: null, class: "E", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "The Tower" }, { name: "Oskar Lukasiak", seed: null, class: "F", flag: "🇸🇪", nickname: "" },
    { name: "Michael Smith", seed: 28, class: "D", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "Bully Boy" }, { name: "Lisa Ashton", seed: null, class: "F", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "The Lancashire Rose" },
    { name: "Niels Zonneveld", seed: 65, class: "E", flag: "🇳🇱", nickname: "Triple Z" }, { name: "Haupai Puha", seed: null, class: "F", flag: "🇳🇿", nickname: "Hopes" },
    { name: "Ross Smith", seed: 12, class: "C", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "Smudger" }, { name: "Andreas Harrysson", seed: null, class: "F", flag: "🇸🇪", nickname: "Dirty Harry" },
    { name: "Thibault Tricole", seed: null, class: "E", flag: "🇫🇷", nickname: "The French Touch" }, { name: "Motomu Sakai", seed: null, class: "F", flag: "🇯🇵", nickname: "" },
    { name: "Dave Chisnall", seed: 21, class: "C", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "Chizzy" }, { name: "Fallon Sherrock", seed: null, class: "F", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "The Queen of the Palace" },
    { name: "Ricardo Pietreczko", seed: 36, class: "E", flag: "🇩🇪", nickname: "Pikachu" }, { name: "Jose de Sousa", seed: 64, class: "F", flag: "🇵🇹", nickname: "The Special One" },

    // Quarter 3
    { name: "Luke Humphries", seed: 2, class: "A", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "Cool Hand Luke" }, { name: "Ted Evetts", seed: null, class: "F", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "Super Ted" },
    { name: "Jeffrey de Graaf", seed: null, class: "E", flag: "🇸🇪", nickname: "The Pepernoot" }, { name: "Paul Lim", seed: null, class: "F", flag: "🇸🇬", nickname: "The Singapore Slinger" },
    { name: "Wessel Nijman", seed: 31, class: "D", flag: "🇳🇱", nickname: "" }, { name: "Karel Sedlacek", seed: 72, class: "E", flag: "🇨🇿", nickname: "Evil Charlie" },
    { name: "Gabriel Clemens", seed: 34, class: "E", flag: "🇩🇪", nickname: "German Giant" }, { name: "Alex Spellman", seed: null, class: "F", flag: "🇺🇸", nickname: "" },
    { name: "Nathan Aspinall", seed: 15, class: "B", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "The Asp" }, { name: "Lourence Ilagan", seed: null, class: "F", flag: "🇵🇭", nickname: "The Gunner" },
    { name: "Mickey Mansell", seed: 63, class: "E", flag: "🇬🇧", nickname: "Clonoe Cyclone" }, { name: "Leonard Gates", seed: null, class: "F", flag: "🇺🇸", nickname: "Soldier" },
    { name: "Mike De Decker", seed: 18, class: "C", flag: "🇧🇪", nickname: "The Real Deal" }, { name: "David Munyua", seed: null, class: "F", flag: "🇰🇪", nickname: "" },
    { name: "Kevin Doets", seed: 50, class: "E", flag: "🇳🇱", nickname: "Hawk Eye" }, { name: "Matthew Dennant", seed: null, class: "E", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "The Scholar" },
    { name: "James Wade", seed: 7, class: "B", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "The Machine" }, { name: "Ryusei Azemoto", seed: null, class: "F", flag: "🇯🇵", nickname: "" },
    { name: "Ricky Evans", seed: 42, class: "E", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "Rapid" }, { name: "Man Lok Leung", seed: null, class: "F", flag: "🇭🇰", nickname: "Hugo" },
    { name: "Cameron Menzies", seed: 26, class: "D", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", nickname: "Cammy" }, { name: "Charlie Manby", seed: null, class: "F", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "" },
    { name: "Matt Campbell", seed: 52, class: "E", flag: "🇨🇦", nickname: "Ginja Ninja" }, { name: "Adam Sevada", seed: null, class: "F", flag: "🇺🇸", nickname: "" },
    { name: "Gian van Veen", seed: 10, class: "A", flag: "🇳🇱", nickname: "GVV" }, { name: "Cristo Reyes", seed: null, class: "F", flag: "🇪🇸", nickname: "The Spartan" },
    { name: "Alan Soutar", seed: 47, class: "E", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", nickname: "Soots" }, { name: "Teemu Harju", seed: null, class: "F", flag: "🇫🇮", nickname: "" },
    { name: "Dimitri Van den Bergh", seed: 23, class: "D", flag: "🇧🇪", nickname: "The Dreammaker" }, { name: "Darren Beveridge", seed: null, class: "E", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", nickname: "Ice Cold" },
    { name: "Madars Razma", seed: 44, class: "E", flag: "🇱🇻", nickname: "Razmatazz" }, { name: "Jamai van den Herik", seed: null, class: "F", flag: "🇳🇱", nickname: "" },

    // Quarter 4
    { name: "Michael van Gerwen", seed: 3, class: "A", flag: "🇳🇱", nickname: "Mighty Mike" }, { name: "Mitsuhiko Tatsunami", seed: null, class: "F", flag: "🇯🇵", nickname: "" },
    { name: "William O'Connor", seed: 46, class: "E", flag: "🇮🇪", nickname: "The Magpie" }, { name: "Krzysztof Kciuk", seed: null, class: "F", flag: "🇵🇱", nickname: "The Thumb" },
    { name: "Peter Wright", seed: 30, class: "D", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", nickname: "Snakebite" }, { name: "Noa-Lynn van Leuven", seed: null, class: "F", flag: "🇳🇱", nickname: "" },
    { name: "Kim Huybrechts", seed: 39, class: "E", flag: "🇧🇪", nickname: "The Hurricane" }, { name: "Arno Merk", seed: null, class: "F", flag: "🇩🇪", nickname: "" },
    { name: "Gary Anderson", seed: 14, class: "B", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", nickname: "The Flying Scotsman" }, { name: "Adam Hunt", seed: null, class: "F", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "The Hunter" },
    { name: "Connor Scutt", seed: null, class: "E", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "The Sniper" }, { name: "Simon Whitlock", seed: 56, class: "F", flag: "🇦🇺", nickname: "The Wizard" },
    { name: "Jermaine Wattimena", seed: 19, class: "C", flag: "🇳🇱", nickname: "The Machine Gun" }, { name: "Dominik Gruellich", seed: null, class: "E", flag: "🇩🇪", nickname: "" },
    { name: "Scott Williams", seed: 37, class: "E", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "Shaggy" }, { name: "Paolo Nebrida", seed: null, class: "F", flag: "🇵🇭", nickname: "" },
    { name: "Danny Noppert", seed: 6, class: "B", flag: "🇳🇱", nickname: "The Freeze" }, { name: "Jurjen van der Velde", seed: null, class: "F", flag: "🇳🇱", nickname: "" },
    { name: "Nick Kenny", seed: null, class: "E", flag: "🏴󠁧󠁢󠁷󠁬󠁳󠁿", nickname: "" }, { name: "Justin Hood", seed: null, class: "E", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "" },
    { name: "Ritchie Edhouse", seed: 27, class: "D", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "Madhouse" }, { name: "Jonny Tata", seed: null, class: "F", flag: "🇳🇿", nickname: "" },
    { name: "Ryan Meikle", seed: 66, class: "E", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "The Barber" }, { name: "Jesus Salate", seed: null, class: "F", flag: "🇪🇸", nickname: "" },
    { name: "Josh Rock", seed: 11, class: "A", flag: "🇬🇧", nickname: "Rocky" }, { name: "Gemma Hayter", seed: null, class: "F", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "" },
    { name: "Niko Springer", seed: null, class: "E", flag: "🇩🇪", nickname: "" }, { name: "Joe Comito", seed: null, class: "F", flag: "🇦🇺", nickname: "" },
    { name: "Daryl Gurney", seed: 22, class: "D", flag: "🇬🇧", nickname: "Superchin" }, { name: "Beau Greaves", seed: null, class: "E", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "Beau 'n' Arrow" },
    { name: "Callan Rydz", seed: 41, class: "E", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "The Riot" }, { name: "Patrik Kovacs", seed: null, class: "F", flag: "🇭🇺", nickname: "" }
];

// ------------------------------------------------------------
// Verrijken met het officiële Scorito-veld
// ------------------------------------------------------------

function normalizePlayerName(name) {
    return String(name || '')
        .replace(/ł/g, 'l').replace(/Ł/g, 'L').replace(/ø/g, 'o').replace(/ß/g, 'ss')
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z]/g, '');
}

// Andere schrijfwijzen (PDC/media) → naam in Scorito
const NAME_ALIASES = {
    "Cam Crabtree": "Cameron Crabtree",
    "Mickey Mansell": "Michael Mansell",
    "Rob Owen": "Robert Owen",
    "Darry Pilgrim": "Darryl Pilgrim",
    "Dominik Grüllich": "Dominik Gruellich"
};

function loosePlayerName(name) {
    return normalizePlayerName(name).replace(/ue/g, 'u').replace(/oe/g, 'o').replace(/ae/g, 'a');
}

const SCORITO_BY_NAME = new Map();
(typeof SCORITO_FIELD !== 'undefined' ? SCORITO_FIELD : []).forEach(p => {
    SCORITO_BY_NAME.set(normalizePlayerName(p.name), p);
    if (!SCORITO_BY_NAME.has(loosePlayerName(p.name))) SCORITO_BY_NAME.set(loosePlayerName(p.name), p);
});

function findScoritoPlayer(name) {
    const lookup = (n) => SCORITO_BY_NAME.get(normalizePlayerName(n)) || SCORITO_BY_NAME.get(loosePlayerName(n)) || null;
    return lookup(name) || (NAME_ALIASES[name] ? lookup(NAME_ALIASES[name]) : null);
}

function enrichPlayer(entry) {
    const base = typeof entry === 'string' ? { name: entry } : { ...entry };
    const official = findScoritoPlayer(base.name);
    if (official) {
        return {
            ...base,
            name: official.name,
            seed: official.seed,
            class: official.class,
            flag: official.flag,
            nickname: official.nickname || base.nickname || '',
            scoritoId: official.scoritoId,
            inScorito: true
        };
    }
    if (!base.class) {
        console.warn(`"${base.name}" staat niet in scorito.js; klasse F aangenomen`);
    }
    return {
        seed: null, class: 'F', flag: '🏳️', nickname: '',
        ...base,
        inScorito: false
    };
}

const USING_REAL_DRAW = DRAW_2027.length === 128;
const bracketData = (USING_REAL_DRAW ? DRAW_2027 : TEST_DRAW_2026).map(enrichPlayer);

const DATA_META = {
    edition: 'WK Darts 2027',
    isPlaceholder: !USING_REAL_DRAW,
    // Een andere versie zorgt dat oude voorspellingen in de browser worden genegeerd
    version: USING_REAL_DRAW ? 'loting-2027' : 'testdata-wk2026-klassen2027',
    drawDate: '30 november 2026'
};

/**
 * Controleert de data op aantal spelers, dubbele namen en klasse-verdeling
 */
function validateBracketData() {
    const errors = [];
    if (bracketData.length !== 128) errors.push(`Verwacht 128 spelers, gevonden: ${bracketData.length}`);

    const seen = new Set();
    const classCount = { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0 };
    bracketData.forEach(p => {
        if (seen.has(p.name)) errors.push(`Dubbele naam: ${p.name}`);
        seen.add(p.name);
        if (classCount.hasOwnProperty(p.class)) classCount[p.class]++;
        else errors.push(`Onbekende klasse "${p.class}" bij ${p.name}`);
    });

    const notOfficial = bracketData.filter(p => !p.inScorito).map(p => p.name);
    console.log('Klasse-verdeling:', classCount);
    if (notOfficial.length) console.info(`Niet (of nog niet) in het Scorito-veld (${notOfficial.length}):`, notOfficial);
    if (errors.length) console.error('Datacontrole mislukt:', errors);
    return { valid: errors.length === 0, errors, classCount, notOfficial };
}

validateBracketData();
