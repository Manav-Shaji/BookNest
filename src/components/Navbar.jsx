import {
  Navbar as BootstrapNavbar,
  Nav,
  Container,
} from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { toggleTheme } from "../redux/themeSlice.js";
import { userLogout } from "../redux/userSlice.js";

function Navbar({ cartCount }) {
  const user = useSelector((state) => state.user.currentUser);
  const theme = useSelector((state) => state.theme.mode);
  const dispatch = useDispatch();

  return (
    <BootstrapNavbar expand="lg" className="booknest-navbar">
      <Container>
        <BootstrapNavbar.Brand as={Link} to="/" className="booknest-brand">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="19" height="19" fill="none">
              <path
                d="M12 6.5c-2.2-1.6-5.3-1.7-8-.7v12.7c2.8-1 5.8-.9 8 .7m0-12.7c2.2-1.6 5.3-1.7 8-.7v12.7c-2.8-1-5.8-.9-8 .7m0-12.7v12.7"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          BookNest
        </BootstrapNavbar.Brand>

        <BootstrapNavbar.Toggle
          aria-controls="booknest-navbar"
          aria-label="Toggle navigation"
        />

        <BootstrapNavbar.Collapse id="booknest-navbar">
          <Nav className="ms-auto align-items-lg-center">
            <Nav.Link as={Link} to="/">
              Home
            </Nav.Link>

            <Nav.Link as={Link} to="/#wishlist">
              Wishlist
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/cart"
              aria-label={`Shopping bag, ${cartCount} ${cartCount === 1 ? "book" : "books"}`}
            >
              Bag{" "}
              <span className="cart-count" aria-hidden="true">
                {cartCount}
              </span>
            </Nav.Link>

            <Nav.Link as={Link} to="/profile">
              Profile
            </Nav.Link>
            {user && (
              <Nav.Link as={Link} to="/reader/dashboard">
                Reader space
              </Nav.Link>
            )}
            {["admin", "seller"].includes(user?.role) && (
              <Nav.Link as={Link} to="/dashboard">Manage books</Nav.Link>
            )}
            <Nav.Link
              as="button"
              type="button"
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
              onClick={() => dispatch(toggleTheme())}
            >
              {theme === "light" ? "Dark mode" : "Light mode"}
            </Nav.Link>

            {!user ? (
              <Nav.Link as={Link} to="/auth" className="nav-sign-in">
                Sign in
              </Nav.Link>
            ) : (
              <Nav.Link
                as="button"
                type="button"
                className="nav-sign-in"
                onClick={() => dispatch(userLogout())}
              >
                Sign out
              </Nav.Link>
            )}
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}

export default Navbar;
