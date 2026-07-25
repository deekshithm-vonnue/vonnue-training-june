document.addEventListener("DOMContentLoaded", function () {
  const routes = {
    "/": document.getElementById("home"),
    "/about": document.getElementById("about"),
    "/contact": document.getElementById("contact"),
  };

  function navigate(event) {
    event.preventDefault();
    const path = event.target.getAttribute("data-route");
    window.history.pushState({}, path, window.location.href + path);
    updatePage(path);
  }

  function updatePage(path) {
    Object.keys(routes).forEach((route) => {
      routes[route].classList.remove("active");
    });
    if (routes[path]) routes[path].classList.add("active");
  }

  document.querySelectorAll("nav a").forEach((link) => {
    link.addEventListener("click", navigate);
  });

  const currentPath = window.location.pathname;
  updatePage(currentPath);
});
window.addEventListener("popstate", () => {
  const currentPath = window.location.pathname;
  updatePage(currentPath);
});
