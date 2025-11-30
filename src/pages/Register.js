import React, { useState } from "react";
import axios from "axios";
import { saveToken } from "../utils/auth";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const API = process.env.REACT_APP_API_URL;

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/api/auth/register`, {
        name,
        email,
        password,
      });

      toast.success("Registered Successfully");
      navigate("/login");
    } catch (err) {
      toast.error(err.response?.data?.error || "Register error");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh", background: "#f6f8fc" }}
    >
      <div
        className="card shadow-lg p-4"
        style={{ width: "420px", borderRadius: "12px" }}
      >
        {/* Header */}
        <div
          className="text-center text-white py-3 mb-3"
          style={{
            background: "linear-gradient(90deg, #4b6cb7, #182848)",
            borderRadius: "10px",
          }}
        >
          <h3 className="mb-0 fw-bold">Create Account</h3>
        </div>

        {/* Form */}
        <form onSubmit={submit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Full Name</label>
            <div className="input-group">
              <span className="input-group-text bg-light">
                <i className="bi bi-person"></i>
              </span>
              <input
                className="form-control"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <div className="input-group">
              <span className="input-group-text bg-light">
                <i className="bi bi-envelope"></i>
              </span>
              <input
                className="form-control"
                placeholder="example@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                type="email"
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">Password</label>
            <div className="input-group">
              <span className="input-group-text bg-light">
                <i className="bi bi-lock"></i>
              </span>
              <input
                type="password"
                className="form-control"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button
            className="btn w-100 text-white fw-semibold"
            style={{
              background: "linear-gradient(90deg, #4b6cb7, #182848)",
              borderRadius: "8px",
            }}
          >
            Register
          </button>
        </form>

        <p className="text-center mt-3 mb-0">
          Already have an account?{" "}
          <span
            className="text-primary fw-bold"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
