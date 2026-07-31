"use strict";
class TypedEventEmiiter {
    events;
    constructor() {
        this.events = {};
    }
    on(event, listener) {
        // if (event === "*") {
        //   Object.keys(this.events).forEach((existingEvent) => {
        //     this.on(existingEvent, listener);
        //   });
        //   return this;
        // }
        if (!this.events[event]) {
            this.events[event] = [];
        }
        this.events[event].push(listener);
        return this;
    }
    emit(event, ...args) {
        if (!this.events[event])
            return;
        this.events[event].forEach((listener) => listener(...args));
    }
    off(event, listener) {
        if (!this.events[event])
            return;
        this.events[event] = this.events[event].filter((l) => l !== listener);
    }
    once(event, listener) {
        const wrapper = (...args) => {
            this.off(event, wrapper);
            listener(...args);
        };
        this.on(event, wrapper);
    }
}
class UserStore extends TypedEventEmiiter {
    users;
    constructor() {
        super();
        this.users = [];
    }
    userAdd(user) {
        this.users.push(user);
        this.emit("userAdded", user);
    }
    userRemoved(id) {
        this.users = this.users.filter((user) => user.id !== id);
        this.emit("userRemoved", id);
    }
    userUpdated(id, changes) {
        let user = this.users.find((user) => user.id == id);
        if (user) {
            let index = this.users.indexOf(user);
            user = { ...user, ...changes };
            this.users[index] = user;
        }
        this.emit("userUpdated", id, changes);
    }
}
const users = new UserStore();
users.on("userAdded", (user) => {
    console.log(user);
});
users.on("userRemoved", (id) => {
    console.log(`user with ${id} is removed)`);
});
users.on("userUpdated", (id, changes) => {
    console.log(`user with ${id} is changed with changes:`, changes);
});
users.userAdd({ id: "1", name: "Deekshith" });
users.userUpdated("1", { name: "rida" });
users.userAdd({ id: "2", name: "Deekshith" });
console.log(users.users);
users.userRemoved("1");
console.log(users.users);
