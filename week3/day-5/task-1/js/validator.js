export class FormValidator {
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

