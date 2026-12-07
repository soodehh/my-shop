import { loadComponent } from './layout.js';
import {
  updateCartCounter,
  getCart,
  getCartTotal,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from './cart.js';

await loadComponent('#header', 'components/header.html');
loadComponent('#footer', 'components/footer.html');

// Get Dom element
const cartList = document.querySelector('#cartList');
const cartTotal = document.querySelector('#cartTotal');
const status = document.querySelector('#status');

updateCartCounter();

// Create element
/**
 *
 * @param {string} tagName
 * @param {string} className
 */
const createEl = (tagName, className) => {
  const element = document.createElement(tagName);
  element.classList.add(className);
  return element;
};

// Refresh cart
const refreshCart = () => {
  renderCart();
  updateCartCounter();
};

// Create cart items
const createItem = (item) => {
  const { id, thumbnail, title, price, quantity } = item;
  const box = createEl('div', 'cart-item');
  const controlInfo = createEl('div', 'cart-item__info');
  const constrolQuantity = createEl('div', 'cart-item__controls');
  const imageEl = createEl('img', 'cart-item__image');
  const titleEl = createEl('p', 'cart-item__title');
  const priceEl = createEl('p', 'cart-item__price');
  const quantityEl = createEl('p', 'cart-item__quantity');
  const subTotalEl = createEl('p', 'cart-item__subtotal');
  const decreaseEl = createEl('button', 'cart-item__decrease');
  const increaseEl = createEl('button', 'cart-item__increase');
  const removeEl = createEl('button', 'cart-item__remove');
  imageEl.src = thumbnail;
  imageEl.alt = title;
  titleEl.textContent = title;
  priceEl.textContent = `${price} €`;
  quantityEl.textContent = quantity;
  subTotalEl.textContent = `${(quantity * price).toFixed(2)} €`;
  decreaseEl.textContent = '-';
  increaseEl.textContent = '+';
  removeEl.textContent = 'X';
  removeEl.setAttribute('aria-label', 'Remove item');
  increaseEl.setAttribute('aria-label', 'Increase quantity');
  decreaseEl.setAttribute('aria-label', 'Decrease quantity');
  decreaseEl.addEventListener('click', () => {
    decreaseQuantity(id);
    refreshCart();
  });
  increaseEl.addEventListener('click', () => {
    increaseQuantity(id);
    refreshCart();
  });
  removeEl.addEventListener('click', () => {
    removeFromCart(id);
    refreshCart();
  });
  controlInfo.append(titleEl, priceEl);
  constrolQuantity.append(decreaseEl, quantityEl, increaseEl);
  box.append(imageEl, controlInfo, constrolQuantity, subTotalEl, removeEl);
  return box;
};

// Render cart Items
const renderCart = () => {
  cartList.textContent = '';
  const list = getCart();
  if (list.length === 0) {
    cartTotal.textContent = '';
    status.textContent = 'Your cart is empty';
    return;
  }
  list.forEach((element) => {
    const box = createItem(element);
    cartList.appendChild(box);
  });
  const totalCart = getCartTotal();
  cartTotal.textContent = `Total: ${totalCart.toFixed(2)} €`;
};
renderCart();
