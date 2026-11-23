import { useParams, Link } from "react-router-dom";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

import books from "../data/books";

function BookDetails({ onAddToCart }) {
  const { id } = useParams();

  const book = books.find((item) => item.id === Number(id));

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  if (!book) {
    return (
      <Container className="page-shell text-center">
        <h2 className="page-heading">Book not found</h2>
        <p className="text-muted">
          The book you are looking for does not exist.
        </p>
        <Button as={Link} to="/" className="hero-cta">
          Back to Home
        </Button>
      </Container>
    );
  }

  return (
    <Container className="page-shell">
      <Button
        as={Link}
        to="/"
        variant="outline-secondary"
        className="back-button mb-4">
        ← Back to Books
      </Button>

      <Row className="g-4">
        <Col md={5}>
          <Card className="surface-card p-3">
            <Card.Img
              src={book.image}
              alt={`Cover of ${book.title}`}
              className="detail-image"
              loading="lazy"
              decoding="async"
            />
          </Card>
        </Col>

        <Col md={7}>
          <div className="mb-3">
            <span className="detail-genre me-2">
              {book.genre}
            </span>

            <span
              className={`detail-stock${book.stock === 0 ? " unavailable" : ""}`}>
              {book.stock > 0 ? "In Stock" : "Unavailable"}
            </span>
          </div>

          <h1 className="page-heading mb-2">{book.title}</h1>

          <p className="text-muted fs-5">By {book.author}</p>

          <p className="detail-price my-3">{formatPrice(book.price)}</p>

          <p className="book-rating">Rated {book.rating} out of 5</p>

          <div className="detail-information">
            <h2 className="h5 mt-3 mb-3">Book information</h2>

            <p><strong>Publisher:</strong> {book.publisher}</p>
            <p><strong>Published:</strong> {book.publishedYear}</p>
            <p><strong>Pages:</strong> {book.pages}</p>
            <p><strong>Language:</strong> {book.language}</p>
            <p><strong>Available copies:</strong> {book.stock}</p>
          </div>

          <Button
            className="hero-cta mt-3"
            disabled={book.stock === 0}
            onClick={() => onAddToCart(book)}>
            {book.stock === 0 ? "Unavailable" : "Add to Cart"}
          </Button>
        </Col>
      </Row>
    </Container>
  );
}

export default BookDetails;
