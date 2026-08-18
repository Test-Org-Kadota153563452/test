const HANDS = ["グー", "チョキ", "パー"];

function getRandomHand() {
  const index = Math.floor(Math.random() * HANDS.length);
  return HANDS[index];
}

function determineWinner(userHand, computerHand) {
  if (userHand === computerHand) {
    return "あいこ";
  }

  if (
    (userHand === "グー" && computerHand === "チョキ") ||
    (userHand === "チョキ" && computerHand === "パー") ||
    (userHand === "パー" && computerHand === "グー")
  ) {
    return "勝ち";
  }

  return "負け";
}

function updateResult(userHand) {
  const computerHand = getRandomHand();
  const result = determineWinner(userHand, computerHand);

  document.getElementById("user-hand").textContent = userHand;
  document.getElementById("computer-hand").textContent = computerHand;
  document.getElementById("game-result").textContent = result;
}

document.querySelectorAll("[data-hand]").forEach((button) => {
  button.addEventListener("click", () => {
    updateResult(button.dataset.hand);
  });
});
