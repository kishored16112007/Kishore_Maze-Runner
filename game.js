// Game state and variables
const gameState = {
    currentScreen: 'startScreen',
    isGameActive: false,
    currentLevel: 1,
    selectedLevel: 1,
    score: 0,
    timeLeft: 60,
    lives: 3,
    playerPosition: { x: 1, y: 1 },
    exitPosition: { x: 23, y: 23 },
    coins: [],
    traps: [],
    powerups: [],
    maze: [],
    cellSize: 20,
    timerInterval: null,
    gameMode: 'classic',
    completedLevels: new Set([1]), // Level 1 always unlocked
    settings: {
        soundEnabled: true,
        musicEnabled: false,
        difficulty: 'medium',
        theme: '1'
    },
    sounds: {
        move: new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA=='),
        coin: new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA=='),
        trap: new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA=='),
        powerup: new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA=='),
        win: new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA=='),
        lose: new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA=='),
        levelComplete: new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA==')
    }
};

// DOM Elements
const screens = {
    startScreen: document.getElementById('startScreen'),
    levelSelectScreen: document.getElementById('levelSelectScreen'),
    gameModesScreen: document.getElementById('gameModesScreen'),
    gameScreen: document.getElementById('gameScreen'),
    resultsScreen: document.getElementById('resultsScreen'),
    settingsScreen: document.getElementById('settingsScreen'),
    instructionsScreen: document.getElementById('instructionsScreen')
};

// Initialize game
function initGame() {
    loadGameProgress();
    setupEventListeners();
    generateLevelSelection();
    console.log('Maze Runner Game initialized!');
}

// Setup all event listeners
function setupEventListeners() {
    // Start screen buttons
    document.getElementById('startGameBtn').addEventListener('click', () => showLevelSelection());
    document.getElementById('levelSelectBtn').addEventListener('click', () => showLevelSelection());
    document.getElementById('gameModesBtn').addEventListener('click', () => showScreen('gameModesScreen'));
    document.getElementById('settingsMenuBtn').addEventListener('click', () => showScreen('settingsScreen'));
    document.getElementById('instructionsMenuBtn').addEventListener('click', () => showScreen('instructionsScreen'));

    // Back buttons
    document.getElementById('backToMenuFromLevels').addEventListener('click', () => showScreen('startScreen'));
    document.getElementById('backToMenuFromModes').addEventListener('click', () => showScreen('startScreen'));
    document.getElementById('backToMenuFromSettings').addEventListener('click', () => showScreen('startScreen'));
    document.getElementById('backToMenuFromInstructions').addEventListener('click', () => showScreen('startScreen'));
    document.getElementById('backToLevels').addEventListener('click', exitToLevelSelection);

    // Game controls
    document.getElementById('pauseBtn').addEventListener('click', pauseGame);
    document.getElementById('resetLevelBtn').addEventListener('click', resetLevel);

    // Settings
    document.getElementById('applySettings').addEventListener('click', applyGameSettings);

    // Game modes
    document.querySelectorAll('.mode-card').forEach(card => {
        card.addEventListener('click', function() {
            selectGameMode(this.dataset.mode);
        });
    });

    // Themes
    document.querySelectorAll('.theme').forEach(theme => {
        theme.addEventListener('click', function() {
            document.querySelectorAll('.theme').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            changeTheme(this.dataset.theme);
        });
    });

    // Keyboard controls
    document.addEventListener('keydown', handleKeyPress);
}

// Show specific screen
function showScreen(screenName) {
    // Hide all screens
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Show target screen
    screens[screenName].classList.add('active');
    gameState.currentScreen = screenName;
}

// Show level selection screen
function showLevelSelection() {
    generateLevelSelection();
    showScreen('levelSelectScreen');
}

// Generate level selection grid
function generateLevelSelection() {
    const levelGrid = document.getElementById('levelGrid');
    levelGrid.innerHTML = '';

    for (let i = 1; i <= 50; i++) {
        const levelBtn = document.createElement('button');
        levelBtn.className = 'level-btn';
        levelBtn.textContent = i;
        levelBtn.dataset.level = i;

        if (gameState.completedLevels.has(i)) {
            levelBtn.classList.add('completed');
        } else if (i > 1 && !gameState.completedLevels.has(i - 1)) {
            levelBtn.classList.add('locked');
        }

        if (!levelBtn.classList.contains('locked')) {
            levelBtn.addEventListener('click', () => startLevel(i));
        }

        levelGrid.appendChild(levelBtn);
    }
}

