//predict the result

console.log(1);
setTimeout(() => {
  console.log(2);
}, 0);
console.log(3);
setTimeout(() => {
  console.log(4);
}, 0);
Promise.resolve().then(console.log(5));
queueMicrotask(() => {
  console.log(6);
});

console.log(7);
Promise.resolve().then(console.log(8));
console.log(9);
console.log(10);

//predition - 1 3 7 9 10 5 8 6 2 4

// promise function go into micro stack but here its sync function(console.log) inside promise so console.log go immediately to call stack
