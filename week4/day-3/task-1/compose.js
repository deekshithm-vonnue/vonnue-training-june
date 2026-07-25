//Implementing compose
const compose =
  (...fns) =>
  (args) =>
    fns.reduceRight((acc, fn) => fn(acc), args);

module.exports = compose;