// Select game mode
function selectGameMode(mode) {
    gameState.gameMode = mode;
    document.querySelectorAll('.mode-card').forEach(card => {
        card.style.borderColor = card.dataset.mode === mode ? '#feb47b' : 'transparent';
    });
    showLevelSelection();
}

// Start specific level
function startLevel(level) {
    gameState.selectedLevel = level;
    gameState.currentLevel = level;
    gameState.score = 0;
    gameState.timeLeft = getLevelTime();
    gameState.lives = 3;

    generateMaze();
    renderMaze();
    updateGameDisplay();
    showScreen('gameScreen');

    // Start game loop
    gameState.isGameActive = true;
    if (gameState.timerInterval) clearInterval(gameState.timerInterval);
    gameState.timerInterval = setInterval(updateTimer, 1000);
}

// Exit to level selection
function exitToLevelSelection() {
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
        gameState.timerInterval = null;
    }
    gameState.isGameActive = false;
    showLevelSelection();
}

// Generate maze based on selected mode
function generateMaze() {
    const size = 25;
    gameState.maze = [];

    // Initialize maze with walls
    for (let i = 0; i < size; i++) {
        gameState.maze[i] = [];
        for (let j = 0; j < size; j++) {
            gameState.maze[i][j] = 1;
        }
    }

    // Generate maze based on selected mode
    switch (gameState.gameMode) {
        case 'classic':
            generateClassicMaze();
            break;
        case 'spiral':
            generateSpiralMaze();
            break;
        case 'island':
            generateIslandMaze();
            break;
        case 'open':
            generateOpenMaze();
            break;
    }

    // Set exit position
    gameState.exitPosition = { x: size - 2, y: size - 2 };
    gameState.maze[gameState.exitPosition.y][gameState.exitPosition.x] = 0;

    // Set player position
    gameState.playerPosition = { x: 1, y: 1 };
    gameState.maze[1][1] = 0;

    generateCollectibles();
}

// Different maze generation algorithms
function generateClassicMaze() {
    carvePassages(1, 1);
}

function generateSpiralMaze() {
    const size = 25;
    // Create spiral pattern
    let directions = [[0, 1], [1, 0], [0, -1], [-1, 0]];
    let x = 1, y = 1;
    let steps = size - 2;
    
    for (let i = 0; i < 4; i++) {
        const [dx, dy] = directions[i];
        for (let j = 0; j < steps; j++) {
            gameState.maze[y][x] = 0;
            x += dx;
            y += dy;
        }
        steps -= 2;
    }
    
    // Add some random passages
    for (let i = 0; i < 50; i++) {
        const rx = Math.floor(Math.random() * 23) + 1;
        const ry = Math.floor(Math.random() * 23) + 1;
        if (gameState.maze[ry][rx] === 1) {
            gameState.maze[ry][rx] = 0;
        }
    }
}

function generateIslandMaze() {
    const size = 25;
    // Create multiple islands
    for (let i = 0; i < 5; i++) {
        const startX = Math.floor(Math.random() * 10) + 5;
        const startY = Math.floor(Math.random() * 10) + 5;
        carvePassages(startX, startY);
    }
    
    // Connect islands
    for (let i = 0; i < 20; i++) {
        const x = Math.floor(Math.random() * 23) + 1;
        const y = Math.floor(Math.random() * 23) + 1;
        if (gameState.maze[y][x] === 1) {
            gameState.maze[y][x] = 0;
        }
    }
}

function generateOpenMaze() {
    const size = 25;
    // More open space with random obstacles
    for (let y = 1; y < size - 1; y++) {
        for (let x = 1; x < size - 1; x++) {
            if (Math.random() > 0.3) { // 70% open space
                gameState.maze[y][x] = 0;
            }
        }
    }
    
    // Ensure path from start to exit
    gameState.maze[1][1] = 0;
    gameState.maze[size-2][size-2] = 0;
}

