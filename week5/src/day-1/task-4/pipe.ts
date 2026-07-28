const double = (x: number): number => x * 2;
const addOne = (x: number): number => x + 1;
const subOne = (x: number): number => x - 1;
const square = (x: number): number => x ** 2;

const pipe =
  (...fns: Function[]): ((args: unknown) => unknown) =>
  (args: unknown): unknown =>
    fns.reduce((acc, fn) => fn(acc), args);

console.log(pipe(double, addOne)(5));
