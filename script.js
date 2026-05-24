let cells = document.querySelectorAll(".cell");
let statusText = document.getElementById("status");

let currentPlayer = "X";
let gameActive = true;

let board = ["", "", "", "", "", "", "", "", ""];

const winPatterns = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

cells.forEach((cell, index) => {
  cell.addEventListener("click", () => handleClick(cell, index));
});

function handleClick(cell, index) {
  if (board[index] !== "" || !gameActive) return;

  board[index] = currentPlayer;
  cell.innerText = currentPlayer;

  if (checkWinner()) return;

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.innerText = "Player " + currentPlayer + " Turn";
}

function checkWinner() {
  for (let pattern of winPatterns) {
    let [a, b, c] = pattern;

    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      highlightWin([a, b, c]);
      statusText.innerText = "🎉 Player " + board[a] + " Wins!";
      gameActive = false;
      return true;
    }
  }

  if (!board.includes("")) {
    statusText.innerText = "😮 It's a Draw!";
    gameActive = false;
    return true;
  }

  return false;
}

function highlightWin(pattern) {
  pattern.forEach(i => {
    cells[i].classList.add("win");
  });
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  gameActive = true;
  currentPlayer = "X";
  statusText.innerText = "Player X Turn";

  cells.forEach(cell => {
    cell.innerText = "";
    cell.classList.remove("win");
  });
}