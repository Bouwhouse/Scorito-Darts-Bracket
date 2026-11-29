// ============================================================
// WK DARTS 2027 - BRACKET & SCORITO-PLANNER
// Vereist: data.js (bracketData, DATA_META) en model.js (DartsModel)
// ============================================================

// ============================================================
// CONFIGURATIE
// ============================================================

const STORAGE_PREFIX = `wkdarts2027_${(typeof DATA_META !== 'undefined' && DATA_META.version) || 'v1'}`;

const CONFIG = {
    STORAGE_KEYS: {
        WINNERS: `${STORAGE_PREFIX}_winners`,
        CAPTAINS: `${STORAGE_PREFIX}_captains`,
        QUARTER: 'wkdarts2027_quarter',
        THEME: 'wkdarts2027_theme',
        LANGUAGE: 'wkdarts2027_language',
        NICKNAMES: 'wkdarts2027_nicknames',
        SUPPORT: 'wkdarts2027_support_prompt'
    },

    // Pop-up met verzoek om feedback of een Tikkie
    SUPPORT_PROMPT: {
        MIN_VISITS: 3,              // ...of bij een volledig ingevulde bracket
        DELAY_MS: 20000,            // wachttijd na het laden bij het 3e bezoek
        SNOOZE_HOURS: 12            // "Later" => pas na zoveel uur weer
    },

    // Pas deze links aan als je een nieuw Tikkie-verzoek aanmaakt
    LINKS: {
        FEEDBACK: 'https://x.com/erikbouwhuis',
        TIKKIE: 'https://tikkie.me/pay/q4m3uvgrrh0gj4i8hjet'
    },

    ROUNDS: {
        COUNT: 7,
        MATCH_COUNTS: [64, 32, 16, 8, 4, 2, 1],
        ABBREV: ['R1', 'R2', 'R3', 'R4', 'KF', 'HF', 'F']
    },

    QUARTER_CONFIGS: {
        Q1: [
            { roundIndex: 0, start: 0, count: 16 },
            { roundIndex: 1, start: 0, count: 8 },
            { roundIndex: 2, start: 0, count: 4 },
            { roundIndex: 3, start: 0, count: 2 },
            { roundIndex: 4, start: 0, count: 1 }
        ],
        Q2: [
            { roundIndex: 0, start: 16, count: 16 },
            { roundIndex: 1, start: 8, count: 8 },
            { roundIndex: 2, start: 4, count: 4 },
            { roundIndex: 3, start: 2, count: 2 },
            { roundIndex: 4, start: 1, count: 1 }
        ],
        Q3: [
            { roundIndex: 0, start: 32, count: 16 },
            { roundIndex: 1, start: 16, count: 8 },
            { roundIndex: 2, start: 8, count: 4 },
            { roundIndex: 3, start: 4, count: 2 },
            { roundIndex: 4, start: 2, count: 1 }
        ],
        Q4: [
            { roundIndex: 0, start: 48, count: 16 },
            { roundIndex: 1, start: 24, count: 8 },
            { roundIndex: 2, start: 12, count: 4 },
            { roundIndex: 3, start: 6, count: 2 },
            { roundIndex: 4, start: 3, count: 1 }
        ],
        Finals: [
            { roundIndex: 5, start: 0, count: 2 },
            { roundIndex: 6, start: 0, count: 1 }
        ]
    },

    // Onder deze winkans telt een gekozen winnaar als "stunt"
    UPSET_THRESHOLD: 0.4
};

const TOTAL_MATCHES = CONFIG.ROUNDS.MATCH_COUNTS.reduce((a, b) => a + b, 0);

// ============================================================
// ICONEN (lucide, 16px, lijndikte 1.5)
// ============================================================

const svgIcon = (paths) => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

const ICON = {
    crown: svgIcon('<path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/>'),
    check: svgIcon('<path d="M20 6 9 17l-5-5"/>'),
    info: svgIcon('<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>'),
    sun: svgIcon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>'),
    moon: svgIcon('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>')
};

// ============================================================
// VERTALINGEN
// ============================================================

