const scoreState = {
  player: 0,
  opponent: 0
};

const playerScoreElement = document.getElementById("player-score");
const opponentScoreElement = document.getElementById("opponent-score");
const statusElement = document.getElementById("status");
const choiceButtons = document.querySelectorAll(".choice-button");
const resetButton = document.getElementById("reset-button");

function renderScores() {
  playerScoreElement.textContent = String(scoreState.player);
  opponentScoreElement.textContent = String(scoreState.opponent);
}

function addScore(side, amount) {
  if (side in scoreState) {
    scoreState[side] += amount;
    renderScores();
  }
}

function clearSelection() {
  choiceButtons.forEach(function (button) {
    button.classList.remove("is-selected");
  });
}

function selectChoice(choice) {
  clearSelection();
  const button = document.querySelector('[data-choice="' + choice + '"]');
  if (button) {
    button.classList.add("is-selected");
  }
}

function resetScores() {
  scoreState.player = 0;
  scoreState.opponent = 0;
  clearSelection();
  statusElement.textContent = "";
  renderScores();
}

choiceButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const playermove = button.dataset.choice;
    const computermove = pickcomputermove();
    let result;
    selectChoice(playermove);
    if (playermove === computermove) {
      result = "Tie";
    } else if (
      (playermove === "rock" && computermove === "scissors") ||
      (playermove === "paper" && computermove === "rock") ||
      (playermove === "scissors" && computermove === "paper")
    ) {
      addScore("player", 1);
      result = "You win";
    } else {
      addScore("opponent", 1);
      result = "You lose";
    }

    statusElement.textContent =
      "You " + playermove + " - Opponent " + computermove + ". " + result;
  });
});

function pickcomputermove() {
  const randomnumber = Math.random();
  let computermove = "";
  if (randomnumber >= 0 && randomnumber < 1 / 3) {
    computermove = "rock";
  } else if (randomnumber >= 1 / 3 && randomnumber < 2 / 3) {
    computermove = "paper";
  } else if (randomnumber >= 2 / 3 && randomnumber < 1) {
    computermove = "scissors";
  }
  return computermove;
}

resetButton.addEventListener("click", resetScores);

renderScores();
