const form = document.querySelector("#login-form");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const passwordToggle = document.querySelector("#password-toggle");
const successMessage = document.querySelector("#success-message");

const fields = [
  {
    input: emailInput,
    error: document.querySelector("#email-error"),
    validate(value) {
      if (!value.trim()) {
        return "Please enter your email address.";
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(value.trim())) {
        return "Please enter a valid email address.";
      }

      return "";
    },
  },
  {
    input: passwordInput,
    error: document.querySelector("#password-error"),
    validate(value) {
      if (!value) {
        return "Please enter your password.";
      }

      if (value.length < 8) {
        return "Password must be at least 8 characters.";
      }

      return "";
    },
  },
];

function setFieldState(field, message) {
  const fieldGroup = field.input.closest(".field-group");
  field.error.textContent = message;
  field.input.setAttribute("aria-invalid", message ? "true" : "false");
  fieldGroup.classList.toggle("has-error", Boolean(message));
}

function validateField(field) {
  const message = field.validate(field.input.value);
  setFieldState(field, message);
  return !message;
}

passwordToggle.addEventListener("click", () => {
  const isPasswordHidden = passwordInput.type === "password";
  passwordInput.type = isPasswordHidden ? "text" : "password";
  passwordToggle.textContent = isPasswordHidden ? "Hide" : "Show";
  passwordToggle.setAttribute("aria-label", isPasswordHidden ? "Hide password" : "Show password");
});

fields.forEach((field) => {
  field.input.addEventListener("input", () => {
    successMessage.textContent = "";
    if (field.input.getAttribute("aria-invalid") === "true") {
      validateField(field);
    }
  });

  field.input.addEventListener("blur", () => validateField(field));
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  successMessage.textContent = "";

  const isValid = fields.map(validateField).every(Boolean);
  if (!isValid) {
    const firstInvalidField = fields.find((field) => field.input.getAttribute("aria-invalid") === "true");
    firstInvalidField.input.focus();
    return;
  }

  successMessage.textContent = "Success. Your details has been submitted!.";
  form.reset();
  passwordInput.type = "password";
  passwordToggle.textContent = "Show";
  passwordToggle.setAttribute("aria-label", "Show password");
  fields.forEach((field) => setFieldState(field, ""));
});
