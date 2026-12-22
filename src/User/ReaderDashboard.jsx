import { Button, Card, Col, Container, Row, Table } from "react-bootstrap";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function ReaderDashboard({ cartCount = 0 }) {
  const currentUser = useSelector((state) => state.user.currentUser);
  const userKey = currentUser?.email || "guest";
  const wishlist = useSelector(
    (state) => state.user.wishlistByUser?.[userKey] || [],
  );
  const orders = useSelector((state) => state.orders || []);
  const userOrders = orders
    .filter((order) => order.userEmail === currentUser?.email)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  const totalOrders = userOrders.length;
  const totalItems = userOrders.reduce(
    (total, order) => total + Number(order.totalItems || 0),
    0,
  );
  const totalSpent = userOrders.reduce(
    (total, order) => total + Number(order.totalAmount || 0),
    0,
  );
  const recentOrders = userOrders.slice(0, 3);

  return (
    <main className="account-page" style={{ padding: "2rem" }}>
      <Container>
        <header className="mb-4">
          <p className="section-eyebrow mb-1">Reader space</p>
          <h1>
            Welcome, {currentUser?.fullName || currentUser?.email || "Reader"}
          </h1>
        </header>

        <Row className="g-3">
          <Col xs={12} md={6} lg={4}>
            <Card className="h-100">
              <Card.Body>
                <p className="text-body-secondary mb-1">Saved wishlist books</p>
                <strong className="fs-3 d-block mb-3">
                  {wishlist.length}
                </strong>
                <Button as={Link} to="/#wishlist" variant="outline-primary">
                  View wishlist
                </Button>
              </Card.Body>
            </Card>
          </Col>
          <Col xs={12} md={6} lg={4}>
            <Card className="h-100">
              <Card.Body>
                <p className="text-body-secondary mb-1">Books in bag</p>
                <strong className="fs-3 d-block mb-3">{cartCount}</strong>
                <Button as={Link} to="/cart" variant="outline-primary">
                  Open bag
                </Button>
              </Card.Body>
            </Card>
          </Col>
          <Col xs={12} md={6} lg={4}>
            <Card className="h-100">
              <Card.Body>
                <p className="text-body-secondary mb-1">Orders placed</p>
                <strong className="fs-3 d-block mb-1">{totalOrders}</strong>
                <p className="text-body-secondary mb-3">
                  {totalItems} books · ₹{totalSpent.toLocaleString("en-IN")}
                </p>
                <Button as={Link} to="/" variant="outline-primary">
                  Browse books
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {recentOrders.length > 0 && (
          <Card className="mt-4">
            <Card.Header>
              <h2 className="h5 mb-0">Recent orders</h2>
            </Card.Header>
            <Card.Body className="p-0">
              <div className="table-responsive">
                <Table hover className="mb-0 align-middle">
                  <thead>
                    <tr>
                      <th>Order</th>
                      <th>Date</th>
                      <th>Books</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => (
                      <tr key={order.id}>
                        <td>{order.id}</td>
                        <td>{new Date(order.date).toLocaleString("en-IN")}</td>
                        <td>{order.totalItems}</td>
                        <td>
                          ₹{order.totalAmount.toLocaleString("en-IN")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            </Card.Body>
          </Card>
        )}
      </Container>
    </main>
  );
}

export default ReaderDashboard;
