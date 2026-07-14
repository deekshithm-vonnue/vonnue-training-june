// funciton for copy to clipboard

function copy() {
  var copyText = document.getElementById("myInput");
  copyText.select();
  copyText.setSelectionRange(0, 99999);
  navigator.clipboard.writeText(copyText.value);
  alert("Copied text: " + copyText.value);
}

function notify() {
  if (!("Notification" in window)) {
    alert("This browser does not support desktop notification");
  } else if (Notification.permission === "granted") {
    const notification = new Notification("Hi, there!");
  } else if (Notification.permission !== "denied") {
    Notification.requestPermission().then((permission) => {
      if (permission === "granted") {
        const notification = new Notification("Hi, there");
      }
    });
  }
}

//form validation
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

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (validator.validateAll()) {
    //       loading.style.display="none";
    alert("Form submitted successfully!");
    new Notification("Submitted successfully");
  }
});

//pre-fill location
window.addEventListener("load", (event) => {
  navigator.geolocation.getCurrentPosition(success, error, options);
});

function success(pos) {
  console.log(pos);
  const latitude = pos.coords.latitude;
  const longitude = pos.coords.longitude;
  console.log(longitude);
  fetch(
    `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`,
  )
    .then((response) => response.json())
    .then((data) => {
      document.getElementById("location").value = data.city;
    });
}

function error(error) {
  console.error(error.message);
}

const options = {
  enableHighAccuracy: true,
  timeout: 5000,
  maximumAge: 0,
};

//share button
const share = document.getElementById("share");
console.log(share);
share.addEventListener("click", async () => {
  console.log("hello");
  try {
    if (navigation.share) {
      await navigator.share({
        title: "contact",
        text: "Learning form",
        url: window.location.href,
      });
      new Notification(`Sharing`);
    }
  } catch {
    navigator.clipboard.writeText(window.location.href);
  }
});
