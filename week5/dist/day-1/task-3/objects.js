"use strict";
let user1 = {
    id: 1,
    name: "deekshith",
    email: "deekshith7208@gmail.com",
    role: "admin",
    createdAt: "2026-11-22",
};
let user2 = {
    id: 2,
    name: "hawas",
    email: "hawas7208@gmail.com",
    role: "viewer",
    createdAt: "2026-12-22",
};
let user3 = {
    id: 3,
    name: "rida",
    email: "rida7208@gmail.com",
    role: "editor",
    createdAt: "2025-11-22",
};
let user4 = {
    id: 4,
    name: "aswin",
    email: "aswin7208@gmail.com",
    role: "viewer",
    createdAt: "2024-11-22",
};
let user5 = {
    id: 5,
    name: "abin",
    email: "abin7208@gmail",
    role: "viewer",
    createdAt: "2026-08-21",
    avatar: "./photo",
};
const ReadonlyUser = {
    id: 10,
    name: "fadhil",
    email: "fadhil7208@gmail",
    role: "viewer",
    createdAt: "2025-08-21",
};
// ReadonlyUser.id=12;
function updateUser(user, changes) {
    return { ...user, ...changes };
}
const user1Update = updateUser(user5, { id: 30, name: "rida" });
console.log(user1Update);
let company1 = {
    name: "xenon",
    ceo: "Deekshith",
};
//Type alias
// type School ={
//     id: number
// }
