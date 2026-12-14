import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Container } from "react-bootstrap";
import { ToastContainer, toast } from "react-toastify";
import "./App.css";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import BookDetails from "./pages/BookDetails";
import Cart from "./pages/Cart";
import Auth from "./pages/Auth";
import Profile from "./pages/Profile";
import { wishlistToggled } from "./redux/userSlice.js";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";
import Protect from "./utils/Protect";
import Unauthorized from "./pages/Unauthorized";
import { loadFromStorage } from "./redux/store.js";

const CART_STORAGE_KEY = "booknest-cart";

function RouteScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({
        behavior: "auto",
        block: "start",
      });
      return;
    }

    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
}

function App() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.currentUser);
  const books = useSelector((state) => state.books);
  const wishlistUserKey = user?.email || "guest";
  const wishlist = useSelector(
    (state) => state.user.wishlistByUser[wishlistUserKey] || [],
  );
  const [cart, setCart] = useState(() =>
    loadFromStorage(CART_STORAGE_KEY, []),
  );

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  // Add a book to the wishlist or remove it.
  const handleToggleWishlist = (bookId) => {
    dispatch(wishlistToggled(bookId));
  };

  // Add a book to the cart.
  const handleAddToCart = (book) => {
    if (book.stock <= 0) {
      toast.error("This book is currently unavailable.");
      return;
    }

    const existingItem = cart.find((item) => item.id === book.id);

    if (existingItem && existingItem.quantity >= book.stock) {
      toast.error("You cannot add more than the available stock.");
      return;
    }

    const updatedCart = existingItem
      ? cart.map((item) =>
          item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      : [...cart, { ...book, quantity: 1 }];
    setCart(updatedCart);
  };

  // Update the quantity of a cart item.
  const handleUpdateQuantity = (bookId, newQuantity) => {
    const updatedCart = cart
      .map((item) => {
        if (item.id === bookId) {
          return {
            ...item,
            quantity: Math.min(newQuantity, item.stock),
          };
        }

        return item;
      })
      .filter((item) => item.quantity > 0);
    setCart(updatedCart);
  };

  // Remove a book from the cart.
  const handleRemoveFromCart = (bookId) => {
    const updatedCart = cart.filter((item) => item.id !== bookId);
    setCart(updatedCart);
  };

  // Total quantity of books in the cart.
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={2000} />
      <RouteScrollManager />
      <Navbar cartCount={cartCount} />

      <main className="site-main">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                books={books}
                wishlist={wishlist}
                onToggleWishlist={handleToggleWishlist}
                onAddToCart={handleAddToCart}
                cartCount={cartCount}
              />
            }
          />

          <Route
            path="/book/:id"
            element={<BookDetails books={books} onAddToCart={handleAddToCart} />}
          />

          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                onUpdateQuantity={handleUpdateQuantity}
                onRemove={handleRemoveFromCart}
              />
            }
          />
          <Route path="/auth" element={<Auth />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route
            path="/profile"
            element={
              <Profile
                books={books}
                wishlist={wishlist}
                onToggleWishlist={handleToggleWishlist}
              />
            }
          />
          <Route element={<Protect />}>
            <Route path="/admin" element={<Admin books={books} />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <Container>
          <p>© 2026 BookNest · A good book always finds its way home.</p>
        </Container>
      </footer>
    </BrowserRouter>
  );
}

export default App;
