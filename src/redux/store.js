import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./themeSlice.js";
import userReducer from "./userSlice.js";
import books from "../data/books.js";
import booksReducer from "./booksSlice.js";

const ACCOUNTS_STORAGE_KEY = "booknest-accounts";
const SESSION_STORAGE_KEY = "booknest-user";
const WISHLIST_STORAGE_KEY = "booknest-wishlist";
const BOOKS_STORAGE_KEY = "booknest-catalog";

export function loadFromStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}
const initialBooks = loadFromStorage(BOOKS_STORAGE_KEY, books);
const users = loadFromStorage(ACCOUNTS_STORAGE_KEY, []);
const savedEmail = localStorage.getItem(SESSION_STORAGE_KEY);
const currentAccount = users.find((account) => account.email === savedEmail);
const savedWishlist = loadFromStorage(WISHLIST_STORAGE_KEY, []);
let wishlistByUser = savedWishlist;
if (Array.isArray(savedWishlist)) {
  wishlistByUser = { guest: savedWishlist };
}
let currentUser = null;
if (currentAccount) {
  currentUser = { fullName: currentAccount.fullName, email: currentAccount.email, role: currentAccount.role || "user" };
}
const initialUser = { users, currentUser, wishlistByUser };
const store = configureStore({
  reducer: { user: userReducer, theme: themeReducer, books: booksReducer },
  preloadedState: { user: initialUser, books: initialBooks },
});
let currentTheme = store.getState().theme.mode;
document.documentElement.dataset.theme = currentTheme;
store.subscribe(() => {
  const state = store.getState();
  const { users, currentUser } = state.user;
  localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(users));
  localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(state.user.wishlistByUser));
  if (currentUser) {
    localStorage.setItem(SESSION_STORAGE_KEY, currentUser.email);
  } else {
    localStorage.removeItem(SESSION_STORAGE_KEY);
  }
  localStorage.setItem("booknest-theme", state.theme.mode);
  localStorage.setItem(BOOKS_STORAGE_KEY, JSON.stringify(state.books));

  if (state.theme.mode !== currentTheme) {
    currentTheme = state.theme.mode;
    document.documentElement.dataset.theme = currentTheme;
  }
});

export default store;
