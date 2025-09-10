import Player from "./player.js";

const player = new Player("You");
const computer = new Player("Computer", true);

// piazzamento random 5 navi
player.board.randomPlacement();
computer.board.randomPlacement();

const messageBox = document.getElementById("message-box");

// funzione per renderizzare la board
function renderBoard(boardDiv, gameboard, isComputer = false) {
  boardDiv.innerHTML = "";

  for (let y = 0; y < gameboard.size; y++) {
    for (let x = 0; x < gameboard.size; x++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");

      // mostra le tue navi
      if (!isComputer && gameboard.board[y][x]) {
        cell.classList.add("ship");
      }

      // gestione click sul board nemico
      if (isComputer) {
        cell.addEventListener("click", () => {
          if (
            cell.classList.contains("hit") ||
            cell.classList.contains("miss") ||
            cell.classList.contains("sunk")
          ) return;

          gameboard.receiveAttack(x, y);
          updateBoards();

          if (computer.board.allSunk()) {
            messageBox.textContent = "Hai vinto!";
            return;
          }

          // turno computer
          const [cx, cy] = computer.randomMove();
          player.board.receiveAttack(cx, cy);
          updateBoards();

          if (player.board.allSunk()) {
            messageBox.textContent = "Hai perso!";
          }
        });
      }

      boardDiv.appendChild(cell);
    }
  }

  // aggiorna le classi delle celle
  gameboard.ships.forEach(({ ship, coords }) => {
    coords.forEach(([xi, yi]) => {
      const cellIndex = yi * gameboard.size + xi;
      const cell = boardDiv.children[cellIndex];

      if (ship.isSunk()) {
        cell.classList.remove("hit", "ship");
        cell.classList.add("sunk"); // X apparirà automaticamente
      } else if (ship.hitsAt[`${xi},${yi}`]) {
        cell.classList.add("hit");
      }
    });
  });

  // colpi mancati
  gameboard.missedShots.forEach(([mx, my]) => {
    const cell = boardDiv.children[my * gameboard.size + mx];
    cell.classList.add("miss");
  });
}

// aggiorna entrambe le board
function updateBoards() {
  renderBoard(document.getElementById("player-board"), player.board);
  renderBoard(document.getElementById("computer-board"), computer.board, true);
}

// render iniziale
updateBoards();

// restart
document.getElementById("restart-btn").addEventListener("click", () => {
  window.location.reload();
});
