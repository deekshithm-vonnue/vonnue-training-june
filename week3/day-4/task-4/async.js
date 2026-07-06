//chaining async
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
      resolve("Found order Details");
    } else {
      reject("No order with that orderId");
    }
  });
}

async function fecthUser() {
  try {
    const userId = await getUser();
    const orderId = await getOrders(userId);
    const found = await getOrderDetail(orderId);
    console.log(found);
  } catch (error) {
    console.log(error);
  }
}
fecthUser();

let user = (userId) => {
  return new Promise((resolve, reject) => {
    const users = [
      { id: 1, name: "deekshith" },
      { id: 2, name: "hawas" },
      { id: 3, name: "harith" },
    ];
    const user = users.find((user) => user.id == userId);
    if (user) resolve(user.name);
    else reject("Not found user");
  });
};

let post = (userId) => {
  return new Promise((resolve, reject) => {
    const posts = [
      { userId: 1, post: ["Akshay ,hello", "helllo"] },
      { userId: 2, post: ["Deekshith hehehe", "Mmmmm"] },
    ];
    const post = posts.find((post) => post.userId == userId);
    if (post) resolve(post.post);
    else reject("No posts found");
  });
};

let todos = (userId) => {
  return new Promise((resolve, reject) => {
    const todos = [
      {
        userId: 1,
        todo: "complete clone",
      },
      {
        userId: 2,
        todo: "complete task",
      },
    ];
    const todo = todos.find((todo) => todo.userId == userId);
    if (todo) resolve(todo.todo);
    else reject("No todos");
  });
};

const postComments = new Map([
  ["Akshay ,hello", ["hello", "Done...."]],
  ["Deekshith hehehe", ["Completing", "know"]],
]);

async function loadDashboard(userId) {
  let promise = await Promise.all([
    user(userId).catch((error) => console.log(error)),
    post(userId).catch((error) => console.log(error)),
    todos(userId).catch((error) => console.log(error)),
  ]);

  const comment = await new Promise((resolve, reject) => {
    if (postComments.has(promise[1][0])) {
      resolve(postComments.get(promise[1][0]));
    } else reject("No commets");
  });
  console.log(comment);
}
loadDashboard(1);

//Sequential vs Parallel

async function sequentialExample() {
  console.time("sequential");
  await new Promise((resolve) => {
    setTimeout(resolve, 2000);
  });
  await new Promise((resolve) => {
    setTimeout(resolve, 2000);
  });
  console.timeEnd("sequential");
}
sequentialExample();
async function parallelExample() {
  console.time("Parallel");
  await Promise.all[
    (new Promise((resolve) => {
      setTimeout(resolve, 2000);
    }),
    new Promise((resolve) => {
      setTimeout(resolve, 2000);
    }))
  ];
  console.timeEnd("Parallel");
}
parallelExample();

//forEach async bug
[1, 2, 3].forEach(async () => {
  await new Promise((resolve) => setTimeout(resolve, 10));
  throw new Error("Error!");
});

Promise.all(
  [1, 2, 3].map(async () => {
    await new Promise((resolve) => setTimeout(resolve, 10));
    throw new Error("Error");
  }),
).catch((err) => {
  err.message;
});
