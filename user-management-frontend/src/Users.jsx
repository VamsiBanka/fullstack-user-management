import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Users() {

  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // ================= FETCH USERS =================
  const fetchUsers = async () => {
    try {

      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const response = await fetch("http://127.0.0.1:8000/users", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();
      setUsers(data);

    } catch {
      alert("Error loading users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ================= DELETE USER =================
  const handleDelete = async (id) => {

    if (!window.confirm("Delete this user?")) return;

    try {

      const token = localStorage.getItem("token");

      await fetch(`http://127.0.0.1:8000/users/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      fetchUsers();

    } catch {
      alert("Delete failed");
    }
  };

  // ================= EDIT USER =================
  const handleEdit = (id) => {
    navigate(`/edit/${id}`);
  };

  // ================= LOGOUT =================
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={{ padding: 40 }}>

      <h2>Users Dashboard</h2>

      <button onClick={handleLogout}>
        Logout
      </button>

      <br /><br />

      {loading ? (
        <p>Loading users...</p>
      ) : (
        <table border="1" cellPadding="10">

          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>

                <td>
                  <button onClick={() => handleEdit(u.id)}>
                    Edit
                  </button>

                  {"  "}

                  <button onClick={() => handleDelete(u.id)}>
                    Delete
                  </button>
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      )}

    </div>
  );
}

export default Users;
