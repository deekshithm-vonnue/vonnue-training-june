// resizeObserver

const h1Elem = document.querySelector("h1");
const resizeObserver = new ResizeObserver((entries) => {
  for (const entry of entries) {
    if (entry.contentBoxSize) {
  //    console.log(h1Elem);
      const contentBoxSize = entry.contentBoxSize[0];
      h1Elem.style.fontSize = `${Math.max(
        1.5,
        contentBoxSize.inlineSize / 200,
      )}rem`;
    } else {
      h1Elem.style.fontSize = `${Math.max(
        1.5,
        entry.contentRect.width / 200,
      )}rem`;
    }
  }

 // console.log("Size changed");
});

let obj = document.getElementById("overlay");
resizeObserver.observe(obj);

//matchMedia

const mql768 = window.matchMedia("(width<=768px)");
const mql1024 = window.matchMedia("(max-width: 1024px)");

logEvent = () => {
  if (mql768.matches) {
    console.log("crossed: 768px");
  } else if (mql1024.matches) {
    console.log("crossed: 1024px");
  }
};

mql768.addEventListener("change", () => {
  logEvent();
});

mql1024.addEventListener("change", () => {
  logEvent();
});
