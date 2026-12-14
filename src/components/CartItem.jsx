import { Button, Card } from "react-bootstrap";

function CartItem({ item, onUpdateQuantity, onRemove }) {
  return (
    <Card className="surface-card cart-item mb-3">
      <Card.Body>
        <div className="cart-item-layout">
          <img
            src={item.image}
            alt={`Cover of ${item.title}`}
            className="cart-item-image"
            loading="lazy"
            decoding="async"
          />

          <div className="cart-item-details">
            <h2 className="h5">{item.title}</h2>
            <p className="text-muted mb-1">By {item.author}</p>
            <p className="mb-1">
              Price: ₹
              {item.price.toLocaleString("en-IN", {
                maximumFractionDigits: 0,
              })}
            </p>
            <p className="fw-semibold mb-0">
              Subtotal: ₹
              {(item.price * item.quantity).toLocaleString("en-IN", {
                maximumFractionDigits: 0,
              })}
            </p>
          </div>

          <div className="cart-item-actions">
            <div className="quantity-control d-flex align-items-center gap-2 mb-2">
              <Button
                variant="outline-secondary"
                aria-label={`Decrease quantity of ${item.title}`}
                onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}>
                −
              </Button>

              <span className="fw-semibold" aria-live="polite">
                {item.quantity}
              </span>

              <Button
                variant="outline-secondary"
                disabled={item.quantity >= item.stock}
                aria-label={`Increase quantity of ${item.title}`}
                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>
                +
              </Button>
            </div>

            <Button
              variant="outline-danger"
              className="remove-button"
              onClick={() => onRemove(item.id)}>
              Remove
            </Button>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}

export default CartItem;
