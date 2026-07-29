import { write } from "node:fs";

//Implement Readonly<T> from scratch
type MyReadonly<T> = { readonly [K in keyof T]: T[K] };

//Implement Partial<T> from scratch
type MyPartial<T> = {
  [K in keyof T]?: T[K];
};

//Implement DeepPartial<T> from scratch
type DeepPartial<T> = T extends object
  ? { [K in keyof T]?: DeepPartial<T[K]> }
  : T;

let permission = {
  read: true,
  write: true,
  execute: false,
};

type PermissionKey = keyof typeof permission
function getPermission(key: PermissionKey){
  return permission[key]
}
// <-------------------------------------------------------------------Test---------------------------->

//Testing Readonly
interface Todo {
  title: string;
}

const todo: MyReadonly<Todo> = {
  title: "Typescript",
};

//Cannot assign to 'title' because it is a read-only property
// todo.title = "Js test"

//Testing Partial
interface List {
  name: string;
  price: number;
  quantity: number;
}

const list1: MyPartial<List> = {
  name: "Diary Milk",
};
console.log(list1)
//Testing DeepPartial
interface Address {
  street: string;
  city: string;
}

interface User {
  name: string;
  address: Address;
}
const user_3: DeepPartial<User> = {
  address: {
    city: "Wayand",
  },
};

const canRead=getPermission('read')
console.log(canRead)