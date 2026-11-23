import { Form, Row, Col } from "react-bootstrap";

function FilterPanel({
  genres,
  authors,
  filters,
  onFilterChange,
  onReset,
  canReset,
}) {
  const handleChange = (event) => {
    const { name, value } = event.target;
    onFilterChange(name, value);
  };

  return (
    <div className="filter-panel">
      <div className="filter-heading">
        <h3>Refine your search</h3>
        <button
          type="button"
          className="clear-filters"
          onClick={onReset}
          disabled={!canReset}>
          Clear all
        </button>
      </div>

      <Row className="g-3">
        <Col xs={12} sm={6} md={4}>
          <Form.Group controlId="filter-genre">
            <Form.Label>Genre</Form.Label>
            <Form.Select
              name="genre"
              value={filters.genre}
              onChange={handleChange}>
              <option value="">All Genres</option>
              {genres.map((genre) => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>

        <Col xs={12} sm={6} md={4}>
          <Form.Group controlId="filter-author">
            <Form.Label>Author</Form.Label>
            <Form.Select
              name="author"
              value={filters.author}
              onChange={handleChange}>
              <option value="">All Authors</option>
              {authors.map((author) => (
                <option key={author} value={author}>
                  {author}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>

        <Col xs={12} sm={6} md={4}>
          <Form.Group controlId="filter-language">
            <Form.Label>Language</Form.Label>
            <Form.Select
              name="language"
              value={filters.language}
              onChange={handleChange}>
              <option value="">All Languages</option>
              <option value="English">English</option>
            </Form.Select>
          </Form.Group>
        </Col>

        <Col xs={6} md={3}>
          <Form.Group controlId="filter-min-price">
            <Form.Label>Minimum Price (₹)</Form.Label>
            <Form.Control
              type="number"
              name="minPrice"
              min="0"
              value={filters.minPrice}
              onChange={handleChange}
            />
          </Form.Group>
        </Col>

        <Col xs={6} md={3}>
          <Form.Group controlId="filter-max-price">
            <Form.Label>Maximum Price (₹)</Form.Label>
            <Form.Control
              type="number"
              name="maxPrice"
              min="0"
              value={filters.maxPrice}
              onChange={handleChange}
            />
          </Form.Group>
        </Col>

        <Col xs={12} md={6}>
          <Form.Group controlId="filter-stock">
            <Form.Label>Stock Availability</Form.Label>
            <Form.Select
              name="stock"
              value={filters.stock}
              onChange={handleChange}>
              <option value="all">All Books</option>
              <option value="inStock">In Stock</option>
              <option value="outOfStock">Out of Stock</option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>
    </div>
  );
}

export default FilterPanel;
