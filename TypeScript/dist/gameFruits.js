// ===================================
// FRUIT CATCH GAME
// ===================================

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreText = document.getElementById("score");
const levelText = document.getElementById("level");
const missedText = document.getElementById("missed");

const playerInput = document.getElementById("playerName");

const gameMessage = document.getElementById("gameMessage");
const startButton = document.getElementById("startButton");


// ===================================
// VARIABEL GAME
// ===================================

let score = 0;
let level = 1;
let missed = 0;

let gameOver = true;

let fruits = [];


// ===================================
// KERANJANG
// ===================================

const basket = {
    x: 350,
    y: 425,
    width: 100,
    height: 55,
    speed: 7
};


// ===================================
// KONTROL KEYBOARD
// ===================================

let leftPressed = false;
let rightPressed = false;


// ===================================
// DAFTAR BUAH
// ===================================

const fruitTypes = [
    "🍎",
    "🍊",
    "🍇",
    "🍓",
    "🍌",
    "🍉",
    "🍍",
    "🥝"
];


// ===================================
// EVENT KEYBOARD
// ===================================

document.addEventListener("keydown", (event) => {

    if (document.activeElement === playerInput) {
        return;
    }

    if (
        event.key === "ArrowLeft" ||
        event.key.toLowerCase() === "a"
    ) {
        leftPressed = true;
        event.preventDefault();
    }

    if (
        event.key === "ArrowRight" ||
        event.key.toLowerCase() === "d"
    ) {
        rightPressed = true;
        event.preventDefault();
    }

});

document.addEventListener("keyup", (event) => {

    if (
        event.key === "ArrowLeft" ||
        event.key.toLowerCase() === "a"
    ) {
        leftPressed = false;
    }

    if (
        event.key === "ArrowRight" ||
        event.key.toLowerCase() === "d"
    ) {
        rightPressed = false;
    }

});


// ===================================
// BACKGROUND GAME
// ===================================

function drawBackground() {

    const gradient = ctx.createLinearGradient(
        0, 0, 0, canvas.height
    );

    gradient.addColorStop(0, "#7dd3fc");
    gradient.addColorStop(0.65, "#bbf7d0");
    gradient.addColorStop(1, "#4ade80");

    ctx.fillStyle = gradient;

    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Matahari
    ctx.fillStyle = "#fde047";

    ctx.beginPath();
    ctx.arc(700, 75, 40, 0, Math.PI * 2);
    ctx.fill();

    // Awan
    ctx.font = "55px Arial";

    ctx.fillText("☁️", 70, 90);
    ctx.fillText("☁️", 350, 70);
    ctx.fillText("☁️", 550, 145);

    // Rumput
    ctx.fillStyle = "#15803d";
    ctx.fillRect(0, 475, canvas.width, 25);

    // Pohon
    ctx.font = "65px Arial";

    ctx.fillText("🌳", 5, 455);
    ctx.fillText("🌳", 710, 455);

}


// ===================================
// GAMBAR KERANJANG
// ===================================

function drawBasket() {

    ctx.save();

    ctx.fillStyle = "#92400e";

    ctx.beginPath();

    ctx.moveTo(basket.x, basket.y);

    ctx.lineTo(
        basket.x + basket.width,
        basket.y
    );

    ctx.lineTo(
        basket.x + basket.width - 12,
        basket.y + basket.height
    );

    ctx.lineTo(
        basket.x + 12,
        basket.y + basket.height
    );

    ctx.closePath();

    ctx.fill();

    ctx.strokeStyle = "#fbbf24";
    ctx.lineWidth = 5;

    ctx.stroke();

    ctx.font = "25px Arial";

    ctx.fillText("🍎", basket.x + 15, basket.y + 35);
    ctx.fillText("🍊", basket.x + 50, basket.y + 35);

    ctx.restore();

}


// ===================================
// MEMBUAT BUAH ACAK
// ===================================

function createFruit() {

    const randomX = Math.random() * (canvas.width - 40);

    const randomFruit = fruitTypes[
        Math.floor(Math.random() * fruitTypes.length)
    ];

    const fruit = {

        x: randomX,
        y: -40,
        speed: 2 + level * 0.6,
        emoji: randomFruit,
        size: 35

    };

    fruits.push(fruit);

}


// ===================================
// GAMBAR BUAH
// ===================================

function drawFruits() {

    fruits.forEach((fruit) => {

        ctx.font = `${fruit.size}px Arial`;

        ctx.fillText(
            fruit.emoji,
            fruit.x,
            fruit.y
        );

    });

}


// ===================================
// GERAK KERANJANG
// ===================================

function moveBasket() {

    if (leftPressed) {
        basket.x -= basket.speed;
    }

    if (rightPressed) {
        basket.x += basket.speed;
    }

    if (basket.x < 0) {
        basket.x = 0;
    }

    if (basket.x + basket.width > canvas.width) {
        basket.x = canvas.width - basket.width;
    }

}


// ===================================
// GERAK BUAH
// ===================================

