// Game state variables
let lotion = 0;
let babyOil = 0;
let babyOilPerSecond = 0;
let lastTime = performance.now();

// DOM elements
const diddy = document.getElementById('diddy');
const lotionDisplay = document.getElementById('lotion');
const babyOilDisplay = document.getElementById('babyOil');
const babyOilPerSecondDisplay = document.getElementById('babyOilPerSecond');
const quitButton = document.getElementById('quit');

// Cookie functions
function saveGame() {
    const gameData = {
        lotion,
        babyOil,
        babyOilPerSecond,
        lastTime: Date.now()
    };
    document.cookie = `diddyGameSave=${JSON.stringify(gameData)};max-age=31536000;path=/`;
}

function loadGame() {
    const cookies = document.cookie.split(';');
    const gameCookie = cookies.find(cookie => cookie.trim().startsWith('diddyGameSave='));
    
    if (gameCookie) {
        const gameData = JSON.parse(gameCookie.split('=')[1]);
        lotion = gameData.lotion;
        babyOil = gameData.babyOil;
        babyOilPerSecond = gameData.babyOilPerSecond;
        
        // Calculate offline progress
        const timeDiff = (Date.now() - gameData.lastTime) / 1000; // in seconds
        babyOil += babyOilPerSecond * timeDiff;
        
        updateStats();
    }
}

// Load saved game on start
loadGame();

function updateStats() {
    lotionDisplay.textContent = lotion;
    babyOilDisplay.textContent = babyOil.toFixed(2);
    babyOilPerSecondDisplay.textContent = babyOilPerSecond.toFixed(2);
}

function clickDiddy() {
    lotion++;
    updateStats();
    saveGame();
}

function buyUpgrade(type) {
    if (type === 1 && lotion >= 10) { // Party Supplies
        lotion -= 10;
        babyOilPerSecond += 0.1;
    } else if (type === 2 && lotion >= 50) { // VIP Lounge
        lotion -= 50;
        babyOilPerSecond += 0.5;
    } else if (type === 3 && lotion >= 100) { // Luxury Spa
        lotion -= 100;
        babyOilPerSecond += 1.0;
    } else if (type === 4 && lotion >= 200) { // Diddy's Mansion
        lotion -= 200;
        babyOilPerSecond += 2.0;
    } else {
        alert('Not enough lotion or invalid upgrade!');
        return;
    }
    updateStats();
    saveGame();
}

function updateGame() {
    const currentTime = performance.now();
    const deltaTime = (currentTime - lastTime) / 1000; // Convert to seconds
    lastTime = currentTime;
    babyOil += babyOilPerSecond * deltaTime;
    updateStats();
    
    // Auto-save every 30 seconds
    if (Math.floor(currentTime / 1000) % 30 === 0) {
        saveGame();
    }
    
    requestAnimationFrame(updateGame);
}

diddy.addEventListener('click', clickDiddy);
quitButton.addEventListener('click', () => {
    alert(`Final Score - Lotion: ${lotion}, Baby Oil: ${babyOil.toFixed(2)}`);
    window.close(); // Note: May not work in all browsers
});

updateStats();
requestAnimationFrame(updateGame);