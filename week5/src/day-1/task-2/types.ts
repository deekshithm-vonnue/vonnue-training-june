let isDone: boolean = true;
let username: string = "deekshith";
let rollNo: number = 10;
let list: number[] = [1, 2, 3, 4];
let x: [string, number] = ["Deekhsiht", 10];
let primaryKey: symbol = Symbol("id");
let email: null = null;
let password: undefined = undefined;
let secretKey: bigint = 45668584654965n;
let store: object = {
  boot: 1,
};

function warnUser(): void {
  console.log("This is a warning message");
}

function error(message: string): never {
  throw new Error(message);
}

function printing(firsName: string): void {
  console.log(firsName);
}

// let company: any = "vonnue";
let company: string = "vonnue";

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

function add(a: number, b: number) {
  return a + b;
}

console.log(add(2, 4));

function concat(first: string, second: string): string {
  return first + second;
}

console.log(concat("deekshith", "deeku"));

function pass(score: number): boolean {
  if (score > 40) {
    return true;
  }
  return false;
}

function subtract(a: number, b: number) {
  return a - b;
}

function multiple(a: number, b: number) {
  return a * b;
}

const greeting = "Hello";
console.log(typeof greeting);
let greets = "Hello";
console.log(typeof greets);

function inputType(value: string | number): void {
  if (typeof value === "string") {
    console.log("string: " + value);
  } else {
    console.log(value);
  }
}

inputType("rida");
inputType(4);
