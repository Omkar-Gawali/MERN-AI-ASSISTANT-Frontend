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
  const [showPassword, setShowPassword] = useState(false);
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
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&display=swap');

        body {
          font-family: 'Sora', sans-serif;
        }

        .login-wrapper {
          height: calc(100vh - 58px);  /* ✅ exact height below navbar */
          overflow-y: auto;            /* ✅ scroll inside, not the page */
          background: #f0f2f5;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Sora', sans-serif;
          padding: 1.5rem 1rem;
        }

        /* ── Branding panel ── */
        .brand-panel {
          background: linear-gradient(145deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
          border-radius: 20px 0 0 20px;
          padding: 3rem 2.5rem;
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: center;
          min-height: 520px;
        }

        .brand-panel::before {
          content: '';
          position: absolute;
          width: 320px;
          height: 320px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(83, 130, 255, 0.18) 0%, transparent 70%);
          top: -80px;
          right: -80px;
          pointer-events: none;
        }

        .brand-panel::after {
          content: '';
          position: absolute;
          width: 200px;
          height: 200px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(83, 200, 255, 0.12) 0%, transparent 70%);
          bottom: -40px;
          left: -40px;
          pointer-events: none;
        }

        .brand-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 50px;
          padding: 0.35rem 0.9rem;
          font-size: 0.75rem;
          color: rgba(255,255,255,0.7);
          letter-spacing: 0.06em;
          text-transform: uppercase;
          width: fit-content;
          margin-bottom: 1.5rem;
        }

        .brand-title {
          font-size: 2rem;
          font-weight: 700;
          color: #ffffff;
          line-height: 1.25;
          margin-bottom: 0.75rem;
        }

        .brand-subtitle {
          font-size: 0.9rem;
          color: rgba(255,255,255,0.55);
          line-height: 1.7;
          margin-bottom: 2rem;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          color: rgba(255,255,255,0.75);
          font-size: 0.85rem;
          margin-bottom: 0.75rem;
        }

        .feature-icon {
          width: 28px;
          height: 28px;
          border-radius: 8px;
          background: rgba(83, 130, 255, 0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8rem;
          flex-shrink: 0;
        }

        /* ── Form panel ── */
        .form-panel {
          background: #ffffff;
          border-radius: 0 20px 20px 0;
          padding: 3rem 2.5rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          min-height: 520px;
        }

        .form-panel .section-eyebrow {
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #5382ff;
          margin-bottom: 0.4rem;
        }

        .form-panel h2 {
          font-size: 1.6rem;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 0.25rem;
        }

        .form-panel .sub-text {
          font-size: 0.85rem;
          color: #94a3b8;
          margin-bottom: 2rem;
        }

        .form-label {
          font-size: 0.78rem;
          font-weight: 600;
          color: #475569;
          letter-spacing: 0.03em;
          text-transform: uppercase;
          margin-bottom: 0.4rem;
        }

        .form-control {
          font-family: 'Sora', sans-serif;
          font-size: 0.9rem;
          border: 1.5px solid #e2e8f0;
          border-radius: 10px;
          padding: 0.65rem 0.9rem;
          background: #f8fafc;
          color: #0f172a;
          transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
        }

        .form-control:focus {
          border-color: #5382ff;
          background: #ffffff;
          box-shadow: 0 0 0 3px rgba(83, 130, 255, 0.12);
          outline: none;
        }

        .form-control::placeholder {
          color: #cbd5e1;
        }

        .input-group .form-control {
          border-right: none;
          border-radius: 10px 0 0 10px;
        }

        .input-group .btn-eye {
          border: 1.5px solid #e2e8f0;
          border-left: none;
          border-radius: 0 10px 10px 0;
          background: #f8fafc;
          color: #94a3b8;
          padding: 0 0.85rem;
          font-size: 0.85rem;
          transition: color 0.2s, background 0.2s;
          cursor: pointer;
        }

        .input-group .btn-eye:hover {
          color: #5382ff;
          background: #f0f4ff;
        }

        .input-group:focus-within .form-control,
        .input-group:focus-within .btn-eye {
          border-color: #5382ff;
          background: #ffffff;
          box-shadow: none;
        }

        .input-group:focus-within {
          box-shadow: 0 0 0 3px rgba(83, 130, 255, 0.12);
          border-radius: 10px;
        }

        .btn-login {
          font-family: 'Sora', sans-serif;
          font-size: 0.9rem;
          font-weight: 600;
          background: linear-gradient(135deg, #5382ff 0%, #3b5bdb 100%);
          border: none;
          border-radius: 10px;
          padding: 0.72rem 1rem;
          color: #fff;
          letter-spacing: 0.02em;
          transition: opacity 0.2s, transform 0.15s, box-shadow 0.2s;
          box-shadow: 0 4px 14px rgba(83, 130, 255, 0.35);
        }

        .btn-login:hover:not(:disabled) {
          opacity: 0.92;
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(83, 130, 255, 0.45);
        }

        .btn-login:active:not(:disabled) {
          transform: translateY(0);
        }

        .btn-login:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .register-link {
          font-size: 0.83rem;
          color: #64748b;
        }

        .register-link a {
          color: #5382ff;
          font-weight: 600;
          text-decoration: none;
        }

        .register-link a:hover {
          text-decoration: underline;
        }

        .divider-text {
          font-size: 0.75rem;
          color: #cbd5e1;
          text-align: center;
          position: relative;
          margin: 1.25rem 0;
        }

        .divider-text::before,
        .divider-text::after {
          content: '';
          position: absolute;
          top: 50%;
          width: 38%;
          height: 1px;
          background: #e2e8f0;
        }

        .divider-text::before { left: 0; }
        .divider-text::after { right: 0; }

        .footer-note {
          font-size: 0.72rem;
          color: #b0bec5;
          text-align: center;
          margin-top: 1.5rem;
        }

        /* Responsive stack */
        @media (max-width: 767px) {
          .login-wrapper {
          align-items: flex-start;   /* ✅ ADD THIS */
          padding: 1rem;             /* ✅ ADD THIS */
        }
          .brand-panel {
            border-radius: 20px 20px 0 0;
            min-height: auto;
            padding: 2rem 1.75rem;
          }
          .form-panel {
            border-radius: 0 0 20px 20px;
            padding: 2rem 1.75rem;
            min-height: auto;
          }
        }
      `}</style>

      <div className="login-wrapper">
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="row g-0 shadow" style={{ borderRadius: 20 }}>
            {/* ── Left: Branding ── */}
            <div className="col-md-5 brand-panel">
              <div className="brand-badge">
                <span>✦</span> AI Assistant
              </div>
              <h1 className="brand-title">
                Your smartest
                <br />
                study companion
              </h1>
              <p className="brand-subtitle">
                Ask anything, get instant help, and pick up right where you left
                off — every session.
              </p>
              <div>
                {[
                  {
                    icon: "💬",
                    text: "Persistent chat history across sessions",
                  },
                  { icon: "⚡", text: "Tables, code blocks & rich formatting" },
                  { icon: "🎯", text: "Focused, distraction-free interface" },
                ].map(({ icon, text }) => (
                  <div className="feature-item" key={text}>
                    <span className="feature-icon">{icon}</span>
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Right: Form ── */}
            <div className="col-md-7 form-panel">
              <p className="section-eyebrow">Welcome back</p>
              <h2>Sign in to your account</h2>
              <p className="sub-text">Enter your credentials to continue</p>

              <form onSubmit={submit} noValidate>
                {/* Email */}
                <div className="mb-3">
                  <label className="form-label">Email address</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                  />
                </div>

                {/* Password */}
                <div className="mb-4">
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <label className="form-label mb-0">Password</label>
                  </div>
                  <div className="input-group">
                    <input
                      type={showPassword ? "text" : "password"}
                      className="form-control"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      className="btn-eye"
                      onClick={() => setShowPassword((v) => !v)}
                      tabIndex={-1}
                    >
                      {showPassword ? "🙈" : "👁️"}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-login w-100"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                        aria-hidden="true"
                      />
                      Signing in…
                    </>
                  ) : (
                    "Sign in →"
                  )}
                </button>
              </form>

              <div className="divider-text">or</div>

              <p className="register-link text-center mb-0">
                Don't have an account?{" "}
                <Link to="/register">Create one — it's free</Link>
              </p>

              <p className="footer-note">
                By signing in you agree to use this assistant for learning
                purposes only.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
