import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { handleCoverError } from "../utils/coverFallback.js";

function BookCard({ book, isWishlisted, onToggleWishlist, onAddToCart }) {
  const getStockStatus = () => {
    if (book.stock === 0) {
      return { label: "Unavailable", className: "unavailable" };
    }

    if (book.stock <= 5) {
      return { label: "Low stock", className: "low-stock" };
    }

    return { label: "In stock", className: "" };
  };

  const stockStatus = getStockStatus();

  return (
    <Card className="h-100 book-card">
      <div className="book-image-wrap">
        <Card.Img
          variant="top"
          src={book.image}
          alt={`Cover of ${book.title}`}
          className="book-image"
          loading="lazy"
          decoding="async"
          onError={handleCoverError}
        />
      </div>

      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-center gap-2">
          <span className="book-genre">{book.genre}</span>
          <span className={`book-stock ${stockStatus.className}`}>
            {stockStatus.label}
          </span>
        </div>

        <Card.Title as="h3">{book.title}</Card.Title>

        <Card.Text className="book-author">By {book.author}</Card.Text>

        {book.isApiBook ? (
          <>
            <Card.Text className="book-rating">Rating unavailable</Card.Text>
            <p className="book-price">Price unavailable</p>
          </>
        ) : (
          <>
            <Card.Text className="book-rating">
              Rated {book.rating} out of 5
            </Card.Text>
            <p className="book-price">
              ₹{book.price.toLocaleString("en-IN")}
            </p>
          </>
        )}

        <div className="book-actions">
          <Button
            as={Link}
            to={`/book/${encodeURIComponent(book.id)}`}
            className="book-details-button">
            View Details
          </Button>

          <Button
            variant="light"
            className={`wishlist-button${isWishlisted ? " is-active" : ""}`}
            onClick={() => onToggleWishlist(book.id)}
            aria-label={`${isWishlisted ? "Remove from" : "Add to"} wishlist: ${book.title}`}
            aria-pressed={isWishlisted}>
            <svg
              viewBox="0 0 24 24"
              width="19"
              height="19"
              fill={isWishlisted ? "currentColor" : "none"}
              aria-hidden="true">
              <path
                d="M20.8 8.7c0 4.1-8.8 10-8.8 10s-8.8-5.9-8.8-10a4.7 4.7 0 0 1 8.8-2.2 4.7 4.7 0 0 1 8.8 2.2Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
            </svg>
          </Button>
        </div>

        {book.isApiBook ? (
          <p className="api-book-note">
            Open Library listing — purchase unavailable
          </p>
        ) : (
          <Button
            variant="outline-secondary"
            className="book-add-button"
            disabled={book.stock === 0}
            onClick={() => onAddToCart(book)}>
            {book.stock === 0 ? "Unavailable" : "Add to Cart"}
          </Button>
        )}
      </Card.Body>
    </Card>
  );
}

export default BookCard;
