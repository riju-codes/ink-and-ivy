# Ink & Ivy — Independent Online Bookstore

**Tagline:** Where Every Page Begins a Story.

## Project overview
Ink & Ivy is a premium independent bookstore website created for the Client-Side Development coursework (COM109). The experience allows visitors to discover books, browse categories, save favourites, manage a shopping bag and complete a simulated checkout.

**Shared repository:** https://github.com/riju-codes/ink-and-ivy

## Technologies
- HTML5 (semantic structure)
- CSS3 (responsive layouts, Grid, Flexbox, transitions)
- JavaScript (DOM manipulation and event handling)
- jQuery (interactive behaviour and form feedback)
- localStorage (client-side data storage)

## Team and responsibilities
| Member | Responsibility |
|---|---|
| Shiwani Basnet | Homepage, navigation, shared visual design and the shopping bag page |
| Riju | About and Contact pages, wishlist, localStorage helpers, checkout and form validation |
| Dipesh (surname to be confirmed) | Book catalogue, book details, search, category filtering and jQuery interactions |

All members participate in integration, accessibility checks, testing and documentation.


## Project structure
```text
Ink-and-Ivy/
├── index.html
├── shop.html
├── book-details.html
├── wishlist.html
├── cart.html
├── checkout.html
├── about.html
├── contact.html
├── demo.html
├── css/
│   └── style.css
├── js/
│   ├── about.js
│   ├── books.js
│   ├── checkout.js
│   ├── contact.js
│   ├── main.js
│   ├── storage.js
│   └── wishlist.js
├── images/
│   ├── bg-paper.jpg
│   └── favicon.svg
└── README.md
```

## Run locally
1. Download or clone the repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.
4. Google Fonts and the jQuery CDN require an internet connection. The homepage layout and book-cover illustrations are created locally with CSS.

## Shared localStorage format
- `inkIvyCart`: an array of `{ id, qty }` objects
- `inkIvywishlist`: an array of book ID strings

All pages should read and write these keys through the shared helper functions, so the bag count and wishlist stay consistent across the site.

## GitHub collaboration
Each member works on a branch named after them, commits their own changes, pushes regularly and opens a pull request for review. Nobody shares an account or commits under another person's identity, so the commit history shows each person's own contribution.

Branch naming: `<name>/<feature>`

Examples:
- `shiwani/homepage-design`
- `riju/checkout-validation`
- `dipesh/book-catalogue`

## Current status
- Homepage, shared stylesheet and sample book data: in place. Homepage polish is awaiting review.
- About page with click-to-reveal chapters: done.
- Contact form with validation and saved enquiries: done.
- localStorage helper functions: done.
- Shop, book details, wishlist, cart and checkout pages: in progress. Some are still starter placeholders.

The newsletter form is a client-side demonstration only; it does not send emails.

## Academic integrity and acknowledgement
The group must understand, test, adapt and document all code before submission. Any AI assistance, external libraries, tutorials, fonts or assets used are acknowledged in accordance with the university's rules. Features are not claimed as complete until they have been implemented and tested.