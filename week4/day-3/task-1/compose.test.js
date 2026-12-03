const compose = require("./compose");

//default functions
const double = (x) => x * 2;
const addOne = (x) => x + 1;
const subOne = (x) => x - 1;
const square = (x) => x ** 2;

test("Pipe is succsfull", () => {
  expect(compose(double, addOne)(5)).toBe(12);
});

test("Pipe is succsfull", () => {
  expect(compose(double)(5)).toBe(10);
});

test("Pipe is succsfull", () => {
  expect(compose(double)(4)).not.toBe(10);
});
