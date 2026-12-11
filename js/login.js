import { loadLayout } from './layout.js';
import { login } from './api.js';
import { saveUser } from './auth.js';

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
formEl.addEventListener('submit', async (e) => {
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

  status.textContent = 'Loading...';
  status.classList.remove('login-form__status--error');
  try {
    const username = usernameEl.value.trim();
    const password = passwordEl.value;
    const data = await login(username, password);
    saveUser(data);
    const params = new URLSearchParams(window.location.search);
    const redirect = params.get('redirect') || 'index.html';
    window.location.href = redirect;
  } catch (error) {
    status.classList.add('login-form__status--error');
    status.textContent = 'Username or password is wrong.';
    console.log(error);
  }
});
