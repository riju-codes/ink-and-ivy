$(function () {
  const id = new URLSearchParams(window.location.search).get("id");
  const book = books.find(b => String(b.id) === String(id));

  if (!book) {
    $("#book-missing").prop("hidden", false);
    return;
  }

  document.title = book.title + " | Ink & Ivy";
  const saved = isInWishlist(book.id);

  $("#book-detail").html(`
    <div class="detail-cover" style="background:${book.cover};color:${book.text}"><span>${book.title}</span></div>
    <div class="detail-info">
      <p class="book-label">${book.label}</p>
      <h1>${book.title}</h1>
      <p class="book-author">by ${book.author}</p>
      <p class="detail-category">Category: ${book.category.replace("-", " ")}</p>
      <p class="book-price">£${book.price.toFixed(2)}</p>
      <div class="qty-row">
        <label for="qty">Quantity</label>
        <input type="number" id="qty" min="1" max="10" value="1">
      </div>
      <div class="book-actions">
        <button type="button" class="button button-dark" id="add-btn">Add to bag</button>
        <button type="button" class="button wish-btn" id="wish-btn" aria-pressed="${saved}">${saved ? "Saved ♥" : "Save ♡"}</button>
      </div>
      <p id="added-msg" class="added-msg" role="status" hidden>Added to your bag.</p>
      <button type="button" class="accordion-btn" id="about-btn" aria-expanded="false" aria-controls="about-panel">About this book</button>
      <div id="about-panel" class="accordion-panel" style="display:none"><p>${book.description}</p></div>
    </div>`);

  $("#add-btn").on("click", function () {
    let qty = parseInt($("#qty").val(), 10);
    if (isNaN(qty) || qty < 1) qty = 1;
    if (qty > 10) qty = 10;
    $("#qty").val(qty);
    addToCart(book.id, qty);
    $("#added-msg").stop(true, true).fadeIn(200).delay(1500).fadeOut(400);
  });

  $("#wish-btn").on("click", function () {
    const nowSaved = toggleWishlist(book.id);
    $(this).attr("aria-pressed", nowSaved).text(nowSaved ? "Saved ♥" : "Save ♡");
  });

  $("#about-btn").on("click", function () {
    const open = $(this).attr("aria-expanded") === "true";
    $(this).attr("aria-expanded", !open);
    $("#about-panel").slideToggle(250);
  });

  const related = books.filter(b => b.category === book.category && b.id !== book.id).slice(0, 3);
  if (related.length) {
    $("#related-grid").html(related.map(b => `
      <a class="related-card" href="book-details.html?id=${b.id}">
        <span class="related-cover" style="background:${b.cover};color:${b.text}">${b.title}</span>
        <span>${b.author}</span>
      </a>`).join(""));
    $("#related").prop("hidden", false);
  }
});