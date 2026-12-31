
import { useState } from "react";
import { FaLock, FaEnvelope, FaArrowRight } from "react-icons/fa";
import "../css/Admin.css";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    alert("Login page UI is working. Backend authentication will be added next.");
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-logo">R<span>.</span></div>

        <p className="admin-login-label">ADMINISTRATION</p>
        <h1>Welcome Back</h1>
        <p className="admin-login-subtitle">
          Sign in to manage your creative portfolio.
        </p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <div className="admin-input-box">
            <FaEnvelope />
            <input
              type="email"
              placeholder="Enter admin email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <label>Password</label>
          <div className="admin-input-box">
            <FaLock />
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="admin-login-button">
            Sign In <FaArrowRight />
          </button>
        </form>

        <p className="admin-login-footer">
          Protected Admin Area · Ripukesh Portfolio
        </p>
      </div>
    </div>
  );
}

export default AdminLogin;
