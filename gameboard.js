import Ship from "./ship.js";

export default class Gameboard {
  constructor(size = 10) {
    this.size = size;
    this.ships = [];
    this.missedShots = [];
    this.board = Array(size).fill(null).map(() => Array(size).fill(null));
  }

  placeShip(x, y, length, horizontal = true) {
    const ship = new Ship(length);
    this.ships.push({ ship, coords: [] });

    for (let i = 0; i < length; i++) {
      let xi = horizontal ? x + i : x;
      let yi = horizontal ? y : y + i;
      this.board[yi][xi] = ship;
      this.ships[this.ships.length - 1].coords.push([xi, yi]);
    }
  }

  receiveAttack(x, y) {
    const target = this.board[y][x];
    if (target === null) {
      this.missedShots.push([x, y]);
      return "miss";
    } else {
      target.hit();
      return "hit";
    }
  }

  allSunk() {
    return this.ships.every(({ ship }) => ship.isSunk());
  }
}
