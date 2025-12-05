// ============================================================
// CONFIGURATION
// ============================================================

/**
 * Application configuration constants
 */
const CONFIG = {
    // LocalStorage keys
    STORAGE_KEYS: {
        WINNERS: 'pdc2026_winners',
        THEME: 'pdc2026_theme'
    },

    // Round configuration
    ROUNDS: {
        NAMES: ['Round 1', 'Round 2', 'Round 3', 'Round 4', 'Quarter Final', 'Semi Final', 'Final'],
        MATCH_COUNTS: [64, 32, 16, 8, 4, 2, 1]
    },

    // Quarter tab configurations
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

    // Scorito team requirements
    SCORITO_REQUIREMENTS: {
        A: 3, B: 3, C: 3, D: 3, E: 4, F: 4
    }
};

// ============================================================
// STATE MANAGEMENT
// ============================================================

/**
 * Application state
 */
const State = {
    winners: {},
    currentTab: 'Q1',
    showNicknames: true,
    isDarkMode: false
};

/**
 * Safely loads data from localStorage with error handling
 * @param {string} key - LocalStorage key
 * @param {*} defaultValue - Default value if key doesn't exist or parsing fails
 * @returns {*} Parsed value or default
 */
function loadFromStorage(key, defaultValue) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : defaultValue;
    } catch (error) {
        console.warn(`Failed to load ${key} from localStorage:`, error);
        return defaultValue;
    }
}

/**
 * Safely saves data to localStorage with error handling
 * @param {string} key - LocalStorage key
 * @param {*} value - Value to save
 */
function saveToStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error(`Failed to save ${key} to localStorage:`, error);
    }
}

// ============================================================
// URL SHARING
// ============================================================

/**
 * Encodes bracket predictions into a compact URL-safe string
 * @returns {string} Encoded predictions string
 */
function encodePredictions() {
    // Convert winners object to array of keys for compression
    const winnerKeys = Object.keys(State.winners).sort();

    // Create compact format: roundIndex-matchIndex->playerIndex
    const encoded = winnerKeys.map(key => {
        const winner = State.winners[key];
        const playerIndex = bracketData.findIndex(p => p.name === winner.name);
        return `${key}:${playerIndex}`;
    }).join('|');

    // Base64 encode for URL safety
    return btoa(encoded).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
}

/**
 * Decodes URL-encoded predictions and restores bracket state
 * @param {string} encoded - Encoded predictions string
 * @returns {boolean} True if successfully decoded
 */
function decodePredictions(encoded) {
    try {
        // Decode base64 (restore URL-safe characters)
        const decoded = atob(encoded.replace(/-/g, '+').replace(/_/g, '/'));

        if (!decoded) return false;

        const predictions = decoded.split('|');
        const newWinners = {};

        predictions.forEach(pred => {
            const [key, playerIndexStr] = pred.split(':');
            const playerIndex = parseInt(playerIndexStr, 10);

            if (playerIndex >= 0 && playerIndex < bracketData.length) {
                newWinners[key] = bracketData[playerIndex];
            }
        });

        State.winners = newWinners;
        saveToStorage(CONFIG.STORAGE_KEYS.WINNERS, State.winners);
        return true;
    } catch (error) {
        console.error('Failed to decode predictions:', error);
        return false;
    }
}

/**
 * Loads predictions from URL parameter if present
 */
function loadFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const predictions = urlParams.get('bracket');

    if (predictions) {
        const success = decodePredictions(predictions);
        if (success) {
            console.log('Bracket loaded from URL');
            // Clean URL after loading
            const newUrl = new URL(window.location.href);
            newUrl.searchParams.delete('bracket');
            window.history.replaceState({}, '', newUrl.toString());
        }
    }
}

// ============================================================
// MODAL FUNCTIONALITY
// ============================================================

