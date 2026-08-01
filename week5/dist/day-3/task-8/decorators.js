var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
function sealed(constructor) {
    Object.seal(constructor);
    Object.seal(constructor.prototype);
}
function log(target, propertyKey, descriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function (...args) {
        console.log(`calling ${propertyKey} with args: `, args);
        const result = originalMethod.apply(this, args);
        console.log(`called ${propertyKey} and result: `, result);
        return result;
    };
    return descriptor;
}
let UserClass = class UserClass {
    users;
    constructor() {
        this.users = [];
    }
    addUser(user) {
        this.users.push(user);
        return user;
    }
};
__decorate([
    log
], UserClass.prototype, "addUser", null);
UserClass = __decorate([
    sealed
], UserClass);
const userList = new UserClass();
userList.addUser({ name: "Deekshith", email: "dekkasb@gamil.com" });
export {};
//# sourceMappingURL=decorators.js.map