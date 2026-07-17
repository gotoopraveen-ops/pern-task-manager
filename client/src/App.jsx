import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Tasks from "./pages/Tasks.jsx";

export default function App() {
  // Track login state at the top level so the whole app knows if we're logged in.
  const [token, setToken] = useState(localStorage.getItem("token"));

  function handleLogin(newToken) {
    localStorage.setItem("token", newToken);
    setToken(newToken);
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setToken(null);
  }

  return (
    <Routes>
      <Route
        path="/login"
        element={token ? <Navigate to="/" /> : <Login onLogin={handleLogin} />}
      />
      <Route
        path="/register"
        element={token ? <Navigate to="/" /> : <Register onLogin={handleLogin} />}
      />
      <Route
        path="/"
        element={token ? <Tasks onLogout={handleLogout} /> : <Navigate to="/login" />}
      />
    </Routes>
  );
}
