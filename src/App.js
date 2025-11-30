// src/App.js
import React from "react";
import toast, { Toaster } from "react-hot-toast";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate,
  useLocation,
  Navigate,
} from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import ChatPage from "./pages/ChatPage";
import ProtectedRoute from "./components/ProtectedRoute";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const token = localStorage.getItem("token");
  const userData = localStorage.getItem("user");
  const user = userData ? JSON.parse(userData) : null;
  const username = user?.name || user?.email?.split("@")[0];

  const isAuthPage =
    location.pathname === "/login" || location.pathname === "/register";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast.success("Logged Out Successfully");
    navigate("/login");
  };

  return (
    <nav
      className="navbar navbar-expand-lg shadow-sm px-4"
      style={{
        background: "linear-gradient(90deg, #1e3c72, #2a5298)",
      }}
    >
      {/* Brand */}
      <Link className="navbar-brand fw-bold text-white" to="/chat">
        🤖 AI Assistant
      </Link>

      {/* Toggler */}
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      {/* Menu */}
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav ms-auto d-flex align-items-center gap-3">
          {/* Chat Link */}
          {token && (
            <li className="nav-item">
              <Link className="nav-link text-white fw-semibold" to="/chat">
                Chat
              </Link>
            </li>
          )}

          {/* Auth Pages */}
          {!token && (
            <>
              <li className="nav-item">
                <Link className="nav-link text-white fw-semibold" to="/login">
                  Login
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link text-white fw-semibold"
                  to="/register"
                >
                  Register
                </Link>
              </li>
            </>
          )}

          {/* Username */}
          {token && !isAuthPage && (
            <li
              className="nav-item fw-semibold px-2 py-1"
              style={{
                color: "white",
                background: "rgba(255, 255, 255, 0.2)",
                borderRadius: "6px",
              }}
            >
              {username}
            </li>
          )}

          {/* Logout */}
          {token && !isAuthPage && (
            <li className="nav-item">
              <button
                className="btn btn-light btn-sm fw-semibold"
                onClick={handleLogout}
              >
                Logout
              </button>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}

function App() {
  const token = localStorage.getItem("token");

  return (
    <Router>
      <Navbar />
      <Toaster />

      <div className="container-fluid mt-4">
        <Routes>
          {/* Redirect logged-in users */}
          <Route
            path="/login"
            element={!token ? <Login /> : <Navigate to="/chat" />}
          />
          <Route
            path="/register"
            element={!token ? <Register /> : <Navigate to="/chat" />}
          />

          {/* Protected Chat Route */}
          <Route
            path="/chat"
            element={
              <ProtectedRoute>
                <ChatPage />
              </ProtectedRoute>
            }
          />

          {/* Default */}
          <Route
            path="*"
            element={token ? <Navigate to="/chat" /> : <Navigate to="/login" />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
