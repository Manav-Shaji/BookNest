import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Spinner,
} from "react-bootstrap";
import { handleCoverError } from "../utils/coverFallback.js";
import { getOpenLibraryBook } from "../services/openLibrary.js";

function BookDetails({ books, onAddToCart }) {
  const { id } = useParams();
  const cachedBook = books.find((item) => item.id === id);
  const [fetchedBook, setFetchedBook] = useState(null);
  const [isLoading, setIsLoading] = useState(!cachedBook);
  const [error, setError] = useState("");

  useEffect(() => {
    if (cachedBook) {
      setFetchedBook(null);
      setIsLoading(false);
      setError("");
      return;
    }

    const controller = new AbortController();
    setIsLoading(true);
    setError("");

    const loadBook = async () => {
      try {
        const result = await getOpenLibraryBook(id, {
          signal: controller.signal,
        });

        if (!controller.signal.aborted) {
          setFetchedBook(result);
          if (!result) {
            setError("This book could not be found in Open Library.");
          }
        }
      } catch {
        if (!controller.signal.aborted) {
          setError("Open Library could not be reached. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    loadBook();
    return () => controller.abort();
  }, [cachedBook, id]);

  const book = fetchedBook ?? cachedBook;

  if (isLoading) {
    return (
      <Container className="page-shell text-center" role="status">
        <Spinner animation="border" size="sm" />
        <p className="text-muted mt-3">Loading book details...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="page-shell text-center">
        <h2 className="page-heading">Book unavailable</h2>
        <p className="text-muted" role="alert">{error}</p>
        <Button as={Link} to="/" className="hero-cta">
          Back to Home
        </Button>
      </Container>
    );
  }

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
              onError={handleCoverError}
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

          {book.isApiBook ? (
            <>
              <p className="detail-price my-3">Price unavailable</p>
              <p className="book-rating">Rating unavailable</p>
            </>
          ) : (
            <>
              <p className="detail-price my-3">
                ₹{book.price.toLocaleString("en-IN")}
              </p>
              <p className="book-rating">Rated {book.rating} out of 5</p>
            </>
          )}

          <div className="detail-information">
            <h2 className="h5 mt-3 mb-3">Book information</h2>

            <p><strong>Publisher:</strong> {book.publisher}</p>
            <p><strong>Published:</strong> {book.publishedYear ?? "Unavailable"}</p>
            <p><strong>Pages:</strong> {book.pages}</p>
            <p><strong>Language:</strong> {book.language}</p>
            <p><strong>Available copies:</strong> {book.stock}</p>
          </div>

          {book.isApiBook ? (
            <p className="api-book-note mt-3">
              Open Library listing — price and availability are not provided.
            </p>
          ) : (
            <Button
              className="hero-cta mt-3"
              disabled={book.stock === 0}
              onClick={() => onAddToCart(book)}>
              {book.stock === 0 ? "Unavailable" : "Add to Cart"}
            </Button>
          )}
        </Col>
      </Row>
    </Container>
  );
}

export default BookDetails;
