const player = document.getElementById("player");
const restartBtn = document.getElementById("restart");
const aimLine = document.getElementById("aimLine");
let aimAngle = 0;
const bullet = document.getElementById("bullet");
const ammoDisplay = document.getElementById("ammo");
let ammo = 10;
let bulletActive = false;
let bulletX = 0;
let bulletY = 0;
let bulletVX = 0;
let bulletVY = 0;
let playerY = 156;
const bulletSpeed = 12;
const playerSpeed = 5;
const keys = {};
let gameLoop ;

document.addEventListener("keydown", (event) => {
    keys[event.code] = true;
    if (event.code === "Space" && !bulletActive && ammo > 0) {
        ammo--;
        ammoDisplay.textContent = ammo;
        bulletActive = true;
        bulletX = 82;
        bulletY = playerY + 24;
        const radians = (aimAngle * Math.PI) / 180;
        bulletVX = Math.cos(radians) * bulletSpeed;
        bulletVY = Math.sin(radians) * bulletSpeed;
        bullet.style.right = bulletX + "px";
        bullet.style.bottom = bulletY + "px";
        bullet.style.display = "block";
    }


});

document.addEventListener("keyup", (event) => {
    keys[event.code] = false;
});

function startGame() {
    clearInterval(gameLoop);
    restartBtn.blur();
    playerY = 156;
    player.style.bottom = playerY + "px";
    aimAngle = 0;
    ammo = 10;
    ammoDisplay.textContent = ammo;
    bulletActive = false;
    bullet.style.display = "none";
    gameLoop = setInterval(() => {
        if (keys["KeyW"] && playerY < 312) {
            playerY += playerSpeed;
        }
        if (keys["KeyS"] && playerY > 0) {
            playerY -= playerSpeed;
        }
        player.style.bottom = playerY + "px";
       
        if (keys["ArrowUp"] && aimAngle < 40) {
            aimAngle += 2;
        }
         if (keys["ArrowDown"] && aimAngle > -40) {
            aimAngle -= 2;
        }
        
        aimLine.style.transform = `rotate(${aimAngle}deg)`;
        if (bulletActive) {
            bulletX += bulletVX;
            bulletY += bulletVY;
            bullet.style.right = bulletX + "px";
            bullet.style.bottom = bulletY + "px";

            if (bulletX > 700 || bulletY > 360 || bulletY < 0) {
                bulletActive = false;
                bullet.style.display = "none";
            }
        }
    }, 20);

}

restartBtn.addEventListener("click", startGame);
startGame ();
