 class EventEmitter {
  constructor() {
    this.events = {};
  }

  on(event, listener) {
    if (event === "*") {
      Object.keys(this.events).forEach((existingEvent) => {
        this.on(existingEvent, listener);
      });
      return;
    }
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(listener);
  }

  emit(event, ...args) {
    if (!this.events[event]) return;
    this.events[event].forEach((listener) => listener(...args));
  }

  off(event, listener) {
    if (!this.events[event]) return;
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

module.exports=EventEmitter
// class UserStore extends EventEmiiter {
//   userAdd() {
//     this.emit("userAdded", "A user was added successfully");
//   }

//   userRemoved() {
//     this.emit("userRemoved", "A user was removed");
//   }

//   userUpdated() {
//     this.emit("userUpdated", "User profile was updated");
//   }
// }

// const users = new UserStore();

// users.on("userAdded", (...args) => {
//   console.log(...args);
// });

// users.on("userRemoved", (...args) => {
//   console.log(...args);
// });
// users.on("userUpdated", (...args) => {
//   console.log(...args);
// });

// users.userAdd();
// users.userRemoved();
// users.userUpdated();