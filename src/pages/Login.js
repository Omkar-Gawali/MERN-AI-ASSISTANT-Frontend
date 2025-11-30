import React, { useState } from "react";
import axios from "axios";
import { saveToken } from "../utils/auth";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

const API = process.env.REACT_APP_API_URL;

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please enter email and password");
      return;
    }

    try {
      setLoading(true);
      const { data } = await axios.post(`${API}/api/auth/login`, {
        email,
        password,
      });

      saveToken(data.token);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      toast.success("Logged in successfully");
      navigate("/chat");
    } catch (err) {
      toast.error(err.response?.data?.error || "Login error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center bg-light"
      style={{ minHeight: "100vh" }}
    >
      <div className="container">
        <div className="row justify-content-center">
          {/* Left side – branding */}
          <div className="col-lg-5 d-none d-lg-flex flex-column justify-content-center">
            <h1 className="fw-bold mb-3">🤖 AI Assistant</h1>
            <p className="text-muted fs-5">
              Log in to continue your conversations, ask questions, and get
              instant help with your studies.
            </p>
            <ul className="text-muted small ms-3 mt-2">
              <li>Remember previous chats</li>
              <li>Support for tables, code and long answers</li>
              <li>Clean, distraction-free interface</li>
            </ul>
          </div>

          {/* Right side – login card */}
          <div className="col-lg-4 col-md-6">
            <div className="card shadow border-0 rounded-3">
              <div className="card-body p-4">
                <h4 className="fw-semibold mb-1 text-center">Welcome back</h4>
                <p className="text-muted text-center mb-4">
                  Sign in to your account
                </p>

                <form onSubmit={submit}>
                  <div className="mb-3">
                    <label className="form-label small text-muted">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label small text-muted">
                      Password
                    </label>
                    <input
                      type="password"
                      className="form-control"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary w-100 mb-3"
                    disabled={loading}
                  >
                    {loading ? "Logging in..." : "Login"}
                  </button>
                </form>

                <div className="text-center small">
                  <span className="text-muted">Don't have an account? </span>
                  <Link to="/register">Register</Link>
                </div>
              </div>
            </div>

            <p className="text-center text-muted mt-3 small">
              By logging in you agree to use this assistant for learning only.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
