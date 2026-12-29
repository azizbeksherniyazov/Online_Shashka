
const boardElement = document.createElement("div");
boardElement.id = "game-board";
boardElement.style.cssText =
  "display:grid;grid-template-columns:repeat(8,1fr);max-width:400px;margin:20px auto;border:3px solid #facc15;";

let board = [];
let selected = null;
let turn = "red";

function startCheckers() {
  board = Array.from({ length: 8 }, () => Array(8).fill(null));

  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 8; c++) {
      if ((r + c) % 2 === 1) board[r][c] = "black";
    }
  }

  for (let r = 5; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if ((r + c) % 2 === 1) board[r][c] = "red";
    }
  }

  selected = null;
  turn = "red";
  drawBoard();
}

function drawBoard() {
  boardElement.innerHTML = "";

  board.forEach((row, r) => {
    row.forEach((piece, c) => {
      const cell = document.createElement("button");
      cell.style.cssText =
        "aspect-ratio:1;padding:0;margin:0;border:1px solid #555;border-radius:0;font-size:25px;background:" +
        ((r + c) % 2 ? "#9b7653" : "#f0d9b5");

      if (piece) {
        cell.textContent = piece === "red" ? "🔴" : "⚫";
      }

      if (selected && selected.r === r && selected.c === c) {
        cell.style.outline = "3px solid yellow";
      }

      cell.onclick = () => movePiece(r, c);
      boardElement.appendChild(cell);
    });
  });
}

function movePiece(r, c) {
  if (!selected) {
    if (board[r][c] === turn) {
      selected = { r, c };
      drawBoard();
    }
    return;
  }

  const sr = selected.r;
  const sc = selected.c;
  const piece = board[sr][sc];

  const direction = piece === "red" ? -1 : 1;
  const dr = r - sr;
  const dc = Math.abs(c - sc);

  if (!board[r][c] && dc === 1 && dr === direction) {
    board[r][c] = piece;
    board[sr][sc] = null;
    turn = turn === "red" ? "black" : "red";
  } else if (
    !board[r][c] &&
    dc === 2 &&
    dr === direction * 2 &&
    board[sr + direction][(sc + c) / 2] &&
    board[sr + direction][(sc + c) / 2] !== piece
  ) {
    board[r][c] = piece;
    board[sr][sc] = null;
    board[sr + direction][(sc + c) / 2] = null;
    turn = turn === "red" ? "black" : "red";
  }

  selected = null;
  drawBoard();

  document.getElementById("status").textContent =
    turn === "red" ? "Qızıl tas júredi" : "Qara tas júredi";
}

window.chooseGame = function(game) {
  document.getElementById("status").textContent =
    game + " tańlandı.";

  if (game === "Shashka") {
    if (!boardElement.parentElement) {
      document.querySelector(".container").appendChild(boardElement);
    }
    startCheckers();
  } else {
    boardElement.remove();
    document.getElementById("status").textContent =
      "Shaxmat taxtası keyingi basqıshta qosıladı.";
  }
};
