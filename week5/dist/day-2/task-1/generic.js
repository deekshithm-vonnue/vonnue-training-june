"use strict";
//Identity function
function identity(args) {
    return args;
}
//first function
function first(arr) {
    return arr[0];
}
async function fecthData(url) {
    try {
        const response = await fetch(url);
        if (!response.ok)
            throw new Error("404");
        let data = await response.json();
        return data;
    }
    catch (error) {
        return Promise.reject(error);
    }
}
function getPropety(obj, key) {
    return obj[key];
}
class Queue {
    queue;
    constructor() {
        this.queue = [];
    }
    enqueue(arg) {
        this.queue.push(arg);
    }
    dequeue() {
        return this.queue.shift();
    }
    peek() {
        return this.queue[0];
    }
    isEmpty() {
        return this.queue.length === 0;
    }
}
// ------------------------------------Test-------------------------------------
//identity function tesing
console.log(identity("Deekshith"));
console.log(identity(10));
let company1 = {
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
