export const getProducts = async (limit) => {
  const response = await fetch(`https://dummyjson.com/products?limit=${limit}`);
  if (!response.ok) {
    throw new Error(`Error: ${response.status}`);
  }
  const data = await response.json();
  return data.products;
};

export const getProduct = async (id) => {
  const response = await fetch(`https://dummyjson.com/products/${id}`);
  if (!response.ok) {
    throw new Error(`Error: ${response.status}`);
  }
  const data = await response.json();
  return data;
};

export const searchProducts = async (query) => {
  const response = await fetch(
    `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`,
  );
  if (!response.ok) {
    throw new Error(`Error: ${response.status}`);
  }
  const dataSearch = await response.json();
  return dataSearch.products;
};

export const getCategories = async () => {
  const response = await fetch('https://dummyjson.com/products/categories');
  if (!response.ok) {
    throw new Error(`Error: ${response.status}`);
  }
  const categories = await response.json();
  return categories;
};

export const getProductsByCategory = async (slug) => {
  const response = await fetch(
    `https://dummyjson.com/products/category/${slug}`,
  );
  if (!response.ok) {
    throw new Error(`Error: ${response.status}`);
  }
  const data = await response.json();
  return data.products;
};

export const login = async (username, password) => {
  const response = await fetch('https://dummyjson.com/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  if (!response.ok) {
    throw new Error(`Error: ${response.status}`);
  }
  const data = await response.json();
  return data;
};
