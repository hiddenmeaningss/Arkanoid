/** TODO: delete me when all levels are converted to the new way. */
const levelDiv = document.getElementById("level-div");

/** mnemotecnic constants for the colors. */
const WHI = "white";
const YEL = "yellow";
const PIN = "pink";
const BLU = "blue";
const RED = "red";
const GRE = "green";
const LBL = "lightblue";
const ORA = "orange";
const SIL = "silver";
const GOL = "gold";
const NON = "";

const level1Map = [
	[],
	[],
	[],
	[],
	["silver", "silver", "silver", "silver", "silver", "silver", "silver", "silver", "silver", "silver", "silver"],
	["red",    "red",    "red",	   "red",    "red",    "red",    "red",    "red",    "red",    "red",    "red"],
	["blue",   "blue",   "blue",   "blue",   "blue",   "blue",   "blue",   "blue",   "blue",   "blue",   "blue"],
	["yellow", "yellow", "yellow", "yellow", "yellow", "yellow", "yellow", "yellow", "yellow", "yellow", "yellow"],
	["pink",   "pink",   "pink",   "pink",   "pink",   "pink",   "pink",   "pink",   "pink",   "pink",   "pink"],
	["green",  "green",  "green",  "green",  "green",  "green",  "green",  "green",  "green",  "green",  "green"]
];

const level2Map = [
	[],
	[],
	[ORA],
	[LBL, LBL],
	[GRE, GRE, GRE],
	[BLU, BLU, BLU, BLU],
	[RED, RED, RED, RED, RED],
	[ORA, ORA, ORA, ORA, ORA, ORA],
	[LBL, LBL, LBL, LBL, LBL, LBL, LBL],
	[GRE, GRE, GRE, GRE, GRE, GRE, GRE, GRE],
	[BLU, BLU, BLU, BLU, BLU, BLU, BLU, BLU, BLU],
	[RED, RED, RED, RED, RED, RED, RED, RED, RED, RED],
	[SIL, SIL, SIL, SIL, SIL, SIL, SIL, SIL, SIL, SIL, ORA],
];

const levelMaps = [
    level1Map,
    level2Map,
];

function initializeLevel(levelNumber) {
    if (levelNumber > levelMaps.length) {
        // TODO: remove switch when all levels are in levelMaps.
        switch (levelNumber) {
            case 3:
                initializeLevel3();
                break;
            case 4:
                initializeLevel4();
                break;
            case 5:
                initializeLevel5();
                break;
            default:
                location.reload();
        }
        return;
    }

    level = levelNumber;
    const levelDiv = document.getElementById("level-div");
	levelDiv.textContent = "Level " + level;

	nextLvlBtn.setAttribute("hidden", "true");

	gameWon = false;
	gameWonMsg.setAttribute("hidden", "true");

	spatulaLeft = (gameFieldWidth - spatulaWidth) / 2;
	ball.removeAttribute("hidden");
	x = (gameFieldWidth - ballDiameter) / 2;
	y = gameFieldHeight * 0.9 - ballDiameter;

	gameField.style.background = level % 4 == 1
		? "url(assets/background.png)"
		: "url(assets/background" + (level % 4) + ".png)";
	gameField.style.backgroundSize = level % 4 == 1
		? "48px 32px"
		: "64px 64px";
	isBallPaused = true;

    const levelMap = levelMaps[level - 1];
	for (let i = 0; i < levelMap.length; i++) {
		for (let j = 0; j < levelMap[i].length; j++) {
			if (levelMap[i][j]) {
				initializeBlockRow(i * blockHeight, levelMap[i][j], j);
			}
		}
	}
}
