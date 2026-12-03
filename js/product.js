import { loadComponent } from './layout.js';
import { getProduct } from './api.js';
import { addToCart, updateCartCounter } from './cart.js';

// Add layout
await loadComponent('#header', 'components/header.html');
loadComponent('#footer', 'components/footer.html');

// Take Id
const params = new URLSearchParams(window.location.search);
const productId = Number(params.get('id'));

// Dom Elements
const status = document.querySelector('#status');
const productDetail = document.querySelector('#productDetail');

// Cart Updat
updateCartCounter();

// Create Element
/**
 * @param {string} tagName
 * @param {string} className
 */
const createEl = (tagName, className) => {
  const element = document.createElement(tagName);
  element.classList.add(className);
  return element;
};

// Create product Item
const productItem = (item) => {
  const { title, brand, price, category, description, images } = item;

  //   Create Dom Element
  const media = createEl('div', 'product-detail__media');
  const img = createEl('img', 'product-detail__image');
  const info = createEl('div', 'product-detail__info');
  const categoryEl = createEl('p', 'product-detail__category');
  const titleEl = createEl('h1', 'product-detail__title');
  const brandEl = createEl('p', 'product-detail__brand');
  const priceEl = createEl('p', 'product-detail__price');
  const descriptionEl = createEl('p', 'product-detail__description');
  const buttonEl = createEl('button', 'product-detail__button');

  //   Add data to element
  img.src = images[0];
  img.alt = title;
  categoryEl.textContent = category;
  titleEl.textContent = title;
  brandEl.textContent = brand;
  priceEl.textContent = `${price} €`;
  descriptionEl.textContent = description;
  buttonEl.textContent = 'Add to cart';

  //   Add to cat Button
  buttonEl.addEventListener('click', () => {
    addToCart(item);
    updateCartCounter();
    console.log(item);
  });

  //   append element
  media.appendChild(img);
  info.append(categoryEl, titleEl, brandEl, priceEl, descriptionEl, buttonEl);
  productDetail.append(media, info);
};

// Load Product
const loadProduct = async () => {
  if (!productId) {
    status.textContent = 'No product selected';
    return;
  }
  status.textContent = 'Loading...';
  try {
    const data = await getProduct(productId);
    productItem(data);
    status.textContent = '';
  } catch (error) {
    status.textContent = 'Product not found';
    console.log(error);
  }
};
loadProduct();
