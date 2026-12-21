let cards = document.querySelectorAll("section>div");
let lists = [["😋", "😃", "🫢", "🫣", "😁", "🫠", "🤗", "🫢", "😁", "😂", "😋", "😂", "🤗", "🫣", "🫠", "😃"], ["🐻‍❄️", "🐲", "🐣", "🦊", "🐼", "🐹", "🐲", "🐰", "🐻‍❄️", "🦊", "🐇", "🐼", "🐇", "🐰", "🐣", "🐹"]];

let prev = null;
let moves = 0;
let pairs = 0;
let randomList = [...lists[0]];
document.querySelector(".mode1").classList.add("active");

function shuffle() {
  for (let i = randomList.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [randomList[i], randomList[j]] = [randomList[j], randomList[i]];
  }
}

cards.forEach((card, index) => {
  card.addEventListener("click", () => {
    if (locked || card.textContent !== "?" || prev === index) return;
    card.classList.add("flipCard", "guess");
    card.textContent = randomList[index];
    if (prev == null) {
      prev = index;
    } else {
      moves++;
      document.querySelector(".moves").textContent = moves;
      if (randomList[prev] == randomList[index]) {
        pairs++;
        document.querySelector(".pairs").textContent = pairs;
        cards[prev].classList.remove("guess");
        cards[index].classList.remove("guess");
        cards[prev].classList.add("correct");
        cards[index].classList.add("correct");
        prev = null;
        if (pairs == 8) {
          cards.forEach(card => card.removeEventListener("click"));
        }
      } else {
        locked = true;
        setTimeout(() => {
          cards[prev].textContent = "?";
          cards[index].textContent = "?";
          cards[prev].classList.remove("guess", "flipCard");
          cards[index].classList.remove("guess", "flipCard");
          prev = null;
          locked = false;
        }, 800);
      }
    }
  });
});

function resetGame() {
  prev = null;
  moves = 0;
  pairs = 0;
  locked = false;
  document.querySelector(".moves").textContent = moves;
  document.querySelector(".pairs").textContent = pairs;
  cards.forEach((card) => {
    card.textContent = "?";
    card.classList.remove("guess", "correct", "flipCard");
  });
  shuffle();
};

resetGame();

document.querySelector(".restart").addEventListener("click", resetGame);

document.querySelector(".mode1").addEventListener("click", () => {
  randomList = [...lists[0]];
  document.querySelector(".mode2").classList.remove("active");
  document.querySelector(".mode1").classList.add("active");
  resetGame();
});

document.querySelector(".mode2").addEventListener("click", () => {
  randomList = [...lists[1]];
  document.querySelector(".mode1").classList.remove("active");
  document.querySelector(".mode2").classList.add("active");
  resetGame();
});