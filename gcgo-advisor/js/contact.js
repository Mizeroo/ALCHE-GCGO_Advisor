/* contact.js
   Contact & Feedback page form: same real-time validation pattern as
   the Landing page, reusing validation.js so the rules stay consistent. */

const contactName = document.getElementById("contactName");
const contactEmail = document.getElementById("contactEmail");
const contactMessage = document.getElementById("contactMessage");

const contactNameError = document.getElementById("contactNameError");
const contactEmailError = document.getElementById("contactEmailError");
const contactMessageError = document.getElementById("contactMessageError");

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

// Message just needs at least 10 characters — no special format, so a
// simple length-based regex is enough here (unlike name/email/ID above).
const MESSAGE_REGEX = /^.{10,}$/s;

contactName.addEventListener("input", () => {
  validateField(contactName, NAME_REGEX, contactNameError, "Name should only contain letters, spaces, or hyphens.");
});

contactEmail.addEventListener("input", () => {
  validateField(contactEmail, EMAIL_REGEX, contactEmailError, "Enter a valid email address.");
});

contactMessage.addEventListener("input", () => {
  validateField(contactMessage, MESSAGE_REGEX, contactMessageError, "Message should be at least 10 characters.");
});

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const nameOk = validateField(contactName, NAME_REGEX, contactNameError, "Name should only contain letters, spaces, or hyphens.");
  const emailOk = validateField(contactEmail, EMAIL_REGEX, contactEmailError, "Enter a valid email address.");
  const messageOk = validateField(contactMessage, MESSAGE_REGEX, contactMessageError, "Message should be at least 10 characters.");

  if (!(nameOk && emailOk && messageOk)) {
    return;
  }

  formStatus.textContent = "Thanks — your message has been noted!";
  contactForm.reset();
  // Clear the valid/invalid styling after reset, since the fields are empty again
  [contactName, contactEmail, contactMessage].forEach(el => {
    el.classList.remove("is-valid", "is-invalid");
  });
});
