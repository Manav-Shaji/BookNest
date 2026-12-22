import { Container, Row, Col, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";

import CartItem from "../components/CartItem";
import CartSummary from "../components/CartSummary";

function Cart({ cart, onUpdateQuantity, onRemove }) {
  const navigate = useNavigate();
  const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <Container className="page-shell">
      <p className="section-kicker">Your reading queue</p>
      <h1 className="page-heading">Your bag</h1>

      {cart.length === 0 ? (
        <div className="empty-state">
          <h2>Your bag is waiting for a story</h2>
          <p className="text-muted mb-4">You haven’t added any books yet.</p>

          <Button as={Link} to="/" className="hero-cta">
            Browse Books
          </Button>
        </div>
      ) : (
        <>
          <p className="section-subtitle mb-3">
            {totalQuantity} {totalQuantity === 1 ? "book" : "books"} in your bag
          </p>

          <Row className="g-4 align-items-start">
            <Col lg={8}>
              {cart.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onUpdateQuantity={onUpdateQuantity}
                  onRemove={onRemove}
                />
              ))}
            </Col>

            <Col lg={4}>
              <CartSummary
                cart={cart}
                onCheckout={() => navigate("/checkout")}
                onContinueShopping={() => navigate("/")}
              />
            </Col>
          </Row>
        </>
      )}
    </Container>
  );
}

export default Cart;
