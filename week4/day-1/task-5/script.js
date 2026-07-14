// IntersectionObserver

let options = {
  root: document,
  rootMargin: "0% 0% -55% 0%",
  threshold: 1.0,
};

let loading = (entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && !entry.target.src) {
      entry.target.src = entry.target.dataset.src;
    }
  });
};
let observer = new IntersectionObserver(loading, options);

const images = document.querySelectorAll("img");

images.forEach((image) => {
  observer.observe(image);
});

let option = {
  root: null,
  rootMargin: "0px",
  threshold: 0.1,
};
let observers = new IntersectionObserver(miniHeading, option);

const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
  observers.observe(card);
});

function miniHeading(entries, observer) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      console.log(entry.target);
      document.getElementById("mini-header").textContent =
        entry.target.getElementsByClassName("heading")[0].textContent;
    }
  });
}
