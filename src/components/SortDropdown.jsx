import { Form } from "react-bootstrap";

function SortDropdown({ sortOption, onSortChange }) {
  return (
    <Form.Group controlId="sort-books">
      <Form.Label>Sort by</Form.Label>

      <Form.Select
        className="sort-control"
        value={sortOption}
        onChange={(event) => onSortChange(event.target.value)}>
        <option value="">Default Order</option>

        <option value="price-low">Price: Low to High</option>

        <option value="price-high">Price: High to Low</option>

        <option value="rating-high">Rating: High to Low</option>

        <option value="rating-low">Rating: Low to High</option>

        <option value="title-asc">Title: A to Z</option>

        <option value="title-desc">Title: Z to A</option>

        <option value="year-new">Published Year: Newest First</option>

        <option value="year-old">Published Year: Oldest First</option>
      </Form.Select>
    </Form.Group>
  );
}

export default SortDropdown;