const TRANSLATIONS = {
    nl: {
        subtitle: 'Bracket & Scorito-planner',
        nicknames: 'Bijnamen',
        reset: 'Reset',
        export: 'Exporteer',
        share: 'Delen',
        advice: 'Advies',
        stats: 'Simulatie',
        feedback: 'Feedback',
        tikkie: 'Tikkie',
        progress_title: 'Voortgang bracket',
        progress_text: '{count} wedstrijden',
        autofill_btn: 'Slim invullen',
        q1: 'Kwart 1', q2: 'Kwart 2', q3: 'Kwart 3', q4: 'Kwart 4', finals: 'Finales',

        round_0: '1e ronde', round_1: '2e ronde', round_2: '3e ronde', round_3: '4e ronde',
        round_4: 'Kwartfinale', round_5: 'Halve finale', round_6: 'Finale',
        best_of_sets: 'Bo{n} sets',

        dark: 'Donker', light: 'Licht',
        cancel: 'Annuleren', confirm: 'Bevestigen', close: 'Sluiten', awesome: 'Klaar',
        tbd: 'Nog onbekend',
        captain: 'Aanvoerder',
        active_captain_title: 'Je aanvoerder voor deze ronde',
        upset: 'Stunt',
        upset_title: 'Je kiest hier tegen het model in',
        win_prob: 'Winkans',
        oom_rank: 'PDC Order of Merit',
        unranked: 'Geen ranking',
        class_label: 'Klasse {cls}',
        rating: 'Modelrating',
        model_elo: 'Elo',
        model_oom: 'Ranking',
        elo_missing: 'geen Elo, geschat op klasse',

        placeholder_banner: '<strong>Testdata:</strong> de loting voor het WK 2027 is op {date}. Tot die tijd zie je de loting van het WK 2026, maar met de officiële Scorito-klassen van 2027 voor wie al bekend is.',

        reset_title: 'Bracket resetten',
        reset_confirm: 'Weet je zeker dat je je hele bracket en je aanvoerders wilt wissen? Dit kan niet ongedaan worden gemaakt.',

        no_predictions: 'Nog geen voorspellingen',
        no_predictions_text: '<p>Je hebt nog geen winnaars gekozen. Kies er een paar om een deelbare link te maken.</p>',
        share_title: 'Bracket delen',
        share_desc: 'Deel je voorspellingen (inclusief aanvoerders) met deze link:',
        share_disclaimer: 'Iedereen met deze link ziet jouw voorspellingen.',
        copy_link: 'Kopieer link',
        link_copied: 'Link gekopieerd',
        link_copied_desc: '<p>De link staat op je klembord. Stuur hem naar je poulegenoten.</p>',
        shared_loaded: 'Gedeelde bracket geladen',
        shared_loaded_desc: '<p>Je bekijkt nu een gedeelde bracket. Je eigen eerdere voorspellingen zijn hiermee overschreven.</p>',

        bracket_complete: 'Bracket is al compleet',
        bracket_complete_desc: '<p>Alle wedstrijden zijn al ingevuld. Wil je een nieuwe uitkomst simuleren? Klik dan eerst op Reset.</p>',
        autofill_title: 'Slim invullen',
        autofill_confirm: 'Wil je de <strong>{count}</strong> lege wedstrijden laten invullen op basis van winkansen? Het model gooit per wedstrijd een dobbelsteen, dus er zitten ook stunts tussen.',
        simulation_complete: 'Bracket ingevuld',
        simulation_complete_desc: `
            <p><strong>{count}</strong> wedstrijden ingevuld, waarvan <strong>{upsets}</strong> stunts.</p>
            <div class="info-box">
                <strong>Zo rekent het model:</strong><br>
                • Elke speler heeft een Elo-rating (of, als je dat model kiest, een rating op basis van de PDC Order of Merit).<br>
                • Het Elo-verschil wordt gelezen als winkans over best of 11 legs; daaruit volgt de kans per leg. Een set is first to 3 legs.<br>
                • De wedstrijdlengte groeit per ronde: Bo5 sets in ronde 1 en 2, Bo7 in ronde 3 en 4, Bo9 in de kwartfinale, Bo11 in de halve finale en Bo13 in de finale. Daarom vallen er vooral in de eerste week verrassingen.
            </div>
            <p>Nog een keer? Klik op Reset en vul opnieuw in voor een compleet ander toernooi.</p>
        `,

        advice_title: 'Scorito-advies en aanvoerders',
        team_title: 'Aanbevolen team (20 spelers)',
        team_desc: 'Per klasse de spelers die in <strong>jouw bracket</strong> de meeste Scorito-punten pakken. Bij gelijke stand beslist de modelverwachting. Een vinkje betekent: zit in het aanbevolen team.',
        bracket_points: 'pt bracket',
        model_points: 'pt model',
        wins_singular: '1 zege',
        wins_plural: '{count} zeges',
        no_wins: 'Nog geen voorspelde zeges in deze klasse',
        team_total: 'Teampunten in jouw bracket',
        team_total_sub: 'Zonder aanvoerders, als je bracket klopt',
        team_ev: 'Teampunten volgens het model',
        team_ev_sub: 'Verwachting volgens het kansmodel',
        max_captain_points: 'Maximale aanvoerderspunten',
        max_captain_sub: 'Als je bracket 100% klopt',
        expected_captain_points: 'Verwachte aanvoerderspunten',
        expected_captain_sub: 'Gewogen met de kans dat je pad klopt',
        captain_title: 'Aanvoerdersplanner',
        captain_desc: 'Je aanvoerder telt x3 in ronde 1 t/m 4 en x4 vanaf de kwartfinale. Lage klassen leveren veel meer punten per zege op, maar hebben ook meer kans om te verliezen. De planner kiest per ronde de speler met de hoogste verwachte opbrengst uit je aanbevolen team.<br><br><strong>Wisselen mag tot het laatste moment.</strong> Zolang de wedstrijd van je aanvoerder nog niet begonnen is, kun je hem vervangen door elke speler uit je team die later in de ronde speelt. Pas als zijn wedstrijd start, ligt hij vast voor de hele ronde.<br><strong>Tip:</strong> twijfel je tussen twee spelers met ongeveer dezelfde verwachte waarde? Kies dan de speler die later speelt. Zo kun je nog wisselen bij een blessure, afmelding of slechte vorm. En je ziet de aanvoerders van je poulegenoten al zodra die vastliggen, terwijl jij nog kunt kiezen.',
        auto_optimize: 'Optimaliseer aanvoerders',
        tbd_captain: 'Voorspel eerst deze ronde om een aanvoerder te kiezen',
        opponent: 'Tegenstander',
        survival: 'Kans dat je pad klopt',
        win_reward: 'Opbrengst bij winst',
        expected_value: 'Verwachte waarde',
        in_team: 'in team',
        optimal: 'beste',
        points_disclaimer: 'Puntentabel, aanvoerdersfactor en klassen komen uit de officiële Scorito Dartsmanager (opgehaald 29 november 2026). Let op: je aanvoerder moet in je eigen team zitten. Wisselen kan tot zijn wedstrijd begint, naar een teamgenoot die nog moet spelen.',

        analysis_tbd_label: 'Nog onbekend',
        analysis_tbd_text: 'Voorspel deze ronde om de analyse te zien',
        analysis_not_in_team_label: 'Niet in je team',
        analysis_not_in_team_text: '{name} zit niet in het aanbevolen team. In Scorito moet je aanvoerder in je eigen ploeg zitten.',
        analysis_risky_label: 'Hoog risico',
        analysis_risky_text: 'Volgens het model is er maar {prob}% kans dat {name} tot en met deze ronde blijft winnen. Veel punten als het lukt, maar je gokt groot.',
        analysis_optimal_label: 'Beste keuze',
        analysis_optimal_text: 'Hoogste verwachte opbrengst: {name} ({cls}) levert {pts} pt × {mult} op, met {prob}% kans dat je pad klopt.',
        analysis_safe_label: 'Veilig, lage opbrengst',
        analysis_safe_text: 'Grote kans op winst, maar een {cls}-speler levert in deze ronde weinig punten op. Een E- of F-speler met een gunstige loting levert vaak meer op.',
        analysis_balanced_label: 'Balans',
        analysis_balanced_text: 'Degelijke keuze: {name} combineert een redelijke opbrengst met een realistische winkans ({prob}%).',

        support_title: 'Heb je iets aan deze bracket?',
        support_text: `
            <p>Ik bouw en onderhoud deze site in mijn vrije tijd. Mis je iets, zie je een fout of heb je een idee? Laat het me weten op X.</p>
            <p>Wil je bijdragen aan de ontwikkelkosten, dan kan dat met een kleine donatie via Tikkie. Elk bedrag helpt, en alles blijft gewoon gratis te gebruiken.</p>`,
        support_later: 'Later',
        support_feedback: 'Feedback op X',
        support_donate: 'Doneer via Tikkie',
        export_title: 'WK Darts 2027 - Voorspellingen',
        export_no_predictions: 'Nog geen voorspellingen gedaan.',
        export_def: '{stage}: {winner} wint van {loser}',
        export_team: 'Aanbevolen Scorito-team',
        export_captains: 'Aanvoerders per ronde'
    },
    en: {
        subtitle: 'Bracket & Scorito planner',
        nicknames: 'Nicknames',
        reset: 'Reset',
        export: 'Export',
        share: 'Share',
        advice: 'Advice',
        stats: 'Simulation',
        feedback: 'Feedback',
        tikkie: 'Tikkie',
        progress_title: 'Bracket progress',
        progress_text: '{count} matches',
        autofill_btn: 'Smart fill',
        q1: 'Quarter 1', q2: 'Quarter 2', q3: 'Quarter 3', q4: 'Quarter 4', finals: 'Finals',

        round_0: 'Round 1', round_1: 'Round 2', round_2: 'Round 3', round_3: 'Round 4',
        round_4: 'Quarter-final', round_5: 'Semi-final', round_6: 'Final',
        best_of_sets: 'Bo{n} sets',

        dark: 'Dark', light: 'Light',
        cancel: 'Cancel', confirm: 'Confirm', close: 'Close', awesome: 'Done',
        tbd: 'TBD',
        captain: 'Captain',
        active_captain_title: 'Your captain for this round',
        upset: 'Upset',
        upset_title: 'You are picking against the model here',
        win_prob: 'Win probability',
        oom_rank: 'PDC Order of Merit',
        unranked: 'Unranked',
        class_label: 'Class {cls}',
        rating: 'Model rating',
        model_elo: 'Elo',
        model_oom: 'Ranking',
        elo_missing: 'no Elo, estimated from class',

        placeholder_banner: '<strong>Test data:</strong> the 2027 draw is on {date}. Until then you see the 2026 draw, but with the official 2027 Scorito classes for players already confirmed.',

        reset_title: 'Reset bracket',
        reset_confirm: 'Are you sure you want to clear your whole bracket and captains? This cannot be undone.',

        no_predictions: 'No predictions yet',
        no_predictions_text: '<p>You have not picked any winners yet. Pick a few to create a shareable link.</p>',
        share_title: 'Share your bracket',
        share_desc: 'Share your predictions (including captains) with this link:',
        share_disclaimer: 'Anyone with this link can see your predictions.',
        copy_link: 'Copy link',
        link_copied: 'Link copied',
        link_copied_desc: '<p>The link is on your clipboard. Send it to your pool.</p>',
        shared_loaded: 'Shared bracket loaded',
        shared_loaded_desc: '<p>You are now viewing a shared bracket. It replaced your own earlier predictions.</p>',

        bracket_complete: 'Bracket already complete',
        bracket_complete_desc: '<p>All matches are filled in. Want a new simulated outcome? Click Reset first.</p>',
        autofill_title: 'Smart fill',
        autofill_confirm: 'Fill the <strong>{count}</strong> empty matches based on win probabilities? The model rolls the dice for every match, so expect some upsets.',
        simulation_complete: 'Bracket filled',
        simulation_complete_desc: `
            <p><strong>{count}</strong> matches filled in, including <strong>{upsets}</strong> upsets.</p>
            <div class="info-box">
                <strong>How the model works:</strong><br>
                • Each player has an Elo rating (or, if you pick that model, a rating based on the PDC Order of Merit).<br>
                • The Elo gap is read as a win probability over best of 11 legs; that gives the per-leg probability. A set is first to 3 legs.<br>
                • Match length grows each round: best of 5 sets in rounds 1 and 2, best of 7 in rounds 3 and 4, best of 9 in the quarter-finals, 11 in the semis and 13 in the final. That is why most upsets happen in the first week.
            </div>
            <p>Again? Click Reset and fill again for a completely different tournament.</p>
        `,

        advice_title: 'Scorito advice and captains',
        team_title: 'Recommended team (20 players)',
        team_desc: 'Per class, the players who score the most Scorito points in <strong>your bracket</strong>. Ties are broken by the model expectation. A check mark means: in the recommended team.',
        bracket_points: 'pts bracket',
        model_points: 'pts model',
        wins_singular: '1 win',
        wins_plural: '{count} wins',
        no_wins: 'No predicted wins in this class yet',
        team_total: 'Team points in your bracket',
        team_total_sub: 'Without captains, if your bracket is right',
        team_ev: 'Team points by the model',
        team_ev_sub: 'Expectation according to the model',
        max_captain_points: 'Maximum captain points',
        max_captain_sub: 'If your bracket is 100% correct',
        expected_captain_points: 'Expected captain points',
        expected_captain_sub: 'Weighted by the chance your path is right',
        captain_title: 'Captain planner',
        captain_desc: 'Your captain counts x3 in rounds 1 to 4 and x4 from the quarter-finals. Lower classes earn far more points per win, but are also more likely to lose. The planner picks the highest expected value from your recommended team each round.<br><br><strong>You can switch until the last moment.</strong> As long as your captain\'s match has not started, you can replace him with any team player who plays later in the round. Only when his match starts is he locked for the whole round.<br><strong>Tip:</strong> torn between two players with about the same expected value? Pick the one who plays later. You can still switch after an injury, withdrawal or poor form. And you already see your rivals\' captains once they are locked, while you can still choose.',
        auto_optimize: 'Optimize captains',
        tbd_captain: 'Predict this round first to choose a captain',
        opponent: 'Opponent',
        survival: 'Chance your path is right',
        win_reward: 'Reward if he wins',
        expected_value: 'Expected value',
        in_team: 'in team',
        optimal: 'best',
        points_disclaimer: 'Points table, captain factor and classes come from the official Scorito Dartsmanager (fetched 29 November 2026). Note: your captain must be in your own team. You can switch until his match starts, to a team player who has not played yet.',

        analysis_tbd_label: 'TBD',
        analysis_tbd_text: 'Predict this round to see the analysis',
        analysis_not_in_team_label: 'Not in your team',
        analysis_not_in_team_text: '{name} is not in the recommended team. In Scorito your captain must be in your own team.',
        analysis_risky_label: 'High risk',
        analysis_risky_text: 'The model gives {name} only a {prob}% chance of winning all the way to this round. Big points if it works, but a big gamble.',
        analysis_optimal_label: 'Best pick',
        analysis_optimal_text: 'Highest expected value: {name} ({cls}) earns {pts} pts × {mult}, with a {prob}% chance your path is right.',
        analysis_safe_label: 'Safe, low yield',
        analysis_safe_text: 'Very likely to win, but a class {cls} player earns few points in this round. An E or F player with a kind draw often earns more.',
        analysis_balanced_label: 'Balanced',
        analysis_balanced_text: 'Solid pick: {name} combines a fair reward with a realistic win chance ({prob}%).',

        support_title: 'Is this bracket useful to you?',
        support_text: `
            <p>I build and maintain this site in my spare time. Missing something, found a bug or have an idea? Let me know on X.</p>
            <p>If you want to chip in for the development costs, you can send a small donation via Tikkie. Any amount helps, and everything stays free to use.</p>`,
        support_later: 'Later',
        support_feedback: 'Feedback on X',
        support_donate: 'Donate via Tikkie',
        export_title: 'World Darts Championship 2027 - Predictions',
        export_no_predictions: 'No predictions made yet.',
        export_def: '{stage}: {winner} beats {loser}',
        export_team: 'Recommended Scorito team',
        export_captains: 'Captains per round'
    }
};