// Recursive backtracking for classic maze
function carvePassages(x, y) {
    const directions = [[0, -2], [2, 0], [0, 2], [-2, 0]];
    
    // Shuffle directions
    for (let i = directions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [directions[i], directions[j]] = [directions[j], directions[i]];
    }
    
    for (const [dx, dy] of directions) {
        const nx = x + dx;
        const ny = y + dy;
        
        if (nx > 0 && nx < 24 && ny > 0 && ny < 24 && gameState.maze[ny][nx] === 1) {
            gameState.maze[ny][nx] = 0;
            gameState.maze[y + dy/2][x + dx/2] = 0;
            carvePassages(nx, ny);
        }
    }
}

// Generate collectibles based on level difficulty
function generateCollectibles() {
    gameState.coins = [];
    gameState.traps = [];
    gameState.powerups = [];
    
    const difficultyMultiplier = gameState.settings.difficulty === 'easy' ? 0.7 : 
                               gameState.settings.difficulty === 'hard' ? 1.3 : 1;
    
    const coinCount = Math.min(5 + gameState.currentLevel * difficultyMultiplier, 25);
    const trapCount = Math.min(2 + Math.floor(gameState.currentLevel / 3 * difficultyMultiplier), 15);
    const powerupCount = Math.min(Math.floor(gameState.currentLevel / 5), 3);
    
    // Generate coins
    for (let i = 0; i < coinCount; i++) {
        let x, y;
        do {
            x = Math.floor(Math.random() * 23) + 1;
            y = Math.floor(Math.random() * 23) + 1;
        } while (gameState.maze[y][x] !== 0 || 
                (x === gameState.playerPosition.x && y === gameState.playerPosition.y) ||
                (x === gameState.exitPosition.x && y === gameState.exitPosition.y));
        
        gameState.coins.push({ x, y });
    }
    
    // Generate traps
    for (let i = 0; i < trapCount; i++) {
        let x, y;
        do {
            x = Math.floor(Math.random() * 23) + 1;
            y = Math.floor(Math.random() * 23) + 1;
        } while (gameState.maze[y][x] !== 0 || 
                (x === gameState.playerPosition.x && y === gameState.playerPosition.y) ||
                (x === gameState.exitPosition.x && y === gameState.exitPosition.y) ||
                gameState.coins.some(coin => coin.x === x && coin.y === y));
        
        gameState.traps.push({ x, y });
    }
    
    // Generate powerups
    for (let i = 0; i < powerupCount; i++) {
        let x, y;
        do {
            x = Math.floor(Math.random() * 23) + 1;
            y = Math.floor(Math.random() * 23) + 1;
        } while (gameState.maze[y][x] !== 0 || 
                (x === gameState.playerPosition.x && y === gameState.playerPosition.y) ||
                (x === gameState.exitPosition.x && y === gameState.exitPosition.y) ||
                gameState.coins.some(coin => coin.x === x && coin.y === y) ||
                gameState.traps.some(trap => trap.x === x && trap.y === y));
        
        gameState.powerups.push({ x, y, type: ['time', 'score', 'shield'][Math.floor(Math.random() * 3)] });
    }
}

