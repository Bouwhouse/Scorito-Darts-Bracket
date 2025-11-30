const container = document.getElementById('bracket-container');
const resetBtn = document.getElementById('reset-btn');
const exportBtn = document.getElementById('export-btn');
const adviceBtn = document.getElementById('advice-btn');
const nicknameToggle = document.getElementById('nickname-toggle');
const tabBtns = document.querySelectorAll('.tab-btn');

// State
let winners = {};
let currentTab = 'Q1'; // Q1, Q2, Q3, Q4, Finals
let showNicknames = true;
let isDarkMode = false;

function init() {
    // Load theme from local storage
    const savedTheme = localStorage.getItem('pdc2026_theme');
    if (savedTheme === 'dark') {
        isDarkMode = true;
        document.body.classList.add('dark-mode');
        updateThemeButton();
    }

    // Load from local storage
    const savedWinners = localStorage.getItem('pdc2026_winners');
    if (savedWinners) {
        winners = JSON.parse(savedWinners);
    }

    // Initialize toggle state
    if (nicknameToggle) {
        showNicknames = nicknameToggle.checked;
        nicknameToggle.addEventListener('change', (e) => {
            showNicknames = e.target.checked;
            renderBracket();
        });
    }

    renderBracket();

    if (resetBtn) resetBtn.addEventListener('click', resetBracket);
    if (exportBtn) exportBtn.addEventListener('click', exportPredictions);
    if (adviceBtn) adviceBtn.addEventListener('click', showAdvice);

    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
        themeBtn.addEventListener('click', toggleTheme);
    }

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active tab UI
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update state and render
            currentTab = btn.dataset.tab;
            renderBracket();
        });
    });
}

function resetBracket() {
    if (confirm('Are you sure you want to reset your bracket?')) {
        winners = {};
        localStorage.removeItem('pdc2026_winners');
        renderBracket();
    }
}

function getStageName(roundIndex, matchIndex) {
    if (roundIndex === 6) return "Final";
    if (roundIndex === 5) return "Semi Final";

    let quarter;
    if (roundIndex === 0) quarter = Math.floor(matchIndex / 16) + 1;
    else if (roundIndex === 1) quarter = Math.floor(matchIndex / 8) + 1;
    else if (roundIndex === 2) quarter = Math.floor(matchIndex / 4) + 1;
    else if (roundIndex === 3) quarter = Math.floor(matchIndex / 2) + 1;
    else if (roundIndex === 4) quarter = matchIndex + 1;

    const roundNames = ["Round 1", "Round 2", "Round 3", "Round 4", "Quarter Final"];
    return `${roundNames[roundIndex]} (Q${quarter})`;
}

function exportPredictions() {
    const lines = [];
    lines.push("PDC World Darts Championship 2026 - Predictions");
    lines.push("===============================================\n");

    const rounds = [64, 32, 16, 8, 4, 2, 1]; // Match counts per round

    for (let r = 0; r < rounds.length; r++) {
        const matchCount = rounds[r];
        let roundHeaderAdded = false;

        for (let m = 0; m < matchCount; m++) {
            const key = `${r}-${m}`;
            const winner = winners[key];

            if (winner) {
                if (!roundHeaderAdded) {
                    lines.push(`--- Round ${r + 1} / ${getStageName(r, m).split(' (')[0]} ---`);
                    roundHeaderAdded = true;
                }

                const [p1, p2] = getMatchupPlayers(r, m);
                const loser = (p1 && p1.name === winner.name) ? p2 : p1;

                const stage = getStageName(r, m);
                const winnerStr = `${winner.name} [${winner.class}]`;
                const loserStr = loser ? `${loser.name} [${loser.class}]` : "TBD";

                lines.push(`${stage}: ${winnerStr} DEF. ${loserStr}`);
            }
        }
        if (roundHeaderAdded) lines.push(""); // Empty line after round
    }

    if (lines.length === 2) {
        lines.push("No predictions made yet.");
    }

    const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pdc-2026-predictions.txt';
    a.click();
}

function toggleTheme() {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('pdc2026_theme', isDarkMode ? 'dark' : 'light');
    updateThemeButton();
}

