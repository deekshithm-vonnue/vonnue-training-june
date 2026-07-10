export function liveAnimation() {
  const option = {
    root: null,
    rootMargin: "0px",
    threshold: "0.1",
  };

  const callback = (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const element = entry.target;
        console.log(element);
        element.classList.add("visible");
      } else {
        entry.target.classList.remove("visible");
      }
    });
  };

  const observer = new IntersectionObserver(callback, option);

  document.querySelectorAll(".articles").forEach((entries) => {
    observer.observe(entries);
  });
}

export function progressBar() {
  const progressBar = document.getElementById("progress-bar");
  const setProgressBar = () => {
    let progressWidth = (window.scrollY / document.body.scrollHeight) * 100;
    progressBar.style.width = progressWidth + "%";
    // requestAnimationFrame(setProgressBar());
  };
  if (progressBar) {
    window.addEventListener("scroll", setProgressBar);
  }
  requestAnimationFrame(setProgressBar);
}

function liveAnimationOnFetch() {
  const targetNode = document.getElementsByClassName("grid");
  console.log(targetNode);
}

liveAnimationOnFetch();
