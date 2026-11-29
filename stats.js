// ============================================================
// WK DARTS 2027 - SIMULATIEPAGINA
// Exacte toernooikansen op basis van model.js (geen steekproef nodig)
// ============================================================

const STATS_TEXT = {
    nl: {
        subtitle: 'Simulatie & kansen',
        back: 'Terug naar bracket',
        title: 'Kansen per ronde',
        intro: 'Op basis van het gekozen model (Elo of ranking) is voor elke speler exact doorgerekend hoe groot de kans is dat hij een ronde wint, rekening houdend met álle mogelijke tegenstanders in zijn deel van de loting en met de wedstrijdlengte per ronde (Bo5 sets in ronde 1 tot Bo13 in de finale). De laatste kolom zet dat om in verwachte Scorito-punten.',
        value_title: 'Beste waarde per Scorito-klasse',
        value_desc: 'De drie spelers per klasse met de meeste verwachte Scorito-punten (zonder aanvoerder). Handig als startpunt voor je team.',
        search: 'Zoek speler',
        search_ph: 'Typ een naam...',
        filter_class: 'Klasse',
        filter_quarter: 'Kwart',
        all: 'Alle',
        col_player: 'Speler',
        col_quarter: 'Kwart',
        col_rank: 'OoM',
        col_class: 'Klasse',
        col_rating: 'Rating',
        col_elo: 'Elo',
        model_elo: 'Elo',
        model_oom: 'Ranking',
        col_r: ['Wint R1', 'Wint R2', 'Wint R3', 'Wint R4', 'Wint KF', 'Wint HF', 'Wereldkampioen'],
        col_ev: 'Verwacht Scorito',
        pts: 'pt',
        none: 'Geen spelers gevonden met deze filters',
        old_class: 'Klasse van 2026: deze speler staat (nog) niet in het Scorito-veld van 2027',
        dark: 'Donker', light: 'Licht',
        banner: '<strong>Testdata:</strong> de loting voor het WK 2027 is op {date}. Tot die tijd zie je de loting van het WK 2026, met de officiële Scorito-klassen van 2027 voor wie al bekend is.'
    },
    en: {
        subtitle: 'Simulation & odds',
        back: 'Back to bracket',
        title: 'Odds per round',
        intro: 'Based on the selected model (Elo or ranking), for every player we calculate exactly how likely he is to win each round, taking into account every possible opponent in his part of the draw and the match length per round (best of 5 sets in round 1 up to best of 13 in the final). The last column turns that into expected Scorito points.',
        value_title: 'Best value per Scorito class',
        value_desc: 'The three players per class with the most expected Scorito points (without captain). A good starting point for your team.',
        search: 'Search player',
        search_ph: 'Type a name...',
        filter_class: 'Class',
        filter_quarter: 'Quarter',
        all: 'All',
        col_player: 'Player',
        col_quarter: 'Quarter',
        col_rank: 'OoM',
        col_class: 'Class',
        col_rating: 'Rating',
        col_elo: 'Elo',
        model_elo: 'Elo',
        model_oom: 'Ranking',
        col_r: ['Wins R1', 'Wins R2', 'Wins R3', 'Wins R4', 'Wins QF', 'Wins SF', 'World champion'],
        col_ev: 'Expected Scorito',
        pts: 'pts',
        none: 'No players match these filters',
        old_class: '2026 class: this player is not (yet) in the 2027 Scorito field',
        dark: 'Dark', light: 'Light',
        banner: '<strong>Test data:</strong> the 2027 draw is on {date}. Until then you see the 2026 draw, with the official 2027 Scorito classes for players already confirmed.'
    }
};

const StatsState = {
    lang: 'nl',
    search: '',
    cls: 'ALL',
    quarter: 'ALL',
    sortBy: 'ev',
    sortDir: 'desc',
    rows: []
};

function readStored(key, fallback) {
    try {
        const v = localStorage.getItem(key);
        return v ? JSON.parse(v) : fallback;
    } catch (e) {
        return fallback;
    }
}

function st(key) {
    return STATS_TEXT[StatsState.lang][key] ?? STATS_TEXT.en[key] ?? key;
}

