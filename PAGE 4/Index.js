const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");

const form = document.getElementById("signupForm");
const successMessage = document.getElementById("successMessage");
const togglePasswordButtons = document.querySelectorAll(".toggle-password");

function showError(errorElement, message) {
  errorElement.textContent = message;
}

function clearError(errorElement) {
  errorElement.textContent = "";
}

togglePasswordButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const targetId = button.dataset.target;
    const input = document.getElementById(targetId);

    if (input.type === "password") {
      input.type = "text";
      button.textContent = "Hide";
    } else {
      input.type = "password";
      button.textContent = "Show password";
    }
  });
});

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let isValid = true;

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  const confirmPassword = confirmPasswordInput.value.trim();

  successMessage.textContent = "";

  if (name === "") {
    showError(nameError, "Name is required.");
    isValid = false;
  } else if (name.length < 3) {
    showError(nameError, "Name must be at least 3 characters long.");
    isValid = false;
  } else {
    clearError(nameError);
  }

  if (email === "") {
    showError(emailError, "Email is required.");
    isValid = false;
  } else if (!/^\S+@\S+\.\S+$/.test(email)) {
    showError(emailError, "Please enter a valid email address.");
    isValid = false;
  } else {
    clearError(emailError);
  }

  if (password === "") {
    showError(passwordError, "Password is required.");
    isValid = false;
  } else if (password.length < 8) {
    showError(passwordError, "Password must be at least 8 characters long.");
    isValid = false;
  } else if (!/[0-9]/.test(password)) {
    showError(passwordError, "Password must contain at least one number.");
    isValid = false;
  } else if (!/[a-z]/.test(password)) {
    showError(passwordError, "Password must contain at least one lowercase letter.");
    isValid = false;
  } else {
    clearError(passwordError);
  }

  if (confirmPassword === "") {
    showError(confirmPasswordError, "Please confirm your password.");
    isValid = false;
  } else if (confirmPassword !== password) {
    showError(confirmPasswordError, "Passwords do not match.");
    isValid = false;
  } else {
    clearError(confirmPasswordError);
  }

  if (isValid) {
    successMessage.textContent = "Account created successfully.";
    form.reset();
  }
});