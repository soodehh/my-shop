import { loadComponent } from './layout.js';
import { getCartCount, addToCart } from './cart.js';
import {
  getProducts,
  searchProducts,
  getCategories,
  getProductsByCategory,
} from './api.js';

// Layout
await loadComponent('#header', 'components/header.html');
await loadComponent('#footer', 'components/footer.html');

// DOM Elements
const productList = document.querySelector('#productList');
const searchInput = document.querySelector('#searchInput');
const categoryButtons = document.querySelector('#categoryButtons');
const status = document.querySelector('#status');
let allProducts = [];
let currentProducts = [];
let timerId;

// Update cart counter
const updateCartCounter = () => {
  const cartCounter = document.querySelector('#cartCounter');
  cartCounter.textContent = getCartCount();
};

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
  const box = document.createElement('div');
  const image = document.createElement('img');
  const titleLink = document.createElement('a');
  const priceEl = document.createElement('p');
  const addButton = document.createElement('button');
  image.src = thumbnail;
  image.alt = title;
  titleLink.href = `product.html?id=${id}`;
  titleLink.textContent = title;
  priceEl.textContent = `${price} €`;
  addButton.textContent = 'Add to cart';

  // Click add to cart
  addButton.addEventListener('click', () => {
    addToCart(item);
    updateCartCounter();
  });
  box.classList.add('product-card');
  box.appendChild(image);
  box.appendChild(titleLink);
  box.appendChild(priceEl);
  box.appendChild(addButton);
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
