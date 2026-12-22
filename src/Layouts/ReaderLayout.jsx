import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import ReaderSideNavbar from "../User/components/ReaderSideNavbar.jsx";

function ReaderLayout({ cartCount }) {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar cartCount={cartCount} />
      <div className="d-flex flex-grow-1">
        <ReaderSideNavbar />
        <div className="flex-grow-1" style={{ minWidth: 0 }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default ReaderLayout;
