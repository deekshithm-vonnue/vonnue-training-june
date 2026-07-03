//fetch
// async function getData() {
//   const url = "https://jsonplaceholder.typicode.com/posts";
//   const response = await fetch(url);
//   console.log(response.status);
//   console.log(response.headers);
// }
// getData();

//function fetchJSON

// class HttpError extends Error {
//   constructor(message) {
//     super(message);
//   }
// }
// async function fetchJSON(url, options) {
//   try {
//     let response = await fetch(url, { method: options });
//     if (!response.ok) {
//       throw new HttpError("Not Found 404");
//     }
//     const data = await response.json();
//     //   console.log(data);
//   } catch (error) {
//     console.error(error);
//   }
// }
// fetchJSON("https://jsonplaceholder.typicode.com/posts/", "GET");

// //POST request
// const option = {
//   method: "POST",
//   body: JSON.stringify({ userId: 3, title: "Deekshith", completed: true }),
//   headers: {
//     "content-type": "application/json; charset=UTF-8",
//   },
// };

// fetch("https://jsonplaceholder.typicode.com/posts", option)
//   .then((resolve) => resolve.json())
//   .then((data) => console.log(data));

//Abort controller
const controller = new AbortController();
fetch("https://jsonplaceholder.typicode.com/posts/", {
  signal: controller.signal,
})
  .then((response) => response.json())
  .then((data) => console.log("Got data: ", data))
  .catch((error) => {
    if (error.name === "AbortError") {
      console.log("Stopped early");
    } else {
      console.log("something went wrong", error);
    }
  });

setTimeout(()=>{
    controller.abort();
},5)