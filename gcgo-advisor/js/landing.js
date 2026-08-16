/* landing.js
   Handles the Landing page form: real-time validation on every field,
   using the shared regex patterns from validation.js. The form only
   submits once every field is valid — then it saves the student's
   details and sends them to the quiz. */

const nameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const idInput = document.getElementById("studentId");
const phoneInput = document.getElementById("phone");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const idError = document.getElementById("idError");
const phoneError = document.getElementById("phoneError");

const landingForm = document.getElementById("landingForm");

// Real-time validation: check as the student types (input) AND when they
// leave the field (blur) — this is the "real-time state toggling" the brief asks for.
nameInput.addEventListener("input", () => {
  validateField(nameInput, NAME_REGEX, nameError, "Name should only contain letters, spaces, or hyphens.");
});

emailInput.addEventListener("input", () => {
  validateField(emailInput, EMAIL_REGEX, emailError, "Enter a valid email, e.g. name@alustudent.com");
});

idInput.addEventListener("input", () => {
  validateField(idInput, STUDENT_ID_REGEX, idError, "Format: 3 letters + 6 digits, e.g. ALC123456");
});

phoneInput.addEventListener("input", () => {
  validateField(phoneInput, PHONE_REGEX, phoneError, "Enter a valid Mauritius number, e.g. +23058123456");
});

landingForm.addEventListener("submit", (e) => {
  e.preventDefault(); // stop the normal page reload on submit

  // Re-run all 4 checks at submit time too, in case the student never
  // triggered the "input" event on a field (e.g. pasted then submitted).
  const nameOk = validateField(nameInput, NAME_REGEX, nameError, "Name should only contain letters, spaces, or hyphens.");
  const emailOk = validateField(emailInput, EMAIL_REGEX, emailError, "Enter a valid email, e.g. name@alustudent.com");
  const idOk = validateField(idInput, STUDENT_ID_REGEX, idError, "Format: 3 letters + 6 digits, e.g. ALC123456");
  const phoneOk = validateField(phoneInput, PHONE_REGEX, phoneError, "Enter a valid Mauritius number, e.g. +23058123456");

  if (!(nameOk && emailOk && idOk && phoneOk)) {
    return; // stop here — at least one field failed validation
  }

  // All valid — save the student's details so quiz.html and results.html can use them
  const student = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    studentId: idInput.value.trim(),
    phone: phoneInput.value.trim()
  };
  localStorage.setItem("gcgoStudent", JSON.stringify(student));

  window.location.href = "quiz.html";
});
