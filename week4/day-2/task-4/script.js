let start1 = performance.now();
const array = Array.from({ length: 100 }, (_, index) => index + 1);

const container = document.getElementById("container");

array.forEach((item) => {
  container.innerHTML += `<div>${item}</div>`;
});

let difference1 = performance.now() - start1;
console.log(difference1);

class BufferedVirtualScroll {
  constructor(container, items, itemHeight, buffersize = 5) {
    this.container = container;
    this.items = items;
    this.itemHeight = itemHeight;
    this.totalHeight = items.length * itemHeight;
    this.buffersize = buffersize;

    this.setupContainer();
    this.render();
    this.container.addEventListener("scroll", () => this.handleScroll());

    this.ticking = false;
  }

  setupContainer() {
    this.container.style.height = "500px";
    this.container.style.overflow = "auto";
    this.container.style.position = "relative";

    this.content = document.createElement("div");
    this.content.style.height = `${this.totalHeight}px`;
    this.content.style.position = "relative";
    this.container.appendChild(this.content);
  }

  handleScroll() {
    if (!this.ticking) {
      requestAnimationFrame(() => {
        this.render();
        this.ticking = false;
      });
      this.ticking = true;
    }
  }
  render() {
    const scrollTop = this.container.scrollTop;
    const viewportHeight = this.container.clientHeight;
    const visibleCount = Math.ceil(viewportHeight / this.itemHeight);

    const startIndex = Math.max(
      0,
      Math.floor(scrollTop / this.itemHeight) - this.buffersize,
    );

    const endIndex = Math.min(
      this.items.length - 1,
      startIndex + visibleCount + this.buffersize * 2,
    );

    this.content.innerHTML = "";

    const fragment = document.createDocumentFragment();
    
    for (let i = startIndex; i <= endIndex; i++) {
      const item = document.createElement("div");
      item.style.position = "absolute";
      item.style.border = "1px solid black";
      item.style.maxWidth = "400px";
      item.style.transform = `translateY(${i * this.itemHeight}px)`;
      item.style.height = `${this.itemHeight}px`;
      item.style.width = "100%";
      item.textContent = this.items[i];
      fragment.appendChild(item);
    }
    this.content.appendChild(fragment);
  }
}

const container1 = document.getElementById("scroll-container");

const items = Array.from({ length: 10000 }, (_, i) => `Item ${i + 1}`);
let start = performance.now();
new BufferedVirtualScroll(container1, items, 300);
let difference = performance.now() - start;
console.log(difference);

// const observer = new PerformanceObserver((list) => {
//   const entries = list.getEntries();
//   const lastEntry = entries[entries.length - 1];
//   console.log("LCP: ", lastEntry.startTime);
//   console.log(lastEntry);
// });

// observer.observe({ type: "largest-contentful-paint", buffered: true });

const observer = new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    if (!entry.hadRecentInput) {
      console.log("Layout shift value: ", entry.value);
      if (entry.sources) {
        for (const { node, currentRect, previousRect } of entry.sources)
          console.log("LayoutShift source: ", node, {
            currentRect,
            previousRect,
          });
      }
    }
  }
});
setTimeout(()=> container.style.display = "none",1000);
observer.observe({ type: "layout-shift", buffered: true });
