"use strict";
let permission = {
    read: true,
    write: true,
    execute: false,
};
function getPermission(key) {
    return permission[key];
}
const todo = {
    title: "Typescript",
};
const list1 = {
    name: "Diary Milk",
};
console.log(list1);
const user_3 = {
    address: {
        city: "Wayand",
    },
};
const canRead = getPermission("read");
console.log(canRead);