function moveFruits() {

    for (let i = fruits.length - 1; i >= 0; i--) {

        const fruit = fruits[i];

        fruit.y += fruit.speed;

        // Buah tertangkap
        if (
            fruit.y >= basket.y &&
            fruit.y <= basket.y + basket.height &&
            fruit.x + fruit.size > basket.x &&
            fruit.x < basket.x + basket.width
        ) {

            score += 10;

            fruits.splice(i, 1);

            updateScore();

        }

        // Buah terlewat
        else if (fruit.y > canvas.height) {

            missed++;

            fruits.splice(i, 1);

            updateMissed();

            if (missed >= 5) {
                endGame();
                return;
            }

        }

    }

}


// ===================================
// UPDATE SCORE DAN LEVEL
// ===================================

function updateScore() {

    scoreText.textContent = score;

    level = Math.floor(score / 100) + 1;

    levelText.textContent = level;

}


// ===================================
// UPDATE MISSED
// ===================================

function updateMissed() {

    missedText.textContent = `${missed} / 5`;

}


// ===================================
// GAME LOOP
// ===================================

let animationFrame;
let lastFruitTime = 0;

function gameLoop(timestamp = 0) {

    if (gameOver) {
        return;
    }

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    drawBackground();

    moveBasket();

    moveFruits();

    drawFruits();

    drawBasket();

    // Kecepatan kemunculan buah berdasarkan level
    const fruitInterval = Math.max(
        350,
        1200 - (level - 1) * 120
    );

    if (timestamp - lastFruitTime > fruitInterval) {

        createFruit();

        lastFruitTime = timestamp;

    }

    if (!gameOver) {
        animationFrame = requestAnimationFrame(gameLoop);
    }

}


// ===================================
// MEMULAI GAME
// ===================================

function startGame() {

    const playerName = playerInput.value.trim();

    if (playerName === "") {

        alert("Silakan masukkan nama terlebih dahulu!");

        playerInput.focus();

        return;

    }

    score = 0;
    level = 1;
    missed = 0;

    fruits = [];

    basket.x = 350;

    leftPressed = false;
    rightPressed = false;

    gameOver = false;

    lastFruitTime = 0;

    updateScore();
    updateMissed();

    gameMessage.style.display = "none";

    cancelAnimationFrame(animationFrame);

    animationFrame = requestAnimationFrame(gameLoop);

}


// ===================================
// GAME OVER
// ===================================

function endGame() {

    gameOver = true;

    cancelAnimationFrame(animationFrame);

    const playerName = playerInput.value.trim();

    saveLeaderboard(playerName, score);

    gameMessage.innerHTML = `

        <h2>💀 GAME OVER!</h2>

        <p>Halo, ${playerName}!</p>

        <p>🏆 Score kamu: ${score}</p>

        <p>⭐ Level terakhir: ${level}</p>

        <p>❌ Buah terlewat: ${missed} / 5</p>

        <p>
            Alasan Game Over:
            Kamu gagal menangkap buah sebanyak 5 kali!
        </p>

        <button id="restartButton">
            MAIN LAGI
        </button>

    `;

    gameMessage.style.display = "flex";

    document.getElementById("restartButton")
        .addEventListener("click", startGame);

    leftPressed = false;
    rightPressed = false;

}


// ===================================
// MENYIMPAN LEADERBOARD
// ===================================

function saveLeaderboard(name, finalScore) {

    const oldData = localStorage.getItem("fruitLeaderboard");

    let leaderboard = oldData
        ? JSON.parse(oldData)
        : [];

    leaderboard.push({
        name: name,
        score: finalScore
    });

    leaderboard.sort((a, b) => b.score - a.score);

    leaderboard = leaderboard.slice(0, 5);

    localStorage.setItem(
        "fruitLeaderboard",
        JSON.stringify(leaderboard)
    );

    showLeaderboard();

}


// ===================================
// MENAMPILKAN LEADERBOARD
// ===================================

function showLeaderboard() {

    const data = localStorage.getItem("fruitLeaderboard");

    const leaderboard = data
        ? JSON.parse(data)
        : [];

    leaderboardList.innerHTML = "";

    if (leaderboard.length === 0) {

        leaderboardList.innerHTML =
            "<p>Belum ada pemain.</p>";

        return;

    }

    leaderboard.forEach((player, index) => {

        const item = document.createElement("div");

        item.className = "leaderboard-item";

        const rank = document.createElement("span");
        rank.className = "rank";
        rank.textContent = `#${index + 1}`;

        const name = document.createElement("span");
        name.textContent = player.name;

        const playerScore = document.createElement("span");
        playerScore.textContent = `${player.score} pts`;

        item.append(rank, name, playerScore);

        leaderboardList.appendChild(item);

    });

}


// ===================================
// TOMBOL START
// ===================================

startButton.addEventListener("click", startGame);


// ===================================
// TAMPILKAN LEADERBOARD
// ===================================

showLeaderboard();

drawBackground();
drawBasket();