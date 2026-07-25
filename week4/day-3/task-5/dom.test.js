require('@testing-library/jest-dom');

const FormValidator = require("./formValidation");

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

  test("checking a no error message",()=>{
    input.value="Deekshith"
    const result = formValidator.validateAll();
    expect(span.textContent).toEqual("");
    expect(result).toBe(1);
  })
});
