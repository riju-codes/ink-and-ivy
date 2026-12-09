// Ink & Ivy - localStorage helpers
const STORAGE_KEYS = {
  cart: "inkIvyCart",
  wishlist: "inkIvyWishlist",
  orders: "inkIvyOrders",
  enquiries: "inkIvyEnquiries"
};

function getStoredData(key, fallback = []) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch (error) {
    console.error("Unable to read stored data:", error);
    return fallback;
  }
}

function saveStoredData(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error("Unable to save data:", error);
    return false;
  }
}

function getCart() { return getStoredData(STORAGE_KEYS.cart); }
function saveCart(cart) { return saveStoredData(STORAGE_KEYS.cart, cart); }
function clearCart() { return saveCart([]); }

function getWishlist() { return getStoredData(STORAGE_KEYS.wishlist); }
function saveWishlist(list) { return saveStoredData(STORAGE_KEYS.wishlist, list); }

function getOrders() { return getStoredData(STORAGE_KEYS.orders); }
function saveOrder(order) {
  const orders = getOrders();
  orders.push(order);
  return saveStoredData(STORAGE_KEYS.orders, orders);
}

function getEnquiries() { return getStoredData(STORAGE_KEYS.enquiries); }
function saveEnquiry(entry) {
  const list = getEnquiries();
  list.push(entry);
  return saveStoredData(STORAGE_KEYS.enquiries, list);
}

// ---- Cart helpers: cart is an array of { id, qty } ----
function addToCart(id, qty = 1) {
  const cart = getCart();
  const key = String(id);
  const line = cart.find(item => String(item.id) === key);
  if (line) line.qty += qty;
  else cart.push({ id: key, qty });
  saveCart(cart);
  updateBagCount();
}

function updateCartQty(id, qty) {
  let cart = getCart();
  const key = String(id);
  if (qty <= 0) cart = cart.filter(item => String(item.id) !== key);
  else cart.forEach(item => { if (String(item.id) === key) item.qty = qty; });
  saveCart(cart);
  updateBagCount();
}

function removeFromCart(id) { updateCartQty(id, 0); }

function getCartCount() {
  return getCart().reduce((total, item) => total + Number(item.qty || 1), 0);
}

function getCartTotal() {
  if (typeof books === "undefined") return 0;
  return getCart().reduce((total, item) => {
    const book = books.find(b => String(b.id) === String(item.id));
    return total + (book ? book.price * item.qty : 0);
  }, 0);
}

function updateBagCount() {
  const badge = document.getElementById("bag-count");
  if (badge) badge.textContent = getCartCount();
}

// ---- Wishlist helpers: wishlist is an array of book ID strings ----
function isInWishlist(id) {
  return getWishlist().map(String).includes(String(id));
}

function addToWishlist(id) {
  const list = getWishlist().map(String);
  if (!list.includes(String(id))) list.push(String(id));
  return saveWishlist(list);
}

function removeFromWishlist(id) {
  return saveWishlist(getWishlist().map(String).filter(item => item !== String(id)));
}

function toggleWishlist(id) {
  if (isInWishlist(id)) { removeFromWishlist(id); return false; }
  addToWishlist(id);
  return true;
}

document.addEventListener("DOMContentLoaded", updateBagCount);