// Render maze (same as before, but optimized)
function renderMaze() {
    const gameBoard = document.getElementById('gameBoard');
    gameBoard.innerHTML = '';
    
    const boardSize = Math.min(gameBoard.offsetWidth, gameBoard.offsetHeight);
    gameState.cellSize = boardSize / 25;
    
    for (let y = 0; y < 25; y++) {
        for (let x = 0; x < 25; x++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.style.width = `${gameState.cellSize}px`;
            cell.style.height = `${gameState.cellSize}px`;
            cell.style.left = `${x * gameState.cellSize}px`;
            cell.style.top = `${y * gameState.cellSize}px`;
            
            if (gameState.maze[y][x] === 1) {
                cell.classList.add('wall');
            } else {
                cell.classList.add('path');
                
                // Player
                if (x === gameState.playerPosition.x && y === gameState.playerPosition.y) {
                    const player = document.createElement('div');
                    player.className = 'cell player';
                    player.style.width = `${gameState.cellSize}px`;
                    player.style.height = `${gameState.cellSize}px`;
                    player.style.left = `${x * gameState.cellSize}px`;
                    player.style.top = `${y * gameState.cellSize}px`;
                    gameBoard.appendChild(player);
                }
                
                // Exit
                if (x === gameState.exitPosition.x && y === gameState.exitPosition.y) {
                    const exit = document.createElement('div');
                    exit.className = 'cell exit';
                    exit.style.width = `${gameState.cellSize}px`;
                    exit.style.height = `${gameState.cellSize}px`;
                    exit.style.left = `${x * gameState.cellSize}px`;
                    exit.style.top = `${y * gameState.cellSize}px`;
                    gameBoard.appendChild(exit);
                }
                
                // Coins
                if (gameState.coins.some(coin => coin.x === x && coin.y === y)) {
                    const coin = document.createElement('div');
                    coin.className = 'cell coin';
                    coin.style.width = `${gameState.cellSize}px`;
                    coin.style.height = `${gameState.cellSize}px`;
                    coin.style.left = `${x * gameState.cellSize}px`;
                    coin.style.top = `${y * gameState.cellSize}px`;
                    gameBoard.appendChild(coin);
                }
                
                // Traps
                if (gameState.traps.some(trap => trap.x === x && trap.y === y)) {
                    const trap = document.createElement('div');
                    trap.className = 'cell trap';
                    trap.style.width = `${gameState.cellSize}px`;
                    trap.style.height = `${gameState.cellSize}px`;
                    trap.style.left = `${x * gameState.cellSize}px`;
                    trap.style.top = `${y * gameState.cellSize}px`;
                    gameBoard.appendChild(trap);
                }
                
                // Powerups
                const powerup = gameState.powerups.find(p => p.x === x && p.y === y);
                if (powerup) {
                    const powerupElement = document.createElement('div');
                    powerupElement.className = 'cell powerup';
                    powerupElement.style.width = `${gameState.cellSize}px`;
                    powerupElement.style.height = `${gameState.cellSize}px`;
                    powerupElement.style.left = `${x * gameState.cellSize}px`;
                    powerupElement.style.top = `${y * gameState.cellSize}px`;
                    powerupElement.setAttribute('data-type', powerup.type);
                    gameBoard.appendChild(powerupElement);
                }
            }
            
            gameBoard.appendChild(cell);
        }
    }
}

// Game functions (same as before but adapted for new flow)
function updateTimer() {
    if (!gameState.isGameActive) return;
    
    gameState.timeLeft--;
    document.getElementById('currentTimeDisplay').textContent = gameState.timeLeft;
    
    if (gameState.timeLeft <= 0) {
        loseLife();
    }
}

function getLevelTime() {
    const baseTime = 60;
    const difficultyMultiplier = gameState.settings.difficulty === 'easy' ? 1.2 : 
                               gameState.settings.difficulty === 'hard' ? 0.8 : 1;
    
    return Math.max(30, Math.floor(baseTime - (gameState.currentLevel * 0.5) * difficultyMultiplier));
}

function handleKeyPress(e) {
    if (!gameState.isGameActive || gameState.currentScreen !== 'gameScreen') return;
    
    let dx = 0, dy = 0;
    
    switch(e.key) {
        case 'ArrowUp': case 'w': case 'W': dy = -1; break;
        case 'ArrowDown': case 's': case 'S': dy = 1; break;
        case 'ArrowLeft': case 'a': case 'A': dx = -1; break;
        case 'ArrowRight': case 'd': case 'D': dx = 1; break;
        default: return;
    }
    
    movePlayer(dx, dy);
}

function movePlayer(dx, dy) {
    const newX = gameState.playerPosition.x + dx;
    const newY = gameState.playerPosition.y + dy;
    
    if (newX >= 0 && newX < 25 && newY >= 0 && newY < 25 && 
        gameState.maze[newY][newX] === 0) {
        
        playSound('move');
        gameState.playerPosition.x = newX;
        gameState.playerPosition.y = newY;
        
        // Check collections
        checkCoinCollection(newX, newY);
        checkTrapCollection(newX, newY);
        checkPowerupCollection(newX, newY);
        
        // Check exit
        if (newX === gameState.exitPosition.x && newY === gameState.exitPosition.y) {
            levelComplete();
            return;
        }
        
        updateGameDisplay();
        renderMaze();
    }
}