function computeRows() {
    const probs = DartsModel.exactProbabilities(bracketData);
    StatsState.rows = bracketData.map((p, i) => {
        const perRound = probs.map(r => r[i]);
        const rank = parseInt(p.seed, 10);
        return {
            ...p,
            quarter: Math.floor(i / 32) + 1,
            rankNum: rank > 0 ? rank : 999,
            rating: DartsModel.playerRating(p),
            r: perRound,
            ev: DartsModel.expectedScoritoPoints(p, perRound)
        };
    });
}

function renderValueGrid() {
    const grid = document.getElementById('value-grid');
    grid.innerHTML = DartsModel.SCORITO.CLASSES.map(cls => {
        const top = StatsState.rows
            .filter(r => r.class === cls)
            .sort((a, b) => b.ev - a.ev)
            .slice(0, 3);
        return `
            <div class="value-card">
                <div class="value-card-head">
                    <span class="class-badge class-${cls}">${cls}</span>
                    <span>${DartsModel.SCORITO.TEAM[cls]}× in team</span>
                </div>
                <ol>${top.map(r => `<li><span class="name">${r.flag} ${r.name}${oldClassMark(r)}</span><span class="num">${Math.round(r.ev)}</span></li>`).join('')}</ol>
            </div>`;
    }).join('');
}

function renderHeaders() {
    const cols = [
        ['name', st('col_player')],
        ['quarter', st('col_quarter')],
        ['rankNum', st('col_rank')],
        ['class', st('col_class')],
        ['rating', DartsModel.getMode() === 'elo' ? st('col_elo') : st('col_rating')],
        ...st('col_r').map((label, i) => [`r${i}`, `${label}<small>Bo${DartsModel.ROUND_FORMATS[i].bestOf}</small>`]),
        ['ev', `${st('col_ev')}<small>${st('pts')}</small>`]
    ];
    const head = document.getElementById('table-headers');
    head.innerHTML = cols.map(([field, label]) => {
        const active = StatsState.sortBy === field;
        const sorted = active ? (StatsState.sortDir === 'asc' ? 'sort-asc' : 'sort-desc') : '';
        const arrow = active ? `<span class="sort-arrow">${StatsState.sortDir === 'asc' ? '↑' : '↓'}</span>` : '';
        const withArrow = label.includes('<small>') ? label.replace('<small>', `${arrow}<small>`) : label + arrow;
        return `<th data-field="${field}" class="${sorted}">${withArrow}</th>`;
    }).join('');
}

function sortValue(row, field) {
    if (field.startsWith('r') && field.length === 2) return row.r[parseInt(field[1], 10)];
    const v = row[field];
    return typeof v === 'string' ? v.toLowerCase() : v;
}

