const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let animationFrameId = null;
let isGameStarted = false;
let currentAvatarImage = null;
let currentAvatarSrc = null;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const player = {
    x: 150,
    y: 300,
    width: 50,
    height: 50,
    velocity: 0,
    gravity: 0.6,
    jumpForce: -10
};

const pipes = [];

const pipeWidth = 80;
const pipeGap = 220;
const pipeSpeed = 4;

let pipeTimer = 0;
let score = 0;
let gameOver = false;
let paused = false;

function jump() {
    if (!isGameStarted) {
        return;
    }

    if (gameOver) {
        restartGame();
        return;
    }

    if (!paused) {
        player.velocity = player.jumpForce;
    }
}

window.addEventListener("mousedown", jump);

window.addEventListener("touchstart", (e) => {
    e.preventDefault();
    jump();
});

window.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
        e.preventDefault();
        jump();
    }

    if (e.code === "KeyP") {
        if (paused) {
            resumeGame();
        } else {
            pauseGame();
        }
    }
});

function createPipe() {
    const topHeight =
        Math.random() * (canvas.height - pipeGap - 200) + 100;

    pipes.push({
        x: canvas.width,
        topHeight,
        scored: false
    });
}

function checkCollision(pipe) {
    const playerLeft = player.x;
    const playerRight = player.x + player.width;
    const playerTop = player.y;
    const playerBottom = player.y + player.height;

    const pipeLeft = pipe.x;
    const pipeRight = pipe.x + pipeWidth;

    const hitTopPipe =
        playerRight > pipeLeft &&
        playerLeft < pipeRight &&
        playerTop < pipe.topHeight;

    const hitBottomPipe =
        playerRight > pipeLeft &&
        playerLeft < pipeRight &&
        playerBottom > pipe.topHeight + pipeGap;

    return hitTopPipe || hitBottomPipe;
}

function update() {
    if (paused || gameOver || !isGameStarted) return;

    player.velocity += player.gravity;
    player.y += player.velocity;

    if (player.y < 0) {
        player.y = 0;
    }

    if (player.y + player.height > canvas.height) {
        gameOver = true;
    }

    pipeTimer++;

    if (pipeTimer >= 100) {
        createPipe();
        pipeTimer = 0;
    }

    for (let i = pipes.length - 1; i >= 0; i--) {
        const pipe = pipes[i];

        pipe.x -= pipeSpeed;

        if (!pipe.scored && pipe.x + pipeWidth < player.x) {
            pipe.scored = true;
            score++;
        }

        if (checkCollision(pipe)) {
            gameOver = true;
        }

        if (pipe.x + pipeWidth < 0) {
            pipes.splice(i, 1);
        }
    }
}

function syncPlayerAvatar() {
    const selectedCharacter = typeof getSelectedCharacter === 'function' ? getSelectedCharacter() : null;
    const nextSrc = selectedCharacter && selectedCharacter.imageData ? selectedCharacter.imageData : null;

    if (nextSrc !== currentAvatarSrc) {
        currentAvatarSrc = nextSrc;
        currentAvatarImage = null;

        if (nextSrc) {
            const image = new Image();
            image.src = nextSrc;
            currentAvatarImage = image;
        }
    }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const pipe of pipes) {
        ctx.fillStyle = "green";
        ctx.fillRect(pipe.x, 0, pipeWidth, pipe.topHeight);
        ctx.fillRect(pipe.x, pipe.topHeight + pipeGap, pipeWidth, canvas.height);
    }

    syncPlayerAvatar();

    if (currentAvatarImage && currentAvatarImage.complete) {
        ctx.drawImage(currentAvatarImage, player.x, player.y, player.width, player.height);
    } else {
        ctx.fillStyle = "orange";
        ctx.fillRect(player.x, player.y, player.width, player.height);
    }

    ctx.fillStyle = "white";
    ctx.font = "32px Arial";
    ctx.fillText(`Score: ${score}`, 20, 50);

    if (paused) {
        ctx.font = "48px Arial";
        ctx.fillText("PAUSED", canvas.width / 2 - 100, canvas.height / 2);
    }

    if (gameOver) {
        ctx.font = "48px Arial";
        ctx.fillText("GAME OVER", canvas.width / 2 - 150, canvas.height / 2);

        ctx.font = "28px Arial";
        ctx.fillText("Press Space or Click to Restart", canvas.width / 2 - 190, canvas.height / 2 + 50);
    }
}

function restartGame() {
    player.y = 300;
    player.velocity = 0;
    pipes.length = 0;
    score = 0;
    pipeTimer = 0;
    gameOver = false;
    paused = false;
}

function startGame() {
    isGameStarted = true;
    paused = false;
    restartGame();
    if (animationFrameId === null) {
        gameLoop();
    }
}

function pauseGame() {
    paused = true;
}

function resumeGame() {
    paused = false;
}

function stopGame() {
    isGameStarted = false;
    paused = false;
    gameOver = false;
    pipes.length = 0;
    score = 0;
    pipeTimer = 0;
    player.y = 300;
    player.velocity = 0;
}

function gameLoop() {
    update();
    draw();
    animationFrameId = requestAnimationFrame(gameLoop);
}

window.startGame = startGame;
window.pauseGame = pauseGame;
window.resumeGame = resumeGame;
window.stopGame = stopGame;