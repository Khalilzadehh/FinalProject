import React, { useState } from "react";
import "./forgot.css";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const validDomains = ["@gmail.com", "@email.com", "@icloud.com"];
    const isValid = validDomains.some((domain) => email.endsWith(domain));

    if (!email) {
      setMessage("Please enter your email address.");
    } else if (!isValid) {
      setMessage("Only @gmail.com, @mail.com, or @icloud.com are allowed.");
    } else {
      setMessage("✅ Reset link sent to your email!");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h2>Reset Password</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email"
            className="auth-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit" className="auth-btn">
            Send Reset Link
          </button>
        </form>
        {message && <p className="message">{message}</p>}
        <a href="/login" className="back-link">
          ← Back to Login
        </a>
      </div>
    </div>
  );
};

export default ForgotPassword;
