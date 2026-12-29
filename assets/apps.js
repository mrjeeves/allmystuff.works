// Keep ordinary fragment links so a guide can open directly to any task.
// Without JavaScript all chapters remain readable in document order.
const topics = document.querySelector(".topics");
const chapters = [...document.querySelectorAll(".chapters > section")];

function showTopic() {
  const target = document.getElementById(location.hash.slice(1));
  const current = chapters.find(section => section.contains(target)) || chapters[0];
  for (const section of chapters) section.hidden = section !== current;
  for (const link of topics.querySelectorAll("a")) {
    if (link.hash === "#" + current.id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }

  if (!current.contains(target)) return;
  const detail = target.closest("details");
  if (detail) detail.open = true;
  // A fragment in a previously hidden chapter has no native scroll target.
  const destination = detail || target;
  destination.scrollIntoView({ behavior: "instant" });
}

showTopic();
window.addEventListener("hashchange", showTopic);

// A local solo hand with the rules of the AMS High Tide template.
// No installation, network session or saved game is created here.
const game = document.querySelector(".tide");
const hand = game.querySelector(".hand");
const [mine, theirs] = game.querySelectorAll(".played span");
const result = game.querySelector("#result");
const again = game.querySelector("#play-again");
const deck = [1, 2, 3, 4, 5];
let opponent;
let playerScore;
let tideScore;

function playCard(button, rank) {
  const keyboard = button.matches(":focus-visible");
  const [other] = opponent.splice(Math.floor(Math.random() * opponent.length), 1);
  mine.textContent = rank + "♠";
  theirs.textContent = other + "♥";
  button.disabled = true;
  if (rank > other) playerScore++;
  if (other > rank) tideScore++;
  game.querySelector("#player-points").textContent = playerScore;
  game.querySelector("#tide-points").textContent = tideScore;
  const next = hand.querySelector("button:enabled");
  if (next) {
    const point = rank === other ? "Tie." : rank > other ? "Your point!" : "Tide’s point.";
    result.textContent = rank + " vs " + other + ". " + point + " Pick a card.";
    game.querySelector("#round").textContent = "Round " + (6 - opponent.length) + " / 5";
    if (keyboard) next.focus({ preventScroll: true });
  } else {
    const outcome = playerScore === tideScore ? "Draw!" : playerScore > tideScore ? "You win!" : "Tide wins!";
    result.textContent = rank + " vs " + other + ". " + outcome + " " + playerScore + " – " + tideScore;
    again.hidden = false;
    again.focus({ preventScroll: true });
  }
}

function startHand() {
  opponent = [...deck];
  playerScore = tideScore = 0;
  game.querySelector("#round").textContent = "Round 1 / 5";
  game.querySelector("#player-points").textContent = 0;
  game.querySelector("#tide-points").textContent = 0;
  mine.textContent = theirs.textContent = "";
  result.textContent = "Play a card below. High card wins.";
  again.hidden = true;
  hand.replaceChildren(...deck.map(rank => {
    const card = document.createElement("button");
    card.type = "button";
    card.setAttribute("aria-label", "Play " + rank + " of spades");
    card.textContent = rank;
    card.addEventListener("click", () => playCard(card, rank));
    return card;
  }));
}

game.querySelector("#reset-hand").addEventListener("click", startHand);
again.addEventListener("click", () => {
  startHand();
  hand.firstElementChild.focus({ preventScroll: true });
});
startHand();
document.getElementById("tide-preview").hidden = true;
game.hidden = false;
