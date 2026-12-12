const state = {
    board: Array(9).fill(''),
    currentPlayer: 'X',
    gameActive: false,
    scores: { X: 0, O: 0 }
};

const screens = {
    start: document.getElementById('start-screen'),
    game: document.getElementById('game-screen'),
    end: document.getElementById('end-screen')
};

const elements = {
    board: document.getElementById('board'),
    cells: document.querySelectorAll('.cell'),
    turnText: document.getElementById('turn-text'),
    scoreX: document.getElementById('score-x'),
    scoreO: document.getElementById('score-o'),
    resultText: document.getElementById('result-text')
};

const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Cols
    [0, 4, 8], [2, 4, 6]             // Diagonals
];

function showScreen(screenKey) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    screens[screenKey].classList.add('active');
}

function initGame() {
    state.board = Array(9).fill('');
    state.currentPlayer = 'X';
    state.gameActive = true;
    elements.turnText.textContent = `دور اللاعب: ${state.currentPlayer}`;
    elements.cells.forEach(cell => {
        cell.textContent = '';
        cell.className = 'cell';
    });
}

function handleCellClick(e) {
    const index = e.target.getAttribute('data-index');
    if (!state.gameActive || state.board[index] !== '') return;

    state.board[index] = state.currentPlayer;
    e.target.textContent = state.currentPlayer;
    e.target.classList.add(state.currentPlayer.toLowerCase());

    if (checkWin()) {
        endGame(state.currentPlayer);
    } else if (state.board.every(cell => cell !== '')) {
        endGame('draw');
    } else {
        state.currentPlayer = state.currentPlayer === 'X' ? 'O' : 'X';
        elements.turnText.textContent = `دور اللاعب: ${state.currentPlayer}`;
    }
}

function checkWin() {
    return winPatterns.some(pattern => {
        return pattern.every(index => state.board[index] === state.currentPlayer);
    });
}

function endGame(result) {
    state.gameActive = false;
    if (result === 'draw') {
        elements.resultText.textContent = "تعادل!";
    } else {
        elements.resultText.textContent = `فاز اللاعب ${result}!`;
        state.scores[result]++;
        elements.scoreX.textContent = state.scores.X;
        elements.scoreO.textContent = state.scores.O;
        
        try {
            localStorage.setItem('tic-tac-toe-scores', JSON.stringify(state.scores));
        } catch(e) {}
    }
    showScreen('end');
}

function fullReset() {
    state.scores = { X: 0, O: 0 };
    elements.scoreX.textContent = '0';
    elements.scoreO.textContent = '0';
    try {
        localStorage.removeItem('tic-tac-toe-scores');
    } catch(e) {}
    initGame();
    state.gameActive = false;
    showScreen('start');
}

// Event Listeners
document.getElementById('btn-start').addEventListener('click', () => {
    initGame();
    showScreen('game');
});

document.getElementById('btn-play-again').addEventListener('click', () => {
    initGame();
    showScreen('game');
});

document.getElementById('btn-home').addEventListener('click', () => {
    showScreen('start');
});

document.getElementById('btn-reset-game').addEventListener('click', fullReset);

elements.cells.forEach(cell => cell.addEventListener('click', handleCellClick));

// Load scores on start
try {
    const saved = localStorage.getItem('tic-tac-toe-scores');
    if (saved) {
        const parsed = JSON.parse(saved);
        state.scores = parsed;
        elements.scoreX.textContent = parsed.X || 0;
        elements.scoreO.textContent = parsed.O || 0;
    }
} catch(e) {}