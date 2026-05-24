// GANTI PASSWORD DI SINI
// Contoh: kalau tanggal jadian 12 Agustus, bisa pakai "1208"
const correctCode = "1208";

const questions = [
  "Apa hal pertama yang kamu ingat tentang kita?",
  "Momen paling lucu yang pernah kita alami apa?",
  "Hal kecil apa yang bikin kamu ngerasa disayang?",
  "Kalau kita punya satu hari bebas, kamu mau kita ngapain?",
  "Satu janji kecil yang pengen kamu jaga bareng aku apa?"
];

let questionIndex = 0;
let score = 0;
let gameTimer = null;

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");
}

function goToPasscode() {
  playMusic();
  showScreen("passcode");
}

function checkCode() {
  const input = document.getElementById("codeInput").value.trim();
  const wrongText = document.getElementById("wrongText");

  if (input === correctCode) {
    wrongText.textContent = "";
    showScreen("main");
  } else {
    wrongText.textContent = "Kode salah. Coba inget tanggal spesial kita ya ♡";
  }
}

function playMusic() {
  const music = document.getElementById("bgMusic");
  music.volume = 0.55;

  music.play().catch(() => {
    console.log("Browser menahan autoplay sampai user klik.");
  });
}

function showPage(id) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active-page");
  });

  document.getElementById(id).classList.add("active-page");
}

function nextQuestion() {
  questionIndex = (questionIndex + 1) % questions.length;
  document.getElementById("questionBox").textContent = questions[questionIndex];
}

function startGame() {
  score = 0;
  document.getElementById("score").textContent = score;

  const gameArea = document.getElementById("gameArea");
  gameArea.innerHTML = "";

  if (gameTimer) clearInterval(gameTimer);

  const spawnHeart = () => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = "💗";

    const maxX = gameArea.clientWidth - 45;
    const maxY = gameArea.clientHeight - 45;

    heart.style.left = Math.random() * maxX + "px";
    heart.style.top = Math.random() * maxY + "px";

    heart.onclick = () => {
      score++;
      document.getElementById("score").textContent = score;
      heart.remove();
    };

    gameArea.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 900);
  };

  gameTimer = setInterval(spawnHeart, 650);

  setTimeout(() => {
    clearInterval(gameTimer);
    gameArea.innerHTML = `<div style="padding: 40px; font-size: 22px; font-weight: bold;">
      Game selesai! Score kamu: ${score} 💗
    </div>`;
  }, 15000);
}