function t(key, replacements = {}) {
    const lang = State.currentLanguage || 'nl';
    let text = (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) ?? TRANSLATIONS.en[key] ?? key;
    Object.keys(replacements).forEach(k => {
        text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), replacements[k]);
    });
    return text;
}

function roundName(r) {
    return t(`round_${r}`);
}

// ============================================================
// STATE
// ============================================================

const State = {
    winners: {},        // { 'ronde-wedstrijd': speler }
    captains: {},       // { ronde: spelersnaam }
    currentQuarter: 'Q1',
    currentLanguage: 'nl',
    isDarkMode: false,
    showNicknames: false
};

const playerByName = new Map(bracketData.map(p => [p.name, p]));
const playerIndex = new Map(bracketData.map((p, i) => [p.name, i]));

function loadFromStorage(key, fallback) {
    try {
        const v = localStorage.getItem(key);
        return v ? JSON.parse(v) : fallback;
    } catch (e) {
        return fallback;
    }
}

function saveToStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.error(`Opslaan van ${key} mislukt`, e);
    }
}

/** Winnaars worden als naam opgeslagen en bij het laden weer aan de actuele spelersdata gekoppeld */
function saveWinners() {
    const compact = {};
    Object.entries(State.winners).forEach(([k, p]) => { if (p) compact[k] = p.name; });
    saveToStorage(CONFIG.STORAGE_KEYS.WINNERS, compact);
}

function loadWinners() {
    const raw = loadFromStorage(CONFIG.STORAGE_KEYS.WINNERS, {});
    const winners = {};
    Object.entries(raw).forEach(([k, v]) => {
        const name = typeof v === 'string' ? v : v && v.name;
        if (playerByName.has(name)) winners[k] = playerByName.get(name);
    });
    return winners;
}

function saveCaptains() {
    saveToStorage(CONFIG.STORAGE_KEYS.CAPTAINS, State.captains);
}

// ============================================================
// DELEN VIA URL
// ============================================================

