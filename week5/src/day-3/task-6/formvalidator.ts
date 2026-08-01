type Rule<T = unknown> = {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  custom?: (v: T) => string | null;
};
class FormValidator<T extends Record<string, unknown>> {
  constructor(
    private form: T,
    private rules: { [K in keyof T]?: Rule<T[K]> },
  ) {}
   
  validate(field: { id: keyof T; value: unknown }): {
    valid: boolean;
    errors: Partial<Record<keyof T, string>>;
  } {
    const fieldRules = this.rules[field.id];
    // console.log(fieldRules)
    const input = field;
    if (!input) return { valid: true, errors: {} };

    const value = input.value;
    let id: keyof T = field.id;
    let fieldIsValid = true;
    let errorMessage: string | null = "";
    let errors: Partial<Record<keyof T, string>> = {};
     

    for (let rule in fieldRules) {
      let ruleIsValid = true;

      switch (rule) {
        case "required":
          ruleIsValid = typeof value === "string" && value.trim() !== "" || typeof value ==="number";
          if (!ruleIsValid) {
            errorMessage = "This field is required";
            errors[id] = errorMessage;
          }
          break;
        case "minLength":
          const minLength = fieldRules?.minLength;
          ruleIsValid =
            typeof minLength === "number" &&
            typeof value === "string" &&
            value.length >= minLength;

          if (!ruleIsValid) {
            errorMessage = `Minimum length is ${minLength} characters`;
            errors[id] = errorMessage;
          }
          break;
        case "maxLength":
          const maxLength = fieldRules?.maxLength;
          ruleIsValid =
            typeof maxLength === "number" &&
            typeof value === "string" &&
            value.length <= maxLength;
          if (!ruleIsValid) {
            errorMessage = `Maximum length is ${maxLength} characters`;
            errors[id] = errorMessage;
          }
          break;
        case "pattern":
          if (fieldRules.pattern && typeof value === "string")
            ruleIsValid = fieldRules.pattern.test(value);
          if (!ruleIsValid) {
            errorMessage = "Invalid format";
            errors[id] = errorMessage;
          }
          break;
        case "custom":
          let resultValue;   
          if (fieldRules["custom"])
         
            resultValue = fieldRules.custom(value as T[keyof T]);
          if (typeof resultValue == "string") {
            ruleIsValid = false;
            errorMessage = resultValue;
            errors[id] = errorMessage;
            break;
          }
      }
      if (!ruleIsValid) {
        fieldIsValid = false;
        break;
      }
    }
    return { valid: fieldIsValid, errors: errors };
  }
  validateAll() {
    let result: {
      valid: boolean;
      errors: Partial<Record<keyof T, string>>;
    } = { valid: true, errors: {} };
    Object.keys(this.rules).forEach((key) => {
      let validate = this.validate({ id: key, value: this.form[key] });
      if (!validate.valid) result.valid = false;
      Object.assign(result.errors, validate.errors);
    });
    return result;
  }
}

// <-----------------------------------------------Test----------------->
type Form = {
  userName: string;
  password: string;
  age: Number;
};
const form1: Form = {
  userName: "Deekshith",
  password: "deegfsdsrdfgsdgfsfgd",
  age: 20,
};

let rules: Partial<Record<keyof Form, Rule<Form[keyof Form]>>> = {
  userName: { required: true, minLength: 8 },
  password: { required: true, minLength: 8 },
  age: {
    required: true,
    custom: (age) => {
      if (typeof age==="number" && age < 18) {
        return "Age should be greater than 18";
      }
      return null;
    },
  },
};

const validator = new FormValidator<Form>(form1, rules);

console.log(validator.validateAll());

const form2: Form = {
  userName: "Dee",
  password: "dee",
  age: 13,
};
const validator2 = new FormValidator<Form>(form2, rules);

console.log(validator2.validateAll());
