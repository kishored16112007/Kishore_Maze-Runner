Game Title: Maze Runner
Team Members: 
          *Abhuday- HTML/CSS
          *Haasini- Javascript and game logic
          *Kishore- DOM manipulation and debugging
🎯 Objective:

In this exercise, you will practice working with HTML5, CSS3, and JavaScript to create an interactive browser-based maze game. You will build a complete gaming experience with multiple levels, game modes, and user interactions.

🎮 Concepts Covered:

HTML5:
Semantic structure and game layout

Multiple screen management

Form elements for settings

CSS3:
Flexbox and Grid layouts

CSS animations and transitions

Responsive design principles

Gradient backgrounds and modern styling

JavaScript:
Game State Management - Variables, objects, and arrays

DOM Manipulation - Dynamic element creation and updates

Event Handling - Keyboard controls and button interactions

Functions - Modular code organization

Algorithms - Maze generation using recursive backtracking

Local Storage - Progress saving and loading

Audio API - Sound effects implementation

🕹️ Problem Statement:
Create a JavaScript maze game that:

Manages multiple game screens: Start, Level Selection, Game, Results, Settings

Generates dynamic mazes using different algorithms

Handles user input through keyboard controls

Tracks game state including score, time, lives, and level progress

Provides visual feedback with animations and transitions

Saves player progress using localStorage

Offers customization through settings and themes

📋 Tasks:
1. Game Structure & Screens
javascript
// Screen Management
function showScreen(screenName) {
    // Hide all screens, show target screen
}

// Implement screens:
// - Start Screen (main menu)
// - Level Selection (50 levels grid)
// - Game Modes Selection
// - Game Screen (play area)
// - Results Screen (win/lose)
// - Settings Screen
// - Instructions Screen
2. Maze Generation Algorithms
javascript
// a) Classic Maze (Recursive Backtracking)
function carvePassages(x, y) {
    // Uses depth-first search to generate perfect mazes
}

// b) Spiral Maze
function generateSpiralMaze() {
    // Creates circular maze patterns
}

// c) Island Maze  
function generateIslandMaze() {
    // Multiple connected areas with bridges
}

// d) Open Field Maze
function generateOpenMaze() {
    // More open space with random obstacles
}
3. Game Logic Functions
javascript
// a) Player Movement
function movePlayer(dx, dy) {
    // Handle collision detection and valid moves
}

// b) Game State Management
function updateGameState() {
    // Track score, time, lives, collectibles
}

// c) Collision Detection
function checkCollisions(x, y) {
    // Coins, traps, power-ups, exit
}
4. UI Components
javascript
// a) Level Selection Grid
function generateLevelSelection() {
    // Create 50 level buttons with completion status
}

// b) Game Rendering
function renderMaze() {
    // Dynamically create maze elements
}

// c) Settings Management
function applyGameSettings() {
    // Handle sound, difficulty, theme preferences
}
🧪 Test Case Summary:
1. Screen Management
✅ Start screen displays correctly

✅ Navigation between screens works

✅ Back buttons function properly

2. Maze Generation
✅ All 4 game modes generate valid mazes

✅ Player can always reach exit

✅ Mazes are different each time

3. Game Mechanics
✅ Player moves with arrow keys/WASD

✅ Collision detection works (walls block movement)

✅ Collectible items function correctly

✅ Timer counts down properly

✅ Lives system works

4. Progress Tracking
✅ Levels unlock sequentially

✅ Score calculates correctly

✅ Progress saves to localStorage

✅ Settings persist between sessions

5. UI/UX
✅ Responsive design works on different screens

✅ Animations and transitions are smooth

✅ Visual feedback for all interactions

✅ Themes apply correctly

📁 Submission Guidelines:
Edit only these three files:

index.html - Game structure and screens

style.css - Styling and animations

game.js - Game logic and functionality

All game features must work correctly

Code should be clean, commented, and organized

📊 Evaluation Criteria:
Code Quality (40%)
Proper variable and function naming

Modular code organization

Comments and documentation

Error handling

Functionality (40%)
All game features work as specified

Smooth gameplay experience

Proper state management

No console errors

User Experience (20%)
Intuitive controls and navigation

Visual appeal and polish

Responsive design

Performance optimization

🎮 Example Game Flow:
text
Start Screen 
    ↓
Level Selection (Choose Level 1-50)
    ↓
Game Screen
    ├── Navigate maze with arrow keys
    ├── Collect coins (+points, +time)
    ├── Avoid traps (-time)
    ├── Use power-ups (bonuses)
    └── Reach exit before time runs out
    ↓
Results Screen
    ├── Level Complete! (if won)
    ├── Game Over (if lost)
    └── Options: Next Level / Retry / Level Select / Main Menu
💡 Development Tips
Phase 1: Foundation
Set up basic HTML structure with all screens

Implement screen navigation system

Create basic CSS layout and styling

Phase 2: Core Gameplay
Implement maze generation (start with Classic mode)

Add player movement and collision detection

Create game loop and state management

Phase 3: Features & Polish
Add collectibles (coins, traps, power-ups)

Implement scoring and progression systems

Add sound effects and animations

Create settings and customization options

Phase 4: Testing & Refinement
Test all game modes and levels

Ensure responsive design works

Optimize performance

Fix any bugs or issues

🚀 Expected Output:
A fully functional maze game with:

50 unlockable levels across 4 game modes

Complete menu system with navigation

Progress saving and settings persistence

Professional UI with animations and sound

Responsive design for all device sizes

Github Repository URL : https://github.com/kishored16112007/Kishore_Maze-Runner.git