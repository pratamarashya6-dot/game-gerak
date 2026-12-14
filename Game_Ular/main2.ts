// 1. Mengambil Canvas
const canvas = document.getElementById("gameCanvas") as HTMLCanvasElement;
const ctx = canvas.getContext("2d");

// 2. Mengatur kondisi awal game
let panjangUlar = 3;
let nyawa = 3;
let skor = 0;
let gameOver = false;
let arah = "kanan";

// 3. Membuat tipe data posisi
type Posisi = {
    x: number;
    y: number;
};

// 4. Membuat tubuh ular
let tubuhUlar: Posisi[] = [
    { x: 200, y: 200 },
    { x: 180, y: 200 },
    { x: 160, y: 200 }
];

// 5. Membuat posisi apel secara acak
function posisiAcak(): number {
    return Math.floor(Math.random() * 20) * 20;
}

let apel: Posisi = {
    x: posisiAcak(),
    y: posisiAcak()
};

// 6. Menggambar background
function gambarBackground() {
    if (!ctx) return;

    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// 7. Menggambar ular
function gambarUlar() {
    if (!ctx) return;

    tubuhUlar.forEach((bagian, index) => {
        ctx.fillStyle = index === 0 ? "red" : "white";
        ctx.fillRect(bagian.x, bagian.y, 20, 20);
    });
}

// 8. Menggambar apel
function gambarApel() {
    if (!ctx) return;

    ctx.fillStyle = "red";
    ctx.fillRect(apel.x, apel.y, 20, 20);
}

// 9. Menggerakkan ular
function gerakUlar() {
    if (gameOver) return;

    let kepala: Posisi = {
        x: tubuhUlar[0].x,
        y: tubuhUlar[0].y
    };

    switch (arah) {
        case "atas":
            kepala.y -= 20;
            break;

        case "bawah":
            kepala.y += 20;
            break;

        case "kiri":
            kepala.x -= 20;
            break;

        case "kanan":
            kepala.x += 20;
            break;
    }

    // 10. Memeriksa tabrakan dengan batas Canvas
    if (
        kepala.x < 0 ||
        kepala.x >= canvas.width ||
        kepala.y < 0 ||
        kepala.y >= canvas.height
    ) {
        nyawa--;

        console.log("Nyawa tersisa:", nyawa);

        if (nyawa <= 0) {
            gameOver = true;
            console.log("Game Over!");
        } else {
            tubuhUlar = [
                { x: 200, y: 200 },
                { x: 180, y: 200 },
                { x: 160, y: 200 }
            ];

            arah = "kanan";
        }

        return;
    }

    // 11. Menambahkan kepala ular
    tubuhUlar.unshift(kepala);

    // 12. Memeriksa apakah ular memakan apel
    if (
        kepala.x === apel.x &&
        kepala.y === apel.y
    ) {
        skor += 10;
        panjangUlar++;

        apel.x = posisiAcak();
        apel.y = posisiAcak();

        console.log("Makan apel!");
        console.log("Skor:", skor);

    } else {
        tubuhUlar.pop();
    }
}

// 13. Mengatur tombol keyboard
window.addEventListener("keydown", (event) => {

    switch (event.key) {
        case "ArrowUp":
            if (arah !== "bawah") arah = "atas";
            break;

        case "ArrowDown":
            if (arah !== "atas") arah = "bawah";
            break;

        case "ArrowLeft":
            if (arah !== "kanan") arah = "kiri";
            break;

        case "ArrowRight":
            if (arah !== "kiri") arah = "kanan";
            break;

        default:
            return;
    }

    event.preventDefault();
});

// 14. Menjalankan game
function gameLoop() {
    if (!ctx) return;

    gerakUlar();

    gambarBackground();
    gambarUlar();
    gambarApel();

    // Menampilkan skor dan nyawa
    ctx.fillStyle = "white";
    ctx.font = "16px Arial";

    ctx.fillText("Skor: " + skor, 10, 20);
    ctx.fillText("Nyawa: " + nyawa, 300, 20);

    // Menampilkan Game Over
    if (gameOver) {
        ctx.fillStyle = "red";
        ctx.font = "30px Arial";
        ctx.fillText("GAME OVER", 110, 200);
    }
}

// 15. Mengulang game setiap 200 milidetik
setInterval(gameLoop, 200);