// Homepage interactions. The catalogue and cart can be extended by the group.
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();

  const grid = document.getElementById("featured-books");
  const filters = document.querySelectorAll(".filter-chip");

  function renderBooks(category = "all") {
    if (!grid || typeof books === "undefined") return;
    const visibleBooks = category === "all" ? books : books.filter(book => book.category === category);

    if (visibleBooks.length === 0) {
      grid.innerHTML = '<p class="empty-message">No books in this collection just yet.</p>';
      return;
    }

    grid.innerHTML = visibleBooks.map(book => `
      <article class="book-card">
        <a href="book-details.html?id=${book.id}" aria-label="View details for ${book.title}">
          <div class="book-cover" style="--cover:${book.cover};--cover-text:${book.text}">
            <span class="cover-title">${book.title}</span>
            <span class="cover-author">${book.author}</span>
          </div>
          <span class="book-label">${book.label}</span>
          <h3 class="book-title">${book.title}</h3>
        </a>
        <p class="book-author">${book.author}</p>
        <p class="book-price">£${book.price.toFixed(2)}</p>
      </article>
    `).join("");
  }

  renderBooks();

  filters.forEach(button => {
    button.addEventListener("click", () => {
      filters.forEach(item => {
        item.classList.remove("active");
        item.setAttribute("aria-pressed", "false");
      });
      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");
      renderBooks(button.dataset.filter);
    });
  });

  // Mobile navigation
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");
  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
  }

  // jQuery-powered newsletter validation and inline feedback.
  $("#newsletter-form").on("submit", function (event) {
    event.preventDefault();
    const email = $("#newsletter-email").val().trim();
    const message = $("#newsletter-message");
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!validEmail) {
      message.text("Please enter a valid email address.");
      $("#newsletter-email").trigger("focus");
      return;
    }

    // Demonstration only: no email is sent to a mailing service.
    const subscribers = JSON.parse(localStorage.getItem("inkIvyNewsletter") || "[]");
    if (!subscribers.includes(email)) subscribers.push(email);
    localStorage.setItem("inkIvyNewsletter", JSON.stringify(subscribers));
    message.text("Thank you — you're on our reading list.");
    this.reset();
  });

  // Update the bag count if a later group member has saved cart data.
  try {
    const cart = JSON.parse(localStorage.getItem("inkIvyCart") || "[]");
    const count = cart.reduce((total, item) => total + Number(item.quantity || 1), 0);
    const badge = document.getElementById("bag-count");
    if (badge) badge.textContent = count;
  } catch (error) {
    console.warn("The saved cart could not be read.", error);
  }
});
