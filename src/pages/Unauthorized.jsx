import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";

function Unauthorized() {
  return (
    <Container className="page-shell text-center">
      <h1 className="page-heading">403 - Unauthorized</h1>
      <p>You do not have permission to access this page.</p>
      <Link className="btn btn-primary" to="/">
        Return to shelves
      </Link>
    </Container>
  );
}

export default Unauthorized;
