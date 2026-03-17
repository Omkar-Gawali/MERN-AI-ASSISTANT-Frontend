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
    toast.success("Logged out successfully");
    navigate("/login");
  };

  // Avatar initials
  const initials = username ? username.slice(0, 2).toUpperCase() : "AI";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&display=swap');

        * { font-family: 'Sora', sans-serif; }

        .ai-navbar {
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%);
          padding: 0.6rem 2rem;
          border-bottom: 1px solid rgba(255,255,255,0.07);
          box-shadow: 0 2px 20px rgba(0,0,0,0.25);
          position: sticky;
          top: 0;
          z-index: 1030;
        }

        .ai-navbar .navbar-brand {
          font-size: 1rem;
          font-weight: 700;
          color: #ffffff !important;
          letter-spacing: -0.01em;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          text-decoration: none;
        }

        .brand-icon {
          width: 32px;
          height: 32px;
          border-radius: 9px;
          background: linear-gradient(135deg, #5382ff, #3b5bdb);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1rem;
          box-shadow: 0 2px 8px rgba(83,130,255,0.4);
        }

        .brand-label {
          font-size: 0.95rem;
          font-weight: 700;
          color: #fff;
        }

        .brand-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #4ade80;
          box-shadow: 0 0 6px #4ade80;
          margin-left: 2px;
          flex-shrink: 0;
        }

        .navbar-toggler {
          border: 1.5px solid rgba(255,255,255,0.25);
          border-radius: 8px;
          padding: 0.3rem 0.5rem;
        }

        .navbar-toggler-icon {
          filter: invert(1);
        }

        /* Nav link */
        .ai-nav-link {
          font-size: 0.85rem;
          font-weight: 500;
          color: rgba(255,255,255,0.65) !important;
          text-decoration: none;
          padding: 0.4rem 0.75rem !important;
          border-radius: 8px;
          transition: color 0.2s, background 0.2s;
        }

        .ai-nav-link:hover {
          color: #ffffff !important;
          background: rgba(255,255,255,0.08);
        }

        .ai-nav-link.active-link {
          color: #ffffff !important;
          background: rgba(83,130,255,0.2);
        }

        /* Ghost button (Login) */
        .btn-nav-ghost {
          font-family: 'Sora', sans-serif;
          font-size: 0.82rem;
          font-weight: 600;
          color: rgba(255,255,255,0.75);
          background: transparent;
          border: 1.5px solid rgba(255,255,255,0.2);
          border-radius: 8px;
          padding: 0.35rem 1rem;
          text-decoration: none;
          transition: color 0.2s, border-color 0.2s, background 0.2s;
        }

        .btn-nav-ghost:hover {
          color: #ffffff;
          border-color: rgba(255,255,255,0.45);
          background: rgba(255,255,255,0.06);
        }

        /* Primary button (Register / Logout) */
        .btn-nav-primary {
          font-family: 'Sora', sans-serif;
          font-size: 0.82rem;
          font-weight: 600;
          color: #ffffff;
          background: linear-gradient(135deg, #5382ff 0%, #3b5bdb 100%);
          border: none;
          border-radius: 8px;
          padding: 0.38rem 1rem;
          text-decoration: none;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.15s, box-shadow 0.2s;
          box-shadow: 0 3px 10px rgba(83,130,255,0.35);
        }

        .btn-nav-primary:hover {
          opacity: 0.9;
          transform: translateY(-1px);
          box-shadow: 0 5px 14px rgba(83,130,255,0.45);
          color: #fff;
        }

        .btn-nav-primary:active {
          transform: translateY(0);
        }

        /* Logout as outlined danger-ish */
        .btn-nav-logout {
          font-family: 'Sora', sans-serif;
          font-size: 0.82rem;
          font-weight: 600;
          color: rgba(255,255,255,0.7);
          background: rgba(255,255,255,0.07);
          border: 1.5px solid rgba(255,255,255,0.15);
          border-radius: 8px;
          padding: 0.35rem 0.9rem;
          cursor: pointer;
          transition: color 0.2s, background 0.2s, border-color 0.2s;
        }

        .btn-nav-logout:hover {
          color: #ff6b6b;
          background: rgba(255,107,107,0.1);
          border-color: rgba(255,107,107,0.35);
        }

        /* Avatar chip */
        .user-chip {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 50px;
          padding: 0.25rem 0.75rem 0.25rem 0.3rem;
        }

        .user-avatar {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: linear-gradient(135deg, #5382ff, #3b5bdb);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.65rem;
          font-weight: 700;
          color: #fff;
          flex-shrink: 0;
        }

        .user-name {
          font-size: 0.8rem;
          font-weight: 600;
          color: rgba(255,255,255,0.85);
          max-width: 120px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        /* Divider */
        .nav-divider {
          width: 1px;
          height: 20px;
          background: rgba(255,255,255,0.15);
          flex-shrink: 0;
        }

        /* Page wrapper */
        .page-wrapper {
          min-height: calc(100vh - 58px);
          background: #f0f2f5;
        }
      `}</style>

      <nav className="ai-navbar navbar navbar-expand-lg">
        {/* Brand */}
        <Link className="navbar-brand" to="/chat">
          <span className="brand-icon">🤖</span>
          <span className="brand-label">AI Assistant</span>
          <span className="brand-dot" title="Online" />
        </Link>

        {/* Mobile toggler */}
        <button
          className="navbar-toggler ms-auto"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto d-flex align-items-center gap-2 mt-2 mt-lg-0">
            {/* Chat link (logged in) */}
            {token && (
              <li className="nav-item">
                <Link
                  className={`ai-nav-link${location.pathname === "/chat" ? " active-link" : ""}`}
                  to="/chat"
                >
                  💬 Chat
                </Link>
              </li>
            )}

            {/* Auth links (logged out) */}
            {!token && (
              <>
                <li className="nav-item">
                  <Link className="btn-nav-ghost" to="/login">
                    Sign in
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="btn-nav-primary" to="/register">
                    Get started →
                  </Link>
                </li>
              </>
            )}

            {/* User chip + logout (logged in, not auth page) */}
            {token && !isAuthPage && (
              <>
                <li className="nav-item">
                  <div className="nav-divider d-none d-lg-block" />
                </li>
                <li className="nav-item">
                  <div className="user-chip">
                    <div className="user-avatar">{initials}</div>
                    <span className="user-name">{username}</span>
                  </div>
                </li>
                <li className="nav-item">
                  <button className="btn-nav-logout" onClick={handleLogout}>
                    Sign out
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </nav>
    </>
  );
}

function App() {
  const token = localStorage.getItem("token");

  return (
    <Router>
      <Navbar />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            fontFamily: "'Sora', sans-serif",
            fontSize: "0.85rem",
            borderRadius: "10px",
            boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
          },
          success: {
            iconTheme: { primary: "#5382ff", secondary: "#fff" },
          },
        }}
      />

      <div className="page-wrapper">
        <Routes>
          <Route
            path="/login"
            element={!token ? <Login /> : <Navigate to="/chat" />}
          />
          <Route
            path="/register"
            element={!token ? <Register /> : <Navigate to="/chat" />}
          />
          <Route
            path="/chat"
            element={
              <ProtectedRoute>
                <ChatPage />
              </ProtectedRoute>
            }
          />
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
