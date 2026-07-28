"use strict";
const double = (x) => x * 2;
const addOne = (x) => x + 1;
const subOne = (x) => x - 1;
const square = (x) => x ** 2;
const pipe = (...fns) => (args) => fns.reduce((acc, fn) => fn(acc), args);
console.log(pipe(double, addOne)(5));
