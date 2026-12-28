const ball = document.createElement("div");
let ballSpeed = gameFieldWidth / 70;
let ballAngle = 25;

ball.id = "ball";
const ballDiameter = gameFieldWidth / 46;

ball.style.width = ball.style.height = ballDiameter + "px";

let x = (gameFieldWidth - ballDiameter) / 2;
let y = gameFieldHeight * 0.9 - ballDiameter;
let horizontalSpeed = ballSpeed * Math.sin((ballAngle * Math.PI) / 180);
let verticalSpeed = -ballSpeed * Math.cos((ballAngle * Math.PI) / 180);
let isBallPaused = true;
let extraLifeScore = 10000;

function checkIfHitBorders() {
	if (x >= gameFieldWidth - ballDiameter) {
		x = gameFieldWidth - ballDiameter;
		invertHorizontal();
	} else if (x < 0) {
		x = 0;
		invertHorizontal();
	}

	// Ball touches bottom
	if (y >= gameFieldHeight - ballDiameter) {
		if (lives == 0) {
			y = gameFieldHeight - ballDiameter;
			gameLost = true;
			document.querySelector(".heart").remove();
		} else {
			// Still lives left
			lives--;
			displayLives();

			x = (gameFieldWidth - ballDiameter) / 2;
			y = gameFieldHeight * 0.9 - ballDiameter;

			isBallPaused = true;

			spatulaLeft = (gameFieldWidth - spatulaWidth) / 2;
		}
	} else if (y < 0) {
		y = 0;
		invertVertical();
	}
}

function checkIfHitSpatula() {
	const ballCurrPos = {
		left: x,
		right: x + ballDiameter,
		top: y,
		bottom: y + ballDiameter,
	};
	const spatulaCurrPos = {
		left: spatulaLeft,
		right: spatulaLeft + spatulaWidth,
		top: spatulaTop,
		bottom: spatulaTop + spatulaHeight,
	};
	if (detectCollision(ballCurrPos, spatulaCurrPos)) {
		recentSpatulaHit = true;
		setTimeout(() => {
			recentSpatulaHit = false;
		});

		let ballPrevPos = structuredClone(ballCurrPos);
		ballPrevPos.left -= horizontalSpeed;
		ballPrevPos.right -= horizontalSpeed;
		ballPrevPos.top -= verticalSpeed;
		ballPrevPos.bottom -= verticalSpeed;

		if (checkVerticalCollision(ballPrevPos, spatulaCurrPos)) {
			const ballMid = ballCurrPos.left + ballDiameter / 2;
			const hitPosition = (ballMid - spatulaCurrPos.left) / spatulaWidth;
			const x = hitPosition * 2 - 1;

			const maxAngle = 75;
			ballAngle = x * maxAngle;

			horizontalSpeed = ballSpeed * Math.sin((ballAngle * Math.PI) / 180);
			verticalSpeed = -ballSpeed * Math.cos((ballAngle * Math.PI) / 180);
		} else {
			invertHorizontal();
		}
	}
}

function checkIfHitBlock() {
	for (let i = blocks.length - 1; i >= 0; i--) {
		const block = blocks[i];
		const ballCurrPos = {
			left: x,
			right: x + ballDiameter,
			top: y,
			bottom: y + ballDiameter,
		};
		const blockPos = {
			left: block.left,
			right: block.left + block.width,
			top: block.top,
			bottom: block.top + block.height,
		};
		if (detectCollision(ballCurrPos, blockPos)) {
			let ballPrevPos = structuredClone(ballCurrPos);
			ballPrevPos.left -= horizontalSpeed;
			ballPrevPos.right -= horizontalSpeed;
			ballPrevPos.top -= verticalSpeed;
			ballPrevPos.bottom -= verticalSpeed;

			ball.style.left = ballPrevPos.left + "px";
			ball.style.top = ballPrevPos.top + "px";

			if (checkHorizontalCollision(ballPrevPos, blockPos)) {
				invertHorizontal();
			} else {
				invertVertical();
			}
			block.hitPoints--;
			if (block.hitPoints == 0) {
				block.element.remove();
				blocks.splice(i, 1);

				score += block.score;
				if (score >= extraLifeScore) {
					lives++;
					extraLifeScore += 10000;
					displayLives();
				}

				maxScore = Math.max(maxScore, score);
				localStorage.setItem("maxScore", maxScore);
				maxScoreDiv.textContent = `Max Score: ${maxScore}`;
				scoreDiv.textContent = `Score: ${score}`;
				isBallPaused = false;
			} else {
				block.element.classList.add("shine");
				setTimeout(() => block.element.classList.remove("shine"), 500);
			}

			let allGold = true;
			for (let j = 0; j < blocks.length; j++) {
				if (blocks[j].color != "gold") {
					allGold = false;
				}
			}

			if (blocks.length == 0 || allGold) {
				gameWon = true;
			}
			break;
		}
	}
}
