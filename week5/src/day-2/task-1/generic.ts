//Identity function
function identity<T>(args: T): T {
  return args;
}
//first function

function first<T>(arr: T[]): T {
  return arr[0];
}

async function fecthData<T>(url: string): Promise<T> {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("404");
    let data: T = await response.json();
    return data;
  } catch (error) {
    return Promise.reject(error);
  }
}

function getPropety<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

class Queue<T> {
  queue: T[];
  constructor() {
    this.queue = [];
  }
  enqueue(arg: T): void {
    this.queue.push(arg);
  }
  dequeue(): T | undefined {
    return this.queue.shift();
  }
  peek(): T | undefined {
    return this.queue[0];
  }
  isEmpty(): boolean {
    return this.queue.length === 0;
  }
}
// ------------------------------------Test-------------------------------------

//identity function tesing

console.log(identity("Deekshith"));
console.log(identity(10));

interface Company {
  name: String;
  email: string;
}
let company1: Company = {
  name: "vonnue",
  email: "hr@vonnue.com",
};
console.log(identity(company1));

//first function testing
let marks = [30, 40, 30];
console.log(first(marks));

//fetchData testing

let url = "https://jsonplaceholder.typicode.com/posts/1";
fecthData(url).then((res) => console.log(res));

//getProperty testing

let obj = {
  name: "rida",
  rollNo: 10,
  phone: 8590903240,
};

console.log(getPropety(obj, "name"));

//Queue testing

let list = new Queue();
list.enqueue(1);
list.enqueue(2);
console.log("Dequeue: " + list.dequeue());
console.log("Peek: " + list.peek());
list.dequeue();
console.log("queue empty: " + list.isEmpty());
