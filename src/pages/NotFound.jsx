import { Link } from "react-router-dom";
import { Container } from "react-bootstrap";

function NotFound() {
  return (
    <Container className="page-shell text-center">
      <h1 className="page-heading">Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link className="btn btn-primary" to="/">
        Return to books
      </Link>
    </Container>
  );
}

export default NotFound;
