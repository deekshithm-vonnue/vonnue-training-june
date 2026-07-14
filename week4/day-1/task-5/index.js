const getNumber = (counter) => {
  return parseFloat(counter.dataset.countTo);
};

const getSpeed = (counter) => {
  return parseFloat(counter.dataset.duration);
};

const updateTex = (counter, text) => {
  counter.textContent = text;
};

const animate = (counter, countTo, duration, start) => {
  let startTime = null;
  //  let currentTime = Date.now();

  const step = (currentTime) => {
    if (!startTime) {
      startTime = currentTime;
    }

    const progress = Math.min((currentTime - startTime) / duration, 1);
    const currentNum = Math.floor(
      progress * (countTo - Number(start)) + Number(start),
    );
    updateTex(counter, currentNum);

    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else {
      observer.unobserve(counter);
      // window.cancelAnimationFrame(window.requestAnimationFrame(step));
    }
  };

  window.requestAnimationFrame(step);
};

const counters = document.querySelectorAll(".counter");

let counting = (entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const countTo = getNumber(entry.target);
      const animationDuration = getSpeed(entry.target);
      console.log(countTo);
      let start = entry.target.textContent;
      console.log(start);
      animate(entry.target, countTo, animationDuration, start);
    }
  });
};

let options = {
  root: null,
  rootMargin: "0px",
  threshold: 1.0,
};
let observer = new IntersectionObserver(counting, options);

counters.forEach((counter) => {
  observer.observe(counter);
});