function checkCoinCollection(x, y) {
    const coinIndex = gameState.coins.findIndex(coin => coin.x === x && coin.y === y);
    if (coinIndex !== -1) {
        playSound('coin');
        gameState.coins.splice(coinIndex, 1);
        gameState.score += 10 * gameState.currentLevel;
        gameState.timeLeft += 2;
    }
}

function checkTrapCollection(x, y) {
    const trapIndex = gameState.traps.findIndex(trap => trap.x === x && trap.y === y);
    if (trapIndex !== -1) {
        playSound('trap');
        gameState.traps.splice(trapIndex, 1);
        gameState.timeLeft = Math.max(5, gameState.timeLeft - 10);
        gameState.score = Math.max(0, gameState.score - 5);
    }
}

function checkPowerupCollection(x, y) {
    const powerupIndex = gameState.powerups.findIndex(powerup => powerup.x === x && powerup.y === y);
    if (powerupIndex !== -1) {
        playSound('powerup');
        const powerup = gameState.powerups[powerupIndex];
        
        switch(powerup.type) {
            case 'time': gameState.timeLeft += 15; break;
            case 'score': gameState.score += 50 * gameState.currentLevel; break;
            case 'shield': gameState.lives = Math.min(5, gameState.lives + 1); break;
        }
        
        gameState.powerups.splice(powerupIndex, 1);
    }
}

function loseLife() {
    gameState.lives--;
    updateGameDisplay();
    
    if (gameState.lives <= 0) {
        showResults(false);
    } else {
        gameState.playerPosition = { x: 1, y: 1 };
        gameState.timeLeft = getLevelTime();
        renderMaze();
        playSound('lose');
    }
}

function levelComplete() {
    playSound('levelComplete');
    gameState.completedLevels.add(gameState.currentLevel);
    saveGameProgress();
    showResults(true);
}

function showResults(isWin) {
    gameState.isGameActive = false;
    if (gameState.timerInterval) clearInterval(gameState.timerInterval);
    
    const resultsContent = document.getElementById('resultsContent');
    const resultsButtons = document.getElementById('resultsButtons');
    
    if (isWin) {
        const bonusScore = gameState.timeLeft * 2 + gameState.coins.length * 5;
        gameState.score += bonusScore;
        
        resultsContent.innerHTML = `
            <h2>Level ${gameState.currentLevel} Complete!</h2>
            <p>Time Bonus: +${gameState.timeLeft * 2} points</p>
            <p>Coin Bonus: +${gameState.coins.length * 5} points</p>
            <p>Total Score: ${gameState.score} points</p>
            ${gameState.currentLevel === 50 ? '<p style="color: #fbc531; font-size: 1.5rem; margin-top: 20px;">🎉 Congratulations! You completed all levels! 🎉</p>' : ''}
        `;
        
        resultsButtons.innerHTML = `
            ${gameState.currentLevel < 50 ? '<button class="menu-btn" id="nextLevelBtn">Next Level</button>' : ''}
            <button class="menu-btn" id="playAgainResultsBtn">Play Again</button>
            <button class="back-btn" id="backToLevelsFromResults">Level Selection</button>
            <button class="back-btn" id="backToMenuFromResults">Main Menu</button>
        `;
    } else {
        resultsContent.innerHTML = `
            <h2>Game Over</h2>
            <p>You ran out of lives!</p>
            <p>Final Score: ${gameState.score} points</p>
            <p>Level Reached: ${gameState.currentLevel}</p>
        `;
        
        resultsButtons.innerHTML = `
            <button class="menu-btn" id="retryLevelBtn">Retry Level</button>
            <button class="back-btn" id="backToLevelsFromResults">Level Selection</button>
            <button class="back-btn" id="backToMenuFromResults">Main Menu</button>
        `;
    }
    
    // Add event listeners to result buttons
    setTimeout(() => {
        if (document.getElementById('nextLevelBtn')) {
            document.getElementById('nextLevelBtn').addEventListener('click', () => {
                startLevel(gameState.currentLevel + 1);
            });
        }
        if (document.getElementById('playAgainResultsBtn')) {
            document.getElementById('playAgainResultsBtn').addEventListener('click', () => {
                startLevel(gameState.currentLevel);
            });
        }
        if (document.getElementById('retryLevelBtn')) {
            document.getElementById('retryLevelBtn').addEventListener('click', () => {
                startLevel(gameState.currentLevel);
            });
        }
        document.getElementById('backToLevelsFromResults').addEventListener('click', showLevelSelection);
        document.getElementById('backToMenuFromResults').addEventListener('click', () => showScreen('startScreen'));
    }, 100);
    
    showScreen('resultsScreen');
}

