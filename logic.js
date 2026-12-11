let score = 0; 
let obstacleC = 580;
let isGameOver = false;

const player = document.getElementById("player");

document.getElementById("scorev").textContent = score;

function jump() {
    if (player.classList.contains("jump")  ||  isGameOver) return;

    player.classList.add("jump");

    setTimeout(() => {
player.classList.remove("jump");
}, 500);
}

document.addEventListener("keydown", (event) => {
    if (event.code === "Space" || event.code === "ArrowUp" ) {
        jump();
    }
});

// ts too hard for me :(


const obstacle = document.getElementById("obstacles");
const scoreDisplay = document.getElementById("scorev");

scoreDisplay.textContent = score;

const restartBtn = document.getElementById("restart");
let gameLoop;

function startGame () {
    clearInterval(gameLoop);
    restartBtn.blur();
    score = 0;
    obstacleC = 580;
    isGameOver = false;
    scoreDisplay.textContent = score;
    obstacle.style.left = obstacleC + "px";
    player.classList.remove("jump");
    gameLoop = setInterval(() => {
    obstacleC -= 4;
    obstacle.style.left = obstacleC + "px";

    if (obstacleC < -20) {
        obstacleC = 600;
        score++;
        scoreDisplay.textContent = score;
    }
        const playerBottom = parseInt(window.getComputedStyle(player).getPropertyValue("bottom"))
if (obstacleC < 80 && obstacleC > 30 && playerBottom < 40) {
    isGameOver = true;
    clearInterval(gameLoop);
    alert("Game Over! Final Score: " + score);

    }
}, 20);
}
