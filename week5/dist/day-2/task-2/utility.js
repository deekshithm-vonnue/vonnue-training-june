"use strict";
let users = [];
function updateUser(id, changes) {
    return new Promise((resolve, reject) => {
        let user = users.find((user) => user.id === id);
        if (user) {
            let updatedUser = { ...user, ...changes };
            let index = users.indexOf(user);
            users[index] = updatedUser;
            resolve(updatedUser);
        }
        else {
            reject("error");
        }
    });
}
function createRequiredUser(data) {
    users.push(data);
    return data;
}
function useresPreview() {
    return users.map((user) => ({
        id: user.id,
        name: user.name,
        avatar: user.avatar,
    }));
}
function createUser(data) {
    let createdUser = {
        id: String(crypto.randomUUID()),
        name: data.name,
        email: data.email,
        password: data.password,
        avatar: data?.avatar,
        createdAt: String(new Date()),
    };
    users.push(createdUser);
    return "Successfull created a user";
}
// <---------------------------------------------------------Test----------------------------------------------------------->
//updatUser testing
let user1 = {
    id: "1",
    name: "Deekshith",
    email: "deekshith7208@gmail.com",
    password: "dkfhjsjkhas",
};
users.push(user1);
console.log(users);
let changes = { name: "rida" };
console.log("After user update");
updateUser("1", changes)
    .then((res) => {
    console.log("After user update");
    console.log(res);
})
    .catch((error) => console.log(error));
//createRequiredUser
let user2 = {
    id: "2",
    name: "Neno",
    email: "hegsf@gmail.com",
    password: "dwrijtsg",
    avatar: "./img1",
    createdAt: String(new Date()),
};
console.log("creatting user with all required field");
console.log(createRequiredUser(user2));
//userspreview
console.log("users preview");
console.log(useresPreview());
//createUser
let user3 = {
    name: "Nanni",
    email: "hrawgjif@gmail.com",
    password: "jdfgij",
    avatar: "./img56",
};
console.log(createUser(user3));
//config testing
const chart = {
    name: "Deekshith",
    age: "26",
    gender: "male"
};
console.log("config testing, age: " + chart.age);
