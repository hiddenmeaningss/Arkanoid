document.getElementById("information-thingy").style.right =
	(screenWidth - gameFieldWidth) / 2 + "px";

const levelsDiv = document.getElementById("levels");
for (let i = 0; i < maxLevel; i++) {
	const div = document.createElement("div");
	levelsDiv.append(div);
	if (i > levelReached) {
		const padlockImg = document.createElement("img");
		padlockImg.src = "assets/padlock.png";
		padlockImg.alt = "Locked level";
		div.append(padlockImg);
	} else {
		div.innerHTML = i + 1;
		div.addEventListener("click", () => start(i));
	}
}

function initializeNextLevel() {
	for (let i = blocks.length - 1; i >= 0; i--) {
		blocks[i].element.remove();
		blocks.splice(i, 1);
	}
	start(level);
}
