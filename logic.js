const player = document.getElementById("player");
const restartBtn = document.getElementById("restart");
let playerY = 156;
const playerSpeed = 5;
const keys = {};
let gameLoop ;

document.addEventListener("keydown", (event) => {
    keys[event.code] = false;
});

function startgame() {
    clearInterval(gameLoop);
    restartBtn.blur();
    playerY = 156;
    player.style.bottom = playerY + "px";

    gameLoop = setInetrval(() => {
        if (keys["keyW"] && playerY < 312) {
            playerY += playerSpeed;
        }
        if (keys["keyS" && playerY > 0]) {
            playerY -= playerSpeed;
        }
        player.style.bottom = playerY + "px";
    }, 20);

}

restartBtn.addEventListener("click", startGame);
startGame ();