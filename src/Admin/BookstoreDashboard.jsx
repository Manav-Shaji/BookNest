import { Badge, Card, Col, Container, Row, Table } from "react-bootstrap";
import { useSelector } from "react-redux";

const LOW_STOCK_THRESHOLD = 5;
const ROLE_CARDS = [
  { role: "user", label: "Readers", description: "Customer accounts" },
  { role: "seller", label: "Booksellers", description: "Catalog partners" },
  { role: "admin", label: "Admins", description: "Bookstore managers" },
];

function BookstoreDashboard({ books = [] }) {
  const currentUser = useSelector((state) => state.user.currentUser);
  const users = useSelector((state) => state.user.users || []);
  const isAdmin = currentUser?.role === "admin";
  const visibleBooks = isAdmin
    ? books
    : books.filter((book) => book.sellerEmail === currentUser?.email);
  const totalCopies = visibleBooks.reduce(
    (sum, book) => sum + Number(book.stock || 0),
    0,
  );
  const lowStockBooks = visibleBooks.filter(
    (book) => Number(book.stock || 0) <= LOW_STOCK_THRESHOLD,
  );

  return (
    <main className="admin-page" style={{ padding: "2rem" }}>
      <Container>
        <header className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
          <div>
            <p className="section-eyebrow mb-1">Bookstore operations</p>
            <h1 className="mb-1">
              {isAdmin ? "Bookstore dashboard" : "Bookseller dashboard"}
            </h1>
            <p className="text-body-secondary mb-0">
              {isAdmin
                ? "Overview of reader accounts and bookstore catalog stock."
                : "Overview of books managed by your bookseller account."}
            </p>
          </div>
          <Badge bg="light" text="dark">
            Live catalog data
          </Badge>
        </header>

        {isAdmin && (
          <Row className="g-3 mb-4">
            {ROLE_CARDS.map(({ role, label, description }) => {
              const count = users.filter(
                (user) => (user.role || "user") === role,
              ).length;
              return (
                <Col key={role} xs={12} md={4}>
                  <Card className="h-100">
                    <Card.Body>
                      <p className="text-body-secondary mb-1">{label}</p>
                      <strong className="fs-3 d-block mb-1">{count}</strong>
                      <small className="text-body-secondary">
                        {description}
                      </small>
                    </Card.Body>
                  </Card>
                </Col>
              );
            })}
          </Row>
        )}

        <Row className="g-3 mb-4">
          <Col xs={12} md={4}>
            <Card className="h-100">
              <Card.Body>
                <p className="text-body-secondary mb-1">Book titles</p>
                <strong className="fs-3 d-block mb-1">
                  {visibleBooks.length}
                </strong>
                <small className="text-body-secondary">
                  Managed in bookstore catalog
                </small>
              </Card.Body>
            </Card>
          </Col>
          <Col xs={12} md={4}>
            <Card className="h-100">
              <Card.Body>
                <p className="text-body-secondary mb-1">Copies in stock</p>
                <strong className="fs-3 d-block mb-1">{totalCopies}</strong>
                <small className="text-body-secondary">
                  Total available units
                </small>
              </Card.Body>
            </Card>
          </Col>
          <Col xs={12} md={4}>
            <Card className="h-100">
              <Card.Body>
                <p className="text-body-secondary mb-1">Low-stock titles</p>
                <strong className="fs-3 d-block mb-1">
                  {lowStockBooks.length}
                </strong>
                <small className="text-body-secondary">
                  {LOW_STOCK_THRESHOLD} or fewer copies left
                </small>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {lowStockBooks.length > 0 && (
          <Card>
            <Card.Header>
              <h2 className="h5 mb-0">Low-stock alert</h2>
            </Card.Header>
            <Card.Body className="p-0">
              <div className="table-responsive">
                <Table hover className="mb-0 align-middle">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Author</th>
                      <th>Copies left</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lowStockBooks.map((book) => (
                      <tr key={book.key || book.id}>
                        <td>{book.title}</td>
                        <td>{book.author || "Unknown"}</td>
                        <td>{book.stock ?? 0}</td>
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

export default BookstoreDashboard;
