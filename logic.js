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
let enemyPauseTimer = 0;
let enemyTelegraph = false;
const playerSpeed = 5;
const keys = {};
let gameLoop ;
const levelDisplay = document.getElementById("level");
const pauseMenu = document.getElementById("pause-menu");
const pauseButton = document.getElementById("pause-button");
const resumebutton = document.getElementById("resume-button");
const volumeButton = document.getElementById("volume-button");
const gameArea = document.getElementById("game");
const bestScoreDisplay = document.getElementById("best-score");
const gameOverMenu = document.getElementById("gameover-menu");
const finalkillsDisplay = document.getElementById("total-kills");
const finalBestDisplay = document.getElementById("final-best");
const playAgainButton = document.getElementById("play-again-button");
const homeMenu = document.getElementById("home-menu");
const levelsMenu = document.getElementById("levels-menu");
const infiniteButton = document.getElementById("infinite-button");
const levelsButton = document.getElementById("levels-button");
const backHomeButton = document.getElementById("back-home-button");
const pauseHomeButton = document.getElementById("pause-home-button");
const gameoverHomeButton = document.getElementById("gameover-home-button");
const levelButtons = document.querySelectorAll(".level-button");

let gameMode = "infinite";
let currentLevel = 1;
let isOnMenu = true;
const levelConfigs = {
    1: { targetKills: 3, shootDelay: 80, speedMult: 1.0},
    2: { targetKills: 5, shootDelay: 62, speedMult: 1.15},
    3: { targetKills: 7, shootDelay: 48, speedMult: 1.3},
}
let isGameOver = false;
let bestScore = Number(localStorage.getItem("hunterBestScore")) || 0;
bestScoreDisplay.textContent = bestScore;
const heartPickup = document.getElementById("heart-pickup");
let isReloading = false;
let canDash = true;
let heartActive = false;
let heartY = 0;

function playReloadSound() {
    if (isMuted) return;
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(520, audioCtx.currentTime);
    osc.frequency.setValueAtTime(780, audioCtx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.2);
}

function playDashSound() {
    if (isMuted) return;
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(300, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(110, audioCtx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.18, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.12);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.12);
}

function shakeshake() {
    gameArea.classList.remove("shake");
    void gameArea.offsetWidth;
    gameArea.classList.add("shake");
}

function spawnSparks(xLeft, yBottom, color = "#fff8c4") {
    for (let i = 0; i<5; i++) {
        const spark = document.createElement("div");
        spark.className = "spark";
        spark.style.left = xLeft + "px";
        spark.style.bottom = yBottom + "px";
        spark.style.backgroundColor = color;
        spark.style.setProperty("--dx", (Math.random() * 28 -14) + "px");
        spark.style.setProperty("--dy", (Math.random() * 28 - 14) + "px");
        gameArea.appendChild(spark);
        setTimeout(() => spark.remove(), 250);
    }
}


const cactis = [
    {x: 260, y: 200, w: 44, h: 60},
    {x: 410, y: 60, w: 40, h: 54},
];

function hitkaboom(element) {
    element.classList.add("hitKaboom");
    setTimeout(() => {
        element.classList.remove("hitKaboom");
    }, 100);
}

