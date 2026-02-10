import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ================= LOGIN FUNCTION =================
  const handleLogin = async () => {

    try {

      const response = await fetch("http://127.0.0.1:8000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          password
        })
      });

      const data = await response.json();

      console.log("LOGIN RESPONSE:", data);

      if (response.ok) {

        // ✅ Save JWT token
        localStorage.setItem("token", data.access_token);

        alert("Login Success");

        // ✅ FORCE FULL PAGE REFRESH + ROUTE (IMPORTANT FIX)
        window.location.href = "/dashboard";

      } else {
        alert(data.detail || "Login failed");
      }

    } catch (error) {
      console.error(error);
      alert("Server connection error");
    }
  };

  // ================= UI =================
  return (
    <div style={{ padding: 40 }}>

      <h2>Login</h2>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin}>
        Login
      </button>

      <br /><br />

      <button onClick={() => navigate("/register")}>
        Go To Register
      </button>

    </div>
  );
}

export default Login;
