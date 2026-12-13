import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router-dom";

function Protect({ allowedRoles = ["admin"] }) {
  const currentUser = useSelector((state) => state.user.currentUser);
  const location = useLocation();

  if (!currentUser) {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  if (!allowedRoles.includes(currentUser.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}

export default Protect;
