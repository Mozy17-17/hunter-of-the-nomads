let score = 0; 
let obstacleC = 580;
let isGameOver = false;

const obstacleTypes = [
    {width: 20, height:40, bottom: 0, color: "green"},
    {width: 45, height: 30, bottom: 0, color: "green"},
    {width: 15, height: 65, bottom: 0, color: "green"},
    {width: 35, height: 50, bottom: 0, color: "green"},
    {width: 30, height: 25, bottom: 0, color: "green"},
]




const player = document.getElementById("player");

document.getElementById("scorev").textContent = score;

function jump() {
    if (player.classList.contains("jump")  ||  isGameOver) return;

    player.classList.add("jump");

    setTimeout(() => {
player.classList.remove("jump");
}, 900);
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

let currentObstacle = obstacleTypes[0];

function spawnObstacle() {
    const randomIndex = Math.floor(Math.random() * obstacleTypes.length);
    currentObstacle = obstacleTypes[randomIndex];

    obstacle.style.width = currentObstacle.width + "px";
    obstacle.style.height = currentObstacle.height + "px";
    obstacle.style.bottom = currentObstacle.bottom + "px";

    if (currentObstacle.image) {
        obstacle.style.backgroundImage = `url('${currentObstacle.image}')`;
        obstacle.style.backgroundSize = "cover";
        obstacle.style.backgroundColor = "transparent";
    } else {
        obstacle.style.backgroundImage = "none";
        obstacle.style.backgroundColor = currentObstacle.color;
    }
}


function startGame () {
    clearInterval(gameLoop);
    restartBtn.blur();
    score = 0;
    obstacleC = 580;
    isGameOver = false;
    scoreDisplay.textContent = score;
    obstacle.style.left = obstacleC + "px";
    player.classList.remove("jump");
    spawnObstacle();
    gameLoop = setInterval(() => {
    obstacleC -= 4;
    

    if (obstacleC < -currentObstacle.width) {
        obstacleC = 600;
        spawnObstacle();
        score++;
        scoreDisplay.textContent = score;
    }
obstacle.style.left = obstacleC + "px";

const playerBottom = parseInt(window.getComputedStyle(player).getPropertyValue("bottom"));
const playerHeight = 50;

const hitX = obstacleC < 80 && (obstacleC + currentObstacle.width) > 50;
const hitY = playerBottom < (currentObstacle.bottom + currentObstacle.height) && (playerBottom + playerHeight) > currentObstacle.bottom;

if (hitX && hitY) {
        
    isGameOver = true;
    clearInterval(gameLoop);
    alert("Game Over! Final Score: " + score);

    }
}, 20);
}

restartBtn.addEventListener("click", startGame);
startGame();

