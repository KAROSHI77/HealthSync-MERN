// Simple cart system using localStorage

export function getCart() {
  const cart = localStorage.getItem("cart");
  return cart ? JSON.parse(cart) : [];
}

export function addToCart(product) {
  const cart = getCart();

  // check if already in cart
  const existing = cart.find((item) => item._id === product._id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
}

export function removeFromCart(id) {
  const cart = getCart().filter((item) => item._id !== id);
  localStorage.setItem("cart", JSON.stringify(cart));
}

export function clearCart() {
  localStorage.setItem("cart", JSON.stringify([]));
}