"use strict";
// //noImplicitAny
// //Parameter 'user' implicitly has an 'any' type
// function getUsers(user) {
//   console.log(user);
// }
// //strictNullChecks
// function processData(num: number) {
//   if (typeof num == "number") return num * 2;
// }
// //Object is possibly 'undefined'
// console.log(processData(2) * 2);
// function displayLowercase(value: string): void {
//   console.log("hello: " + value.toLowerCase());
// }
// //strictFunctionTypes
// type stringOrBoolean = (arg: string | boolean) => void;
// //funtion can be string or boolean but it is stricted to string only
// const displaying: stringOrBoolean = displayLowercase;
// //noUncheckedIndexedAccess will throw eeror only with strictNullChecks true
// let numArray = [1, 2, 4];
// console.log(numArray[4] * 2);
