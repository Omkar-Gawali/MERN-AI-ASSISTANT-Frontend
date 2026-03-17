import React, { useState } from "react";
import axios from "axios";
import { saveToken } from "../utils/auth";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

const API = process.env.REACT_APP_API_URL;

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await axios.post(`${API}/api/auth/register`, { name, email, password });
      toast.success("Account created! Please sign in.");
      navigate("/login");
    } catch (err) {
      toast.error(err.response?.data?.error || "Registration error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&display=swap');

        .register-wrapper {
          min-height: 100vh;
          background: #f0f2f5;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Sora', sans-serif;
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
          min-height: 540px;
        }

        .brand-panel::before {
          content: '';
          position: absolute;
          width: 320px; height: 320px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(83,130,255,0.18) 0%, transparent 70%);
          top: -80px; right: -80px;
          pointer-events: none;
        }

        .brand-panel::after {
          content: '';
          position: absolute;
          width: 200px; height: 200px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(83,200,255,0.12) 0%, transparent 70%);
          bottom: -40px; left: -40px;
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
          width: 28px; height: 28px;
          border-radius: 8px;
          background: rgba(83,130,255,0.25);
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
          min-height: 540px;
        }

        .section-eyebrow {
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

        .sub-text {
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
          box-shadow: 0 0 0 3px rgba(83,130,255,0.12);
          outline: none;
        }

        .form-control::placeholder { color: #cbd5e1; }

        /* Password toggle group */
        .input-group .form-control {
          border-right: none;
          border-radius: 10px 0 0 10px;
        }

        .btn-eye {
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

        .btn-eye:hover { color: #5382ff; background: #f0f4ff; }

        .input-group:focus-within .form-control,
        .input-group:focus-within .btn-eye {
          border-color: #5382ff;
          background: #ffffff;
          box-shadow: none;
        }

        .input-group:focus-within {
          box-shadow: 0 0 0 3px rgba(83,130,255,0.12);
          border-radius: 10px;
        }

        /* Password strength bar */
        .strength-bar-track {
          height: 4px;
          border-radius: 99px;
          background: #e2e8f0;
          margin-top: 0.5rem;
          overflow: hidden;
        }

        .strength-bar-fill {
          height: 100%;
          border-radius: 99px;
          transition: width 0.3s, background 0.3s;
        }

        .strength-label {
          font-size: 0.72rem;
          margin-top: 0.3rem;
        }

        /* Submit button */
        .btn-register {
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
          box-shadow: 0 4px 14px rgba(83,130,255,0.35);
        }

        .btn-register:hover:not(:disabled) {
          opacity: 0.92;
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(83,130,255,0.45);
        }

        .btn-register:active:not(:disabled) { transform: translateY(0); }
        .btn-register:disabled { opacity: 0.65; cursor: not-allowed; }

        .login-link {
          font-size: 0.83rem;
          color: #64748b;
        }

        .login-link a {
          color: #5382ff;
          font-weight: 600;
          text-decoration: none;
        }

        .login-link a:hover { text-decoration: underline; }

        .footer-note {
          font-size: 0.72rem;
          color: #b0bec5;
          text-align: center;
          margin-top: 1.5rem;
        }

        /* Responsive */
        @media (max-width: 767px) {
          .brand-panel {
            border-radius: 20px 20px 0 0;
            min-height: auto;
            padding: 2rem 1.75rem;
          }
          .form-panel {
            border-radius: 0 0 20px 20px;
            min-height: auto;
            padding: 2rem 1.75rem;
          }
        }
      `}</style>

      <div className="register-wrapper">
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="row g-0 shadow" style={{ borderRadius: 20 }}>
            {/* ── Left: Branding ── */}
            <div className="col-md-5 brand-panel">
              <div className="brand-badge">✦ AI Assistant</div>
              <h1 className="brand-title">
                Start learning
                <br />
                smarter today
              </h1>
              <p className="brand-subtitle">
                Create your free account and get instant access to your personal
                AI study companion.
              </p>
              <div>
                {[
                  { icon: "🚀", text: "Set up in under 30 seconds" },
                  { icon: "🔒", text: "Your data is private & secure" },
                  { icon: "📚", text: "Unlimited questions & answers" },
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
              <p className="section-eyebrow">Get started free</p>
              <h2>Create your account</h2>
              <p className="sub-text">Fill in the details below to join</p>

              <form onSubmit={submit} noValidate>
                {/* Full Name */}
                <div className="mb-3">
                  <label className="form-label">Full name</label>
                  <input
                    className="form-control"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    autoComplete="name"
                  />
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label">Email address</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                  />
                </div>

                {/* Password */}
                <div className="mb-4">
                  <label className="form-label">Password</label>
                  <div className="input-group">
                    <input
                      type={showPassword ? "text" : "password"}
                      className="form-control"
                      placeholder="Create a password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      autoComplete="new-password"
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

                  {/* Password strength indicator */}
                  {password.length > 0 &&
                    (() => {
                      const len = password.length;
                      const strength =
                        len < 6
                          ? {
                              width: "25%",
                              color: "#f87171",
                              label: "Too short",
                              labelColor: "#f87171",
                            }
                          : len < 8
                            ? {
                                width: "50%",
                                color: "#fb923c",
                                label: "Weak",
                                labelColor: "#fb923c",
                              }
                            : len < 12
                              ? {
                                  width: "75%",
                                  color: "#facc15",
                                  label: "Good",
                                  labelColor: "#ca8a04",
                                }
                              : {
                                  width: "100%",
                                  color: "#4ade80",
                                  label: "Strong",
                                  labelColor: "#16a34a",
                                };
                      return (
                        <>
                          <div className="strength-bar-track">
                            <div
                              className="strength-bar-fill"
                              style={{
                                width: strength.width,
                                background: strength.color,
                              }}
                            />
                          </div>
                          <p
                            className="strength-label"
                            style={{ color: strength.labelColor }}
                          >
                            {strength.label} password
                          </p>
                        </>
                      );
                    })()}
                </div>

                <button
                  type="submit"
                  className="btn btn-register w-100"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                        aria-hidden="true"
                      />
                      Creating account…
                    </>
                  ) : (
                    "Create account →"
                  )}
                </button>
              </form>

              <p className="login-link text-center mt-3 mb-0">
                Already have an account?{" "}
                <Link to="/login">Sign in instead</Link>
              </p>

              <p className="footer-note">
                By registering you agree to use this assistant for learning
                purposes only.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
