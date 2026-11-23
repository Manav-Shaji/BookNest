import { useState } from "react";
import { Container } from "react-bootstrap";

import books from "../data/books";
import BookList from "../components/BookList";
import SearchBar from "../components/SearchBar";
import FilterPanel from "../components/FilterPanel";
import SortDropdown from "../components/SortDropdown";
import Wishlist from "../components/Wishlist";

function Home({ wishlist, onToggleWishlist, onAddToCart, cartCount }) {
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
    Object.entries(filters).some(([name, value]) => {
      if (name === "stock") return value !== "all";
      if (name === "minPrice") return value !== "0";
      if (name === "maxPrice") return value !== "999";
      return value !== "";
    });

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

  // Search and filter books
  let filteredBooks = books.filter((book) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      book.title.toLowerCase().includes(search) ||
      book.author.toLowerCase().includes(search) ||
      book.publisher.toLowerCase().includes(search);

    const matchesGenre = filters.genre === "" || book.genre === filters.genre;

    const matchesAuthor =
      filters.author === "" || book.author === filters.author;

    const matchesLanguage =
      filters.language === "" || book.language === filters.language;

    const matchesMinPrice =
      filters.minPrice === "" || book.price >= Number(filters.minPrice);

    const matchesMaxPrice =
      filters.maxPrice === "" || book.price <= Number(filters.maxPrice);

    const matchesStock =
      filters.stock === "all" ||
      (filters.stock === "inStock" && book.stock > 0) ||
      (filters.stock === "outOfStock" && book.stock === 0);

    return (
      matchesSearch &&
      matchesGenre &&
      matchesAuthor &&
      matchesLanguage &&
      matchesMinPrice &&
      matchesMaxPrice &&
      matchesStock
    );
  });

  // Sort books
  if (sortOption === "price-low") {
    filteredBooks.sort((a, b) => a.price - b.price);
  } else if (sortOption === "price-high") {
    filteredBooks.sort((a, b) => b.price - a.price);
  } else if (sortOption === "rating-high") {
    filteredBooks.sort((a, b) => b.rating - a.rating);
  } else if (sortOption === "rating-low") {
    filteredBooks.sort((a, b) => a.rating - b.rating);
  } else if (sortOption === "title-asc") {
    filteredBooks.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortOption === "title-desc") {
    filteredBooks.sort((a, b) => b.title.localeCompare(a.title));
  } else if (sortOption === "year-new") {
    filteredBooks.sort((a, b) => b.publishedYear - a.publishedYear);
  } else if (sortOption === "year-old") {
    filteredBooks.sort((a, b) => a.publishedYear - b.publishedYear);
  }

  // Store statistics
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
            Showing <strong>{filteredBooks.length}</strong> of {totalBooks} books
          </span>
          {filteredBooks.length > 0 && (
            <span>Browse by rating, title, price, or year</span>
          )}
        </div>

        <BookList
          books={filteredBooks}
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
