function renderCart() {
  const list = document.getElementById('cart-list');
  const empty = document.getElementById('cart-empty');
  const summary = document.getElementById('cart-summary');
  const lines = getCart()
    .map(item => ({ book: books.find(b => String(b.id) === String(item.id)), qty: item.qty }))
    .filter(l => l.book);

  list.innerHTML = lines.map(({ book: b, qty }) => `
    <article class="cart-item" style="border:1px solid #ddd;padding:16px;margin-bottom:16px">
      <div style="background:${b.cover};color:${b.text};padding:20px;margin-bottom:10px"><strong>${b.title}</strong></div>
      <p>${b.author} · £${b.price.toFixed(2)} each</p>
      <label for="qty-${b.id}">Quantity</label>
      <input id="qty-${b.id}" type="number" min="1" max="99" value="${qty}" data-qty="${b.id}">
      <p>Line total: £${(b.price * qty).toFixed(2)}</p>
      <button class="button" type="button" data-remove="${b.id}">Remove</button>
    </article>`).join('');

  empty.hidden = lines.length > 0;
  summary.hidden = lines.length === 0;
  document.getElementById('cart-total').textContent = '£' + getCartTotal().toFixed(2);
  updateBagCount();
}

document.addEventListener('click', e => {
  const remove = e.target.closest('[data-remove]');
  if (remove) { removeFromCart(remove.dataset.remove); renderCart(); }
  if (e.target.id === 'clear-bag') { clearCart(); updateBagCount(); renderCart(); }
});

document.addEventListener('change', e => {
  if (e.target.matches('[data-qty]')) {
    const qty = Math.max(1, parseInt(e.target.value, 10) || 1);
    updateCartQty(e.target.dataset.qty, qty);
    renderCart();
  }
});

document.addEventListener('DOMContentLoaded', renderCart);