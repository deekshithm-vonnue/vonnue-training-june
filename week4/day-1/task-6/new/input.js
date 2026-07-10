const h1Elem = document.querySelector("h1");




const resizeObserver = new ResizeObserver((entries) => {
  for (const entry of entries) {
    if (entry.contentBoxSize) {
        console.log(h1Elem)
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

  console.log("Size changed");
});

let obj = document.getElementById("overlay")
resizeObserver.observe(obj);
