/**
 * PDC World Darts Championship 2026 - Bracket Data
 * 
 * @typedef {Object} Player
 * @property {string} name - Full name of the player
 * @property {number|null} seed - Player's ranking/seed (1-96), or null for unseeded
 * @property {string} class - Scorito fantasy class (A-F)
 * @property {string} flag - Country flag emoji
 * @property {string} nickname - Player's nickname/alias
 */

/**
 * Bracket data containing all 128 players in draw order.
 * Order MUST match the exact draw (Match 1 Top, Match 1 Bottom, Match 2 Top, Match 2 Bottom, etc.)
 * 
 * Scorito Class Distribution Requirements:
 * - Class A: 3 players (Top tier)
 * - Class B: 3 players
 * - Class C: 3 players
 * - Class D: 3 players
 * - Class E: 4 players
 * - Class F: 4 players (Lower tier)
 * 
 * @type {Player[]}
 */
const bracketData = [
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
    { name: "Alan Souter", seed: 47, class: "E", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", nickname: "Soots" }, { name: "Teemu Harju", seed: null, class: "F", flag: "🇫🇮", nickname: "" },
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
    { name: "Scott Williams", seed: 37, class: "E", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "Shaggy" }, { name: "Paulo Nebrida", seed: null, class: "F", flag: "🇵🇭", nickname: "" },
    { name: "Danny Noppert", seed: 6, class: "B", flag: "🇳🇱", nickname: "The Freeze" }, { name: "Jurjen van der Velde", seed: null, class: "F", flag: "🇳🇱", nickname: "" },
    { name: "Nick Kenny", seed: null, class: "E", flag: "🏴󠁧󠁢󠁷󠁬󠁳󠁿", nickname: "" }, { name: "Justin Hood", seed: null, class: "E", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "" },
    { name: "Ritchie Edhouse", seed: 27, class: "D", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "Madhouse" }, { name: "Jonny Tata", seed: null, class: "F", flag: "🇳🇿", nickname: "" },
    { name: "Ryan Meikle", seed: 66, class: "E", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "The Barber" }, { name: "Jesus Salate", seed: null, class: "F", flag: "🇪🇸", nickname: "" },
    { name: "Josh Rock", seed: 11, class: "A", flag: "🇬🇧", nickname: "Rocky" }, { name: "Gemma Hayter", seed: null, class: "F", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "" },
    { name: "Niko Springer", seed: null, class: "E", flag: "🇩🇪", nickname: "" }, { name: "Joe Comito", seed: null, class: "F", flag: "🇦🇺", nickname: "" },
    { name: "Daryl Gurney", seed: 22, class: "D", flag: "🇬🇧", nickname: "Superchin" }, { name: "Beau Greaves", seed: null, class: "E", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "Beau 'n' Arrow" },
    { name: "Callan Rydz", seed: 41, class: "E", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", nickname: "The Riot" }, { name: "Patrik Kovacs", seed: null, class: "F", flag: "🇭🇺", nickname: "" }
];

/**
 * Validates the bracket data integrity
 * @returns {Object} Validation result with status and any error messages
 */
function validateBracketData() {
    const errors = [];

    // Check total player count
    if (bracketData.length !== 128) {
        errors.push(`Expected 128 players, found ${bracketData.length}`);
    }

    // Count class distribution
    const classCount = { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0 };
    bracketData.forEach(player => {
        if (classCount.hasOwnProperty(player.class)) {
            classCount[player.class]++;
        } else {
            errors.push(`Invalid class "${player.class}" for player ${player.name}`);
        }
    });

    // Log class distribution for reference
    console.log('Bracket Data Validation - Class Distribution:', classCount);

    if (errors.length > 0) {
        console.error('Bracket Data Validation Failed:', errors);
        return { valid: false, errors };
    }

    return { valid: true, classCount };
}

// Run validation on load (development check)
validateBracketData();
