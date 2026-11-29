/**
 * WK Darts 2027 - Kansmodel & Scorito-regels
 *
 * Dit bestand wordt gedeeld door index.html (bracket) en stats.html (simulatie).
 * Alle aannames staan hier op één plek, zodat je ze makkelijk kunt bijstellen.
 *
 * Hoe het model werkt:
 *  1. Elke speler krijgt een rating. Er zijn twee modellen (te kiezen in de site):
 *     - 'elo' (standaard): Elo-rating uit elo.js. Het Elo-verschil wordt gelezen als
 *       winkans in een wedstrijd over best of 11 legs (het gebruikelijke vloerformat)
 *       en daaruit wordt de kans per leg teruggerekend.
 *     - 'oom': rating afgeleid van de PDC Order of Merit (veld `seed` in data.js).
 *     Spelers zonder Elo of ranking krijgen een rating op basis van hun Scorito-klasse.
 *     Een `rating`-veld op een speler in data.js gaat altijd voor (in de Elo-schaal).
 *  2. Het ratingverschil wordt omgezet in een kans per leg.
 *  3. Een set is "first to 3 legs"; een wedstrijd is "first to N sets", waarbij
 *     N per ronde verschilt (Bo5 in ronde 1-2 tot Bo13 in de finale).
 *     Daardoor zijn verrassingen in de eerste week realistisch vaker dan in de finale.
 */

