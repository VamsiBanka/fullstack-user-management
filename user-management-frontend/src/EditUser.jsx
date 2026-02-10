import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditUser() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);

  // ===== Fetch user by id =====
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          navigate("/login");
          return;
        }

        const res = await fetch(`http://127.0.0.1:8000/users/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (!res.ok) throw new Error("Failed to fetch user");

        const data = await res.json();
        setName(data.name);
        setEmail(data.email);
      } catch (e) {
        alert("Error loading user");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id, navigate]);

  // ===== Update user =====
  const handleUpdate = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }

      const res = await fetch(`http://127.0.0.1:8000/users/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ name, email })
      });

      if (!res.ok) throw new Error("Update failed");

      alert("User updated");
      navigate("/dashboard");
    } catch (e) {
      alert("Error updating user");
    }
  };

  if (loading) return <p style={{ padding: 40 }}>Loading user...</p>;

  return (
    <div style={{ padding: 40 }}>
      <h2>Edit User</h2>

      <button onClick={() => navigate("/dashboard")}>⬅ Back</button>

      <br /><br />

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <button onClick={handleUpdate}>Save Changes</button>
    </div>
  );
}

export default EditUser;
