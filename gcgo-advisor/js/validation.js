/* validation.js
   Shared real-time form validation, reused on the Landing page and the
   Contact page. This is the ONLY place the regex patterns are written,
   so both forms stay consistent. */

// Letters, spaces, hyphens, apostrophes only — no numbers or symbols.
const NAME_REGEX = /^[A-Za-z\s'-]{2,50}$/;

// Standard email shape: something@something.something
// (covers both a normal email and an institutional one like l.mizero@alustudent.com)
const EMAIL_REGEX = /^[\w.+-]+@[\w-]+\.[A-Za-z]{2,}$/;

// Custom student ID format, e.g. ALC123456 (3 letters + 6 digits)
const STUDENT_ID_REGEX = /^[A-Z]{3}\d{6}$/;

// Mauritius-style phone number: optional +230, then 7-8 digits
const PHONE_REGEX = /^(\+230)?\d{7,8}$/;

/*
  validateField() checks one input against a regex pattern, then:
  - toggles .is-valid / .is-invalid on the input itself
  - shows/hides the matching <span class="error-message"> below it
  Returns true/false so the calling code knows if the form can submit.
*/
function validateField(inputEl, regex, errorEl, errorText) {
  const value = inputEl.value.trim();
  const isValid = regex.test(value);

  if (isValid) {
    inputEl.classList.remove("is-invalid");
    inputEl.classList.add("is-valid");
    errorEl.textContent = "";
  } else {
    inputEl.classList.remove("is-valid");
    inputEl.classList.add("is-invalid");
    errorEl.textContent = errorText;
  }

  return isValid;
}