function toBase64Url(s) {
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(s) {
    const b64 = s.replace(/-/g, '+').replace(/_/g, '/');
    return atob(b64 + '==='.slice((b64.length + 3) % 4));
}

function encodePredictions() {
    const w = Object.entries(State.winners)
        .filter(([, p]) => p)
        .map(([k, p]) => `${k}:${playerIndex.get(p.name)}`)
        .join('|');
    const c = Object.entries(State.captains)
        .filter(([, name]) => playerIndex.has(name))
        .map(([r, name]) => `${r}:${playerIndex.get(name)}`)
        .join('|');
    return toBase64Url(`v2~${w}~${c}`);
}

function decodePredictions(encoded) {
    try {
        const decoded = fromBase64Url(encoded);
        let winnersPart = decoded, captainsPart = '';
        if (decoded.startsWith('v2~')) {
            [, winnersPart, captainsPart] = decoded.split('~');
        }
        const winners = {};
        (winnersPart || '').split('|').forEach(item => {
            const [key, idx] = item.split(':');
            const p = bracketData[parseInt(idx, 10)];
            if (key && p) winners[key] = p;
        });
        const captains = {};
        (captainsPart || '').split('|').forEach(item => {
            const [r, idx] = item.split(':');
            const p = bracketData[parseInt(idx, 10)];
            if (r !== '' && p) captains[r] = p.name;
        });
        State.winners = winners;
        State.captains = captains;
        saveWinners();
        saveCaptains();
        return true;
    } catch (e) {
        console.error('Gedeelde bracket kon niet worden gelezen', e);
        return false;
    }
}

function loadFromURL() {
    const params = new URLSearchParams(window.location.search);
    const encoded = params.get('bracket');
    if (!encoded) return false;
    const ok = decodePredictions(encoded);
    const url = new URL(window.location.href);
    url.searchParams.delete('bracket');
    window.history.replaceState({}, '', url.toString());
    return ok;
}

// ============================================================
// MODALS
// ============================================================

function showModal({ title, content, buttons = [], modalClass = '', onOpen = null }) {
    return new Promise(resolve => {
        const container = document.getElementById('modal-container');
        const buttonsHTML = buttons.map(b => b.href
            ? `<a class="modal-btn modal-btn-${b.variant || 'secondary'}" href="${b.href}" target="_blank" rel="noopener noreferrer" data-value="${b.value ?? ''}">${b.icon || ''}${b.text}</a>`
            : `<button class="modal-btn modal-btn-${b.variant || 'secondary'}" data-value="${b.value ?? ''}">${b.icon || ''}${b.text}</button>`
        ).join('');

        container.innerHTML = `
            <div class="modal-overlay">
                <div class="modal ${modalClass}" role="dialog" aria-modal="true" aria-labelledby="modal-title">
                    <div class="modal-header"><h2 class="modal-title" id="modal-title">${title}</h2></div>
                    <div class="modal-content">${content}</div>
                    <div class="modal-actions">${buttonsHTML}</div>
                </div>
            </div>`;

        const overlay = container.querySelector('.modal-overlay');
        const close = (value) => {
            document.removeEventListener('keydown', onKey);
            container.innerHTML = '';
            resolve(value);
        };
        const onKey = (e) => { if (e.key === 'Escape') close(false); };
        document.addEventListener('keydown', onKey);

        container.querySelectorAll('.modal-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const v = btn.dataset.value;
                close(v === 'true' ? true : v === 'false' ? false : v);
            });
        });
        overlay.addEventListener('click', e => { if (e.target === overlay) close(false); });

        const firstBtn = container.querySelector('.modal-actions .modal-btn:last-child');
        if (firstBtn) firstBtn.focus();
        if (onOpen) onOpen();
    });
}

function showConfirm(title, message) {
    return showModal({
        title,
        content: `<p>${message}</p>`,
        buttons: [
            { text: t('cancel'), value: 'false', variant: 'secondary' },
            { text: t('confirm'), value: 'true', variant: 'danger' }
        ]
    });
}

function showInfo(title, content) {
    return showModal({ title, content, buttons: [{ text: t('close'), value: 'ok', variant: 'primary' }] });
}

// ============================================================
// BRACKETLOGICA
// ============================================================

function getQuarterOfPlayer(p) {
    const i = playerIndex.get(p.name);
    return i === undefined ? '?' : Math.floor(i / 32) + 1;
}

function getStageName(roundIndex, matchIndex) {
    if (roundIndex >= 5) return roundName(roundIndex);
    const perQuarter = CONFIG.ROUNDS.MATCH_COUNTS[roundIndex] / 4;
    const q = Math.floor(matchIndex / perQuarter) + 1;
    return `${roundName(roundIndex)} (Q${q})`;
}

function getMatchupPlayers(roundIndex, matchIndex) {
    if (roundIndex === 0) {
        return [bracketData[matchIndex * 2] || null, bracketData[matchIndex * 2 + 1] || null];
    }
    const prev = roundIndex - 1;
    return [
        State.winners[`${prev}-${matchIndex * 2}`] || null,
        State.winners[`${prev}-${matchIndex * 2 + 1}`] || null
    ];
}

/**
 * Verwijdert een speler uit alle latere rondes langs zijn pad.
 * Zo blijven keuzes in de andere helft van een wedstrijd gewoon staan.
 */
function removeFromLaterRounds(roundIndex, matchIndex, playerName) {
    let r = roundIndex + 1;
    let m = Math.floor(matchIndex / 2);
    while (r < CONFIG.ROUNDS.COUNT) {
        const key = `${r}-${m}`;
        if (State.winners[key] && State.winners[key].name === playerName) {
            delete State.winners[key];
        } else {
            break;
        }
        r++;
        m = Math.floor(m / 2);
    }
}

function handlePlayerClick(roundIndex, matchIndex, player) {
    if (!player) return;
    const key = `${roundIndex}-${matchIndex}`;
    const previous = State.winners[key];
    if (previous && previous.name === player.name) return;

    State.winners[key] = player;
    if (previous) removeFromLaterRounds(roundIndex, matchIndex, previous.name);
    saveWinners();
    updateProgress();
    renderBracket();
    scrollToNextMatchup(roundIndex, matchIndex);
    if (Object.values(State.winners).filter(Boolean).length === TOTAL_MATCHES) {
        setTimeout(() => maybeShowSupportPrompt('complete'), 1200);
    }
}

// ============================================================
// SCORITO-BEREKENINGEN
// ============================================================

/** Rondes die een speler volgens jouw bracket wint, met tegenstander en winkans */
function getPredictedPath(player) {
    const path = [];
    let m = Math.floor(playerIndex.get(player.name) / 2);
    for (let r = 0; r < CONFIG.ROUNDS.COUNT; r++) {
        const w = State.winners[`${r}-${m}`];
        if (!w || w.name !== player.name) break;
        const [p1, p2] = getMatchupPlayers(r, m);
        const opp = p1 && p1.name === player.name ? p2 : p1;
        path.push({ round: r, match: m, opponent: opp, prob: DartsModel.winProbability(player, opp, r) });
        m = Math.floor(m / 2);
    }
    return path;
}

function pathProbabilityUpTo(player, roundIndex) {
    const path = getPredictedPath(player);
    if (path.length <= roundIndex) return 0;
    return path.slice(0, roundIndex + 1).reduce((acc, step) => acc * step.prob, 1);
}

function bracketPoints(player) {
    return getPredictedPath(player).reduce((sum, s) => sum + DartsModel.scoritoPoints(player, s.round), 0);
}

let modelCache = null;
function getModelEV() {
    if (!modelCache) {
        const probs = DartsModel.exactProbabilities(bracketData);
        modelCache = new Map(bracketData.map((p, i) => [
            p.name,
            DartsModel.expectedScoritoPoints(p, probs.map(r => r[i]))
        ]));
    }
    return modelCache;
}

