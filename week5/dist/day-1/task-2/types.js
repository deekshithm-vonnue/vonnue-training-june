"use strict";
let isDone = true;
let username = "deekshith";
let rollNo = 10;
let list = [1, 2, 3, 4];
let x = ["Deekhsiht", 10];
let primaryKey = Symbol("id");
let email = null;
let password = undefined;
let secretKey = 45668584654965n;
let store = {
    boot: 1,
};
function warnUser() {
    console.log("This is a warning message");
}
function error(message) {
    throw new Error(message);
}
function printing(firsName) {
    console.log(firsName);
}
// let company: any = "vonnue";
let company = "vonnue";
console.log(username);
console.log(rollNo);
console.log(list);
console.log(x);
console.log(email);
console.log(primaryKey);
console.log(secretKey);
console.log(store);
console.log(password);
warnUser();
// error("hello");
printing("rida");
function add(a, b) {
    return a + b;
}
console.log(add(2, 4));
function concat(first, second) {
    return first + second;
}
console.log(concat("deekshith", "deeku"));
function pass(score) {
    if (score > 40) {
        return true;
    }
    return false;
}
function subtract(a, b) {
    return a - b;
}
function multiple(a, b) {
    return a * b;
}
const greeting = "Hello";
console.log(typeof greeting);
let greets = "Hello";
console.log(typeof greets);
function inputType(value) {
    if (typeof value === "string") {
        console.log("string: " + value);
    }
    else {
        console.log(value);
    }
}
inputType("rida");
inputType(4);