function pauseGame() {
    gameState.isGameActive = !gameState.isGameActive;
    const pauseBtn = document.getElementById('pauseBtn');
    
    if (gameState.isGameActive) {
        pauseBtn.textContent = 'Pause';
        gameState.timerInterval = setInterval(updateTimer, 1000);
    } else {
        pauseBtn.textContent = 'Resume';
        if (gameState.timerInterval) clearInterval(gameState.timerInterval);
    }
}

function resetLevel() {
    if (!gameState.isGameActive) return;
    
    gameState.timeLeft = getLevelTime();
    gameState.playerPosition = { x: 1, y: 1 };
    generateCollectibles();
    renderMaze();
    updateGameDisplay();
    
    if (gameState.timerInterval) clearInterval(gameState.timerInterval);
    gameState.timerInterval = setInterval(updateTimer, 1000);
}

function updateGameDisplay() {
    document.getElementById('currentLevelDisplay').textContent = gameState.currentLevel;
    document.getElementById('currentScoreDisplay').textContent = gameState.score;
    document.getElementById('currentTimeDisplay').textContent = gameState.timeLeft;
    document.getElementById('currentLivesDisplay').textContent = gameState.lives;
}

// Settings functions
function applyGameSettings() {
    gameState.settings.soundEnabled = document.getElementById('soundToggle').checked;
    gameState.settings.musicEnabled = document.getElementById('musicToggle').checked;
    gameState.settings.difficulty = document.getElementById('difficultySelect').value;
    
    saveGameProgress();
    alert('Settings applied!');
    showScreen('startScreen');
}

function changeTheme(themeId) {
    gameState.settings.theme = themeId;
    const themeColors = getThemeColors(themeId);
    document.body.style.background = `linear-gradient(135deg, ${themeColors.primary}, ${themeColors.secondary})`;
    saveGameProgress();
}

function getThemeColors(themeId) {
    const themes = {
        1: { primary: '#1a1a2e', secondary: '#16213e' },
        2: { primary: '#2c3e50', secondary: '#4a235a' },
        3: { primary: '#0d324d', secondary: '#7f5a83' },
        4: { primary: '#2d3436', secondary: '#636e72' },
        5: { primary: '#1e3c72', secondary: '#2a5298' }
    };
    return themes[themeId] || themes[1];
}

function playSound(soundName) {
    if (gameState.settings.soundEnabled && gameState.sounds[soundName]) {
        gameState.sounds[soundName].currentTime = 0;
        gameState.sounds[soundName].play().catch(e => console.log('Audio play failed:', e));
    }
}

// Save/Load game progress
function saveGameProgress() {
    const gameData = {
        completedLevels: Array.from(gameState.completedLevels),
        settings: gameState.settings,
        highScore: Math.max(gameState.score, localStorage.getItem('mazeRunnerHighScore') || 0)
    };
    localStorage.setItem('mazeRunnerProgress', JSON.stringify(gameData));
}

function loadGameProgress() {
    const savedData = localStorage.getItem('mazeRunnerProgress');
    if (savedData) {
        const gameData = JSON.parse(savedData);
        gameState.completedLevels = new Set(gameData.completedLevels);
        gameState.settings = gameData.settings;
        
        // Apply loaded settings
        document.getElementById('soundToggle').checked = gameState.settings.soundEnabled;
        document.getElementById('musicToggle').checked = gameState.settings.musicEnabled;
        document.getElementById('difficultySelect').value = gameState.settings.difficulty;
        
        const activeTheme = document.querySelector(`.theme[data-theme="${gameState.settings.theme}"]`);
        if (activeTheme) {
            document.querySelectorAll('.theme').forEach(t => t.classList.remove('active'));
            activeTheme.classList.add('active');
            changeTheme(gameState.settings.theme);
        }
    }
}

// Initialize game when page loads
window.addEventListener('load', initGame);