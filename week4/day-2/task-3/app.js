// window.onload = () => {
//   navigate(window.location.pathname);
// };

// window.onpopstate = () => {
//   navigate(window.location.pathname);
// };

// function navigate(path) {
//   switch (path) {
//     case "/":
//       document.getElementById("content").innerHTML = "<h1>Home Page</h1>";
//       break;
//     case "/about":
//       document.getElementById("content").innerHTML = `<h1>About Page</h1>`;
//   }
// }

// document.getElementById("home").addEventListener("click", (e) => {
//   e.preventDefault();
//   history.pushState(null, "", "/");
//   navigate("/");
// });

// document.getElementById("about").addEventListener("click", (e) => {
//   e.preventDefault();
//   history.pushState(null, "", "/about");
//   navigate("/about");
// });

// document.addEventListener("DOMContentLoaded", function () {
//   const routes = {
//     "#": document.getElementById("home"),
//     "#about": document.getElementById("about"),
//     "#contact": document.getElementById("contact"),
//   };

//   function navigate(event) {
//     event.preventDefault();
//     const path = event.target.getAttribute("data-route");
//     window.history.pushState({}, path, window.location.href + path);
//     updatePage(path);
//   }

//   function updatePage(path) {
//     Object.keys(routes).forEach((route) => {
//       routes[route].classList.remove("active");
//     });
//     if (routes[path]) routes[path].classList.add("active");
//   }

//   document.querySelectorAll("nav a").forEach((link) => {
//     link.addEventListener("click", navigate);
//   });

//   const currentPath = window.location.pathname;
//   updatePage(currentPath);

// });
//  window.addEventListener("popstate", () => {
//     const currentPath = window.location.pathname;
//     updatePage(currentPath);
//   });

// const navLinks = document.querySelectorAll("nav-link");

// navLinks.forEach((navLink) => {
//   navLink.addEventListener("click", () => {
//     targetSection(navLink.dataset.href,navLink);
//   });
// });

// function targetSection(sectionId, makeSectionActive =null){
//    const targetSec = document.getElementById("sectionId");

//    targetSec.scrollIntoView({
//     behavior:"smooth",
//     block: "start"
//    })

//    if(makeSectionActive){
//     navLinks.forEach((navLink)=>{
//         navLink.classList.remove("active")
//     })
//     makeSectionActive
//    }
// }


const app = document.getElementById("app");

const routes = {
  "/": "<h1>Home</h1><p>Welcome Home</p>",

  "/about": "<h1>About</h1><p>About Us</p>",

  "/products": "<h1>Products</h1><p>Our Products</p>",

  "/contact": "<h1>Contact</h1><p>Contact Us</p>",
};

function render() {
  const path = location.pathname;

  app.innerHTML = routes[path] || "<h1>404 Not Found</h1>";
  updateActiveNav();
  applySearchParams();
  updateBreadcrumb();
}

function navigate(url) {
  history.pushState({}, "", url);

  render();
}

document.addEventListener("click", function (e) {
  if (!e.target.matches("[data-link]")) return;

  e.preventDefault();

  navigate(e.target.getAttribute("href"));
});

window.addEventListener("popstate", render);

function updateActiveNav() {
  document.querySelectorAll("[data-link]").forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === location.pathname) {
      link.classList.add("active");
    }
  });
}

document.getElementById("category").addEventListener("change", function () {
  const params = new URLSearchParams(location.search);

  if (this.value) {
    params.set("category", this.value);
  } else {
    params.delete("category");
  }

  history.replaceState({}, "", `${location.pathname}?${params.toString()}`);
});

function applySearchParams() {
  const params = new URLSearchParams(location.search);

  const category = params.get("category");

  if (category) {
    document.getElementById("category").value = category;
  } else {
    document.getElementById("category").value = "";
  }
}

function updateBreadcrumb() {
  const breadcrumb = document.getElementById("breadcrumb");

  const parts = location.pathname.split("/").filter(Boolean);

  let current = "";

  let html = `<a href="/" data-link>Home</a>`;

  parts.forEach((part) => {
    current += "/" + part;

    html += ` &gt; <a href="${current}" data-link>${part}</a>`;
  });

  breadcrumb.innerHTML = html;
}
render();