/** Aanbevolen team: per klasse de beste spelers volgens jouw bracket (bij gelijke stand: model) */
function getRecommendedTeam() {
    const ev = getModelEV();
    const team = {};
    DartsModel.SCORITO.CLASSES.forEach(cls => {
        const size = DartsModel.SCORITO.TEAM[cls];
        const ranked = bracketData
            .filter(p => p.class === cls)
            .map(p => {
                const path = getPredictedPath(p);
                return { player: p, wins: path.length, points: bracketPoints(p), ev: ev.get(p.name) || 0 };
            })
            .sort((a, b) => (b.points - a.points) || (b.ev - a.ev));
        team[cls] = { picks: ranked.slice(0, size), shortlist: ranked.slice(0, size + 4) };
    });
    return team;
}

function teamNameSet(team) {
    const set = new Set();
    Object.values(team).forEach(({ picks }) => picks.forEach(x => set.add(x.player.name)));
    return set;
}

function captainEV(player, roundIndex) {
    return pathProbabilityUpTo(player, roundIndex)
        * DartsModel.scoritoPoints(player, roundIndex)
        * DartsModel.SCORITO.captainMultiplier(roundIndex);
}

function getRoundWinners(roundIndex) {
    const list = [];
    for (let m = 0; m < CONFIG.ROUNDS.MATCH_COUNTS[roundIndex]; m++) {
        const w = State.winners[`${roundIndex}-${m}`];
        if (w) list.push(w);
    }
    return list;
}

function getOptimalCaptain(roundIndex, teamNames) {
    const winners = getRoundWinners(roundIndex);
    const pool = winners.filter(p => teamNames.has(p.name));
    const candidates = pool.length ? pool : winners;
    let best = null, bestEV = -1;
    candidates.forEach(p => {
        const ev = captainEV(p, roundIndex);
        if (ev > bestEV) { bestEV = ev; best = p; }
    });
    return best;
}

function getSelectedCaptain(roundIndex, teamNames) {
    const saved = State.captains[roundIndex];
    if (saved && getRoundWinners(roundIndex).some(p => p.name === saved)) {
        return playerByName.get(saved);
    }
    return getOptimalCaptain(roundIndex, teamNames || teamNameSet(getRecommendedTeam()));
}

// ============================================================
// RENDEREN
// ============================================================

function displayNameFor(player) {
    const space = player.name.indexOf(' ');
    if (space < 0) return player.name;
    const surname = player.name.substring(space + 1);
    let same = 0;
    for (const p of bracketData) {
        const s = p.name.indexOf(' ');
        if ((s > -1 ? p.name.substring(s + 1) : p.name) === surname) same++;
    }
    return same > 1 ? `${player.name.charAt(0)}. ${surname}` : surname;
}