/**
 * Shows a custom modal dialog
 * @param {Object} options - Modal configuration
 * @param {string} options.title - Modal title
 * @param {string} options.content - Modal content (can include HTML)
 * @param {Array} options.buttons - Array of button configurations
 * @returns {Promise} Resolves when modal is closed
 */
function showModal({ title, content, buttons = [] }) {
    return new Promise((resolve) => {
        const modalContainer = document.getElementById('modal-container');

        const buttonsHTML = buttons.map(btn => {
            const btnClass = btn.variant || 'secondary';
            return `<button class="modal-btn modal-btn-${btnClass}" data-value="${btn.value || ''}">${btn.text}</button>`;
        }).join('');

        modalContainer.innerHTML = `
            <div class="modal-overlay">
                <div class="modal">
                    <div class="modal-header">
                        <h2 class="modal-title">${title}</h2>
                    </div>
                    <div class="modal-content">${content}</div>
                    <div class="modal-actions">
                        ${buttonsHTML}
                    </div>
                </div>
            </div>
        `;

        const overlay = modalContainer.querySelector('.modal-overlay');
        const modalButtons = modalContainer.querySelectorAll('.modal-btn');

        const closeModal = (value) => {
            modalContainer.innerHTML = '';
            resolve(value);
        };

        modalButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const value = btn.dataset.value;
                closeModal(value === 'true' ? true : value === 'false' ? false : value);
            });
        });

        // Close on overlay click
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                closeModal(false);
            }
        });
    });
}

/**
 * Shows a confirmation dialog
 * @param {string} title - Dialog title
 * @param {string} message - Dialog message
 * @returns {Promise<boolean>} True if confirmed, false otherwise
 */
function showConfirm(title, message) {
    return showModal({
        title,
        content: `<p>${message}</p>`,
        buttons: [
            { text: 'Cancel', value: 'false', variant: 'secondary' },
            { text: 'Confirm', value: 'true', variant: 'danger' }
        ]
    });
}

/**
 * Shows an info dialog
 * @param {string} title - Dialog title
 * @param {string} content - Dialog content (can include HTML)
 */
function showInfo(title, content) {
    return showModal({
        title,
        content,
        buttons: [
            { text: 'Close', value: 'ok', variant: 'primary' }
        ]
    });
}

// ============================================================
// BRACKET LOGIC
// ============================================================

/**
 * Gets the stage name for a specific round and match
 * @param {number} roundIndex - Round index (0-6)
 * @param {number} matchIndex - Match index within the round
 * @returns {string} Stage name
 */
function getStageName(roundIndex, matchIndex) {
    if (roundIndex === 6) return 'Final';
    if (roundIndex === 5) return 'Semi Final';

    // Determine which quarter this match belongs to
    let quarter;
    if (roundIndex === 0) quarter = Math.floor(matchIndex / 16) + 1;
    else if (roundIndex === 1) quarter = Math.floor(matchIndex / 8) + 1;
    else if (roundIndex === 2) quarter = Math.floor(matchIndex / 4) + 1;
    else if (roundIndex === 3) quarter = Math.floor(matchIndex / 2) + 1;
    else if (roundIndex === 4) quarter = matchIndex + 1;

    return `${CONFIG.ROUNDS.NAMES[roundIndex]} (Q${quarter})`;
}

/**
 * Gets the two players in a specific matchup
 * @param {number} roundIndex - Round index
 * @param {number} matchIndex - Match index
 * @returns {Array} Array of two players (or null if TBD)
 */
function getMatchupPlayers(roundIndex, matchIndex) {
    if (roundIndex === 0) {
        // First round: players come directly from bracketData
        const p1 = bracketData[matchIndex * 2];
        const p2 = bracketData[matchIndex * 2 + 1];
        return [p1, p2];
    } else {
        // Later rounds: players are winners from previous round
        const prevRound = roundIndex - 1;
        const p1MatchIndex = matchIndex * 2;
        const p2MatchIndex = matchIndex * 2 + 1;

        const p1 = State.winners[`${prevRound}-${p1MatchIndex}`];
        const p2 = State.winners[`${prevRound}-${p2MatchIndex}`];

        return [p1, p2];
    }
}