const DartsModel = (() => {
    // --------------------------------------------------------
    // Toernooiformat (PDC WK, 128 spelers)
    // --------------------------------------------------------
    const ROUND_FORMATS = [
        { setsToWin: 3, bestOf: 5 },   // Ronde 1
        { setsToWin: 3, bestOf: 5 },   // Ronde 2
        { setsToWin: 4, bestOf: 7 },   // Ronde 3
        { setsToWin: 4, bestOf: 7 },   // Ronde 4
        { setsToWin: 5, bestOf: 9 },   // Kwartfinale
        { setsToWin: 6, bestOf: 11 },  // Halve finale
        { setsToWin: 7, bestOf: 13 }   // Finale
    ];
    const LEGS_TO_WIN_SET = 3;

    // --------------------------------------------------------
    // Ratingmodel (afgestemd zodat bijv. #1 vs #95 in ronde 1 ≈ 91%
    // en #32 vs #60 in ronde 1 ≈ 58%)
    // --------------------------------------------------------
    const RATING = {
        // Order of Merit-model
        TOP: 1800,          // rating van de nummer 1 van de Order of Merit
        SLOPE: 60,          // hoeveel rating je per log-stap in de ranking verliest
        LEG_SCALE: 1000,    // hoe zwaar een ratingverschil per leg doorweegt
        UNRANKED_BY_CLASS: { A: 1700, B: 1650, C: 1600, D: 1560, E: 1520, F: 1470 },

        // Elo-model
        ELO_REFERENCE_LEGS: 6,   // Elo-kans geldt voor een wedstrijd "first to 6 legs" (Bo11)
        ELO_MISSING_BY_CLASS: { A: 1850, B: 1780, C: 1720, D: 1680, E: 1560, F: 1500 }
    };

    const MODES = ['elo', 'oom'];
    const MODE_STORAGE_KEY = 'wkdarts2027_model';
    let mode = 'elo';
    try {
        const stored = JSON.parse(localStorage.getItem(MODE_STORAGE_KEY));
        if (MODES.includes(stored)) mode = stored;
    } catch (e) { /* standaard houden */ }
    if (typeof ELO_RATINGS === 'undefined') mode = 'oom';

    // --------------------------------------------------------
    // Scorito WK Darts: punten per gewonnen wedstrijd, per ronde en klasse.
    // Gecontroleerd met de officiële spelregels in de Scorito Dartsmanager (29 nov 2026).
    // Een speler scoort ook als zijn tegenstander opgeeft, niet komt opdagen of wordt
    // gediskwalificeerd. Zonder gekozen aanvoerder speel je die ronde zonder factor.
    // --------------------------------------------------------
    const SCORITO = {
        TEAM: { A: 3, B: 3, C: 3, D: 3, E: 4, F: 4 },
        CLASSES: ['A', 'B', 'C', 'D', 'E', 'F'],
        POINTS: [
            { A: 10,  B: 15,  C: 25,  D: 35,  E: 50,  F: 75  },  // Ronde 1
            { A: 15,  B: 25,  C: 35,  D: 50,  E: 75,  F: 100 },  // Ronde 2
            { A: 25,  B: 35,  C: 50,  D: 75,  E: 100, F: 150 },  // Ronde 3
            { A: 35,  B: 50,  C: 100, D: 125, E: 150, F: 180 },  // Ronde 4
            { A: 50,  B: 100, C: 150, D: 180, E: 180, F: 180 },  // Kwartfinale
            { A: 100, B: 150, C: 180, D: 180, E: 180, F: 180 },  // Halve finale
            { A: 125, B: 180, C: 180, D: 180, E: 180, F: 180 }   // Finale
        ],
        // Aanvoerder: x3 in ronde 1-4, x4 vanaf de kwartfinale
        captainMultiplier: (roundIndex) => (roundIndex >= 4 ? 4 : 3)
    };

    // --------------------------------------------------------
    // Hulpfuncties
    // --------------------------------------------------------
    function binom(n, k) {
        let r = 1;
        for (let i = 1; i <= k; i++) r = r * (n - k + i) / i;
        return r;
    }

    /** Kans om als eerste n "punten" te halen als je elk punt met kans p wint */
    function firstTo(p, n) {
        let s = 0;
        for (let k = 0; k < n; k++) {
            s += binom(n - 1 + k, k) * Math.pow(p, n) * Math.pow(1 - p, k);
        }
        return s;
    }

    function isPlaceholder(p) {
        return !p || !p.name || /qualifier|tbd|n\.n\.b/i.test(p.name);
    }

    // --------------------------------------------------------
    // Elo opzoeken met genormaliseerde namen
    // --------------------------------------------------------
    function normalizeName(name) {
        return String(name || '')
            .replace(/ł/g, 'l').replace(/Ł/g, 'L').replace(/ø/g, 'o').replace(/ß/g, 'ss')
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .replace(/[^a-z]/g, '');
    }

    /** Tweede sleutel zodat "Gruellich" en "Grüllich" (→ "Grullich") elkaar vinden */
    function looseName(name) {
        return normalizeName(name).replace(/ue/g, 'u').replace(/oe/g, 'o').replace(/ae/g, 'a');
    }

    let eloIndex = null;
    function buildEloIndex() {
        eloIndex = new Map();
        if (typeof ELO_RATINGS === 'undefined') return;
        Object.entries(ELO_RATINGS).forEach(([name, elo]) => {
            eloIndex.set(normalizeName(name), elo);
            if (!eloIndex.has(looseName(name))) eloIndex.set(looseName(name), elo);
        });
    }

    /** Elo van een speler, of null als hij niet in de lijst staat */
    function getElo(p) {
        if (!p) return null;
        if (!eloIndex) buildEloIndex();
        const aliases = typeof ELO_ALIASES !== 'undefined' ? ELO_ALIASES : {};
        const name = aliases[p.name] || p.name;
        return eloIndex.get(normalizeName(name)) ?? eloIndex.get(looseName(name)) ?? null;
    }

    function playerRating(p, forMode = mode) {
        if (!p) return 0;
        if (typeof p.rating === 'number') return p.rating;
        if (forMode === 'elo') {
            const elo = getElo(p);
            return elo !== null ? elo : (RATING.ELO_MISSING_BY_CLASS[p.class] || RATING.ELO_MISSING_BY_CLASS.F);
        }
        const rank = parseInt(p.seed, 10);
        if (rank > 0) return RATING.TOP - RATING.SLOPE * Math.log(rank);
        return RATING.UNRANKED_BY_CLASS[p.class] || RATING.UNRANKED_BY_CLASS.F;
    }

    /** Uit een Elo-verschil de kans per leg terugrekenen (via een Bo11-legs-wedstrijd) */
    const legCache = new Map();
    function legProbabilityFromElo(diff) {
        const key = Math.round(diff * 10);
        if (legCache.has(key)) return legCache.get(key);
        const pm = 1 / (1 + Math.pow(10, -diff / 400));
        const fav = Math.max(pm, 1 - pm);
        let lo = 0.5, hi = 1;
        for (let i = 0; i < 40; i++) {
            const mid = (lo + hi) / 2;
            if (firstTo(mid, RATING.ELO_REFERENCE_LEGS) < fav) lo = mid; else hi = mid;
        }
        const p = (lo + hi) / 2;
        const result = pm >= 0.5 ? p : 1 - p;
        legCache.set(key, result);
        return result;
    }

    function legProbability(p1, p2) {
        const diff = playerRating(p1) - playerRating(p2);
        if (mode === 'elo') return legProbabilityFromElo(diff);
        return 1 / (1 + Math.pow(10, -diff / RATING.LEG_SCALE));
    }

    function getMode() { return mode; }
    function setMode(newMode) {
        if (!MODES.includes(newMode)) return;
        mode = newMode;
        try { localStorage.setItem(MODE_STORAGE_KEY, JSON.stringify(newMode)); } catch (e) { /* negeren */ }
    }

    function setProbability(p1, p2) {
        return firstTo(legProbability(p1, p2), LEGS_TO_WIN_SET);
    }

    /**
     * Kans dat p1 de wedstrijd van p2 wint in een bepaalde ronde
     * @param {Object} p1
     * @param {Object} p2
     * @param {number} roundIndex 0-6
     */
    function winProbability(p1, p2, roundIndex) {
        if (!p1 && !p2) return 0.5;
        if (!p1) return 0;
        if (!p2) return 1;
        const q1 = isPlaceholder(p1), q2 = isPlaceholder(p2);
        if (q1 && !q2) return 0.3;
        if (q2 && !q1) return 0.7;
        const fmt = ROUND_FORMATS[roundIndex] || ROUND_FORMATS[0];
        return firstTo(setProbability(p1, p2), fmt.setsToWin);
    }

    /**
     * Exacte toernooikansen (geen steekproef, maar volledig doorgerekend).
     * Geeft per speler de kans om ronde r te winnen terug.
     * @param {Array} players - 128 spelers in lotingvolgorde
     * @returns {number[][]} reach[r][i] = kans dat speler i ronde r (0-based) wint
     */
    function exactProbabilities(players) {
        const N = players.length;
        const rounds = Math.round(Math.log2(N));
        const alive = new Array(N).fill(1);
        const winRound = [];

        for (let r = 0; r < rounds; r++) {
            const K = Math.pow(2, r);
            const next = new Array(N).fill(0);
            for (let i = 0; i < N; i++) {
                if (alive[i] === 0) continue;
                const oppStart = (Math.floor(i / K) ^ 1) * K;
                let sum = 0;
                for (let j = 0; j < K; j++) {
                    const opp = oppStart + j;
                    if (alive[opp] === 0) continue;
                    sum += alive[opp] * winProbability(players[i], players[opp], r);
                }
                next[i] = alive[i] * sum;
            }
            winRound.push(next.slice());
            for (let i = 0; i < N; i++) alive[i] = next[i];
        }
        return winRound;
    }

    /** Scorito-punten voor een gewonnen wedstrijd */
    function scoritoPoints(player, roundIndex) {
        const row = SCORITO.POINTS[roundIndex];
        return (row && player && row[player.class]) || 0;
    }

    /**
     * Verwachte Scorito-punten van een speler volgens het model
     * (onafhankelijk van jouw bracket)
     */
    function expectedScoritoPoints(player, winRoundProbs) {
        let ev = 0;
        for (let r = 0; r < winRoundProbs.length; r++) {
            ev += winRoundProbs[r] * scoritoPoints(player, r);
        }
        return ev;
    }

    return {
        ROUND_FORMATS,
        RATING,
        SCORITO,
        playerRating,
        getElo,
        getMode,
        setMode,
        legProbability,
        winProbability,
        exactProbabilities,
        scoritoPoints,
        expectedScoritoPoints,
        isPlaceholder
    };
})();
