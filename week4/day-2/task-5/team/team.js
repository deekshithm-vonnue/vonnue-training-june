import { fetchJSON } from "./js/utils.js";

const loader = document.getElementById("loader");
let retries = document.getElementById("retry");

// fetchJSON("https://jsonplaceholder.typicode.com/Users")
//   .then((data) => {
//     render(data);
//   })
//   .catch(() => {
//     retries.style.display = "block";
//   });
// loader.style.display = "none";
// retries.addEventListener("click", () => {
//   fetchJSON("https://jsonplaceholder.typicode.com/Users")
//     .then((data) => {
//       render(data);
//     })
//     .catch(() => {
//       retries.style.display = "block";
//     });
//   retries.style.display = "none";
// });

// function render(data) {
//   let parent = document.getElementById("otherteam");
//   console.log(parent);
//   data.forEach((user) => {
//     let container = document.createElement("div");
//     container.classList.add("grid");
//     container.innerHTML = ` 
//           <figure>
//             <img
//               src="https://picsum.photos/100?random=${Math.floor(Math.random() * 100 + 1)}"
//               alt="Image of a person"
//               width="67"
//               height="100"
//             />
//             <figcaption>${user.name}</figcaption>
//           </figure>
//           <p>${user.company.name}</p>
//           <p>
//             Lorem ipsum dolor sit, amet consectetur adipisicing elit. Amet, rem?
//           </p>
//         `;
//     parent.appendChild(container);
//   });
// }
