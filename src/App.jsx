import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Container } from "react-bootstrap";
import "./App.css";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import BookDetails from "./pages/BookDetails";
import Cart from "./pages/Cart";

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
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  // Add a book to the wishlist or remove it.
  const handleToggleWishlist = (bookId) => {
    setWishlist((previousWishlist) => {
      if (previousWishlist.includes(bookId)) {
        return previousWishlist.filter((id) => id !== bookId);
      }

      return [...previousWishlist, bookId];
    });
  };

  // Add a book to the cart.
  const handleAddToCart = (book) => {
    if (book.stock <= 0) {
      alert("This book is currently unavailable.");
      return;
    }

    const existingItem = cart.find((item) => item.id === book.id);

    if (existingItem && existingItem.quantity >= book.stock) {
      alert("You cannot add more than the available stock.");
      return;
    }

    setCart((previousCart) => {
      const existingItem = previousCart.find((item) => item.id === book.id);

      if (existingItem) {
        return previousCart.map((item) =>
          item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      return [...previousCart, { ...book, quantity: 1 }];
    });
  };

  // Update the quantity of a cart item.
  const handleUpdateQuantity = (bookId, newQuantity) => {
    setCart((previousCart) =>
      previousCart
        .map((item) => {
          if (item.id === bookId) {
            return {
              ...item,
              quantity: Math.min(newQuantity, item.stock),
            };
          }

          return item;
        })
        .filter((item) => item.quantity > 0),
    );
  };

  // Remove a book from the cart.
  const handleRemoveFromCart = (bookId) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== bookId),
    );
  };

  // Total quantity of books in the cart.
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <BrowserRouter>
      <RouteScrollManager />
      <Navbar cartCount={cartCount} />

      <main className="site-main">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                wishlist={wishlist}
                onToggleWishlist={handleToggleWishlist}
                onAddToCart={handleAddToCart}
                cartCount={cartCount}
              />
            }
          />

          <Route
            path="/book/:id"
            element={<BookDetails onAddToCart={handleAddToCart} />}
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
