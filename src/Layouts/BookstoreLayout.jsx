import { Outlet } from "react-router-dom";
import BookstoreNavbar from "../Admin/components/BookstoreNavbar.jsx";
import BookstoreSideNavbar from "../Admin/components/BookstoreSideNavbar.jsx";

function BookstoreLayout(props) {
  return (
    <div className="d-flex flex-column min-vh-100">
      <BookstoreNavbar {...props} />
      <div className="d-flex flex-grow-1">
        <BookstoreSideNavbar />
        <div className="flex-grow-1" style={{ minWidth: 0 }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default BookstoreLayout;
