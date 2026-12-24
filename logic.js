const player = document.getElementById("player");
const restartButton = document.getElementById("restart");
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
const enemy = document.getElementById("enemy");
const enemyHpFill = document.getElementById("enemy-hpFill");
const scoreDisplay = document.getElementById("scorev");

let enemyY = 156;
let enemyDir = 2;
let enemyHp = 100;
let kills = 0;
const enemyBullet = document.getElementById("enemy-bullet");
const heartsDisplay = document.getElementById("hearts");

let hearts = 3;
let enemyBulletActive = false;
let enemyBulletX = 0;
let enemyBulletY = 0;
let enemyBulletVX = 0;
let enemyBulletVY = 0;
const enemyBulletSpeed = 8;
let enemyShootTimer = 0;
const playerSpeed = 5;
const keys = {};
let gameLoop ;
const levelDisplay = document.getElementById("level");
const pauseMenu = document.getElementById("pause-menu");
const pauseButton = document.getElementById("pause-button");
const resumebutton = document.getElementById("resume-button");
const volumeButton = document.getElementById("volume-button");

let isPaused = false;
let isMuted = false;

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playBulletShot(isPlayer = true) {
    if (isMuted) return;
    if (audioCtx.state === "suspended") audioCtx.resume();

    const duration = 0.1;
    const buffersize = audioCtx.sampleRate * duration;
    const buffer = audioCtx.createBuffer(1, buffersize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let sss = 0; sss < buffersize; sss++) {
        data[sss] = (Math.random() * 2-1) * (1 - sss / buffersize);
    }

    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = isPlayer ? 1500:800;

    const gain = audioCtx.createGain();
    gain.gain.value = isPlayer ? 0.25 : 0.15;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    noise.start();
}
// continue 
function togglePause() {
    isPaused = !isPaused;
    pauseMenu.style.display = isPaused ? "flex" : "none";
}                           

pauseButton.addEventListener("click", () => {
    pauseButton.blur();
    togglePause();
});

resumebutton.addEventListener("click", () => {
    resumebutton.blur();
    togglePause();
});

volumeButton.addEventListener("click", () => {
    isMuted = !isMuted;
    volumeButton.textContent = isMuted ? "Sound: off" : "Sound: on";
});

document.addEventListener("keydown", (event) => {
    if (event.code === "Escape" || event.code === "KeyP") {
        togglePause();
        return;
    }
    if (isPaused) return;

    keys[event.code] = true;
    if (event.code === "Space" && !bulletActive && ammo > 0) {
        ammo--;
        ammoDisplay.textContent = ammo;
        bulletActive = true;
        bulletX = 82;
        bulletY = playerY + 44;
        const radians = (aimAngle * Math.PI) / 180;
        bulletVX = Math.cos(radians) * bulletSpeed;
        bulletVY = Math.sin(radians) * bulletSpeed;
        bullet.style.right = bulletX + "px";
        bullet.style.bottom = bulletY + "px";
        bullet.style.display = "block";
        playBulletShot(true);
    }
    if (event.code === "KeyR" && ammo < 10) {
        ammo = 10;
        ammoDisplay.textContent = ammo;
    }

});

document.addEventListener("keyup", (event) => {
    keys[event.code] = false;
});

function startGame() {
    clearInterval(gameLoop);
    restartButton.blur();
    isPaused = false;
    pauseMenu.style.display = "none";
    levelDisplay.textContent = "1";
    playerY = 156;
    player.style.bottom = playerY + "px";
    aimAngle = 0;
    ammo = 10;
    ammoDisplay.textContent = ammo;
    bulletActive = false;
    bullet.style.display = "none";
    enemyY = 156;
    enemy.style.bottom = enemyY + "px";
    enemyHp = 100;
    enemyHpFill.style.width = "100%";
    kills = 0;
    scoreDisplay.textContent = kills;
    hearts = 3;
    heartsDisplay.textContent = "❤❤❤";
    enemyBulletActive = false;
    enemyBullet.style.display = "none";
    enemyShootTimer = 0;

    gameLoop = setInterval(() => {
        if (isPaused) return;
        if (keys["KeyW"] && playerY < 280) {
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
        enemyY += enemyDir;
        if (enemyY >= 280 || enemyY <= 0) {
            enemyDir *= -1;
        }
        enemy.style.bottom = enemyY + "px";

        enemyShootTimer++;
        if (enemyShootTimer >= 75 && !enemyBulletActive) {
            enemyShootTimer = 0;
            enemyBulletActive = true;
            enemyBulletX = 84;
            enemyBulletY = enemyY + 34;

            const targetX = 618;
            const targetY = playerY + 34;
            const angle = Math.atan2(targetY - enemyBulletY, targetX - enemyBulletX);

            enemyBulletVX = Math.cos(angle) * enemyBulletSpeed;
            enemyBulletVY = Math.sin(angle) * enemyBulletSpeed;

            enemyBullet.style.left = enemyBulletX + "px";
            enemyBullet.style.bottom = enemyBulletY + "px";
            enemyBullet.style.display = "block";
            playBulletShot(false);
        }

        if (enemyBulletActive) {
            enemyBulletX += enemyBulletVX;
            enemyBulletY += enemyBulletVY;
            enemyBullet.style.left = enemyBulletX + "px";
            enemyBullet.style.bottom = enemyBulletY + "px";

            if (
                enemyBulletX >= 585 &&
                enemyBulletX <= 650 &&
                enemyBulletY >= playerY &&
                enemyBulletY <= playerY + 80
            ) {
                enemyBulletActive = false;
                enemyBullet.style.display = "none";
                hearts--;
                heartsDisplay.textContent = "❤".repeat(hearts);

                if (hearts <= 0) {
                    clearInterval(gameLoop);
                    alert("Game Over!!! Kills: " + kills);
                }
            }
           if (enemyBulletX > 700 || enemyBulletY > 360 || enemyBulletY < 0) {
                enemyBulletActive = false;
                enemyBullet.style.display = "none";
            }
        }

        if (bulletActive) {
            bulletX += bulletVX;
            bulletY += bulletVY;
            bullet.style.right = bulletX + "px";
            bullet.style.bottom = bulletY + "px";
            const bulletLeft = 700 - bulletX;
            if (
                bulletLeft >= 20 &&
                bulletLeft <= 84 &&
                bulletY >= enemyY &&
                bulletY <= enemyY + 80
            ) {
                bulletActive = false;
                bullet.style.display = "none";
                enemyHp -= 50;
                enemyHpFill.style.width = enemyHp + "%";

                if (enemyHp <= 0) {
                    kills++;
                    scoreDisplay.textContent = kills;
                    enemyHp = 100;
                    enemyHpFill.style.width = "100%";
                    enemyY = Math.floor(Math.random() * 280);
                }
            }

            if (bulletX > 700 || bulletY > 360 || bulletY < 0) {
                bulletActive = false;
                bullet.style.display = "none";
            }
        }
    }, 20);
}

restartButton.addEventListener("click", startGame);
startGame ();
