const frog = document.getElementById("frog");
const obstacle = document.getElementById("obstacle");
const scoreText = document.getElementById("score");

let isJumping = false;
let score = 0;
let gameOver = false;

// Fungsi lompat
function jump() {
  if (isJumping || gameOver) return;

  isJumping = true;
  frog.classList.add("jump");

  setTimeout(() => {
    frog.classList.remove("jump");
    isJumping = false;
  }, 500);
}

// Kontrol keyboard & klik
document.addEventListener("keydown", jump);
document.addEventListener("click", jump);

// Deteksi tabrakan & skor
const gameLoop = setInterval(() => {
  if (gameOver) return;

  const frogBottom = parseInt(
    window.getComputedStyle(frog).getPropertyValue("bottom")
  );

  const obstacleLeft = obstacle.getBoundingClientRect().left;
  const frogLeft = frog.getBoundingClientRect().left;

  // Cek tabrakan
  if (
    obstacleLeft < frogLeft + 40 &&
    obstacleLeft > frogLeft &&
    frogBottom < 40
  ) {
    gameOver = true;
    obstacle.style.animation = "none";
    alert("Game Over!\nSkor kamu: " + score);
    location.reload(); // restart game
  }

  score++;
  scoreText.innerText = "Skor: " + score;
}, 100);