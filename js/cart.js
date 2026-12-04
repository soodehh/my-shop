export const getCart = () => {
  const saved = localStorage.getItem('cart');
  return JSON.parse(saved) || [];
};

const saveCart = (cart) => {
  localStorage.setItem('cart', JSON.stringify(cart));
};

export const addToCart = (product) => {
  const { id, title, price, thumbnail } = product;
  let cart = getCart();
  const existingItem = cart.find((item) => item.id === id);
  if (!existingItem) {
    cart = [...cart, { id, title, price, thumbnail, quantity: 1 }];
  } else {
    existingItem.quantity = existingItem.quantity + 1;
  }
  saveCart(cart);
};

export const getCartCount = () => {
  const cart = getCart();
  let count = 0;
  cart.forEach((element) => {
    count = count + element.quantity;
  });
  return count;
};

//Update Cart counter
export const updateCartCounter = () => {
  const cartCounter = document.querySelector('#cartCounter');
  cartCounter.textContent = getCartCount();
};

// Calculating product prices
export const getCartTotal = () => {
  const cart = getCart();
  let total = 0;
  cart.forEach((element) => {
    total = total + element.price * element.quantity;
  });
  return total;
};
