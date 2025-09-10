import Ship from "./ship.js";

export default class Gameboard {
  constructor(size = 10) {
    this.size = size;
    this.ships = [];
    this.missedShots = [];
    this.board = Array(size).fill(null).map(() => Array(size).fill(null));
  }

  // piazza nave in coordinate specifiche
  placeShip(x, y, length, horizontal = true) {
    const ship = new Ship(length);
    this.ships.push({ ship, coords: [] });

    for (let i = 0; i < length; i++) {
      const xi = horizontal ? x + i : x;
      const yi = horizontal ? y : y + i;
      if (xi >= this.size || yi >= this.size) throw new Error("Posizione nave fuori board");
      if (this.board[yi][xi] !== null) throw new Error("Posizione occupata");

      this.board[yi][xi] = ship;
      this.ships[this.ships.length - 1].coords.push([xi, yi]);
    }
  }

  // piazzamento random delle 5 navi
  randomPlacement() {
    const shipLengths = [5, 4, 3, 3, 2];
    this.ships = [];
    this.board = Array(this.size).fill(null).map(() => Array(this.size).fill(null));

    for (const length of shipLengths) {
      let placed = false;
      while (!placed) {
        const horizontal = Math.random() < 0.5;
        const x = Math.floor(Math.random() * this.size);
        const y = Math.floor(Math.random() * this.size);
        if (this.canPlaceShip(x, y, length, horizontal)) {
          this.placeShip(x, y, length, horizontal);
          placed = true;
        }
      }
    }
  }

  canPlaceShip(x, y, length, horizontal = true) {
    for (let i = 0; i < length; i++) {
      const xi = horizontal ? x + i : x;
      const yi = horizontal ? y : y + i;
      if (xi >= this.size || yi >= this.size) return false;
      if (this.board[yi][xi] !== null) return false;
    }
    return true;
  }

  // registra un attacco
  receiveAttack(x, y) {
    const target = this.board[y][x];
    if (target === null) {
      this.missedShots.push([x, y]);
      return "miss";
    } else {
      target.hit(x, y); // colpisce solo la cella specifica
      return "hit";
    }
  }

  allSunk() {
    return this.ships.every(({ ship }) => ship.isSunk());
  }
}
