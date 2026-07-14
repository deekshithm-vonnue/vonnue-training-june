import { onClick } from "./js/accordion.js";
import {
  liveAnimation,
  progressBar,
  liveAnimationOnFetch,
} from "./js/animation.js";
import { searching } from "./js/livesearch.js";
import { fetchJSON } from "./js/utils.js";

onClick();
liveAnimation(document.getElementsByClassName("articles"));
progressBar();
searching();
liveAnimationOnFetch();

function render(data) {
  let gridContainer = document.createElement("div");
  gridContainer.classList.add("grid-container");
  let parent = document.getElementById("accordian-section");
  parent.appendChild(gridContainer);
  data.forEach((element) => {
    let grid = document.createElement("div");
    grid.classList.add("grid");
    grid.classList.add("articles");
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
fetchJSON("https://jsonplaceholder.typicode.com/posts?_limit=3")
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

//MutationObserver for DOM change
const config = { attributes: true, childList: true, subtree: true };

const callback = (mutationList, observer) => {
  for (const mutation of mutationList) {
    if (mutation.target === document.getElementById("overlay")) return;

    switch (mutation.type) {
      case "attributes":
        document.getElementById("overlay").textContent +=
          `Attribute: ${mutation.attributeName}`;
        break;
      case "childList":
        document.getElementById("overlay").textContent +=
          `child: ${mutation.target.classList[0]}`;
        break;
    }
  }
};

const wholeObserver = new MutationObserver(callback);

wholeObserver.observe(document.body, config);

// //resizeObserver

// const h2Elem = document.querySelector("h2");
// const pElem = document.querySelector("p");
// console.log(h2Elem);
// const resizeObserver = new ResizeObserver((entries) => {
//   for (const entry of entries) {
//     if (entry.contentBoxSize) {
//       console.log(h2Elem);
//       const contentBoxSize = entry.contentBoxSize[0];
//       h2Elem.style.fontSize = `${Math.max(
//         1.5,
//         contentBoxSize.inlineSize / 200,
//       )}rem`;
//     } else {
//       h2Elem.style.fontSize = `${Math.max(
//         1.5,
//         entry.contentRect.width / 200,
//       )}rem`;
//     }
//   }
// });

// let targetNodes = document.getElementById("art");
// console.log(targetNodes);
// resizeObserver.observe(targetNodes);
