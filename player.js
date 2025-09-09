import Gameboard from "./gameboard.js";

export default class Player {
  constructor(name, isComputer = false) {
    this.name = name;
    this.board = new Gameboard();
    this.isComputer = isComputer;
    this.previousMoves = [];
  }

  randomMove() {
    let x, y;
    do {
      x = Math.floor(Math.random() * this.board.size);
      y = Math.floor(Math.random() * this.board.size);
    } while (this.previousMoves.some(([px, py]) => px === x && py === y));
    this.previousMoves.push([x, y]);
    return [x, y];
  }
}