function createPlayerDiv(player, winner, roundIndex, matchIndex, winProb, captainName) {
    const div = document.createElement('div');
    div.className = 'player';

    if (!player) {
        div.classList.add('empty');
        div.innerHTML = `<span class="player-name tbd">${t('tbd')}</span>`;
        return div;
    }

    div.tabIndex = 0;
    div.setAttribute('role', 'button');
    const isWinner = winner && winner.name === player.name;
    const decided = !!winner;
    if (isWinner) div.classList.add('winner');
    else if (decided) div.classList.add('loser');

    const isUpset = isWinner && winProb !== null && winProb < CONFIG.UPSET_THRESHOLD;
    const isCaptain = captainName && captainName === player.name;
    const rank = parseInt(player.seed, 10);
    const pct = winProb !== null ? Math.min(99, Math.max(1, Math.round(winProb * 100))) : null;
    const elo = DartsModel.getElo(player);
    const eloMode = DartsModel.getMode() === 'elo';

    const nickname = State.showNicknames && player.nickname
        ? `<span class="nickname">'${player.nickname}'</span>` : '';

    div.title = [
        player.name + (player.nickname ? ` '${player.nickname}'` : ''),
        `${t('class_label', { cls: player.class })} · ${rank > 0 ? `${t('oom_rank')} #${rank}` : t('unranked')}`,
        `Elo: ${elo !== null ? elo : `${Math.round(DartsModel.playerRating(player, 'elo'))} (${t('elo_missing')})`}`,
        pct !== null ? `${t('win_prob')} (${t('best_of_sets', { n: DartsModel.ROUND_FORMATS[roundIndex].bestOf })}): ${pct}%` : ''
    ].filter(Boolean).join('\n');

    div.innerHTML = `
        <div class="player-card-inner">
            <div class="player-top-row">
                <div class="player-name-wrapper">
                    ${isWinner ? '<svg class="winner-check" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>' : ''}
                    <span class="flag">${player.flag || ''}</span>
                    <span class="player-name">${displayNameFor(player)}</span>
                </div>
                <div class="player-badges-right">
                    ${isCaptain ? `<span class="bracket-captain-badge" title="${t('active_captain_title')}">${ICON.crown}${t('captain')}</span>` : ''}
                    ${isUpset ? `<span class="upset-badge" title="${t('upset_title')}">${t('upset')}</span>` : ''}
                </div>
            </div>
            ${nickname ? `<div class="player-nick-row">${nickname}</div>` : ''}
            <div class="player-bottom-row">
                <span class="class-badge class-${player.class}">${player.class}</span>
                ${eloMode
                    ? `<span class="elo-badge" title="Elo">${elo !== null ? elo : '~' + Math.round(DartsModel.playerRating(player))}</span>`
                    : (rank > 0 ? `<span class="meta-badge" title="${t('oom_rank')}">#${rank}</span>` : '')}
                ${pct !== null ? `
                    <span class="prob-meter" title="${t('win_prob')}">
                        <span class="prob-meter-bar"><span style="width:${pct}%"></span></span>
                        <span class="prob-meter-text">${pct}%</span>
                    </span>` : ''}
            </div>
        </div>`;

    const pick = () => handlePlayerClick(roundIndex, matchIndex, player);
    div.addEventListener('click', pick);
    div.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); }
    });
    return div;
}

function renderBracket() {
    const container = document.getElementById('bracket-container');
    if (!container) return;
    container.innerHTML = '';

    const teamNames = teamNameSet(getRecommendedTeam());
    const captainsByRound = {};
    for (let r = 0; r < CONFIG.ROUNDS.COUNT; r++) {
        const c = getSelectedCaptain(r, teamNames);
        captainsByRound[r] = c ? c.name : null;
    }

    CONFIG.QUARTER_CONFIGS[State.currentQuarter].forEach(cfg => {
        const roundDiv = document.createElement('div');
        roundDiv.className = 'round';
        const fmt = DartsModel.ROUND_FORMATS[cfg.roundIndex];
        roundDiv.innerHTML = `
            <div class="round-header">
                <h3>${roundName(cfg.roundIndex)}</h3>
                <span class="round-format">${t('best_of_sets', { n: fmt.bestOf })}</span>
            </div>
            <div class="round-matches"></div>`;
        const matchesDiv = roundDiv.querySelector('.round-matches');

        for (let i = 0; i < cfg.count; i++) {
            const m = cfg.start + i;
            const matchupDiv = document.createElement('div');
            matchupDiv.className = 'matchup';
            matchupDiv.dataset.round = cfg.roundIndex;
            matchupDiv.dataset.match = m;

            const [p1, p2] = getMatchupPlayers(cfg.roundIndex, m);
            const winner = State.winners[`${cfg.roundIndex}-${m}`];
            let prob1 = null, prob2 = null;
            if (p1 && p2) {
                prob1 = DartsModel.winProbability(p1, p2, cfg.roundIndex);
                prob2 = 1 - prob1;
            }
            matchupDiv.appendChild(createPlayerDiv(p1, winner, cfg.roundIndex, m, prob1, captainsByRound[cfg.roundIndex]));
            matchupDiv.appendChild(createPlayerDiv(p2, winner, cfg.roundIndex, m, prob2, captainsByRound[cfg.roundIndex]));
            matchesDiv.appendChild(matchupDiv);
        }
        container.appendChild(roundDiv);
    });
}

function updateProgress() {
    const count = Object.values(State.winners).filter(Boolean).length;
    const text = document.getElementById('progress-text');
    const fill = document.getElementById('progress-bar-fill');
    if (text) text.innerHTML = t('progress_text', { count: `<span class="num">${count}/${TOTAL_MATCHES}</span>`, total: '' }).replace('/ ', ' ');
    if (fill) fill.style.width = `${(count / TOTAL_MATCHES) * 100}%`;
}

function scrollToNextMatchup(roundIndex, matchIndex) {
    const rounds = CONFIG.QUARTER_CONFIGS[State.currentQuarter];
    let target = null;

    outer:
    for (const cfg of rounds) {
        for (let i = 0; i < cfg.count; i++) {
            const m = cfg.start + i;
            if (State.winners[`${cfg.roundIndex}-${m}`]) continue;
            const [p1, p2] = getMatchupPlayers(cfg.roundIndex, m);
            if (p1 && p2) { target = [cfg.roundIndex, m]; break outer; }
        }
    }
    if (!target) {
        const nr = roundIndex + 1, nm = Math.floor(matchIndex / 2);
        if (rounds.some(c => c.roundIndex === nr && nm >= c.start && nm < c.start + c.count)) target = [nr, nm];
    }
    if (!target) return;

    const el = document.querySelector(`[data-round="${target[0]}"][data-match="${target[1]}"]`);
    if (!el) return;
    setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
        el.classList.add('matchup-highlight');
        setTimeout(() => el.classList.remove('matchup-highlight'), 1600);
    }, 80);
}

// ============================================================
// ACTIES
// ============================================================

async function resetBracket() {
    if (!(await showConfirm(t('reset_title'), t('reset_confirm')))) return;
    State.winners = {};
    State.captains = {};
    saveWinners();
    saveCaptains();
    updateProgress();
    renderBracket();
}

async function autofillBracket() {
    const empty = TOTAL_MATCHES - Object.values(State.winners).filter(Boolean).length;
    if (empty === 0) {
        await showInfo(t('bracket_complete'), t('bracket_complete_desc'));
        return;
    }
    if (!(await showConfirm(t('autofill_title'), t('autofill_confirm', { count: empty })))) return;

    let filled = 0, upsets = 0;
    for (let r = 0; r < CONFIG.ROUNDS.COUNT; r++) {
        for (let m = 0; m < CONFIG.ROUNDS.MATCH_COUNTS[r]; m++) {
            const key = `${r}-${m}`;
            if (State.winners[key]) continue;
            const [p1, p2] = getMatchupPlayers(r, m);
            if (!p1 || !p2) continue;
            const prob1 = DartsModel.winProbability(p1, p2, r);
            const p1Wins = Math.random() < prob1;
            State.winners[key] = p1Wins ? p1 : p2;
            if ((p1Wins ? prob1 : 1 - prob1) < CONFIG.UPSET_THRESHOLD) upsets++;
            filled++;
        }
    }
    saveWinners();
    updateProgress();
    renderBracket();
    await showModal({
        title: t('simulation_complete'),
        content: t('simulation_complete_desc', { count: filled, upsets }),
        buttons: [{ text: t('awesome'), value: 'ok', variant: 'primary' }]
    });
    maybeShowSupportPrompt('complete');
}

function exportPredictions() {
    const lines = [t('export_title'), '='.repeat(48), ''];
    let any = false;

    for (let r = 0; r < CONFIG.ROUNDS.COUNT; r++) {
        let header = false;
        for (let m = 0; m < CONFIG.ROUNDS.MATCH_COUNTS[r]; m++) {
            const w = State.winners[`${r}-${m}`];
            if (!w) continue;
            if (!header) {
                lines.push(`--- ${roundName(r)} (${t('best_of_sets', { n: DartsModel.ROUND_FORMATS[r].bestOf })}) ---`);
                header = true;
            }
            const [p1, p2] = getMatchupPlayers(r, m);
            const loser = p1 && p1.name === w.name ? p2 : p1;
            const fmt = p => p ? `${p.name} [${p.class}]` : t('tbd');
            lines.push(t('export_def', { stage: getStageName(r, m), winner: fmt(w), loser: fmt(loser) }));
            any = true;
        }
        if (header) lines.push('');
    }

    if (!any) {
        lines.push(t('export_no_predictions'));
    } else {
        const team = getRecommendedTeam();
        const names = teamNameSet(team);
        lines.push(`=== ${t('export_team')} ===`);
        DartsModel.SCORITO.CLASSES.forEach(cls => {
            lines.push(`${t('class_label', { cls })}: ${team[cls].picks.map(x => x.player.name).join(', ')}`);
        });
        lines.push('', `=== ${t('export_captains')} ===`);
        for (let r = 0; r < CONFIG.ROUNDS.COUNT; r++) {
            const c = getSelectedCaptain(r, names);
            lines.push(`${roundName(r)}: ${c ? `${c.name} [${c.class}]` : t('tbd')}`);
        }
    }

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'wk-darts-2027-voorspellingen.txt';
    a.click();
    URL.revokeObjectURL(url);
}

async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (e) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        let ok = false;
        try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
        document.body.removeChild(ta);
        return ok;
    }
}

async function shareBracket() {
    if (Object.keys(State.winners).length === 0) {
        await showInfo(t('no_predictions'), t('no_predictions_text'));
        return;
    }
    const shareUrl = `${window.location.href.split('?')[0]}?bracket=${encodePredictions()}`;
    const result = await showModal({
        title: t('share_title'),
        content: `
            <p>${t('share_desc')}</p>
            <div class="share-url"><code>${shareUrl}</code></div>
            <p class="muted small">${t('share_disclaimer')}</p>`,
        buttons: [
            { text: t('close'), value: 'close', variant: 'secondary' },
            { text: t('copy_link'), value: 'copy', variant: 'primary' }
        ]
    });
    if (result === 'copy' && await copyToClipboard(shareUrl)) {
        await showInfo(t('link_copied'), t('link_copied_desc'));
    }
}

// ============================================================
// ADVIES & AANVOERDERSPLANNER
// ============================================================

async function showAdvice() {
    await showModal({
        title: t('advice_title'),
        content: '<div id="advice-modal-inner"></div>',
        buttons: [{ text: t('close'), value: 'close', variant: 'primary' }],
        modalClass: 'advice-modal',
        onOpen: updateAdviceModalContent
    });
}

function captainAnalysis(player, r, isOptimal, inTeam) {
    if (!player) return { label: t('analysis_tbd_label'), cls: 'analysis-tbd', text: t('analysis_tbd_text') };
    const prob = Math.round(pathProbabilityUpTo(player, r) * 100);
    const pts = DartsModel.scoritoPoints(player, r);
    const mult = DartsModel.SCORITO.captainMultiplier(r);
    const vars = { name: player.name, cls: player.class, prob, pts, mult: `${mult}` };

    if (!inTeam) return { label: t('analysis_not_in_team_label'), cls: 'analysis-risky', text: t('analysis_not_in_team_text', vars) };
    if (prob < 25) return { label: t('analysis_risky_label'), cls: 'analysis-extreme-risky', text: t('analysis_risky_text', vars) };
    if (isOptimal) return { label: t('analysis_optimal_label'), cls: 'analysis-optimal', text: t('analysis_optimal_text', vars) };
    if ((player.class === 'A' || player.class === 'B') && r <= 3) {
        return { label: t('analysis_safe_label'), cls: 'analysis-safe', text: t('analysis_safe_text', vars) };
    }
    return { label: t('analysis_balanced_label'), cls: 'analysis-balanced', text: t('analysis_balanced_text', vars) };
}

function updateAdviceModalContent() {
    const container = document.getElementById('advice-modal-inner');
    if (!container) return;

    const team = getRecommendedTeam();
    const teamNames = teamNameSet(team);
    const ev = getModelEV();

    // Totalen
    let teamPoints = 0, teamEV = 0, maxCaptain = 0, expCaptain = 0;
    Object.values(team).forEach(({ picks }) => picks.forEach(x => { teamPoints += x.points; teamEV += x.ev; }));
    for (let r = 0; r < CONFIG.ROUNDS.COUNT; r++) {
        const c = getSelectedCaptain(r, teamNames);
        if (!c) continue;
        maxCaptain += DartsModel.scoritoPoints(c, r) * DartsModel.SCORITO.captainMultiplier(r);
        expCaptain += captainEV(c, r);
    }

    // Team per klasse
    const classCards = DartsModel.SCORITO.CLASSES.map(cls => {
        const { shortlist } = team[cls];
        const withWins = shortlist.filter(x => x.points > 0);
        const items = shortlist.map(x => {
            const inTeam = teamNames.has(x.player.name);
            const winsText = x.wins === 1 ? t('wins_singular') : t('wins_plural', { count: x.wins });
            const rank = parseInt(x.player.seed, 10);
            return `
                <li class="advice-list-item ${inTeam ? 'in-team' : ''}">
                    <span class="advice-check">${inTeam ? ICON.check : ''}</span>
                    <span class="advice-name">${x.player.flag} ${x.player.name}</span>
                    <span class="advice-quarter">Q${getQuarterOfPlayer(x.player)}</span>
                    ${rank > 0 ? `<span class="advice-seed">#${rank}</span>` : ''}
                    <span class="advice-stats">
                        <span>${winsText}</span>
                        <strong>${x.points} ${t('bracket_points')}</strong>
                        <span class="advice-ev">${Math.round(x.ev)} ${t('model_points')}</span>
                    </span>
                </li>`;
        }).join('');
        return `
            <div class="advice-rank">
                <div class="advice-rank-top">
                    <span class="class-badge class-${cls}">${t('class_label', { cls })}</span>
                    <span class="advice-rank-size">${DartsModel.SCORITO.TEAM[cls]}×</span>
                </div>
                ${withWins.length === 0 ? `<p class="muted small">${t('no_wins')}</p>` : ''}
                <ul class="advice-list">${items}</ul>
            </div>`;
    }).join('');

    // Aanvoerders per ronde
    const captainCards = Array.from({ length: CONFIG.ROUNDS.COUNT }, (_, r) => {
        const title = `${CONFIG.ROUNDS.ABBREV[r]} · ${roundName(r)} <span class="muted">(${t('best_of_sets', { n: DartsModel.ROUND_FORMATS[r].bestOf })}, ×${DartsModel.SCORITO.captainMultiplier(r)})</span>`;
        const candidates = getRoundWinners(r).sort((a, b) => captainEV(b, r) - captainEV(a, r));
        if (!candidates.length) {
            return `
                <div class="captain-round-card">
                    <div class="captain-round-title">${title}</div>
                    <div class="captain-empty">${t('tbd_captain')}</div>
                </div>`;
        }
        const selected = getSelectedCaptain(r, teamNames);
        const optimal = getOptimalCaptain(r, teamNames);
        const inTeam = teamNames.has(selected.name);
        const analysis = captainAnalysis(selected, r, optimal && optimal.name === selected.name, inTeam);

        const options = candidates.map(p => {
            const tags = [
                teamNames.has(p.name) ? t('in_team') : '',
                optimal && p.name === optimal.name ? t('optimal') : ''
            ].filter(Boolean).join(' · ');
            return `<option value="${p.name}" ${p.name === selected.name ? 'selected' : ''}>
                [Q${getQuarterOfPlayer(p)}] ${p.flag} ${p.name} (${p.class}) — ${Math.round(captainEV(p, r))} EV${tags ? ` · ${tags}` : ''}
            </option>`;
        }).join('');

        const step = getPredictedPath(selected)[r];
        const opp = step && step.opponent;
        const pts = DartsModel.scoritoPoints(selected, r);
        const mult = DartsModel.SCORITO.captainMultiplier(r);

        return `
            <div class="captain-round-card">
                <div class="captain-round-header">
                    <span class="captain-round-title">${title}</span>
                    <span class="analysis-badge ${analysis.cls}">${analysis.label}</span>
                </div>
                <select class="captain-select" data-round="${r}" aria-label="${t('captain')} ${roundName(r)}">${options}</select>
                <div class="captain-stats-box">
                    <div class="captain-stat-row"><span class="captain-stat-label">${t('opponent')}</span><span class="captain-stat-value">${opp ? `${opp.flag} ${opp.name} (${opp.class})` : t('tbd')}</span></div>
                    <div class="captain-stat-row"><span class="captain-stat-label">${t('survival')}</span><span class="captain-stat-value num">${Math.round(pathProbabilityUpTo(selected, r) * 100)}%</span></div>
                    <div class="captain-stat-row"><span class="captain-stat-label">${t('win_reward')}</span><span class="captain-stat-value num">${pts * mult} pt (${pts} × ${mult})</span></div>
                    <div class="captain-stat-row captain-ev-row"><span>${t('expected_value')}</span><span class="captain-badge">${Math.round(captainEV(selected, r))} EV</span></div>
                </div>
                <div class="captain-analysis-text">${analysis.text}</div>
            </div>`;
    }).join('');

    container.innerHTML = `
        <div class="advice-container">
            <div class="planner-stats-card four">
                <div><div class="planner-stat-title">${t('team_total')}</div><div class="planner-stat-value primary">${teamPoints}</div><div class="planner-stat-sub">${t('team_total_sub')}</div></div>
                <div class="planner-card-divider"><div class="planner-stat-title">${t('team_ev')}</div><div class="planner-stat-value">${Math.round(teamEV)}</div><div class="planner-stat-sub">${t('team_ev_sub')}</div></div>
                <div class="planner-card-divider"><div class="planner-stat-title">${t('max_captain_points')}</div><div class="planner-stat-value">${maxCaptain}</div><div class="planner-stat-sub">${t('max_captain_sub')}</div></div>
                <div class="planner-card-divider"><div class="planner-stat-title">${t('expected_captain_points')}</div><div class="planner-stat-value secondary">${Math.round(expCaptain)}</div><div class="planner-stat-sub">${t('expected_captain_sub')}</div></div>
            </div>

            <h3 class="advice-section-title">${t('team_title')}</h3>
            <p class="advice-section-desc">${t('team_desc')}</p>
            <div class="advice-class-grid">${classCards}</div>

            <div class="captain-advice-section">
                <div class="captain-advice-head">
                    <h3 class="advice-section-title">${ICON.crown}${t('captain_title')}</h3>
                    <button id="auto-optimize-btn" class="autofill-btn">${t('auto_optimize')}</button>
                </div>
                <p class="advice-section-desc">${t('captain_desc')}</p>
                <div class="captain-list">${captainCards}</div>
            </div>

            <p class="muted small disclaimer">${t('points_disclaimer')}</p>
        </div>`;

    document.getElementById('auto-optimize-btn').addEventListener('click', () => {
        State.captains = {};
        saveCaptains();
        updateAdviceModalContent();
        renderBracket();
    });

    container.querySelectorAll('.captain-select').forEach(sel => {
        sel.addEventListener('change', e => {
            State.captains[e.target.dataset.round] = e.target.value;
            saveCaptains();
            updateAdviceModalContent();
            renderBracket();
        });
    });
}

// ============================================================
// THEMA, TAAL, TABS
// ============================================================

function updateThemeButton() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.innerHTML = `${State.isDarkMode ? ICON.sun : ICON.moon}<span>${State.isDarkMode ? t('light') : t('dark')}</span>`;
}

function toggleTheme() {
    State.isDarkMode = !State.isDarkMode;
    document.body.classList.toggle('dark-mode', State.isDarkMode);
    saveToStorage(CONFIG.STORAGE_KEYS.THEME, State.isDarkMode ? 'dark' : 'light');
    updateThemeButton();
}

function updateLanguageUI() {
    document.documentElement.lang = State.currentLanguage;
    const langText = document.getElementById('lang-btn-text');
    if (langText) langText.textContent = State.currentLanguage.toUpperCase();
    document.querySelectorAll('[data-translate]').forEach(el => {
        el.innerHTML = t(el.dataset.translate);
    });
    const banner = document.getElementById('placeholder-banner');
    if (banner && typeof DATA_META !== 'undefined' && DATA_META.isPlaceholder) {
        banner.hidden = false;
        banner.innerHTML = `${ICON.info}<span>${t('placeholder_banner', { date: DATA_META.drawDate })}</span>`;
    }
    updateThemeButton();
    updateProgress();
    renderBracket();
}

function toggleLanguage() {
    State.currentLanguage = State.currentLanguage === 'nl' ? 'en' : 'nl';
    saveToStorage(CONFIG.STORAGE_KEYS.LANGUAGE, State.currentLanguage);
    updateLanguageUI();
}

function switchQuarter(quarter) {
    State.currentQuarter = quarter;
    saveToStorage(CONFIG.STORAGE_KEYS.QUARTER, quarter);
    document.querySelectorAll('.quarter-tab-btn').forEach(btn => {
        const active = btn.dataset.quarter === quarter;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    renderBracket();
    document.getElementById('bracket-container').scrollTo({ left: 0, top: 0 });
}

// ============================================================
// POP-UP: FEEDBACK OF TIKKIE
// ============================================================

function getSupportState() {
    return loadFromStorage(CONFIG.STORAGE_KEYS.SUPPORT, { visits: 0, done: false, snoozeUntil: 0 });
}

function saveSupportState(state) {
    saveToStorage(CONFIG.STORAGE_KEYS.SUPPORT, state);
}

function isModalOpen() {
    const container = document.getElementById('modal-container');
    return !!(container && container.children.length);
}

/**
 * Toont de pop-up hooguit af en toe:
 * - nooit meer nadat iemand op X of Tikkie heeft geklikt
 * - na "Later" pas weer na SNOOZE_HOURS uur
 * - nooit bovenop een andere pop-up
 */
async function maybeShowSupportPrompt() {
    const state = getSupportState();
    if (state.done || Date.now() < (state.snoozeUntil || 0) || isModalOpen()) return;

    const heart = svgIcon('<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>');
    const xLogo = '<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>';

    const choice = await showModal({
        title: t('support_title'),
        content: t('support_text'),
        modalClass: 'support-modal',
        buttons: [
            { text: t('support_later'), value: 'later', variant: 'secondary' },
            { text: t('support_feedback'), value: 'feedback', variant: 'secondary', href: CONFIG.LINKS.FEEDBACK, icon: xLogo },
            { text: t('support_donate'), value: 'donate', variant: 'primary', href: CONFIG.LINKS.TIKKIE, icon: heart }
        ]
    });

    const next = getSupportState();
    if (choice === 'feedback' || choice === 'donate') {
        next.done = true;
    } else {
        next.snoozeUntil = Date.now() + CONFIG.SUPPORT_PROMPT.SNOOZE_HOURS * 60 * 60 * 1000;
    }
    saveSupportState(next);
}

/** Telt bezoeken; vanaf het 3e bezoek komt de pop-up na een korte wachttijd */
function scheduleSupportPromptOnVisit() {
    const state = getSupportState();
    state.visits = (state.visits || 0) + 1;
    saveSupportState(state);
    if (state.visits >= CONFIG.SUPPORT_PROMPT.MIN_VISITS) {
        setTimeout(() => maybeShowSupportPrompt(), CONFIG.SUPPORT_PROMPT.DELAY_MS);
    }
}

// ============================================================
// INITIALISATIE
// ============================================================

function init() {
    State.isDarkMode = loadFromStorage(CONFIG.STORAGE_KEYS.THEME, 'light') === 'dark';
    document.body.classList.toggle('dark-mode', State.isDarkMode);
    State.currentLanguage = loadFromStorage(CONFIG.STORAGE_KEYS.LANGUAGE, 'nl');
    State.showNicknames = loadFromStorage(CONFIG.STORAGE_KEYS.NICKNAMES, false);

    const fromUrl = loadFromURL();
    if (!fromUrl) {
        State.winners = loadWinners();
        State.captains = loadFromStorage(CONFIG.STORAGE_KEYS.CAPTAINS, {});
    }

    const savedQuarter = loadFromStorage(CONFIG.STORAGE_KEYS.QUARTER, 'Q1');
    State.currentQuarter = CONFIG.QUARTER_CONFIGS[savedQuarter] ? savedQuarter : 'Q1';
    document.querySelectorAll('.quarter-tab-btn').forEach(btn => {
        const active = btn.dataset.quarter === State.currentQuarter;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
        btn.addEventListener('click', () => switchQuarter(btn.dataset.quarter));
    });

    const nick = document.getElementById('nickname-toggle');
    if (nick) {
        nick.checked = State.showNicknames;
        nick.addEventListener('change', e => {
            State.showNicknames = e.target.checked;
            saveToStorage(CONFIG.STORAGE_KEYS.NICKNAMES, State.showNicknames);
            renderBracket();
        });
    }

    const modelSelect = document.getElementById('model-select');
    if (modelSelect) {
        modelSelect.value = DartsModel.getMode();
        modelSelect.addEventListener('change', e => {
            DartsModel.setMode(e.target.value);
            modelCache = null;
            renderBracket();
        });
    }

    document.getElementById('feedback-link').href = CONFIG.LINKS.FEEDBACK;
    document.getElementById('tikkie-link').href = CONFIG.LINKS.TIKKIE;

    const on = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('click', fn); };
    on('reset-btn', resetBracket);
    on('export-btn', exportPredictions);
    on('share-btn', shareBracket);
    on('advice-btn', showAdvice);
    on('theme-toggle', toggleTheme);
    on('lang-toggle', toggleLanguage);
    on('autofill-btn', autofillBracket);

    updateLanguageUI();

    if (fromUrl) showInfo(t('shared_loaded'), t('shared_loaded_desc'));
    else scheduleSupportPromptOnVisit();
}

init();