function formatPct(pct, decimals) {
    const locale = StatsState.lang === 'nl' ? 'nl-NL' : 'en-GB';
    return pct.toLocaleString(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function oldClassMark(r) {
    return (typeof DATA_META !== 'undefined' && DATA_META.isPlaceholder && !r.inScorito)
        ? `<span class="class-old" title="${st('old_class')}">'26</span>` : '';
}

function formatProb(v) {
    const pct = v * 100;
    const text = pct >= 10 ? `${formatPct(pct, 0)}%` : pct >= 0.1 ? `${formatPct(pct, 1)}%` : `<${formatPct(0.1, 1)}%`;
    const alpha = Math.min(0.32, Math.sqrt(v) * 0.32);
    return `<td class="prob-cell"><div class="heat" style="opacity:${alpha.toFixed(3)}"></div><span>${text}</span></td>`;
}

function renderTable() {
    const q = StatsState.search.toLowerCase();
    const rows = StatsState.rows
        .filter(r => (!q || r.name.toLowerCase().includes(q) || (r.nickname || '').toLowerCase().includes(q))
            && (StatsState.cls === 'ALL' || r.class === StatsState.cls)
            && (StatsState.quarter === 'ALL' || String(r.quarter) === StatsState.quarter))
        .sort((a, b) => {
            const va = sortValue(a, StatsState.sortBy), vb = sortValue(b, StatsState.sortBy);
            const dir = StatsState.sortDir === 'asc' ? 1 : -1;
            return va < vb ? -dir : va > vb ? dir : 0;
        });

    const body = document.getElementById('table-body');
    if (!rows.length) {
        body.innerHTML = `<tr><td colspan="13" style="text-align:center;padding:2rem;" class="muted">${st('none')}</td></tr>`;
        return;
    }
    body.innerHTML = rows.map(r => `
        <tr>
            <td><div class="player-cell">${r.flag} <span>${r.name}</span>${r.nickname ? `<small>'${r.nickname}'</small>` : ''}</div></td>
            <td><span class="quarter-badge">Q${r.quarter}</span></td>
            <td class="td-num">${r.rankNum < 999 ? `#${r.rankNum}` : '–'}</td>
            <td><span class="class-badge class-${r.class}">${r.class}</span>${oldClassMark(r)}</td>
            <td class="td-num">${Math.round(r.rating)}</td>
            ${r.r.map(formatProb).join('')}
            <td class="ev-cell">${Math.round(r.ev)}</td>
        </tr>`).join('');
}

function updateThemeButton() {
    const dark = document.body.classList.contains('dark-mode');
    const icon = (paths) => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
    const sun = icon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>');
    const moon = icon('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>');
    document.getElementById('theme-toggle').innerHTML = `${dark ? sun : moon}<span>${dark ? st('light') : st('dark')}</span>`;
}

function applyTexts() {
    document.documentElement.lang = StatsState.lang;
    document.querySelectorAll('[data-t]').forEach(el => { el.innerHTML = st(el.dataset.t); });
    document.getElementById('search-box').placeholder = st('search_ph');
    const banner = document.getElementById('placeholder-banner');
    if (typeof DATA_META !== 'undefined' && DATA_META.isPlaceholder) {
        banner.hidden = false;
        banner.innerHTML = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg><span>${st('banner').replace('{date}', DATA_META.drawDate)}</span>`;
    }
    updateThemeButton();
}

function bindFilterGroup(id, attr, stateKey) {
    const group = document.getElementById(id);
    group.addEventListener('click', e => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;
        group.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b === btn));
        StatsState[stateKey] = btn.dataset[attr];
        renderTable();
    });
}

function initStats() {
    if (readStored('wkdarts2027_theme', 'light') === 'dark') document.body.classList.add('dark-mode');
    StatsState.lang = readStored('wkdarts2027_language', 'nl') === 'en' ? 'en' : 'nl';

    document.getElementById('theme-toggle').addEventListener('click', () => {
        const dark = document.body.classList.toggle('dark-mode');
        try { localStorage.setItem('wkdarts2027_theme', JSON.stringify(dark ? 'dark' : 'light')); } catch (e) { /* negeren */ }
        updateThemeButton();
    });

    document.getElementById('search-box').addEventListener('input', e => {
        StatsState.search = e.target.value;
        renderTable();
    });
    const modelSelect = document.getElementById('model-select');
    modelSelect.value = DartsModel.getMode();
    modelSelect.addEventListener('change', e => {
        DartsModel.setMode(e.target.value);
        computeRows();
        renderValueGrid();
        renderHeaders();
        renderTable();
    });
    bindFilterGroup('class-filters', 'class', 'cls');
    bindFilterGroup('quarter-filters', 'quarter', 'quarter');

    document.getElementById('table-headers').addEventListener('click', e => {
        const th = e.target.closest('th');
        if (!th) return;
        const field = th.dataset.field;
        if (StatsState.sortBy === field) {
            StatsState.sortDir = StatsState.sortDir === 'asc' ? 'desc' : 'asc';
        } else {
            StatsState.sortBy = field;
            StatsState.sortDir = ['name', 'quarter', 'rankNum', 'class'].includes(field) ? 'asc' : 'desc';
        }
        renderHeaders();
        renderTable();
    });

    applyTexts();
    computeRows();
    renderValueGrid();
    renderHeaders();
    renderTable();
}

initStats();
