import { loadLayout } from './layout.js';

// Add layout
await loadLayout();

// Dom Element
const formEl = document.querySelector('#loginForm');
const usernameEl = document.querySelector('#username');
const passwordEl = document.querySelector('#password');
const usernameError = document.querySelector('#usernameError');
const passwordError = document.querySelector('#passwordError');
const status = document.querySelector('#status');

// Form
formEl.addEventListener('submit', (e) => {
  e.preventDefault();

  //   Validation
  let isValid = true;
  usernameError.textContent = '';
  passwordError.textContent = '';
  const userValue = usernameEl.value.trim();
  const passValue = passwordEl.value;
  if (!userValue) {
    usernameError.textContent = 'Username is required';
    isValid = false;
  }
  if (!passValue) {
    passwordError.textContent = 'Password is required';
    isValid = false;
  }
  if (!isValid) {
    return;
  }
});
