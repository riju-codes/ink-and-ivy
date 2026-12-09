function renderWishlist() {
  const list = document.getElementById('wishlist-list');
  const empty = document.getElementById('wishlist-empty');
  const ids = getWishlist();
  const items = ids
    .map(id => books.find(b => String(b.id) === String(id)))
    .filter(Boolean);

  list.innerHTML = items.map(b => `
    <article class="wishlist-item" style="border:1px solid #ddd;padding:16px;margin-bottom:16px">
      <div style="background:${b.cover};color:${b.text};padding:24px;margin-bottom:12px">
        <strong>${b.title}</strong>
      </div>
      <p>${b.author} · £${b.price.toFixed(2)}</p>
      <button class="button button-dark" data-add="${b.id}">Add to bag</button>
      <button class="button" data-remove="${b.id}">Remove</button>
    </article>`).join('');

  empty.hidden = items.length > 0;
}

document.addEventListener('click', e => {
  const add = e.target.closest('[data-add]');
  const remove = e.target.closest('[data-remove]');
  if (add) { addToCart(add.dataset.add); updateBagCount(); }
  if (remove) { removeFromWishlist(remove.dataset.remove); renderWishlist(); }
});

document.addEventListener('DOMContentLoaded', renderWishlist);