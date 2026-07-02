//predict the result
//snippet - 1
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

// snippet - 2
console.log(1);
console.log(10);
console.log(3);
setTimeout(() => {
  console.log(4);
}, 0);
console.log(7);
Promise.resolve().then(() =>console.log(5));
Promise.resolve().then(() => console.log(8));
console.log(9);
setTimeout(() => {
  console.log(2);
}, 0);
queueMicrotask(() => {
  console.log(6);
});
//predition - 1 10 3 7 9 5 8 6 4 2


//snippet -3
setTimeout(() => {
  console.log(4);
}, 0);
console.log(1);
console.log(10);
console.log(7);
Promise.resolve().then(() =>console.log(5));
console.log(9);
setTimeout(() => {
  console.log(2);
}, 0);
queueMicrotask(() => {
  console.log(6);
});
Promise.resolve().then(() => console.log(8));
console.log(3);
//predict - 1 10 7 9 3 5 6 8 4 2

//snippet - 4
setTimeout(() => {
  console.log(1);
}, 0);
Promise.resolve().then(() =>console.log(2));
queueMicrotask(() => {
  console.log(3);
});
console.log(4);
//prediction - 4 2 3 1

// //snippet - 5
queueMicrotask(() => {
  console.log(1);
});
console.log(2);
setTimeout(() => {
  console.log(3);
}, 0);
console.log(4);
//prediction  - 2 4 1 3 

//snippet - 6
queueMicrotask(() => {
  console.log(1);
});
console.log(2);
console.log(3);
setTimeout(() => {
  console.log(4);
}, 0);
//predict - 2 3 1 4 

//snippet - 7
console.log(1);
console.log(10);
console.log(3);
setTimeout(() => {
  console.log(4);
}, 0);
console.log(7);
Promise.resolve().then(() => console.log(8));
console.log(9);
setTimeout(() => {
  console.log(2);
}, 0);
queueMicrotask(() => {
  console.log(6);
});
Promise.resolve().then(() =>console.log(5));
//predition - 1 10 3 7 9 8 6 5 4 2

//snippet - 8
queueMicrotask(() => {
  console.log(1);
});
setTimeout(() => {
  console.log(3);
}, 0);
console.log(2);
console.log(4);
//prediction  - 2 4 1 3 

//snippet - 9
setTimeout(() => {
  console.log(4);
}, 0);
console.log(1);
console.log(10);
Promise.resolve().then(() =>console.log(5));
console.log(9);
console.log(7);
setTimeout(() => {
  console.log(2);
}, 0);
queueMicrotask(() => {
  console.log(6);
});
Promise.resolve().then(() => console.log(8));
console.log(3);
//predict - 1 10 9 7 3 5 6 8 4 2


//snippet - 10
setTimeout(() => {
  console.log(1);
}, 0);
queueMicrotask(() => {
  console.log(2);
});
console.log(3);
console.log(4);
//prediction  - 3 4 2 1 