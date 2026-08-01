function sealed(constructor: Function) {
  Object.seal(constructor);
  Object.seal(constructor.prototype);
}

function log(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor,
) {
  const originalMethod = descriptor.value;

  descriptor.value = function (...args: any[]) {
    console.log(`calling ${propertyKey} with args: `, args);
    const result = originalMethod.apply(this, args);
    console.log(`called ${propertyKey} and result: `, result);
    return result;
  };
  return descriptor;
}

interface UserInterface {
  name: string;
  email: string;
}
@sealed
class UserClass {
  users: UserInterface[];
  constructor() {
    this.users = [];
  }

  @log
  addUser(user:UserInterface){
    this.users.push(user)
    return user
  }
}

const userList = new UserClass();

userList.addUser({name: "Deekshith",email: "dekkasb@gamil.com"})
