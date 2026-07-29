import { error } from "node:console";

interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  avatar?: string;
  createdAt?: string;
}
let users: User[] = [];
function updateUser(id: string, changes: Partial<User>): Promise<User> {
  return new Promise((resolve, reject) => {
    let user = users.find((user) => user.id === id);
    if (user) {
      let updatedUser = { ...user, ...changes } as User;
      let index = users.indexOf(user);
      users[index] = updatedUser;

      resolve(updatedUser);
    } else {
      reject("error");
    }
  });
}

function createRequiredUser(data: Required<User>): User {
  users.push(data);
  return data;
}

type UserPreview = Pick<User, "id" | "name" | "avatar">;
function useresPreview(): UserPreview[] {
  return users.map(
    (user): UserPreview => ({
      id: user.id,
      name: user.name,
      avatar: user.avatar,
    }),
  );
}

type UserInput = Omit<User, "id" | "createdAt">;

function createUser(data: UserInput): string {
  let createdUser: User = {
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

type configKey = "name" | "age" | "gender";
type config= Record<configKey,string>
// <---------------------------------------------------------Test----------------------------------------------------------->

//updatUser testing
let user1: User = {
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
let user2: Required<User> = {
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

let user3: UserInput = {
  name: "Nanni",
  email: "hrawgjif@gmail.com",
  password: "jdfgij",
  avatar: "./img56",
};

console.log(createUser(user3));

//config testing
const chart: config ={
    name: "Deekshith",
    age: "26",
    gender: "male"
}

console.log("config testing, age: "+ chart.age)