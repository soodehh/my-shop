import { loadComponent, renderUserMenu } from './layout.js';
import { createEl } from './utils.js';
import { updateCartCounter, addToCart } from './cart.js';
import {
  getProducts,
  searchProducts,
  getCategories,
  getProductsByCategory,
} from './api.js';

// Layout
await loadComponent('#header', 'components/header.html');
loadComponent('#footer', 'components/footer.html');
renderUserMenu();

// DOM Elements
const productList = document.querySelector('#productList');
const searchInput = document.querySelector('#searchInput');
const categoryButtons = document.querySelector('#categoryButtons');
const status = document.querySelector('#status');
let allProducts = [];
let currentProducts = [];
let timerId;

updateCartCounter();

// Create Category buttons
const categoryItem = (item) => {
  const { name, slug } = item;
  const categoryButton = document.createElement('button');
  categoryButton.textContent = name;
  categoryButton.classList.add('category-button');

  // Click on Category
  categoryButton.addEventListener('click', async () => {
    clearTimeout(timerId);
    const allButtons = categoryButtons.querySelectorAll('.category-button');
    allButtons.forEach((element) => {
      element.classList.remove('active');
    });
    categoryButton.classList.add('active');
    searchInput.value = '';
    if (!slug) {
      currentProducts = allProducts;
      renderData(currentProducts);
      status.textContent = '';
      return;
    }
    try {
      status.textContent = 'Loading...';
      const data = await getProductsByCategory(slug);
      currentProducts = data;
      renderData(currentProducts);
      status.textContent = '';
    } catch (error) {
      status.textContent = 'Something went wrong. Please try again';
      console.log(error);
    }
  });
  return categoryButton;
};

// Render Category Buttons
const renderCategory = (list) => {
  const allButton = categoryItem({ name: 'All' });
  allButton.classList.add('active');
  categoryButtons.appendChild(allButton);
  list.forEach((element) => {
    const button = categoryItem(element);
    categoryButtons.appendChild(button);
  });
};

// Create Data Items
const createProductCard = (item) => {
  const { thumbnail, title, price, id } = item;
  const box = createEl('div', 'product-card');
  const imageEl = createEl('img', 'product-card__image');
  const titleEl = createEl('a', 'product-card__title');
  const priceEl = createEl('p', 'product-card__price');
  const buttonEl = createEl('button', 'product-card__button');
  buttonEl.classList.add('button');
  imageEl.src = thumbnail;
  imageEl.alt = title;
  titleEl.href = `product.html?id=${id}`;
  titleEl.textContent = title;
  priceEl.textContent = `${price} €`;
  buttonEl.textContent = 'Add to cart';

  // Click add to cart
  buttonEl.addEventListener('click', () => {
    addToCart(item);
    updateCartCounter();
  });
  box.append(imageEl, titleEl, priceEl, buttonEl);
  return box;
};

// Render Data
const renderData = (list) => {
  productList.textContent = '';
  list.forEach((element) => {
    const box = createProductCard(element);
    productList.appendChild(box);
  });
};

//Search
searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase().trim();
  clearTimeout(timerId);
  timerId = setTimeout(async () => {
    if (!query) {
      renderData(currentProducts);
      status.textContent = '';
      return;
    }
    try {
      status.textContent = 'Searching...';
      const searchData = await searchProducts(query);

      if (searchData.length === 0) {
        productList.textContent = '';
        status.textContent = 'No Products found';
        return;
      }
      renderData(searchData);
      status.textContent = '';
    } catch (error) {
      status.textContent = 'Something went wrong. Please try again';
      console.log(error);
    }
  }, 300);
});

// Load Data
const loadData = async () => {
  status.textContent = 'Loading...';
  try {
    const data = await getProducts(20);
    allProducts = data;
    currentProducts = allProducts;
    renderData(currentProducts);
    status.textContent = '';
  } catch (error) {
    status.textContent = 'Something went wrong. Please try again';
    console.log(error);
  }
};
loadData();

// Load Categry
const loadCategories = async () => {
  try {
    const categories = await getCategories();
    renderCategory(categories);
  } catch (error) {
    console.log(error);
  }
};
loadCategories();
