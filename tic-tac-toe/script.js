const boxes = document.querySelectorAll(".cell");
const statement = document.querySelector(".status");
const resetButton = document.getElementById("reset");

let current = "✖️";
let board = ["", "", "", "", "", "", "", "", ""];
let isGameActive = true;

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function updateStatus(message) {
  statement.textContent = message;
}

function checkWinner() {
  for (let combination of winningCombinations) {
    const [a, b, c] = combination;
    if (
      board[a] &&
      board[a] === board[b] &&
      board[a] === board[c]
    ) {
      isGameActive = false;
      updateStatus(`Winner: ${current} 🏆`);
      return;
    }
  }

  if (!board.includes("")) {
    isGameActive = false;
    updateStatus("✖️ and ⭕ It's a Draw");
  }
}

function clickedBox(event) {
  const cell = event.target;
  const index = cell.dataset.index;

  if (board[index] !== "" || !isGameActive) {
    return;
  }

  board[index] = current;
  cell.textContent = current;
  cell.classList.add("taken");

  checkWinner();

  if (isGameActive) {
    current = current === "✖️" ? "⭕" : "✖️";
  }
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  isGameActive = true;
  current = "✖️";

  boxes.forEach((cell) => {
    cell.textContent = "";
    cell.classList.remove("taken");
  });
  
  updateStatus(``);
}

boxes.forEach((cell) => cell.addEventListener("click", clickedBox));
resetButton.addEventListener("click", resetGame);


