import Gameboard from "../gameboard.js";

test("placeShip adds ship correctly", () => {
  const board = new Gameboard();
  board.placeShip(0, 0, 3);
  expect(board.ships.length).toBe(1);
});

test("receiveAttack registers a hit", () => {
  const board = new Gameboard();
  board.placeShip(0, 0, 2);
  expect(board.receiveAttack(0, 0)).toBe("hit");
});

test("receiveAttack registers a miss", () => {
  const board = new Gameboard();
  board.placeShip(0, 0, 2);
  expect(board.receiveAttack(5, 5)).toBe("miss");
  expect(board.missedShots.length).toBe(1);
});

test("allSunk returns true when all ships are sunk", () => {
  const board = new Gameboard();
  const ship = board.placeShip(0, 0, 1);
  board.receiveAttack(0, 0);
  expect(board.allSunk()).toBe(true);
});
