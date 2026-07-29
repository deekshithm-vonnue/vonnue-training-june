import { error } from "node:console";

interface User {
  id: string;
  name: string;
  email: string;
  password: string;
}
type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: string; statusCode: number };

function handleResponse<T>(response: ApiResponse<T>) {
  if (response.success) {
    console.log("successfully fetched");
    console.log(response.data);
  } else {
    console.log(response.error);
  }
}
let _users: User[] = [];
type Idle = {
  status: "idle";
};
type Loading = {
  status: "loading";
};
type LoadingState<T> =
  | Idle
  | Loading
  | { status: "success"; data: T }
  | { status: "error"; error: Error };

function viewResponse(state: LoadingState<User[]>): string {
  let html: string;
  switch (state.status) {
    case "idle":
      html = "<span>idle</span>";
      break;
    case "loading":
      html = "<div class=spinner></div>";
      break;
    case "success":
      html = `<div>${JSON.stringify(state.data)}</div>`;
      break;
    case "error":
      html = `<div>${state.error}</div`;
      break;
    default:
      const _exhaustiveCheck: never = state;
      return _exhaustiveCheck;
  }
  return html;
}

// <---------------------------------------------------------------------------Test------------------------------------------------------->

//Testing handleResponse
let data1: User = {
  id: "1",
  name: "Deekshith",
  email: "deekshith7208@gmail.com",
  password: "dkfhjsjkhas",
};

let response1: ApiResponse<User> = { success: true, data: data1 };
handleResponse(response1);
let response2: ApiResponse<User> = {
  success: false,
  error: "fecth failed",
  statusCode: 403,
};
handleResponse(response2);

let data2: User = {
  id: "2",
  name: "Rida",
  email: "agjsjfs@gmail.com",
  password: "dkskghbfj",
};
_users.push(data2);

//Testing LoadingState
let state1: LoadingState<User[]> = {
  status: "idle",
};

let state2: LoadingState<User[]> = {
  status: "loading",
};

let state3: LoadingState<User[]> = {
  status: "success",
  data: _users,
};

let state4: LoadingState<User[]> = {
  status: "error",
  error: new Error("Fetch failed"),
};

console.log(viewResponse(state1));
console.log(viewResponse(state2));
console.log(viewResponse(state3));
console.log(viewResponse(state4));
