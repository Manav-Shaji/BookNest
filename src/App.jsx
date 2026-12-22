import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { Container } from "react-bootstrap";
import { ToastContainer, toast } from "react-toastify";
import "./App.css";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import BookDetails from "./pages/BookDetails";
import Cart from "./pages/Cart";
import Auth from "./pages/Auth";
import Profile from "./pages/Profile";
import Checkout from "./pages/Checkout.jsx";
import OrderSuccess from "./pages/OrderSuccess.jsx";
import { wishlistToggled } from "./redux/userSlice.js";
import BookstoreLayout from "./Layouts/BookstoreLayout.jsx";
import ReaderLayout from "./Layouts/ReaderLayout.jsx";
import BookstoreDashboard from "./Admin/BookstoreDashboard.jsx";
import ReaderManagement from "./Admin/ReaderManagement.jsx";
import CatalogManagement from "./Admin/CatalogManagement.jsx";
import ReaderDashboard from "./User/ReaderDashboard.jsx";
import NotFound from "./pages/NotFound";
import Protect from "./utils/Protect";
import Unauthorized from "./pages/Unauthorized";
import { loadFromStorage } from "./redux/store.js";

const CART_STORAGE_KEY = "booknest-cart";
const CATALOG_CACHE_KEY = "booknest-api-catalog";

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
  const [catalogCache, setCatalogCache] = useState(() =>
    loadFromStorage(CATALOG_CACHE_KEY, []),
  );

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(CATALOG_CACHE_KEY, JSON.stringify(catalogCache));
  }, [catalogCache]);

  const handleCatalogLoaded = useCallback((loadedBooks) => {
    setCatalogCache((previousBooks) => {
      const booksById = new Map(
        previousBooks.map((book) => [book.id, book]),
      );
      loadedBooks.forEach((book) => booksById.set(book.id, book));
      return [...booksById.values()];
    });
  }, []);

  const handleToggleWishlist = (bookId) => {
    dispatch(wishlistToggled(bookId));
  };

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

  const handleRemoveFromCart = (bookId) => {
    const updatedCart = cart.filter((item) => item.id !== bookId);
    setCart(updatedCart);
  };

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
                catalogCache={catalogCache}
                onCatalogLoaded={handleCatalogLoaded}
              />
            }
          />

          <Route
            path="/book/:id"
            element={
              <BookDetails
                books={[...catalogCache, ...books]}
                onAddToCart={handleAddToCart}
              />
            }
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
          <Route element={<Protect allowedRoles={["user", "seller", "admin"]} />}>
            <Route
              path="/checkout"
              element={
                <Checkout cart={cart} onClearCart={() => setCart([])} />
              }
            />
            <Route
              path="/order-success/:orderId"
              element={<OrderSuccess />}
            />
          </Route>
          <Route path="/auth" element={<Auth />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route
            path="/profile"
            element={
              <Profile
                books={catalogCache}
                wishlist={wishlist}
                onToggleWishlist={handleToggleWishlist}
              />
            }
          />
          <Route element={<Protect allowedRoles={["user", "seller", "admin"]} />}>
            <Route element={<ReaderLayout cartCount={cartCount} />}>
              <Route path="/reader" element={<Navigate to="/reader/dashboard" replace />} />
              <Route path="/reader/dashboard" element={<ReaderDashboard cartCount={cartCount} />} />
            </Route>
          </Route>
          <Route element={<Protect allowedRoles={["admin", "seller"]} />}>
            <Route element={<BookstoreLayout cartCount={cartCount} />}>
              <Route
                path="/dashboard"
                element={<BookstoreDashboard books={books} />}
              />
              <Route
                path="/books/manage"
                element={<CatalogManagement books={books} />}
              />
              <Route path="/books/add" element={<CatalogManagement books={books} />} />
              <Route
                path="/books/edit/:id"
                element={<CatalogManagement books={books} />}
              />
              <Route path="/admin" element={<Navigate to="/dashboard" replace />} />
              <Route element={<Protect allowedRoles={["admin"]} />}>
                <Route path="/admin/readers" element={<ReaderManagement />} />
              </Route>
            </Route>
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
