import Player from "../player.js";

test("computer generates unique random moves", () => {
  const computer = new Player("AI", true);
  const move1 = computer.randomMove();
  const move2 = computer.randomMove();
  expect(move1).not.toEqual(move2);
});
