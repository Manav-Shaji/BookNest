import { Card, Button } from "react-bootstrap";

function CartSummary({ cart, onContinueShopping }) {
  const totalItems = cart.length;

  const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Card className="surface-card cart-summary">
      <Card.Body>
        <h2 className="h5 mb-3">Order summary</h2>

        <div className="d-flex justify-content-between mb-2">
          <span>Different Books</span>
          <span>{totalItems}</span>
        </div>

        <div className="d-flex justify-content-between mb-2">
          <span>Total Quantity</span>
          <span>{totalQuantity}</span>
        </div>

        <div className="d-flex justify-content-between mb-2">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>

        <hr />

        <div className="d-flex justify-content-between fw-bold mb-3">
          <span>Total Price</span>
          <span>{formatPrice(subtotal)}</span>
        </div>

        <Button
          variant="outline-primary"
          className="w-100"
          onClick={onContinueShopping}>
          Continue Shopping
        </Button>
      </Card.Body>
    </Card>
  );
}

export default CartSummary;
