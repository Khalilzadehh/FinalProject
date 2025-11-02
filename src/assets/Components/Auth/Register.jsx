import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./register.css";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // получаем существующих пользователей
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // проверяем, есть ли такой аккаунт
    const exists = users.some(
      (u) => u.username === username && u.email === email && u.password === password
    );

    if (exists) {
      setShowModal(true);
    } else {
      // сохраняем нового пользователя
      users.push({ username, email, password });
      localStorage.setItem("users", JSON.stringify(users));
      alert("✅ Account created successfully!");
      setUsername("");
      setEmail("");
      setPassword("");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h2>Create Your Steam Account</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            className="auth-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email address"
            className="auth-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="auth-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="auth-btn">
            Register
          </button>
        </form>

        <p className="switch-text">
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>
      </div>

      {/* 🔹 Модальное окно */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <p>This Account is Already Been</p>
            <button onClick={() => setShowModal(false)}>OK</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Register;
