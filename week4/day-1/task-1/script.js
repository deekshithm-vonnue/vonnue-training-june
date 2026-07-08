//default functions
const double = (x) => x * 2;
const addOne = (x) => x + 1;
const subOne = (x) => x - 1;
const square = (x) => x ** 2;

//Implementing pipe

const pipe =
  (...fns) =>
  (args) =>
    fns.reduce((acc, fn) => fn(acc), args);

//Examples

console.log(pipe(double, addOne)(5));
console.log(pipe(double, square)(2));
console.log(pipe(subOne, square)(9));

//Implementing compose
const compose =
  (...fns) =>
  (args) =>
    fns.reduceRight((acc, fn) => fn(acc), args);

//Exapmles
console.log(compose(square, double, addOne)(3));
console.log(compose(double, square)(4));
console.log(compose(double)(3));

//Implementing curring
function curry(func) {
  return function curried(...args) {
    if (args.length >= func.length) {
      return func.apply(this, args);
    } else {
      return function (...args2) {
        return curried.apply(this, args.concat(args2));
      };
    }
  };
}
function sum(a, b, c) {
  return a + b + c;
}

//Examples

console.log(curry(sum)(1, 2, 3));
console.log(curry(sum)(2, 4, 6));
console.log(curry(sum)(2, 1, 8));

const partial = (fn, ...params) => fn(...params);
const mul = (...args) => {
  var result = 1;
  for (const val of args) {
    result *= val;
  }
  console.log(result);
};

//Examples

partial(mul, 2, 4, 2);
partial(mul, 1, 4, 2);
partial(mul, 1, 6, 2);
