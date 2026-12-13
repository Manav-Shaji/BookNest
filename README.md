# BookNest

BookNest is a book-store practice project built with React and Vite. It uses
Redux Toolkit, React Bootstrap, React Router, Formik, Yup, and React Toastify.

## Run the project

```bash
npm install
npm run dev
```

Open the local address printed by Vite. Check the project with:

```bash
npm run lint
npm run build
```

## Where to find things

| Location | Purpose |
| --- | --- |
| `src/main.jsx` | Starts React, loads Bootstrap styles, and provides Redux. |
| `src/App.jsx` | Connects book, details, cart, profile, and account routes; owns cart state. |
| `src/pages/` | Book details, cart, profile, and admin pages. |
| `src/components/` | Book cards, search, filters, sorting, wishlist, and cart parts. |
| `src/data/books.js` | Starter book catalog. |
| `src/redux/` | Book, user, and theme state, plus the Redux store. |
| `src/App.css`, `src/index.css` | App and global styles. |

## How the app works

1. `src/main.jsx` makes the Redux store available to the app.
2. `src/App.jsx` connects URLs to pages and keeps the shared cart state.
3. Book and wishlist actions update Redux state; cart actions update the cart and save it in `localStorage`.
4. The Redux store saves the catalog, account-related state, wishlist, and theme in `localStorage`.
5. Cart quantity changes are limited by the stock saved with each book. Toast messages explain when a book is unavailable or its stock limit is reached.

## React concepts to notice

- Components display book cards, page content, and cart items.
- Props pass book data and event handlers to child components.
- Redux shares the catalog and wishlist state.
- Array methods help display and select books.
- React Router connects URLs to page components.

> Demo only: account information stored in this browser is not real security and must not be used for real accounts.
