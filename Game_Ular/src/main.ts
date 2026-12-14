const canvas = document.getElementById("gameCanvas") as HTMLCanvasElement;
const ctx = canvas.getContext("2d");

if (!ctx) {
  throw new Error("Canvas context tidak ditemukan!");
}

canvas.width = 400;
canvas.height = 400;

ctx.fillStyle = "black";
ctx.fillRect(0, 0, 400, 400);

ctx.fillStyle = "lime";
ctx.fillRect(190, 190, 20, 20);

const namaPemain: string = "Rashya"
let skor : number = 0;
let nyawa: number =3;
let levelgame: number= 1;
let gameover: boolean= false;
let pause: boolean = false;

let tubuhUlar =[
{x: 202, y: 200}, // kepala ular
{x: 180, y: 200}, // badan ular
{x: 160, y: 200}  //ekor ular
];

ctx.fillStyle= "red";
// index 0,1,2
// kepala
// ukuran 18*18 memberikan jeda ular
ctx.fillRect(tubuhUlar[0].x, tubuhUlar[0].y, 18,10);

// badan Ular
ctx.fillStyle= "lime";
ctx.fillRect(tubuhUlar [1].x, tubuhUlar[1].y, 18, 18);
ctx.fillRect(tubuhUlar[2].x, tubuhUlar[2].y, 18,18);

// ekor Ular
ctx.fillRect(tubuhUlar[3].x, tubuhUlar [3].y, 18,18);

console.log("====== DATA PEMAIN ======")
console.log("Nama peman: " , namaPemain)
console.log("skor" , skor)
console.log("Level game", levelgame)
console.log("Game over", gameover)
console.log("Pause", pause)
console.log("nyawa",nyawa)
skor = 100;
levelgame= 0;
console.log("nama pemain", namaPemain)
console.log("skor" , skor)
console.log("level game", levelgame)
console.log("Game over", gameover)
console.log("nyawa", nyawa)
console.log("Pause", pause)