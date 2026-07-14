import { FormValidator } from "../js/validator.js";
const form = document.querySelector("form");
let disable = false;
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
      phoneRegex: /^(?:(?:\+|0{0,2})91(?:\s*[-]\s*)?|[0]?)?[6789]\d{9}$/,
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

const validator = new FormValidator(form, rules);
const loading = document.getElementById("loading");
form.addEventListener("submit", (event) => {
  if (!disable) loading.style.display = "flex";
  event.preventDefault();
  setTimeout(() => {
    loading.style.display = "none";
  }, 1500);
  if (validator.validateAll()) {
    setTimeout(() => {
      //       loading.style.display="none";
      alert("Form submitted successfully!");
      form.reset();
    }, 2000);
  }
});

console.log(navigator.connection);

if (navigator.connection.rtt < 100) {
  disable = true;
}