function updateThemeButton() {
    const btn = document.getElementById('theme-toggle');
    if (btn) {
        btn.textContent = isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode';
    }
}

function showAdvice() {
    // Scorito Team Requirements:
    // 3 Class A, 3 Class B, 3 Class C, 3 Class D, 4 Class E, 4 Class F

    // Calculate predicted wins for each player
    const playerWins = new Map();

    // Initialize all players with 0 wins
    bracketData.forEach(p => playerWins.set(p.name, 0));

    // Count wins from the winners object
    Object.values(winners).forEach(winner => {
        if (winner && winner.name) {
            const currentWins = playerWins.get(winner.name) || 0;
            playerWins.set(winner.name, currentWins + 1);
        }
    });

    const getBestPlayers = (className, count) => {
        return bracketData
            .filter(p => p.class === className)
            .sort((a, b) => {
                // Primary sort: Number of predicted wins (descending)
                const winsA = playerWins.get(a.name) || 0;
                const winsB = playerWins.get(b.name) || 0;
                if (winsA !== winsB) return winsB - winsA;

                // Secondary sort: Seed/Ranking (ascending)
                const seedA = a.seed || 999;
                const seedB = b.seed || 999;
                return seedA - seedB;
            })
            .slice(0, count);
    };

    const team = {
        A: getBestPlayers('A', 3),
        B: getBestPlayers('B', 3),
        C: getBestPlayers('C', 3),
        D: getBestPlayers('D', 3),
        E: getBestPlayers('E', 4),
        F: getBestPlayers('F', 4)
    };

    let message = "Recommended Scorito Team (based on YOUR predictions):\n\n";

    for (const [cls, players] of Object.entries(team)) {
        message += `Class ${cls}:\n`;
        players.forEach(p => {
            const wins = playerWins.get(p.name) || 0;
            message += `- ${p.name} (${p.seed || 'Unseeded'}) - Predicted Wins: ${wins}\n`;
        });
        message += "\n";
    }

    alert(message);
}

function getMatchupPlayers(roundIndex, matchIndex) {
    if (roundIndex === 0) {
        const p1 = bracketData[matchIndex * 2];
        const p2 = bracketData[matchIndex * 2 + 1];
        return [p1, p2];
    } else {
        const prevRound = roundIndex - 1;
        const p1MatchIndex = matchIndex * 2;
        const p2MatchIndex = matchIndex * 2 + 1;

        const p1 = winners[`${prevRound}-${p1MatchIndex}`];
        const p2 = winners[`${prevRound}-${p2MatchIndex}`];

        return [p1, p2];
    }
}

function handlePlayerClick(roundIndex, matchIndex, player) {
    if (!player) return;
    winners[`${roundIndex}-${matchIndex}`] = player;
    localStorage.setItem('pdc2026_winners', JSON.stringify(winners));
    clearFutureRounds(roundIndex, matchIndex);
    renderBracket();
}

function clearFutureRounds(roundIndex, matchIndex) {
    const nextRound = roundIndex + 1;
    const nextMatchIndex = Math.floor(matchIndex / 2);
    const key = `${nextRound}-${nextMatchIndex}`;

    if (winners[key]) {
        delete winners[key];
        localStorage.setItem('pdc2026_winners', JSON.stringify(winners));
        clearFutureRounds(nextRound, nextMatchIndex);
    }
}

