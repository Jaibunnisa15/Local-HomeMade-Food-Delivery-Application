// Simple localStorage-based cart helper
const CART_KEY = 'cart_items_v1';

export function getCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    return [];
  }
}

export function saveCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
}

export function addToCart(item) {
  const items = getCart();
  const id = item._id || item.id;
  const existing = items.find(i => String(i.id) === String(id));
  if (existing) {
    existing.quantity = (existing.quantity || 1) + 1;
  } else {
    items.push({ id: String(id), title: item.title, price: item.price, image: item.image || '', quantity: 1 });
  }
  saveCart(items);
  // notify other parts of app
  window.dispatchEvent(new Event('cartUpdated'));
  return items;
}

export function removeFromCart(id) {
  const items = getCart().filter(i => String(i.id) !== String(id));
  saveCart(items);
  window.dispatchEvent(new Event('cartUpdated'));
  return items;
}

export function clearCart() {
  saveCart([]);
  window.dispatchEvent(new Event('cartUpdated'));
}

export function cartCount() {
  return getCart().reduce((acc, it) => acc + (it.quantity || 0), 0);
}

export default { getCart, saveCart, addToCart, removeFromCart, clearCart, cartCount };
