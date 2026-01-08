// ========================
// Mobile menu toggle
// ========================

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

// Close nav when clicking a link on mobile
const navLinks = document.querySelectorAll(".nav-link");
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
  });
});

// ========================
// Contact form validation
// ========================

const form = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const messageError = document.getElementById("message-error");
const formSuccess = document.getElementById("form-success");

// Simple email pattern for basic validation
function isValidEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

// Show error helper
function showError(inputEl, errorEl, message) {
  inputEl.classList.add("input-error");
  errorEl.textContent = message;
}

// Clear error helper
function clearError(inputEl, errorEl) {
  inputEl.classList.remove("input-error");
  errorEl.textContent = "";
}

// Validate form on submit
form.addEventListener("submit", function (event) {
  event.preventDefault(); // Prevent actual submit (no backend)

  let isValid = true;
  formSuccess.textContent = "";

  // Name validation
  if (nameInput.value.trim() === "") {
    showError(nameInput, nameError, "Please enter your name.");
    isValid = false;
  } else {
    clearError(nameInput, nameError);
  }

  // Email validation
  if (emailInput.value.trim() === "") {
    showError(emailInput, emailError, "Please enter your email address.");
    isValid = false;
  } else if (!isValidEmail(emailInput.value.trim())) {
    showError(emailInput, emailError, "Please enter a valid email address.");
    isValid = false;
  } else {
    clearError(emailInput, emailError);
  }

  // Message validation
  if (messageInput.value.trim().length < 10) {
    showError(
      messageInput,
      messageError,
      "Please write at least 10 characters in your message."
    );
    isValid = false;
  } else {
    clearError(messageInput, messageError);
  }

  // If all fields are valid, show success message
  if (isValid) {
    formSuccess.textContent = "Thank you! Your message has been sent.";
    form.reset();
  }
});
