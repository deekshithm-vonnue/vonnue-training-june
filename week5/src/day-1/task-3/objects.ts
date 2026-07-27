interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "viewer" | "editor";
  createdAt: string;
  avatar?: string;
}

let user1: User = {
  id: 1,
  name: "deekshith",
  email: "deekshith7208@gmail.com",
  role: "admin",
  createdAt: "2026-11-22",
};

let user2: User = {
  id: 2,
  name: "hawas",
  email: "hawas7208@gmail.com",
  role: "viewer",
  createdAt: "2026-12-22",
};

let user3: User = {
  id: 3,
  name: "rida",
  email: "rida7208@gmail.com",
  role: "editor",
  createdAt: "2025-11-22",
};

let user4: User = {
  id: 4,
  name: "aswin",
  email: "aswin7208@gmail.com",
  role: "viewer",
  createdAt: "2024-11-22",
};

let user5: User = {
  id: 5,
  name: "abin",
  email: "abin7208@gmail",
  role: "viewer",
  createdAt: "2026-08-21",
  avatar: "./photo",
};

const ReadonlyUser: Readonly<User> = {
  id: 10,
  name: "fadhil",
  email: "fadhil7208@gmail",
  role: "viewer",
  createdAt: "2025-08-21",
};

// ReadonlyUser.id=12;

function updateUser(user: User, changes: Partial<User>) {
  return { ...user, ...changes };
}

const user1Update = updateUser(user5, { id: 30, name: "rida" });
console.log(user1Update);

//difference between interface and alias
interface Company {
  name: string;
}

interface Company {
  ceo: string;
}

let company1: Company = {
  name: "xenon",
  ceo: "Deekshith",
};

type School = {
  title: string;
};

//Type alias
// type School ={
//     id: number
// }
