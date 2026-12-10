$(function () {
  const $grid = $("#book-grid");
  const $count = $("#results-count");
  const $none = $("#no-results");
  const state = { category: "all", query: "", sort: "default" };

  function label(cat) {
    const text = cat.replace("-", " ");
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  function buildFilters() {
    const cats = ["all", ...new Set(books.map(b => b.category))];
    $("#category-filters").html(cats.map(c =>
      `<button type="button" class="filter-btn" data-category="${c}" aria-pressed="false">${c === "all" ? "All" : label(c)}</button>`
    ).join(""));
    setActive(state.category);
  }

  function setActive(cat) {
    $(".filter-btn").removeClass("is-active").attr("aria-pressed", "false");
    $(`.filter-btn[data-category="${cat}"]`).addClass("is-active").attr("aria-pressed", "true");
  }

  function cardHtml(b) {
    const saved = isInWishlist(b.id);
    return `
      <article class="book-card">
        <a class="book-cover" href="book-details.html?id=${b.id}" style="background:${b.cover};color:${b.text}" aria-label="View details for ${b.title}">
          <span>${b.title}</span>
        </a>
        <p class="book-label">${b.label}</p>
        <h2 class="book-title"><a href="book-details.html?id=${b.id}">${b.title}</a></h2>
        <p class="book-author">${b.author}</p>
        <p class="book-price">£${b.price.toFixed(2)}</p>
        <div class="book-actions">
          <button type="button" class="button button-dark" data-add="${b.id}">Add to bag</button>
          <button type="button" class="button wish-btn" data-wish="${b.id}" aria-pressed="${saved}">${saved ? "Saved ♥" : "Save ♡"}</button>
        </div>
      </article>`;
  }

  function getVisibleBooks() {
    const q = state.query.trim().toLowerCase();
    const list = books.filter(b => {
      const okCategory = state.category === "all" || b.category === state.category;
      const okText = !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q);
      return okCategory && okText;
    });
    if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (state.sort === "title") list.sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }

  function render() {
    const list = getVisibleBooks();
    $grid.css("opacity", 0).html(list.map(cardHtml).join("")).animate({ opacity: 1 }, 200);
    $count.text(list.length + (list.length === 1 ? " book found" : " books found"));
    $none.prop("hidden", list.length > 0);
  }

  function flash($btn, message) {
    const original = $btn.text();
    $btn.text(message).prop("disabled", true);
    setTimeout(() => $btn.text(original).prop("disabled", false), 900);
  }

  const urlCategory = new URLSearchParams(window.location.search).get("category");
  if (urlCategory && books.some(b => b.category === urlCategory)) state.category = urlCategory;

  buildFilters();
  render();

  $("#shop-controls").on("submit", e => e.preventDefault());
  $("#search-input").on("input", function () { state.query = this.value; render(); });
  $("#sort-select").on("change", function () { state.sort = this.value; render(); });

  $("#category-filters").on("click", ".filter-btn", function () {
    state.category = $(this).data("category");
    setActive(state.category);
    render();
  });

  $("#reset-filters").on("click", function () {
    state.category = "all"; state.query = ""; state.sort = "default";
    $("#search-input").val(""); $("#sort-select").val("default");
    setActive("all");
    render();
  });

  $grid.on("click", "[data-add]", function () {
    addToCart($(this).data("add"));
    flash($(this), "Added ✓");
  });

  $grid.on("click", "[data-wish]", function () {
    const nowSaved = toggleWishlist($(this).data("wish"));
    $(this).attr("aria-pressed", nowSaved).text(nowSaved ? "Saved ♥" : "Save ♡");
  });
});