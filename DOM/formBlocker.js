// formBlocker.js
// Validates form fields on submit and prevents actual submission using preventDefault.
// Shows inline errors that disappear as the user corrects input.

const userForm = document.getElementById('userForm');
const inputName = document.getElementById('fname');
const inputEmail = document.getElementById('femail');
const inputPassword = document.getElementById('fpass');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passError = document.getElementById('passError');

const formMessage = document.getElementById('formMessage');

userForm.addEventListener('submit', (event) => {
  // Prevent default form submission
  event.preventDefault();

  // Reset previous messages
  clearErrors();
  formMessage.textContent = '';

  let isValid = true;

  // Name: required
  if (inputName.value.trim() === '') {
    setError(inputName, nameError, 'Name is required.');
    isValid = false;
  }

  // Email: required and must contain '@'
  const emailVal = inputEmail.value.trim();
  if (emailVal === '') {
    setError(inputEmail, emailError, 'Email is required.');
    isValid = false;
  } else if (!emailVal.includes('@')) {
    setError(inputEmail, emailError, 'Email must contain @.');
    isValid = false;
  }

  // Password: min 6 chars
  if (inputPassword.value.length < 6) {
    setError(inputPassword, passError, 'Password must be at least 6 characters.');
    isValid = false;
  }

  if (isValid) {
    formMessage.textContent = 'Form Submitted Successfully';
    formMessage.className = 'success';
    // If you wanted to actually submit or send data, do it here (AJAX / fetch).
  }
});

// Utility: set an inline error for a field
function setError(inputEl, errorEl, message) {
  errorEl.textContent = message;
  inputEl.classList.add('invalid');
}

// Utility: clear all inline errors
function clearErrors() {
  [nameError, emailError, passError].forEach(el => el.textContent = '');
  [inputName, inputEmail, inputPassword].forEach(el => el.classList.remove('invalid'));
  formMessage.textContent = '';
  formMessage.className = '';
}

// Live removal of error when user corrects input
[inputName, inputEmail, inputPassword].forEach(inputEl => {
  inputEl.addEventListener('input', () => {
    // Clear the specific error for this field while typing
    if (inputEl === inputName) nameError.textContent = '';
    if (inputEl === inputEmail) emailError.textContent = '';
    if (inputEl === inputPassword) passError.textContent = '';

    inputEl.classList.remove('invalid');
    formMessage.textContent = '';
    formMessage.className = '';
  });
});
