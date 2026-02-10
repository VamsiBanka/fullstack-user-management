import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./Login";
import Register from "./Register";
import Users from "./Users";
import EditUser from "./EditUser.jsx";


function App() {

  const token = localStorage.getItem("token");

  return (
  <Routes>
  <Route path="/" element={<Navigate to="/login" />} />
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />
  <Route path="/dashboard" element={token ? <Users /> : <Navigate to="/login" />} />
  <Route path="/edit/:id" element={token ? <EditUser /> : <Navigate to="/login" />} />
  </Routes>

  );
}

export default App;
