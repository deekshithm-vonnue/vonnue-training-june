let loadCount = 0;
const loader = document.getElementById("loader");
let sentinel = document.getElementById("sentinel");
let retries = document.getElementById("retry");
console.log(loader);
//render data

function render(dataArray) {
  dataArray.forEach((data) => {
    const postContainer = document.getElementById("post-container");
    //   console.log(postContainer)
    const cardContainer = document.createElement("div");
    const title = document.createElement("span");
    const body = document.createElement("span");
    cardContainer.classList.add("card-container");
    title.classList.add("title");
    body.classList.add("body");
    title.textContent = data.title;
    body.textContent = data.body;
    cardContainer.append(title, body);
    postContainer.appendChild(cardContainer);
  });
}

//fetching the data

async function fetchPost(url) {
  try {
    const response = await fetch(url);
    if (!response || !response.ok) {
      console.log("hello");
      throw new Error("Unavailable to fetch");
    }
    const data = await response.json();
    loader.style.display = "none";
    console.log(data);
    render(data);
  } catch (error) {
    loader.style.display = "none";
    sentinel.style.display = "none";
    retries.style.display = "block";
    console.log(error.message);
  }
}
loader.style.display = "block";
fetchPost("https://jsonplaceholder.typicode.com/posts?_start=0&_limit=10");

const intersectionObserver = new IntersectionObserver((entries) => {
  if (entries[0].intersectionRatio <= 0) return;
  loadCount++;
  if (loadCount < 10) {
    loader.style.display = "block";
    fetchPost(
      `https://jsonplaceholder.typicode.com/posts?_start=${loadCount * 10}&_limit=10`,
    );
  } else {
        retries.style.display = "none";
    sentinel.textContent = "End of feed";
  }
});
intersectionObserver.observe(document.getElementById("sentinel"));

//retry

function retry() {
  fetchPost(
    `https://jsonplaceholder.typicode.com/posts?_start=${loadCount * 10}&_limit=10`,
  );
  sentinel.style.display = "block";
}
