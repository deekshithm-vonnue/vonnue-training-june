//Implementing pipe

const pipe =
  (...fns) =>
  (args) =>
    fns.reduce((acc, fn) => fn(acc), args);

  module.exports = pipe;