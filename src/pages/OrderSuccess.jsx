import { Button, Card, Container } from "react-bootstrap";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

function OrderSuccess() {
  const { orderId } = useParams();
  const user = useSelector((state) => state.user.currentUser);
  const order = useSelector((state) =>
    state.orders.find(
      (item) => item.id === orderId && item.userEmail === user?.email,
    ),
  );

  if (!order) {
    return (
      <main className="checkout-page">
        <Container>
          <section className="checkout-empty">
            <h1>Order not found</h1>
            <p>We could not find this order for your account.</p>
            <Button as={Link} to="/reader/dashboard" variant="primary">
              Go to my dashboard
            </Button>
          </section>
        </Container>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <Container>
        <Card className="checkout-success">
          <Card.Body>
            <p className="account-kicker">Order confirmed</p>
            <h1>Your books are on the way</h1>
            <p>
              Reference <strong>{order.id}</strong>
            </p>
            <p>
              {order.totalItems} books · ₹
              {order.totalAmount.toLocaleString("en-IN")}
            </p>
            <p className="text-muted">
              Payment: {order.paymentMethod}. This demo does not process a real
              payment.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <Button as={Link} to="/reader/dashboard" variant="primary">
                View my dashboard
              </Button>
              <Button as={Link} to="/" variant="outline-primary">
                Browse more books
              </Button>
            </div>
          </Card.Body>
        </Card>
      </Container>
    </main>
  );
}

export default OrderSuccess;
