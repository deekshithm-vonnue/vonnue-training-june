const truth = require("./truth");

test("Testing truth", () => {
  expect(truth(1)).toBeTruthy();
});

test("Testing falsy", () => {
  expect(truth(0)).toBeFalsy();
});

test("Testing contains", () => {
  expect([{ a: 1 }, { b: 2 }]).toContainEqual({ b: 2 });
});

test("Testing contains", () => {
  expect([1, 2, 3]).toContain(3);
});

test("Testing toHaveLength", () => {
  expect([1, 2, 3]).toHaveLength(3);
});

test("Testing toBeClose", () => {
  expect(0.1 + 0.2).toBeCloseTo(0.3);
});
