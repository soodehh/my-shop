import { loadComponent } from './layout.js';
import { updateCartCounter, getCart, getCartTotal } from './cart.js';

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

// Create cart items
const createItem = (item) => {
  const { thumbnail, title, price, quantity } = item;
  const box = createEl('div', 'cart-item');
  const imageEl = createEl('img', 'cart-item__image');
  const titleEl = createEl('p', 'cart-item__title');
  const priceEl = createEl('p', 'cart-item__price');
  const quantityEl = createEl('p', 'cart-item__quantity');
  const subTotalEl = createEl('p', 'cart-item__subtotal');
  imageEl.src = thumbnail;
  imageEl.alt = title;
  titleEl.textContent = title;
  priceEl.textContent = `${price} €`;
  quantityEl.textContent = `x ${quantity}`;
  subTotalEl.textContent = `${(quantity * price).toFixed(2)} €`;
  box.append(imageEl, titleEl, priceEl, quantityEl, subTotalEl);
  return box;
};

// Render cart Items
const renderCart = () => {
  const list = getCart();
  if (list.length === 0) {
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