function hitscactus(bx, by) {
    return cactis.some(c =>
        bx >= c.x && bx <= c.x + c.w &&
        by >= c.y && by <= c.y + c.h
    );
}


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
    if (isOnMenu) return;
    if (event.code === "Escape" || event.code === "KeyP") {
        if (isGameOver) return;
        togglePause();
        return;
    }
    if (isPaused) return;

    keys[event.code] = true;
    if (event.code === "Space" && !bulletActive && ammo > 0 && !isReloading) {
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
        shakeshake();
    }
    if (event.code === "KeyR" && ammo < 10 && !isReloading) {
        isReloading = true;
        ammoDisplay.textContent = "...";
        playReloadSound();
        setTimeout(() => {
             ammo = 10;
             ammoDisplay.textContent = ammo;
             isReloading = false;
        }, 600);
       
    }

    if ((event.code === "ShiftLeft" || event.code === "ShiftRight") && canDash) {
        if (keys["KeyW"]) {
            playerY = Math.min(280, playerY + 65);
        } else if (keys["KeyS"]) {
            playerY = Math.max(0, playerY - 65);
        } else {
            return;
        }
        player.style.bottom = playerY + "px";
        player.classList.add("dashing");
        playDashSound();
        canDash = false;
        setTimeout(() => player.classList.remove("dashing"), 150);
        setTimeout(() => { canDash = true; }, 1000);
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
    isGameOver = false;
    gameOverMenu.style.display = "none";
    isOnMenu = false;
    homeMenu.style.display = "none";
    levelsMenu.style.display = "none";
    levelDisplay.textContent = gameMode === "infinite" ? "∞" : currentLevel;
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
    enemyPauseTimer = 0;
    enemyTelegraph = false;
    enemy.classList.remove("aim-flash");
    isReloading = false;
    canDash = true;
    player.classList.remove("dashing");
    heartActive = false;
    heartPickup.style.display = "none";

    gameLoop = setInterval(() => {
        if (isPaused) return;
        if (keys["KeyW"] && playerY < 280) {
            playerY += playerSpeed;
        }
        if (keys["KeyS"] && playerY > 0) {
            playerY -= playerSpeed;
        }
        player.style.bottom = playerY + "px";
        if (heartActive && Math.abs(playerY + 30 - heartY) < 40) {
            heartActive = false;
            heartPickup.style.display = "none";
            if (hearts < 3) {
                hearts ++;
                heartsDisplay.textContent = "❤".repeat(hearts);
            }
            spawnSparks(620, heartY, "#ff4d4d");
        }
        const isMoving = (keys["KeyW"] && playerY < 280) || (keys["KeyS"] && playerY > 0);
        const nextSprite = isMoving
        ? 'url("sprites/hunter-pistol-walk.gif")'
        : 'url("sprites/hunter-pistol.gif")';
        if (player.style.backgroundImage !== nextSprite) {
            player.style.backgroundImage = nextSprite;
        }

        if (keys["ArrowUp"] && aimAngle < 40) {
            aimAngle += 2;
        }
        if (keys["ArrowDown"] && aimAngle > -40) {
            aimAngle -= 2;
        }

        aimLine.style.transform = `rotate(${aimAngle}deg)`;
        const isEnraged = enemyHp <= 50;
        const cfg = gameMode === "level" ? levelConfigs[currentLevel] : { shootDelay: 75, speedMult: 1.0};
        const speedMult = isEnraged ? cfg.speedMult * 1.2 : cfg.speedMult;
        const shootDelay = isEnraged ? Math.max(38, cfg.shootDelay - 15) : cfg.shootDelay;
        const bulletLeftNow = 700 - bulletX;
        const bulletToEnemy = bulletActive && bulletLeftNow < 200 && Math.abs(bulletY - (enemyY + 40)) < 45;

        if (bulletToEnemy && Math.random() < 0.15) {
            if (bulletY > enemyY + 40 && enemyY > 0) {
                enemyY -= Math.abs(enemyDir) * 0.8;
            } else if (bulletY <= enemyY + 40 && enemyY < 280) {
                enemyY += Math.abs(enemyDir) * 0.8;
            }
        } else if (enemyPauseTimer > 0) {
            enemyPauseTimer--;
        } else {
            if (Math.random() < 0.015) enemyDir *= -1;
            if (Math.random() < 0.01) enemyPauseTimer = 18;

            const cover = cactis[0];
            const wantToCover = enemyShootTimer < shootDelay - 38 && !enemyBulletActive;

            if (wantToCover) {
                const hideY = Math.max(0, Math.min(280, cover.y - 10));
                if (Math.abs(enemyY - hideY) > 4) {
                    enemyY += enemyY < hideY ? Math.abs(enemyDir) * speedMult : -Math.abs(enemyDir) * speedMult;
                }
            } else {
                enemyY += enemyDir * speedMult;
                if (enemyY >= 280 || enemyY <= 0) {
                    enemyDir *= -1;
                }
            }
        }
        enemyY = Math.max(0, Math.min(280, enemyY));
        enemy.style.bottom = enemyY + "px";

        enemyShootTimer ++;
        if (enemyShootTimer >= shootDelay - 12 && !enemyBulletActive && !enemyTelegraph) {
            enemyTelegraph = true;
            enemy.classList.add("aim-flash");
        }

        if (enemyShootTimer >= shootDelay && !enemyBulletActive) {
            enemyShootTimer = 0;
            enemyTelegraph = false;
            enemy.classList.remove("aim-flash");

            enemyBulletActive = true;
            enemyBulletX = 84;
            enemyBulletY = enemyY + 34;

            let leadY = 0;
            if (keys["KeyW"] && playerY < 280) leadY = 42;
            if (keys["KeyS"] && playerY > 0) leadY = -42;

            const targetX = 618;
            const targetY = Math.max(0, Math.min(360, playerY + 34 + leadY));
            const angle = Math.atan2(targetY - enemyBulletY, targetX - enemyBulletX);
            const shotSpeed = isEnraged ? enemyBulletSpeed + 2 : enemyBulletSpeed;
            enemyBulletVX = Math.cos(angle) * shotSpeed;
            enemyBulletVY = Math.sin(angle) * shotSpeed;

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
            if (hitscactus(enemyBulletX, enemyBulletY)) {
                enemyBulletActive = false;
                enemyBullet.style.display = "none";
                spawnSparks(enemyBulletX, enemyBulletY, "#ffba08");
                
            }

            if (
                enemyBulletX >= 585 &&
                enemyBulletX <= 650 &&
                enemyBulletY >= playerY &&
                enemyBulletY <= playerY + 80
            ) {
                enemyBulletActive = false;
                enemyBullet.style.display = "none";
                hearts--;
                hitkaboom(player);
                shakeshake();
                heartsDisplay.textContent = "❤".repeat(hearts);

                if (hearts <= 0) {
                    clearInterval(gameLoop);
                    isGameOver = true;
                    if (gameMode === "infinite" && kills > bestScore) {
                        bestScore = kills;
                        localStorage.setItem("hunterBestScore", bestScore);
                        bestScoreDisplay.textContent = bestScore;
                    }
                    finalkillsDisplay.textContent = kills;
                    finalBestDisplay.textContent = bestScore;
                    gameOverMenu.style.display = "flex";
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
            if (hitscactus (bulletLeft, bulletY)) {
                bulletActive = false;
                bullet.style.display = "none";
                spawnSparks(bulletLeft, bulletY, "#deb06e");
            }
            if (
                bulletLeft >= 20 &&
                bulletLeft <= 84 &&
                bulletY >= enemyY &&
                bulletY <= enemyY + 80
            ) {
                bulletActive = false;
                bullet.style.display = "none";
                enemyHp -= 50;
                hitkaboom(enemy);
                enemyHpFill.style.width = enemyHp + "%";

                if (enemyHp <= 0) {
                    kills++;
                    scoreDisplay.textContent = kills;
                    if (gameMode === "infinite" && kills > bestScore) {
                        bestScore = kills;
                        localStorage.setItem("hunterBestScore", bestScore);
                        bestScoreDisplay.textContent = bestScore;
                    }

                    if (gameMode === "level" && kills >= levelConfigs[currentLevel].targetKills) {
                        clearInterval(gameLoop);
                        isOnMenu = true;
                        alert("Level " + currentLevel + " Cleared!!");
                        levelsMenu.style.display = "flex";
                        return;
                    }
                    if (kills % 3 === 0 && hearts < 3 && !heartActive) {
                        heartActive = true;
                        heartY = Math.floor(Math.random() * 240) + 20;
                        heartPickup.style.bottom = heartY + "px";
                        heartPickup.style.display = "block";
                    }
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
playAgainButton.addEventListener("click", startGame);
function goHome() {
    clearInterval(gameLoop);
    isOnMenu = true;
    isPaused = false;
    isGameOver = false;
    pauseMenu.style.display = "none";
    gameOverMenu.style.display = "none";
    levelsMenu.style.display = "none";
    homeMenu.style.display = "flex";
}

infiniteButton.addEventListener("click", () => {
    infiniteButton.blur();
    gameMode = "infinite";
    startGame();
});

levelsButton.addEventListener("click", () => {
    levelsButton.blur();
    homeMenu.style.display = "none";
    levelsMenu.style.display = "flex";
});

backHomeButton.addEventListener("click", goHome);
pauseHomeButton.addEventListener("click", goHome);
gameoverHomeButton.addEventListener("click", goHome);

levelButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        btn.blur();
        gameMode = "level";
        currentLevel = Number(btn.dataset.level);
        startGame();
    });
});