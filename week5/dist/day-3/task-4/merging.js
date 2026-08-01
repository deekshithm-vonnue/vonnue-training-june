import { subtract } from "./types/math.js";
Array.prototype.sum = function () {
    return this.reduce((acc, cur) => acc + cur, 0);
};
// <-----------------------------------Test------------------------------>
let user = {
    name: "Deekshith",
    email: "deekshith@gmail.com",
};
// window.addState = {
//   User: "Deeskhith",
//   loggedIn: true,
// };
const difference = subtract(10, 4);
console.log('Difference:', difference);
const num = [1, 2, 4, 3];
console.log(num.sum());
//# sourceMappingURL=merging.js.map