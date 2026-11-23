import { Form } from "react-bootstrap";

function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <Form.Group controlId="search-books">
      <Form.Label className="visually-hidden">Search books</Form.Label>
      <div className="search-wrap">
        <Form.Control
          className="search-control"
          type="search"
          placeholder="Search by title, author, or publisher"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
        />
        {searchTerm && (
          <button
            type="button"
            className="search-clear"
            onClick={() => onSearchChange("")}
            aria-label="Clear book search">
            ×
          </button>
        )}
      </div>
    </Form.Group>
  );
}

export default SearchBar;
