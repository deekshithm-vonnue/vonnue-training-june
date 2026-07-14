export function liveAnimation(elementArray) {
  //console.log(elementArray)
  let elements = Array.from(elementArray);
  
  if(elements.length ===0) return
  const option = {
    root: null,
    rootMargin: "0px",
    threshold: "0.1",
  };

  const callback = (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const element = entry.target;

        element.classList.add("visible");
      } else {
        entry.target.classList.remove("visible");
      }
    });
  };

  const observer = new IntersectionObserver(callback, option);

  elements.forEach((entries) => {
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

export function liveAnimationOnFetch() {
  const targetNode = document.getElementById("accordian-section");

  const config = {
    //attributes: true,
    childList: true,
    //subtree: true
  };

  const callback = (mutationList, observer) => {
    for (const mutation of mutationList) {
      if (mutation.type === "childList") {
        liveAnimation(mutation.addedNodes[0].childNodes);
      }
    }
  };
  const observer = new MutationObserver(callback);

  observer.observe(targetNode, config);
}