/**
 * Handles player selection in a match
 * @param {number} roundIndex - Round index
 * @param {number} matchIndex - Match index
 * @param {Object} player - Selected player
 */
function handlePlayerClick(roundIndex, matchIndex, player) {
    if (!player) return;

    State.winners[`${roundIndex}-${matchIndex}`] = player;
    saveToStorage(CONFIG.STORAGE_KEYS.WINNERS, State.winners);
    clearFutureRounds(roundIndex, matchIndex);
    renderBracket();
}

/**
 * Clears future rounds when a prediction changes
 * @param {number} roundIndex - Round index where change occurred
 * @param {number} matchIndex - Match index where change occurred
 */
function clearFutureRounds(roundIndex, matchIndex) {
    const nextRound = roundIndex + 1;
    const nextMatchIndex = Math.floor(matchIndex / 2);
    const key = `${nextRound}-${nextMatchIndex}`;

    if (State.winners[key]) {
        delete State.winners[key];
        saveToStorage(CONFIG.STORAGE_KEYS.WINNERS, State.winners);
        clearFutureRounds(nextRound, nextMatchIndex);
    }
}

// ============================================================
// RENDERING
// ============================================================

/**
 * Creates a player div element
 * @param {Object|null} player - Player object or null
 * @param {Object|null} winner - Current winner of the match
 * @param {number} roundIndex - Round index
 * @param {number} matchIndex - Match index
 * @returns {HTMLElement} Player div element
 */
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

        // Format name with nickname if enabled
        let displayName = player.name;
        if (State.showNicknames && nickname) {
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

/**
 * Renders the bracket for the current tab
 */
function renderBracket() {
    const container = document.getElementById('bracket-container');
    if (!container) return;

    container.innerHTML = '';

    // Get configuration for current tab
    const roundsToRender = CONFIG.QUARTER_CONFIGS[State.currentTab];

    roundsToRender.forEach(config => {
        const roundDiv = document.createElement('div');
        roundDiv.className = 'round';

        // Determine round title
        let title = CONFIG.ROUNDS.NAMES[config.roundIndex];

        roundDiv.innerHTML = `<h3>${title}</h3>`;

        // Create matchups for this round
        for (let i = 0; i < config.count; i++) {
            const matchIndex = config.start + i;
            const matchupDiv = document.createElement('div');
            matchupDiv.className = 'matchup';

            const [p1, p2] = getMatchupPlayers(config.roundIndex, matchIndex);
            const winner = State.winners[`${config.roundIndex}-${matchIndex}`];

            const p1Div = createPlayerDiv(p1, winner, config.roundIndex, matchIndex);
            const p2Div = createPlayerDiv(p2, winner, config.roundIndex, matchIndex);

            matchupDiv.appendChild(p1Div);
            matchupDiv.appendChild(p2Div);
            roundDiv.appendChild(matchupDiv);
        }

        container.appendChild(roundDiv);
    });
}

// ============================================================
// UI HANDLERS
// ============================================================

/**
 * Resets the entire bracket
 */
async function resetBracket() {
    const confirmed = await showConfirm(
        'Reset Bracket',
        'Are you sure you want to reset your entire bracket? This action cannot be undone.'
    );

    if (confirmed) {
        State.winners = {};
        localStorage.removeItem(CONFIG.STORAGE_KEYS.WINNERS);
        renderBracket();
    }
}

/**
 * Exports predictions to a text file
 */
function exportPredictions() {
    const lines = [];
    lines.push('PDC World Darts Championship 2026 - Predictions');
    lines.push('===============================================\n');

    for (let r = 0; r < CONFIG.ROUNDS.MATCH_COUNTS.length; r++) {
        const matchCount = CONFIG.ROUNDS.MATCH_COUNTS[r];
        let roundHeaderAdded = false;

        for (let m = 0; m < matchCount; m++) {
            const key = `${r}-${m}`;
            const winner = State.winners[key];

            if (winner) {
                if (!roundHeaderAdded) {
                    lines.push(`--- Round ${r + 1} / ${getStageName(r, m).split(' (')[0]} ---`);
                    roundHeaderAdded = true;
                }

                const [p1, p2] = getMatchupPlayers(r, m);
                const loser = (p1 && p1.name === winner.name) ? p2 : p1;

                const stage = getStageName(r, m);
                const winnerStr = `${winner.name} [${winner.class}]`;
                const loserStr = loser ? `${loser.name} [${loser.class}]` : 'TBD';

                lines.push(`${stage}: ${winnerStr} DEF. ${loserStr}`);
            }
        }
        if (roundHeaderAdded) lines.push('');
    }

    if (lines.length === 2) {
        lines.push('No predictions made yet.');
    }

    const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pdc-2026-predictions.txt';
    a.click();
    URL.revokeObjectURL(url);
}

/**
 * Generates and displays shareable URL
 */
async function shareBracket() {
    // Check if there are any predictions
    const predictionCount = Object.keys(State.winners).length;

    if (predictionCount === 0) {
        await showInfo(
            'No Predictions',
            '<p>You haven\'t made any predictions yet. Start selecting winners to generate a shareable link!</p>'
        );
        return;
    }

    // Generate shareable URL
    const encoded = encodePredictions();
    // Use href and remove query params to be safe for both server and file:// usage
    const baseUrl = window.location.href.split('?')[0];
    const shareUrl = `${baseUrl}?bracket=${encoded}`;

    // Create copy-to-clipboard functionality
    const content = `
        <p>Share your bracket predictions with this link:</p>
        <div style="background-color: var(--bg-color); padding: 1rem; border-radius: 0.5rem; margin: 1rem 0; word-break: break-all;">
            <code>${shareUrl}</code>
        </div>
        <p style="font-size: 0.875rem; color: #9ca3af;">Anyone with this link can view your predictions. Click "Copy Link" to copy to clipboard.</p>
    `;

    const result = await showModal({
        title: '🔗 Share Your Bracket',
        content,
        buttons: [
            { text: 'Close', value: 'close', variant: 'secondary' },
            { text: 'Copy Link', value: 'copy', variant: 'primary' }
        ]
    });

    if (result === 'copy') {
        // Copy to clipboard
        try {
            await navigator.clipboard.writeText(shareUrl);
            await showInfo(
                '✅ Link Copied!',
                '<p>The shareable link has been copied to your clipboard. Share it with friends!</p>'
            );
        } catch (error) {
            // Fallback for browsers without clipboard API
            const textArea = document.createElement('textarea');
            textArea.value = shareUrl;
            textArea.style.position = 'fixed';
            textArea.style.left = '-999999px';
            document.body.appendChild(textArea);
            textArea.select();
            try {
                document.execCommand('copy');
                await showInfo(
                    '✅ Link Copied!',
                    '<p>The shareable link has been copied to your clipboard. Share it with friends!</p>'
                );
            } catch (err) {
                console.error('Failed to copy:', err);
            }
            document.body.removeChild(textArea);
        }
    }
}

/**
 * Toggles between dark and light mode
 */
function toggleTheme() {
    State.isDarkMode = !State.isDarkMode;
    document.body.classList.toggle('dark-mode');
    localStorage.setItem(CONFIG.STORAGE_KEYS.THEME, State.isDarkMode ? 'dark' : 'light');
    updateThemeButton();
}

/**
 * Updates the theme toggle button text
 */
function updateThemeButton() {
    const btn = document.getElementById('theme-toggle');
    if (btn) {
        btn.textContent = State.isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode';
    }
}

/**
 * Shows Scorito team advice based on predictions
 */
async function showAdvice() {
    // Calculate predicted wins for each player
    const playerWins = new Map();

    // Initialize all players with 0 wins
    bracketData.forEach(p => playerWins.set(p.name, 0));

    // Count wins from predictions
    Object.values(State.winners).forEach(winner => {
        if (winner && winner.name) {
            const currentWins = playerWins.get(winner.name) || 0;
            playerWins.set(winner.name, currentWins + 1);
        }
    });

    // Get best players for each class
    const getBestPlayers = (className, count) => {
        return bracketData
            .filter(p => p.class === className)
            .sort((a, b) => {
                const winsA = playerWins.get(a.name) || 0;
                const winsB = playerWins.get(b.name) || 0;
                if (winsA !== winsB) return winsB - winsA;

                // Tiebreak by seed
                const seedA = a.seed || 999;
                const seedB = b.seed || 999;
                return seedA - seedB;
            })
            .slice(0, count);
    };

    const team = {};
    for (const [cls, count] of Object.entries(CONFIG.SCORITO_REQUIREMENTS)) {
        team[cls] = getBestPlayers(cls, count);
    }

    // Build HTML content
    let content = '<p>Based on YOUR predictions:</p><pre>';

    for (const [cls, players] of Object.entries(team)) {
        content += `\nClass ${cls}:\n`;
        players.forEach(p => {
            const wins = playerWins.get(p.name) || 0;
            const seedStr = p.seed ? `#${p.seed}` : 'Unseeded';
            content += `  • ${p.name} (${seedStr}) - ${wins} predicted wins\n`;
        });
    }

    content += '</pre>';

    await showInfo('Recommended Scorito Team', content);
}

/**
 * Handles tab switching
 * @param {string} tab - Tab identifier (Q1, Q2, Q3, Q4, Finals)
 */
function switchTab(tab) {
    State.currentTab = tab;

    // Update tab button states
    document.querySelectorAll('.tab-btn').forEach(btn => {
        if (btn.dataset.tab === tab) {
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
        } else {
            btn.classList.remove('active');
            btn.setAttribute('aria-selected', 'false');
        }
    });

    renderBracket();
}

// ============================================================
// INITIALIZATION
// ============================================================

/**
 * Initializes the application
 */
function init() {
    // Load saved theme
    const savedTheme = localStorage.getItem(CONFIG.STORAGE_KEYS.THEME);
    if (savedTheme === 'dark') {
        State.isDarkMode = true;
        document.body.classList.add('dark-mode');
        updateThemeButton();
    }

    // Load from URL if present (takes priority over localStorage)
    loadFromURL();

    // Load saved winners if no URL was loaded
    if (Object.keys(State.winners).length === 0) {
        State.winners = loadFromStorage(CONFIG.STORAGE_KEYS.WINNERS, {});
    }

    // Initialize nickname toggle
    const nicknameToggle = document.getElementById('nickname-toggle');
    if (nicknameToggle) {
        State.showNicknames = nicknameToggle.checked;
        nicknameToggle.addEventListener('change', (e) => {
            State.showNicknames = e.target.checked;
            renderBracket();
        });
    }

    // Render initial bracket
    renderBracket();

    // Set up event listeners
    const resetBtn = document.getElementById('reset-btn');
    const exportBtn = document.getElementById('export-btn');
    const adviceBtn = document.getElementById('advice-btn');
    const shareBtn = document.getElementById('share-btn');
    const themeBtn = document.getElementById('theme-toggle');

    if (resetBtn) resetBtn.addEventListener('click', resetBracket);
    if (shareBtn) shareBtn.addEventListener('click', shareBracket);
    if (exportBtn) exportBtn.addEventListener('click', exportPredictions);
    if (adviceBtn) adviceBtn.addEventListener('click', showAdvice);
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    // Set up tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });
}

// Start the application when DOM is ready
init();
