import Player from "./player.js";

const player = new Player("You");
const computer = new Player("Computer", true);

// piazzamento navi 
player.board.placeShip(0, 0, 4);
computer.board.placeShip(2, 2, 3);

// render boards
function renderBoard(boardDiv, gameboard, isComputer = false) {
  boardDiv.innerHTML = "";
  for (let y = 0; y < gameboard.size; y++) {
    for (let x = 0; x < gameboard.size; x++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");

      // attacco giocatore su board nemico
      if (isComputer) {
        cell.addEventListener("click", () => {
          const result = gameboard.receiveAttack(x, y);
          cell.classList.add(result);

          // turno computer
          if (!computer.board.allSunk()) {
            const [cx, cy] = computer.randomMove();
            const result2 = player.board.receiveAttack(cx, cy);
            renderBoard(document.getElementById("player-board"), player.board);
          }

          if (computer.board.allSunk()) alert("Hai vinto!");
          if (player.board.allSunk()) alert("Hai perso!");
        });
      }

      // mostra i colpi mancati
      if (gameboard.missedShots.some(([mx, my]) => mx === x && my === y)) {
        cell.classList.add("miss");
      }

      // mostra i colpi andati a segno
      const ship = gameboard.board[y][x];
      if (ship && ship.hits > 0) {
        cell.classList.add("hit");
      }

      boardDiv.appendChild(cell);
    }
  }
}

renderBoard(document.getElementById("player-board"), player.board);
renderBoard(document.getElementById("computer-board"), computer.board, true);
