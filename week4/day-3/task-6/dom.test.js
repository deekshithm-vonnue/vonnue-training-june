const openDrawer = require("./navbar");

const tabEvent = new KeyboardEvent("keydown", {
  key: "Tab",
  bubbles: true,
  shiftKey: true,
});

const escapeEvent = new KeyboardEvent("keydown", {
  key: "Escape",
});
describe("Testing navbar", () => {
  let hamburger, drawer, links;
  beforeEach(() => {
    document.body.innerHTML = `
    <main>
    <button class="hamburger">icon</button>
    <div class="drawer">
    <a href="/home">Home</a>
    <a href="/about">about</a>
    </div>
    </main>`;
    hamburger = document.querySelector(".hamburger");
    links = document.querySelectorAll("a");
    drawer = document.querySelector(".drawer");
    openDrawer(hamburger, drawer);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("drawer open", () => {
    hamburger.click();
    expect(drawer.classList).toContain("open");
  });
  test("drawer aria-expanded=false", () => {
    hamburger.click();
    hamburger.click();
    expect(drawer.ariaExpanded).toBe("false");
  });

  test("focus trapped", () => {
    // hamburger.click();
    links[0].focus();
    drawer.dispatchEvent(tabEvent);
    expect(document.activeElement).toEqual(links[1]);

    drawer.dispatchEvent(tabEvent);
    expect(document.activeElement).toEqual(links[0]);
  });

  test("Escape keyEvent", () => {
    hamburger.click();
    document.dispatchEvent(escapeEvent);
    expect(drawer.classList).not.toContain("open");
  });
});
