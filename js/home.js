import { loadComponent } from './layout.js';
import { getProducts } from './api.js';

// Layout
loadComponent('#header', 'components/header.html');
loadComponent('#footer', 'components/footer.html');

// DOM Elements
const productList = document.querySelector('#productList');
const searchProduct = document.querySelector('#searchProduct');
const status = document.querySelector('#status');
let allProducts = [];
let visibleProducts = [];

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

//Simple search
searchProduct.addEventListener('input', () => {
  const inputValue = searchProduct.value.toLowerCase().trim();

  visibleProducts = allProducts.filter((item) => {
    return item.title.toLowerCase().includes(inputValue);
  });
  renderData(visibleProducts);
  if (visibleProducts.length === 0) {
    status.textContent = 'No products found';
  } else {
    status.textContent = '';
  }
});

// Load Data
const loadData = async () => {
  status.textContent = 'Loading...';
  try {
    const data = await getProducts(20);
    allProducts = data;
    visibleProducts = allProducts;
    renderData(allProducts);
    status.textContent = '';
  } catch (error) {
    status.textContent = 'Something went wrong. Please try again';
    console.log(error);
  }
};
loadData();
