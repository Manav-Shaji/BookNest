import {
  Navbar as BootstrapNavbar,
  Nav,
  Container,
} from "react-bootstrap";
import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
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
              aria-label={`Shopping bag, ${cartCount} ${cartCount === 1 ? "book" : "books"}`}>
              Bag <span className="cart-count" aria-hidden="true">{cartCount}</span>
            </Nav.Link>
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}

export default Navbar;
