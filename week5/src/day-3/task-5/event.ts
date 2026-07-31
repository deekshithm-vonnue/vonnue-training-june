class TypedEventEmiiter<Events extends Record<string, any[]>> {
  events: {
    [K in keyof Events]?: ((...args: Events[K]) => void)[];
  };

  constructor() {
    this.events = {};
  }

  on<K extends keyof Events>(
    event: K,
    listener: (...args: Events[K]) => void,
  ): this {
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

  emit<K extends keyof Events>(event: K, ...args: Events[K]) {
    if (!this.events[event]) return;
    this.events[event].forEach((listener) => listener(...args));
  }

  off<K extends keyof Events>(
    event: K,
    listener: (...args: Events[K]) => void,
  ) {
    if (!this.events[event]) return;
    this.events[event] = this.events[event].filter((l) => l !== listener);
  }
  once<K extends keyof Events>(
    event: K,
    listener: (...args: Events[K]) => void,
  ) {
    const wrapper = (...args: Events[K]) => {
      this.off(event, wrapper);
      listener(...args);
    };
    this.on(event, wrapper);
  }
}

interface User {
  id: string;
  name: string;
}
type UserEvents = {
  userAdded: [User];
  userRemoved: [string];
  userUpdated: [string, Partial<User>];
};
class UserStore extends TypedEventEmiiter<UserEvents> {
  users: User[];
  constructor() {
    super();
    this.users = [];
  }
  userAdd(user: User) {
    this.users.push(user);
    this.emit("userAdded", user);
  }

  userRemoved(id: string) {
    this.users = this.users.filter((user) => user.id !== id);
    this.emit("userRemoved", id);
  }

  userUpdated(id: string, changes: Partial<User>) {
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
users.on("userAdded", (user: User) => {
  console.log(user);
});
users.on("userRemoved", (id: string) => {
  console.log(`user with ${id} is removed)`);
});
users.on("userUpdated", (id: string, changes: Partial<User>) => {
  console.log(`user with ${id} is changed with changes:`, changes);
});

users.userUpdated("1", { name: "rida" });
users.userAdd({ id: "2", name: "Deekshith" });
console.log(users.users)
users.userRemoved("1");
console.log(users.users)