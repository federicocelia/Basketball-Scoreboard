const homeScoreEl = document.querySelector("#home-score");
const guestScoreEl = document.querySelector("#guest-score");
const buttons = document.querySelectorAll(".btn");

buttons.forEach((button) => {
  button.addEventListener("click", updateHighlight);
});

const add = (team, points) => {
  if (team === "home") {
    homeScoreEl.textContent = parseInt(homeScoreEl.textContent) + points;
  } else {
    guestScoreEl.textContent = parseInt(guestScoreEl.textContent) + points;
  }
};

const reset = () => {
  homeScoreEl.textContent = 0;
  guestScoreEl.textContent = 0;
  updateHighlight();
};

function updateHighlight() {
  const homeScore = Number(homeScoreEl.textContent);
  const guestScore = Number(guestScoreEl.textContent);
  // Reset first
  homeScoreEl.classList.remove("highlight");
  guestScoreEl.classList.remove("highlight");

  if (homeScore > guestScore) {
    homeScoreEl.classList.add("highlight");
  } else if (guestScore > homeScore) {
    guestScoreEl.classList.add("highlight");
  }
  // tie no highlight
}
