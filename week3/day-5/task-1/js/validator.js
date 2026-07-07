const form = document.querySelector("form");
console.log(form);
const rules = {
  name: [{ name: "required" }, { name: "minlength", n: 2 }],
  email: [
    { name: "required" },
    {
      name: "email",
      emailRegex: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    },
  ],
  phone: [
    {
      name: "phone",
      phoneRegex: /^(?:(?:\+|0{0,2})91(?:\s*[\-]\s*)?|[0]?)?[6789]\d{9}$/,
    },
  ],
  message: [
    {
      name: "required",
    },
    {
      name: "minlength",
      n: 20,
    },
  ],
};

class FormValidator {
  constructor(form, rules) {
    this.form = form;
    this.rules = rules;
  }

  validate(field) {
    const fieldRules = this.rules[field.id];

    const input = field;
    if (!input) return;

    const value = input.value;
    const span = input.nextElementSibling;

    let fieldIsValid = true;
    let errorMessage = "";

    for (const rule of fieldRules) {
      let ruleIsValid = true;

      switch (rule.name) {
        case "required":
          ruleIsValid = value.trim() !== "";
          if (!ruleIsValid) errorMessage = "This field is required";
          break;
        case "minlength":
          ruleIsValid = value.length >= rule.n;
          if (!ruleIsValid)
            errorMessage = `Minimum length is ${rule.n} characters`;
          break;
        case "email":
          ruleIsValid = rule.emailRegex.test(value);
          if (!ruleIsValid) errorMessage = "Invalid email address";
          break;
        case "phone":
          ruleIsValid = rule.phoneRegex.test(value);
          if (!ruleIsValid) errorMessage = "Invalid phone number";
          break;
      }
      if (!ruleIsValid) {
        fieldIsValid = false;
        break;
      }
    }
    if (!fieldIsValid) {
      input.classList.add("is-invalid");
      input.classList.remove("is-valid");
      if (span) span.textContent = errorMessage;
    } else {
      input.classList.add("is-valid");
      input.classList.remove("is-invalid");
      if (span) span.textContent = "";
    }
    return fieldIsValid;
  }

  validateAll() {
    let result = true;
    Object.keys(this.rules).forEach((key) => {
      if (!this.validate(this.form[key])) {
        result = false;
      }
    });
    return result;
  }
}
const validator = new FormValidator(form, rules);
const loading = document.getElementById("loading");
form.addEventListener("submit", (event) => {
  loading.style.display = "flex";
  event.preventDefault();
  setTimeout(() => {
    loading.style.display = "none";
  }, 1500);
  if (validator.validateAll()) {
    setTimeout(() => {
      //       loading.style.display="none";
      alert("Form submitted successfully!");
    }, 2000);
  }
});
