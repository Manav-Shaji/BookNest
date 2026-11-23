import BookCard from "./BookCard";

function BookList({ books, wishlist, onToggleWishlist, onAddToCart }) {
  if (books.length === 0) {
    return (
      <div className="empty-results">
        <h3>No books on this shelf</h3>
        <p className="text-muted mb-0">
          Try a different search or loosen your filters.
        </p>
      </div>
    );
  }

  return (
    <div className="row g-4">
      {books.map((book) => (
        <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={book.id}>
          <BookCard
            book={book}
            isWishlisted={wishlist.includes(book.id)}
            onToggleWishlist={onToggleWishlist}
            onAddToCart={onAddToCart}
          />
        </div>
      ))}
    </div>
  );
}

export default BookList;
