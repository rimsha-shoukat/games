let cards = document.querySelectorAll("section>div");
let randomList = ["A", "F", "C", "G", "H", "B", "E", "D", "F", "B", "G", "C", "A", "H", "D", "E"];
let prev = null;
let moves = 0;
let pairs = 0;

cards.forEach((card, index) => {
  card.addEventListener("click", () => {
    if (card.textContent == "?") {
      moves++;
      card.classList.add("flipCard");
      setTimeout(() => {
        card.classList.add("guess");
        card.textContent = randomList[index];
        setTimeout(() => {
          if (prev) {
            cards[prev].classList.remove("guess");
            cards[index].classList.remove("guess");
            if (randomList[prev] == randomList[index]) {
              pairs++;
              cards[prev].classList.add("correct");
              cards[index].classList.add("correct");
            } else {
              cards[prev].textContent = "?";
              cards[index].textContent = "?";
            }
            prev = null;
          } else {
            prev = index;
          }
          document.querySelector(".moves").textContent = moves;
          document.querySelector(".pairs").textContent = pairs;
        }, 1000);
      }, 1000);
    }
  });
  if (pairs == 8) {
    cards.forEach(card => card.removeEventListener("click"));
  }
});

function resetGame() {
  document.querySelector(".moves").textContent = 0;
  document.querySelector(".pairs").textContent = 0;
  cards.forEach((card) => {
    card.textContent = "?";
    card.classList.remove("guess");
    card.classList.remove("correct");
  });
};

resetGame();

document.querySelector(".btn>button").addEventListener("click", resetGame);