function renderBracket() {
    if (!container) return;
    container.innerHTML = '';

    // Define rounds and match ranges for each tab

    let roundsToRender = [];

    if (currentTab === 'Q1') {
        // R1: 0-15, R2: 0-7, R3: 0-3, R4: 0-1, QF: 0
        roundsToRender = [
            { roundIndex: 0, start: 0, count: 16 },
            { roundIndex: 1, start: 0, count: 8 },
            { roundIndex: 2, start: 0, count: 4 },
            { roundIndex: 3, start: 0, count: 2 },
            { roundIndex: 4, start: 0, count: 1 }
        ];
    } else if (currentTab === 'Q2') {
        // R1: 16-31, R2: 8-15, R3: 4-7, R4: 2-3, QF: 1
        roundsToRender = [
            { roundIndex: 0, start: 16, count: 16 },
            { roundIndex: 1, start: 8, count: 8 },
            { roundIndex: 2, start: 4, count: 4 },
            { roundIndex: 3, start: 2, count: 2 },
            { roundIndex: 4, start: 1, count: 1 }
        ];
    } else if (currentTab === 'Q3') {
        // R1: 32-47, R2: 16-23, R3: 8-11, R4: 4-5, QF: 2
        roundsToRender = [
            { roundIndex: 0, start: 32, count: 16 },
            { roundIndex: 1, start: 16, count: 8 },
            { roundIndex: 2, start: 8, count: 4 },
            { roundIndex: 3, start: 4, count: 2 },
            { roundIndex: 4, start: 2, count: 1 }
        ];
    } else if (currentTab === 'Q4') {
        // R1: 48-63, R2: 24-31, R3: 12-15, R4: 6-7, QF: 3
        roundsToRender = [
            { roundIndex: 0, start: 48, count: 16 },
            { roundIndex: 1, start: 24, count: 8 },
            { roundIndex: 2, start: 12, count: 4 },
            { roundIndex: 3, start: 6, count: 2 },
            { roundIndex: 4, start: 3, count: 1 }
        ];
    } else if (currentTab === 'Finals') {
        // SF: 0-1, F: 0
        roundsToRender = [
            { roundIndex: 5, start: 0, count: 2 },
            { roundIndex: 6, start: 0, count: 1 }
        ];
    }

    roundsToRender.forEach(config => {
        const roundDiv = document.createElement('div');
        roundDiv.className = 'round';

        // Custom Round Titles
        let title = `Round ${config.roundIndex + 1}`;
        if (config.roundIndex === 4) title = "Quarter Final";
        if (config.roundIndex === 5) title = "Semi Final";
        if (config.roundIndex === 6) title = "Final";

        roundDiv.innerHTML = `<h3>${title}</h3>`;

        for (let i = 0; i < config.count; i++) {
            const matchIndex = config.start + i;
            const matchupDiv = document.createElement('div');
            matchupDiv.className = 'matchup';

            const [p1, p2] = getMatchupPlayers(config.roundIndex, matchIndex);
            const winner = winners[`${config.roundIndex}-${matchIndex}`];

            const p1Div = createPlayerDiv(p1, winner, config.roundIndex, matchIndex);
            const p2Div = createPlayerDiv(p2, winner, config.roundIndex, matchIndex);

            matchupDiv.appendChild(p1Div);
            matchupDiv.appendChild(p2Div);
            roundDiv.appendChild(matchupDiv);
        }

        container.appendChild(roundDiv);
    });
}

function createPlayerDiv(player, winner, roundIndex, matchIndex) {
    const div = document.createElement('div');
    div.className = 'player';
    if (player && winner && player.name === winner.name) {
        div.classList.add('winner');
    }

    if (!player) {
        div.innerHTML = '<span class="player-name">TBD</span>';
        div.style.cursor = 'default';
        div.style.opacity = '0.5';
    } else {
        const classColor = player.class ? `class-${player.class}` : '';
        const flag = player.flag || '';
        const nickname = player.nickname || '';

        // Format name: "First 'Nickname' Last"
        let displayName = player.name;
        if (showNicknames && nickname) {
            const firstSpaceIndex = player.name.indexOf(' ');
            if (firstSpaceIndex !== -1) {
                const firstName = player.name.substring(0, firstSpaceIndex);
                const lastName = player.name.substring(firstSpaceIndex + 1);
                displayName = `${firstName} '${nickname}' ${lastName}`;
            }
        }

        div.innerHTML = `
            <div>
                <span class="player-name">${flag} ${displayName}</span>
            </div>
            <div class="player-meta">
                ${player.seed ? `<span class="seed">(${player.seed})</span>` : ''}
                <span class="scorito-class ${classColor}">${player.class}</span>
            </div>
        `;
        div.onclick = () => handlePlayerClick(roundIndex, matchIndex, player);
    }

    return div;
}

init();
