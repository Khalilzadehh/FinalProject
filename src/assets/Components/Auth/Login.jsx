import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./login.css";

const Login = () => {
  const [rememberMe, setRememberMe] = useState(false);
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ 1. Проверяем на admin
    if (username === "admin" && password === "admin123") {
      alert("👑 Welcome, Admin!");
      navigate("/admin");
      return;
    }

    // ✅ 2. Проверяем зарегистрированных пользователей из localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const foundUser = users.find(
      (u) =>
        (u.email === email || u.username === username) &&
        u.password === password
    );

    if (foundUser) {
      localStorage.setItem("currentUser", JSON.stringify(foundUser));
      alert(`✅ Login successful! Welcome, ${foundUser.username}`);
      navigate("/profile");
    } else {
      alert("❌ Invalid username/email or password!");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h2>Login to Steam</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username or Email"
            className="auth-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email (optional)"
            className="auth-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="auth-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="remember-section">
            <label className="remember-label">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={() => setRememberMe(!rememberMe)}
              />
              Remember Me
            </label>
            <a
              href="/forgot-password"
              className="forgot-link"
              onClick={(e) => {
                e.preventDefault();
                navigate("/forgot-password");
              }}
            >
              Forgot password?
            </a>
          </div>

          <button type="submit" className="auth-btn">
            Login
          </button>
        </form>

        <p className="switch-text">
          Don’t have an account?
          <Link to="/register"> Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
