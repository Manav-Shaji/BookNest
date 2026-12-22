import { NavLink } from "react-router-dom";

function ReaderSideNavbar() {
  const links = [
    { to: "/reader/dashboard", label: "Reader dashboard" },
    { to: "/#wishlist", label: "Wishlist" },
    { to: "/cart", label: "Bag" },
    { to: "/profile", label: "Profile" },
  ];

  return (
    <aside className="admin-sidebar border-end flex-shrink-0 p-3">
      <nav className="nav flex-column gap-2" aria-label="Reader navigation">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `admin-sidebar-link nav-link${isActive ? " active fw-semibold" : ""}`
            }>
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default ReaderSideNavbar;
