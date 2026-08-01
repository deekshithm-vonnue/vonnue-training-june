import {subtract} from "./types/math.js"
interface Users {
  name: string;
}
interface Users {
  email: string;
}

declare global {
  interface Array<T> {
    sum: T extends number ? () => number : never;
  }
  interface Window {
    addState: Appstate;
  }
}

Array.prototype.sum = function (): number {
  return this.reduce((acc, cur: number) => acc + cur, 0);
};

interface Appstate {
  User: string;
  loggedIn: Boolean;
}

// <-----------------------------------Test------------------------------>

let user: Users = {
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
