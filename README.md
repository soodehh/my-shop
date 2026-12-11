# My Shop

A small online shop built from scratch with vanilla HTML, CSS and JavaScript — no frameworks. Products come from the [DummyJSON](https://dummyjson.com) API.

**Live demo:** https://soodehh.github.io/my-shop/

![My Shop home page](screenshots/home.png)

## Features

- **Product list** loaded from an API, with loading and error states
- **Search** with debounce (one request after the user stops typing)
- **Category filter** with horizontally scrollable chips and an active state
- **Product detail page** using URL parameters (`product.html?id=4`)
- **Shopping cart** saved in `localStorage`
  - increase / decrease quantity, remove items
  - row subtotals, cart total and a live counter in the header
  - empty-cart message
- **Login** with form validation
  - logged-in user saved in `localStorage`
  - user menu with dropdown and logout in the header
  - redirects back to the page the user came from
- **Responsive layout** for desktop and mobile
- **Accessibility basics**: form labels, `aria-label` on icon buttons, readable page titles

## Tech stack

- **HTML5**
- **CSS3**: Flexbox, Grid (`auto-fit` / `minmax`), custom properties, BEM naming, media queries
- **JavaScript (ES2020+)**: ES modules, `async` / `await`, `fetch`, `localStorage`, `URLSearchParams`
- Shared header and footer loaded as components with `fetch`
- **DummyJSON API** for products and authentication
- **GitHub Pages** for hosting

## Project structure

```
my-shop/
├── index.html          # Home: products, search, categories
├── product.html        # Product detail
├── cart.html           # Shopping cart
├── login.html          # Login
├── components/
│   ├── header.html
│   └── footer.html
├── css/
│   └── style.css
└── js/
    ├── api.js          # All API requests
    ├── auth.js         # Logged-in user (localStorage)
    ├── cart.js         # Cart data (localStorage)
    ├── layout.js       # Header, footer, user menu
    ├── utils.js        # Shared helpers
    ├── home.js
    ├── product.js
    ├── cart-page.js
    └── login.js
```

## Run locally

The project uses ES modules, so it needs a local server (opening the HTML file directly won't work).

1. Clone the repository:
   ```
   git clone https://github.com/soodehh/my-shop.git
   ```
2. Open the folder in VS Code and start it with the **Live Server** extension.

## Demo account

```
Username: emilys
Password: emilyspass
```

## Author

**Soodeh Hadavand** — Frontend Developer
GitHub: [@soodehh](https://github.com/soodehh)
