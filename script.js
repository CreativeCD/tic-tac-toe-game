const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("reset");
const line = document.getElementById("line");

let board = ["","","","","","","","",""];
let currentPlayer = "X";
let gameActive = true;

const winPatterns = [
  [0,1,2], // rows
  [3,4,5],
  [6,7,8],
  [0,3,6], // columns
  [1,4,7],
  [2,5,8],
  [0,4,8], // diagonals
  [2,4,6]
];

cells.forEach(cell => cell.addEventListener("click", handleClick));
resetBtn.addEventListener("click", resetGame);

function handleClick(e){
  const index = e.target.dataset.index;
  if(board[index] !== "" || !gameActive) return;

  board[index] = currentPlayer;
  e.target.textContent = currentPlayer;

  checkWinner();

  if(gameActive){
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
  }
}

function checkWinner(){
  for(let pattern of winPatterns){
    const [a,b,c] = pattern;
    if(board[a] && board[a] === board[b] && board[a] === board[c]){
      statusText.textContent = `Player ${board[a]} Wins!`;
      gameActive = false;
      showWinLine(a, c); // draw line from first to last cell
      return;
    }
  }

  if(!board.includes("")){
    statusText.textContent = "Draw!";
    gameActive = false;
  }
}

function showWinLine(startIdx, endIdx){
  const startCell = cells[startIdx].getBoundingClientRect();
  const endCell = cells[endIdx].getBoundingClientRect();
  const boardRect = cells[0].parentElement.getBoundingClientRect();

  // Calculate center positions relative to board
  const x1 = startCell.left + startCell.width/2 - boardRect.left;
  const y1 = startCell.top + startCell.height/2 - boardRect.top;
  const x2 = endCell.left + endCell.width/2 - boardRect.left;
  const y2 = endCell.top + endCell.height/2 - boardRect.top;

  const length = Math.hypot(x2 - x1, y2 - y1);
  const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;

  line.style.width = length + "px";
  line.style.transform = `rotate(${angle}deg)`;
  line.style.top = y1 + "px";
  line.style.left = x1 + "px";
  line.style.display = "block";
}

function resetGame(){
  board = ["","","","","","","","",""];
  cells.forEach(cell => cell.textContent = "");
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = `Player X's Turn`;
  line.style.display = "none";
}