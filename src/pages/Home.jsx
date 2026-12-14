import { useState } from "react";
import { Container } from "react-bootstrap";

import BookList from "../components/BookList";
import SearchBar from "../components/SearchBar";
import FilterPanel from "../components/FilterPanel";
import SortDropdown from "../components/SortDropdown";
import Wishlist from "../components/Wishlist";

function Home({ books, wishlist, onToggleWishlist, onAddToCart, cartCount }) {
  const [searchTerm, setSearchTerm] = useState("");

  const [filters, setFilters] = useState({
    genre: "",
    author: "",
    language: "",
    minPrice: "0",
    maxPrice: "999",
    stock: "all",
  });

  const [sortOption, setSortOption] = useState("");

  const genres = [...new Set(books.map((book) => book.genre))];
  const authors = [...new Set(books.map((book) => book.author))];
  const hasActiveFilters =
    searchTerm !== "" ||
    filters.genre !== "" ||
    filters.author !== "" ||
    filters.language !== "" ||
    filters.minPrice !== "0" ||
    filters.maxPrice !== "999" ||
    filters.stock !== "all";

  const handleFilterChange = (name, value) => {
    setFilters((previousFilters) => ({
      ...previousFilters,
      [name]: value,
    }));
  };

  const handleResetFilters = () => {
    setSearchTerm("");
    setFilters({
      genre: "",
      author: "",
      language: "",
      minPrice: "0",
      maxPrice: "999",
      stock: "all",
    });
    setSortOption("");
  };

  let displayedBooks = [...books];
  if (searchTerm !== "") {
    const normalizedSearchTerm = searchTerm.toLowerCase();
    displayedBooks = displayedBooks.filter(
      (book) =>
        book.title.toLowerCase().includes(normalizedSearchTerm) ||
        book.author.toLowerCase().includes(normalizedSearchTerm) ||
        book.publisher.toLowerCase().includes(normalizedSearchTerm),
    );
  }
  if (filters.genre !== "") {
    displayedBooks = displayedBooks.filter(
      (book) => book.genre === filters.genre,
    );
  }
  if (filters.author !== "") {
    displayedBooks = displayedBooks.filter(
      (book) => book.author === filters.author,
    );
  }
  if (filters.language !== "") {
    displayedBooks = displayedBooks.filter(
      (book) => book.language === filters.language,
    );
  }
  if (filters.minPrice !== "") {
    displayedBooks = displayedBooks.filter(
      (book) => book.price >= Number(filters.minPrice),
    );
  }
  if (filters.maxPrice !== "") {
    displayedBooks = displayedBooks.filter(
      (book) => book.price <= Number(filters.maxPrice),
    );
  }
  if (filters.stock === "inStock") {
    displayedBooks = displayedBooks.filter((book) => book.stock > 0);
  }
  if (filters.stock === "outOfStock") {
    displayedBooks = displayedBooks.filter((book) => book.stock === 0);
  }
  if (
    filters.stock !== "all" &&
    filters.stock !== "inStock" &&
    filters.stock !== "outOfStock"
  ) {
    displayedBooks = [];
  }

  if (sortOption === "price-low") {
    displayedBooks.sort((bookA, bookB) => bookA.price - bookB.price);
  } else if (sortOption === "price-high") {
    displayedBooks.sort((bookA, bookB) => bookB.price - bookA.price);
  } else if (sortOption === "rating-high") {
    displayedBooks.sort((bookA, bookB) => bookB.rating - bookA.rating);
  } else if (sortOption === "rating-low") {
    displayedBooks.sort((bookA, bookB) => bookA.rating - bookB.rating);
  } else if (sortOption === "title-asc") {
    displayedBooks.sort((bookA, bookB) =>
      bookA.title.localeCompare(bookB.title),
    );
  } else if (sortOption === "title-desc") {
    displayedBooks.sort((bookA, bookB) =>
      bookB.title.localeCompare(bookA.title),
    );
  } else if (sortOption === "year-new") {
    displayedBooks.sort(
      (bookA, bookB) => bookB.publishedYear - bookA.publishedYear,
    );
  } else if (sortOption === "year-old") {
    displayedBooks.sort(
      (bookA, bookB) => bookA.publishedYear - bookB.publishedYear,
    );
  }

  const totalBooks = books.length;
  const availableBooks = books.filter((book) => book.stock > 0).length;
  const cartItemCount = cartCount;

  return (
    <Container className="home-page">
      <section className="hero-panel" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">A little more wonder, one page at a time</p>
          <h1 className="hero-title" id="hero-title">
            Stories worth staying <em>in</em> for.
          </h1>
          <p className="hero-description">
            Find your next can’t-put-it-down read, from timeless favourites to
            the books you haven’t met yet.
          </p>
          <a className="btn hero-cta" href="#catalog">
            Find your next read
          </a>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="hero-book hero-book-one">
            <span>A BookNest pick</span>
            <strong>Quiet<br />Wonders</strong>
            <small>Stories for slow afternoons</small>
          </div>
          <div className="hero-book hero-book-two">
            <span>Turn the page</span>
            <strong>The Art<br />of Elsewhere</strong>
            <small>Find a new perspective</small>
          </div>
          <span className="hero-note">your next chapter awaits</span>
        </div>
      </section>

      <div className="store-notes" aria-label="BookNest store information">
        <span><strong>{totalBooks}</strong> handpicked titles</span>
        <span><strong>{availableBooks}</strong> ready to ship</span>
        <span><strong>{cartItemCount}</strong> {cartItemCount === 1 ? "book" : "books"} in your bag</span>
      </div>

      <section className="catalog-section" id="catalog" aria-labelledby="catalog-title">
        <div>
          <p className="section-kicker">The BookNest shelves</p>
          <h2 className="section-title" id="catalog-title">Find your next favourite</h2>
          <p className="section-subtitle">
            A well-stocked shelf is a lovely place to start.
          </p>
        </div>

        <div className="catalog-tools">
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
          <div className="sort-wrap">
            <SortDropdown sortOption={sortOption} onSortChange={setSortOption} />
          </div>
        </div>

        <FilterPanel
          genres={genres}
          authors={authors}
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={handleResetFilters}
          canReset={hasActiveFilters || sortOption !== ""}
        />

        <div className="results-line" aria-live="polite">
          <span>
            Showing <strong>{displayedBooks.length}</strong> of {totalBooks} books
          </span>
          {displayedBooks.length > 0 && (
            <span>Browse by rating, title, price, or year</span>
          )}
        </div>

        <BookList
          books={displayedBooks}
          wishlist={wishlist}
          onToggleWishlist={onToggleWishlist}
          onAddToCart={onAddToCart}
        />
      </section>

      <Wishlist
        books={books}
        wishlist={wishlist}
        onToggleWishlist={onToggleWishlist}
        onAddToCart={onAddToCart}
      />
    </Container>
  );
}

export default Home;
