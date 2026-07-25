require("@testing-library/jest-dom");

const FormValidator = require("./formValidation");
const accordian = require("./accordian");
const openDrawer = require("./navbar");

const enterEvent = new KeyboardEvent("keydown", {
  key: "Enter",
});

const tabEvent = new KeyboardEvent("keydown", {
  key: "Tab",
  bubbles: true,
  shiftKey: true,
});
describe("Testing a formValidator class", () => {
  let rules, form, formValidator, input, span;

  beforeEach(() => {
    document.body.innerHTML = `<main>
    <form>
        <label for="name">Name</label>
        <input id="name" name="name" type=text>
        <span></span>
    </form> 
    </main>`;

    rules = {
      name: [{ name: "required" }, { name: "minlength", n: 8 }],
    };

    form = document.querySelector("form");
    input = document.querySelector("input");
    span = document.querySelector("span");
    formValidator = new FormValidator(form, rules);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });
  test("checking a displaying error message", () => {
    const result = formValidator.validateAll();
    expect(result).toBe(0);
    expect(span.textContent).toEqual("This field is required");
    expect(input).toHaveClass("is-invalid");
  });

  test("checking a no error message", () => {
    input.value = "Deekshith";
    const result = formValidator.validateAll();
    expect(span.textContent).toEqual("");
    expect(result).toBe(1);
  });
});

describe("Testing accordian function", () => {
  let header, panel;
  beforeEach(() => {
    document.body.innerHTML = `<main>
         <div class=header></div>
         <div class=panel></div>
        </main>`;
    header = document.querySelector(".header");
    panel = document.querySelector(".panel");
    accordian(header, panel);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("should give aria-expanded= true and panel should be visible", () => {
    header.click();
    expect(header.ariaExpanded).toBe("true");
    expect(panel.maxHeight).not.toBe("0px");
  });

  test("should give aria-expanded=false and panel should be invisible", () => {
    header.click();
    header.click();
    expect(header.ariaExpanded).toBe("false");
  });
  test("accordian should toggle on each keydown(Enter)", () => {
    header.dispatchEvent(enterEvent);
    expect(header.ariaExpanded).toBe("true");
  });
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
  });
});
