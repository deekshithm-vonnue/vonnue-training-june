

//function fetchJSON

class HttpError extends Error {
  constructor(message) {
    super(message);
  }
}
 async function fetchJSON(url) {
  try {
    let response = await fetch(url);
    if (!response.ok) {
      throw new HttpError("Not Found 404");
    }
    const data = await response.json();
    return data
  } catch (error) {
    console.error(error);
     throw error;
  }

}

module.exports = fetchJSON;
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


