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