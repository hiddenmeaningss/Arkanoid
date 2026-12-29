const screenHeight = document.body.getBoundingClientRect().height;
const screenWidth = document.body.getBoundingClientRect().width;
const gameField = document.getElementById("game-field");

let gameFieldWidth = screenWidth;
let gameFieldHeight = screenHeight;

if (gameFieldHeight > gameFieldWidth) {
	gameFieldHeight = gameFieldWidth;
} else {
	gameFieldWidth = gameFieldHeight / (14 / 11);
}

const maxScoreDiv = document.getElementById("max-score");
let maxScore = parseInt(localStorage.getItem("maxScore"), 10) || 0;
maxScoreDiv.textContent = `Max Score: ${maxScore}`;

const scoreDiv = document.getElementById("score");
let score = 0;
let lives = 2;
let level = 1;
const maxLevel = 5;
let levelReached = parseInt(localStorage.getItem("levelReached"), 10) || 0;

const gameFieldBorder = 6;
gameFieldHeight -= 2 * gameFieldBorder;
gameFieldWidth -= 2 * gameFieldBorder;

gameField.style.width = gameFieldWidth + "px";
gameField.style.height = gameFieldHeight + "px";
gameField.style.left = (screenWidth - gameFieldWidth) / 2 + "px";
gameField.style.borderWidth = gameFieldBorder + "px";

const gameLostMsg = document.getElementById("game-over-msg");
const gameWonMsg = document.getElementById("game-won-msg");
const startBtn = document.getElementById("start");
const nextLvlBtn = document.getElementById("next-lvl-btn");
const resetBtn = document.getElementById("reset-btn");

startBtn.style.fontSize = gameFieldWidth / 20 + "px";

let gameLost = false;
let gameWon = false;
let recentSpatulaHit = false;

function start(level = 0) {
	gameField.append(ball);
	gameField.style.cursor = "none";
	switch (level) {
		case 0:
			initializeLevel1();
			break;
		case 1:
			initializeLevel2();
			break;
		case 2:
			initializeLevel3();
			break;
		case 3:
			initializeLevel4();
			break;
		case 4:
			initializeLevel5();
			break;
		default:
			location.reload();
	}
	displayLives();
	levelsDiv.setAttribute("hidden", true);
	requestAnimationFrame(mainLoop);
}

function displayLives() {
	const livesDiv = document.getElementById("lives");
	let livesHtml = "<span>Lives: </span>";

	for (let i = 0; i <= lives; i++) {
		livesHtml += '<img src="assets/heart.png" alt="heart" class="heart" />';
	}

	livesDiv.innerHTML = livesHtml;
}

function invertHorizontal() {
	ballAngle = (360 - ballAngle) % 360;
}

function invertVertical() {
	ballAngle = (180 - ballAngle) % 360;
}

let lastTimestamp = 0;

function mainLoop(timestamp) {
	if (lastTimestamp != 0) {
		const frameTime = timestamp - lastTimestamp;
		const screenRefreshMultiplier = (60 * frameTime) / 1000;
		spatulaSpeed = (gameFieldWidth / 60) * screenRefreshMultiplier;
		ballSpeed = (gameFieldWidth / 70) * screenRefreshMultiplier;
		horizontalSpeed = ballSpeed * Math.sin((ballAngle * Math.PI) / 180);
		verticalSpeed = -ballSpeed * Math.cos((ballAngle * Math.PI) / 180);
	}

	lastTimestamp = timestamp;
	startBtn.setAttribute("hidden", true);

	if (!isBallPaused) {
		calculate();
	}

	draw();

	if (!gameLost && !gameWon) {
		requestAnimationFrame(mainLoop);
	} else if (gameLost) {
		gameLostMsg.removeAttribute("hidden");
		ball.remove();
		resetBtn.removeAttribute("hidden");
	} else if (gameWon) {
		gameWonMsg.removeAttribute("hidden");
		ball.setAttribute("hidden", "true");
		nextLvlBtn.removeAttribute("hidden");
		levelReached = Math.max(level, levelReached);
		localStorage.setItem("levelReached", levelReached);

		if (level == maxLevel) {
			nextLvlBtn.textContent = "Play again";
		}
	}
}

function calculate() {
	x += horizontalSpeed;
	y += verticalSpeed;

	if (leftPressed && rightPressed) {
		// do nothing
	} else if (leftPressed) {
		spatulaLeft = Math.max(spatulaLeft - spatulaSpeed, 0);
	} else if (rightPressed) {
		spatulaLeft =
			Math.min(
				spatulaLeft,
				gameFieldWidth - spatulaWidth - spatulaSpeed,
			) + spatulaSpeed;
	}

	if (!recentSpatulaHit) {
		checkIfHitSpatula();
	}
	checkIfHitBlock();
	checkIfHitBorders();
}

function draw() {
	ball.style.left = x + "px";
	ball.style.top = y + "px";

	spatula.style.left = spatulaLeft + "px";
}

function detectCollision(ball, thing) {
	return (
		checkVerticalCollision(ball, thing) &&
		checkHorizontalCollision(ball, thing)
	);
}

function checkVerticalCollision(ball, thing) {
	return (
		(ball.left >= thing.left && ball.left <= thing.right) ||
		(ball.right >= thing.left && ball.right <= thing.right)
	);
}

function checkHorizontalCollision(ball, thing) {
	return (
		(ball.bottom >= thing.top && ball.bottom <= thing.bottom) ||
		(ball.top >= thing.top && ball.top <= thing.bottom)
	);
}

function reset() {
	location.reload();
}
