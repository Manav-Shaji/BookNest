import { Button } from "react-bootstrap";
import BookList from "./BookList";

function Wishlist({ books, wishlist, onToggleWishlist, onAddToCart }) {
  const wishlistBooks = books.filter((book) => wishlist.includes(book.id));

  return (
    <section
      id="wishlist"
      className="wishlist-section"
      aria-labelledby="wishlist-title">
      <p className="section-kicker">Saved for later</p>
      <h2 className="section-title" id="wishlist-title">Your wishlist</h2>

      {wishlistBooks.length === 0 ? (
        <div className="wishlist-empty">
          <p className="mb-0">
            Keep the books you love close by saving them from the shelves above.
          </p>
        </div>
      ) : (
        <>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <p className="text-muted mb-0">
              {wishlistBooks.length}{" "}
              {wishlistBooks.length === 1 ? "book" : "books"} saved
            </p>

            <Button
              variant="outline-danger"
              size="sm"
              className="remove-button"
              onClick={() =>
                wishlistBooks.forEach((book) => onToggleWishlist(book.id))
              }>
              Clear Wishlist
            </Button>
          </div>

          <BookList
            books={wishlistBooks}
            wishlist={wishlist}
            onToggleWishlist={onToggleWishlist}
            onAddToCart={onAddToCart}
          />
        </>
      )}
    </section>
  );
}

export default Wishlist;
