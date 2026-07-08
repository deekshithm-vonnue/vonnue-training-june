import { onClick } from "../js/accordion.js";
import { liveAnimation, progressBar } from "../js/animation.js";
import { searching } from "../js/livesearch.js";
import { fetchJSON } from "../js/utils.js";

onClick();
liveAnimation();
progressBar();
searching();

function render(data) {
  let gridContainer = document.createElement("div");
  gridContainer.classList.add("grid-container");
  let parent = document.getElementById("accordian-section");
  parent.appendChild(gridContainer);
  data.forEach((element) => {
    let grid = document.createElement("div");
    grid.classList.add("grid");
    let title = document.createElement("h3");
    let desc = document.createElement("p");
    title.textContent = element.title;
    desc.textContent = element.body;
    grid.append(title, desc);
    gridContainer.appendChild(grid);
  });
}

const loader = document.getElementById("loader");
let retries = document.getElementById("retry");
fetchJSON("https://jsonplaceholder.typicode.com/posts")
  .then((data) => {
    render(data);
  })
  .catch(() => {
    retries.style.display = "block";
  });
loader.style.display = "none";
retries.addEventListener("click", () => {
  fetchJSON("https://jsonplaceholder.typicode.com/posts")
    .then((data) => {
      render(data);
    })
    .catch(() => {
      retries.style.display = "block";
    });
  retries.style.display = "none";
});
