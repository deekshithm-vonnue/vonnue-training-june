//resolve
let promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("done");
  }, 10000);
});
promise.then(console.log);

//reject
let result = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("error");
  }, 10);
});
result.catch(console.log);

let output = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("resolved");
    reject("error");
  }, 10);
});
output.then(console.log).catch(console.log);

// Not understanding the execution flow
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
delay(3000).then(() => console.log("hello"));

let finalOutput = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("completing");
  }, 10);
  setTimeout(() => {
    reject("Incompleted");
  }, 1);
});
finalOutput.then(console.log).catch(console.log);

//chaining
function getUser() {
  return new Promise((resolve) => {
    const users = [{ id: 1, name: "deekshith" }];
    resolve(users[0].id);
  });
}

function getOrders(userId) {
  return new Promise((resolve, reject) => {
    const orders = [
      {
        orderId: "X1",
        userId: 1,
      },
    ];
    const order = orders.find((order) => order.userId == userId);
    if (order) {
      resolve(order.orderId);
    } else {
      reject("No User found");
    }
  });
}

function getOrderDetail(orderId) {
  return new Promise((resolve, reject) => {
    const orderDetails = [
      {
        orderId: "X2",
        orderName: "Phone",
      },
    ];
    const orderDetail = orderDetails.find(
      (orderDetail) => orderDetail.orderId == orderId,
    );
    if (orderDetail) {
      resolve("Found orderDetails");
    } else {
      reject("No order with that orderId");
    }
  });
}

getUser()
  .then((userId) => getOrders(userId))
  .then((orderId) => getOrderDetail(orderId))
  .then((resolve) => console.log(resolve))
  .catch((error) => console.log(error))
  .catch((error) => console.log(error));

//Three promise
const promise1 = new Promise((resolve) =>
  setTimeout(() => resolve("Promise 1 resolved"), 6000),
);

const promise2 = new Promise((resolve) =>
  setTimeout(() => resolve("Promise 2 resolved"), 5000),
);

const promsie3 = new Promise((resolve, reject) =>
  setTimeout(() => reject("Promise 3 resolved"), 1000),
);

//promise all
Promise.all([promise1, promise2, promsie3])
  .then((result) => {
    console.log("All promises resolved", result);
  })
  .catch((error) => console.log("Atleast one rejected", error));

//promise.allsetted
Promise.allSettled([promise1, promise2, promsie3]).then((result) => {
  console.log("All promises resolved", result);
});

//promsie.race
Promise.race([promise1, promise2]).then((result) => {
  console.log(result);
});
