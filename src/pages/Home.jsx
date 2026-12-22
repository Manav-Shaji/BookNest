import { useEffect, useState } from "react";
import { Container, Spinner } from "react-bootstrap";
import { useDispatch } from "react-redux";
import BookList from "../components/BookList";
import SearchBar from "../components/SearchBar";
import FilterPanel from "../components/FilterPanel";
import SortDropdown from "../components/SortDropdown";
import Wishlist from "../components/Wishlist";
import { searchOpenLibraryBooks } from "../services/openLibrary.js";
import { booksLoaded } from "../redux/booksSlice.js";

const DEFAULT_QUERY = "javascript";
const SEARCH_DEBOUNCE_MS = 400;
const RESULTS_PER_PAGE = 20;

function Home({
  books,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  cartCount,
  catalogCache,
  onCatalogLoaded,
}) {
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState(DEFAULT_QUERY);
  const [page, setPage] = useState(1);
  const [numFound, setNumFound] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState({
    genre: "",
    author: "",
    language: "",
    minPrice: "0",
    maxPrice: "999",
    stock: "all",
  });

  const [sortOption, setSortOption] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setError("");

    const timer = window.setTimeout(async () => {
      try {
        const result = await searchOpenLibraryBooks(searchTerm || "*", {
          page,
          subject: filters.genre || undefined,
          author: filters.author || undefined,
          language: filters.language === "English" ? "eng" : undefined,
          signal: controller.signal,
        });

        if (!controller.signal.aborted) {
          setNumFound(result.numFound);
          dispatch(booksLoaded(result.books));
          onCatalogLoaded(result.books);
        }
      } catch {
        if (!controller.signal.aborted) {
          setNumFound(0);
          setError("Open Library could not be reached. Please try again.");
          dispatch(booksLoaded([]));
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }, SEARCH_DEBOUNCE_MS);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [
    dispatch,
    filters.author,
    filters.genre,
    filters.language,
    page,
    onCatalogLoaded,
    searchTerm,
  ]);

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
    setPage(1);
    setFilters((previousFilters) => ({
      ...previousFilters,
      [name]: value,
    }));
  };

  const handleResetFilters = () => {
    setSearchTerm("");
    setPage(1);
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

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    setPage(1);
  };

  let displayedBooks = [...books];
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

  const totalBooks = numFound;
  const availableBooks = books.filter((book) => book.stock > 0).length;
  const cartItemCount = cartCount;
  const totalPages = Math.ceil(numFound / RESULTS_PER_PAGE);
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
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={handleSearchChange}
          />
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

        {isLoading ? (
          <div className="open-library-status" role="status">
            <Spinner animation="border" size="sm" />
            <span>Loading books from Open Library...</span>
          </div>
        ) : error ? (
          <p className="open-library-status open-library-error" role="alert">
            {error}
          </p>
        ) : (
          <>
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

            {totalPages > 1 && (
              <nav className="pagination-controls" aria-label="Book results pages">
                <button
                  type="button"
                  disabled={page === 1}
                  onClick={() => setPage((currentPage) => currentPage - 1)}>
                  Previous
                </button>
                <span>
                  Page {page} of {totalPages}
                </span>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((currentPage) => currentPage + 1)}>
                  Next
                </button>
              </nav>
            )}
          </>
        )}
      </section>

      <Wishlist
        books={catalogCache}
        wishlist={wishlist}
        onToggleWishlist={onToggleWishlist}
        onAddToCart={onAddToCart}
      />
    </Container>
  );
}

export default Home;
