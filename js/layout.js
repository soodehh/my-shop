import { getUser, removeUser } from './auth.js';
import { createEl } from './utils.js';
import { updateCartCounter } from './cart.js';

// Layout Header and Footer
export const loadComponent = async (selector, filePath) => {
  try {
    const response = await fetch(filePath);
    if (!response.ok) {
      throw new Error(`Error: Page not found`);
    }
    const html = await response.text();
    const container = document.querySelector(selector);

    if (!container) {
      return;
    }
    container.innerHTML = html;
  } catch (error) {
    console.log(error);
  }
};

// Login in header
export const renderUserMenu = () => {
  const user = getUser();
  const userMenu = document.querySelector('#userMenu');
  userMenu.textContent = '';

  if (!user) {
    const linkEl = createEl('a', 'user-menu__login');
    const currentPage = window.location.pathname + window.location.search;
    linkEl.href = `./login.html?redirect=${encodeURIComponent(currentPage)}`;
    linkEl.textContent = 'Login';
    userMenu.appendChild(linkEl);
  } else {
    const buttonEl = createEl('button', 'user-menu__toggle');
    const dropdownEl = createEl('div', 'user-menu__dropdown');
    const logoutEl = createEl('button', 'user-menu__logout');
    buttonEl.textContent = user.firstName;
    logoutEl.textContent = 'Logout';
    buttonEl.addEventListener('click', () => {
      dropdownEl.classList.toggle('user-menu__dropdown--open');
    });
    logoutEl.addEventListener('click', () => {
      removeUser();
      renderUserMenu();
    });
    dropdownEl.appendChild(logoutEl);
    userMenu.append(buttonEl, dropdownEl);
  }
};

// Load layout
export const loadLayout = async () => {
  await loadComponent('#header', 'components/header.html');
  loadComponent('#footer', 'components/footer.html');
  renderUserMenu();
  updateCartCounter();
};
