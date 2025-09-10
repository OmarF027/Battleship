export default class Ship {
  constructor(length) {
    this.length = length;
    this.hitsAt = {}; 
  }

  hit(x, y) {
    this.hitsAt[`${x},${y}`] = true;
  }

  isSunk() {
    return Object.keys(this.hitsAt).length >= this.length;
  }
}
