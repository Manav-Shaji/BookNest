import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./themeSlice.js";
import userReducer from "./userSlice.js";
import books from "../data/books.js";
import booksReducer from "./booksSlice.js";

const ACCOUNTS_STORAGE_KEY = "booknest-accounts";
const SESSION_STORAGE_KEY = "booknest-user";
const WISHLIST_STORAGE_KEY = "booknest-wishlist";
const BOOKS_STORAGE_KEY = "booknest-catalog";

function isAccount(account) {
  return (
    account !== null &&
    typeof account === "object" &&
    typeof account.fullName === "string" &&
    typeof account.email === "string" &&
    typeof account.password === "string"
  );
}

function loadUserState(catalogBooks) {
  try {
    const savedAccounts = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    const accounts = savedAccounts ? JSON.parse(savedAccounts) : [];
    if (!Array.isArray(accounts)) {
      throw new TypeError("Saved BookNest accounts must be a list.");
    }

    const users = accounts.filter(isAccount);
    const savedEmail = localStorage.getItem(SESSION_STORAGE_KEY);
    const account = users.find((item) => item.email === savedEmail);
    const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
    const parsedWishlist = savedWishlist ? JSON.parse(savedWishlist) : [];
    const validBookIds = new Set(catalogBooks.map((book) => book.id));
    const storedWishlistByUser = parsedWishlistByUser(parsedWishlist)
      ? parsedWishlist
      : { guest: Array.isArray(parsedWishlist) ? parsedWishlist : [] };
    const wishlistByUser = Object.fromEntries(
      Object.entries(storedWishlistByUser)
        .filter(([, wishlist]) => Array.isArray(wishlist))
        .map(([key, wishlist]) => [
          key,
          [...new Set(wishlist.filter((id) => validBookIds.has(id)))],
        ]),
    );

    return {
      users,
      currentUser: account
        ? { fullName: account.fullName, email: account.email, role: account.role || "user" }
        : null,
      wishlistByUser,
    };
  } catch (error) {
    console.error("Could not read saved BookNest account data.", error);
    return { users: [], currentUser: null, wishlistByUser: {} };
  }
}

function parsedWishlistByUser(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function loadBooks() {
  try {
    const savedBooks = localStorage.getItem(BOOKS_STORAGE_KEY);
    if (!savedBooks) return books;
    const parsedBooks = JSON.parse(savedBooks);
    if (!Array.isArray(parsedBooks)) {
      throw new TypeError("Saved BookNest catalog must be a list.");
    }
    return parsedBooks.filter(
      (book) =>
        book &&
        Number.isSafeInteger(book.id) &&
        typeof book.title === "string" &&
        typeof book.author === "string" &&
        Number.isFinite(book.price),
    );
  } catch (error) {
    console.error("Could not read the BookNest catalog.", error);
    return books;
  }
}

const initialBooks = loadBooks();

const store = configureStore({
  reducer: {
    user: userReducer,
    theme: themeReducer,
    books: booksReducer,
  },
  preloadedState: {
    user: loadUserState(initialBooks),
    books: initialBooks,
  },
});

let currentTheme = store.getState().theme.mode;
document.documentElement.dataset.theme = currentTheme;

store.subscribe(() => {
  const state = store.getState();
  const { users, currentUser } = state.user;

  try {
    localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(users));
    localStorage.setItem(
      WISHLIST_STORAGE_KEY,
      JSON.stringify(state.user.wishlistByUser),
    );
    if (currentUser) {
      localStorage.setItem(SESSION_STORAGE_KEY, currentUser.email);
    } else {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    }
    localStorage.setItem("booknest-theme", state.theme.mode);
    localStorage.setItem(BOOKS_STORAGE_KEY, JSON.stringify(state.books));
  } catch (error) {
    console.error("Could not save BookNest application state.", error);
  }

  if (state.theme.mode !== currentTheme) {
    currentTheme = state.theme.mode;
    document.documentElement.dataset.theme = currentTheme;
  }
});

export default store;
