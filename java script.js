// Mobile navigation toggle
const navToggle = document.getElementById("navToggle");
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");

navToggle.addEventListener("click", () => {
  navbar.classList.toggle("open");
});

// Close mobile menu when a link is clicked + smooth scroll
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href").slice(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    navbar.classList.remove("open");

    navLinks.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
  });
});

// Update footer year
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Simple form validation
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formStatus.textContent = "";
    let isValid = true;

    const nameInput = contactForm.querySelector("#name");
    const emailInput = contactForm.querySelector("#email");
    const messageInput = contactForm.querySelector("#message");

    resetError(nameInput);
    resetError(emailInput);
    resetError(messageInput);

    if (!nameInput.value.trim()) {
      showError(nameInput, "Name is required");
      isValid = false;
    }

    if (!emailInput.value.trim()) {
      showError(emailInput, "Email is required");
      isValid = false;
    } else if (!/^\S+@\S+\.\S+$/.test(emailInput.value.trim())) {
      showError(emailInput, "Enter a valid email");
      isValid = false;
    }

    if (!messageInput.value.trim()) {
      showError(messageInput, "Message is required");
      isValid = false;
    }

    if (!isValid) return;

   
    formStatus.textContent = "Thank you! Your message has been sent (demo).";
    contactForm.reset();
  });
}

function showError(input, message) {
  const group = input.closest(".form-group");
  const errorMsg = group.querySelector(".error-msg");
  if (errorMsg) {
    errorMsg.textContent = message;
  }
  input.style.borderColor = "#f87171";
}

function resetError(input) {
  const group = input.closest(".form-group");
  const errorMsg = group.querySelector(".error-msg");
  if (errorMsg) {
    errorMsg.textContent = "";
  }
  input.style.borderColor = "";
}
