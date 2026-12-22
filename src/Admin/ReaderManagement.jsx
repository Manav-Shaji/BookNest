import { Badge, Container, Form, Table } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  changeUserRole,
  changeUserStatus,
  USER_ROLES,
} from "../redux/userSlice.js";

const STATUS_COLORS = {
  Active: "success",
  Inactive: "secondary",
};

function ReaderManagement() {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.user.users || []);

  const handleRoleChange = (email, role) => {
    dispatch(changeUserRole({ email, role }));
    toast.success("Account role updated.");
  };

  const handleStatusChange = (email, status) => {
    dispatch(changeUserStatus({ email, status }));
    toast.success(`Account status updated to ${status}.`);
  };

  return (
    <main className="admin-page" style={{ padding: "2rem" }}>
      <Container>
        <header className="mb-4">
          <p className="section-eyebrow mb-1">Administration</p>
          <h1 className="mb-0">Reader & staff accounts</h1>
        </header>

        <div className="table-responsive">
          <Table bordered hover className="align-middle mb-0">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center">
                    No registered accounts found.
                  </td>
                </tr>
              ) : (
                users.map((user) => {
                  const status = user.status || "Active";
                  const statusColor = STATUS_COLORS[status] || "warning";
                  return (
                    <tr key={user.email}>
                      <td>{user.fullName || user.name || "N/A"}</td>
                      <td>{user.email}</td>
                      <td>
                        <Form.Select
                          aria-label={`Role for ${user.email}`}
                          value={user.role || "user"}
                          disabled={user.role === "admin"}
                          onChange={(event) =>
                            handleRoleChange(user.email, event.target.value)
                          }>
                          {USER_ROLES.map((role) => (
                            <option key={role} value={role}>
                              {role.charAt(0).toUpperCase() + role.slice(1)}
                            </option>
                          ))}
                        </Form.Select>
                      </td>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <Badge bg={statusColor}>{status}</Badge>
                          <Form.Check
                            type="switch"
                            id={`booknest-status-${user.email}`}
                            checked={status === "Active"}
                            disabled={user.role === "admin"}
                            onChange={(event) =>
                              handleStatusChange(
                                user.email,
                                event.target.checked ? "Active" : "Inactive",
                              )
                            }
                            aria-label={`Toggle status for ${user.fullName || user.email}`}
                          />
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </Table>
        </div>
      </Container>
    </main>
  );
}

export default ReaderManagement;
