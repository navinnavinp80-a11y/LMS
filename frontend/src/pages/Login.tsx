import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./login.css"; 

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", {
        email,
        password,

      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/dashboard");

      
    } catch (error: any) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
  <div className="login-wrapper">
    <div className="login-card">
      <div className="login-brand">
        <div className="login-icon">📚</div>
        <h2 className="login-title">Welcome back</h2>
        <p className="login-subtitle">Sign in to your LMS account</p>
      </div>

      <div className="login-fields">
        <div className="login-field">
          <label>Email address</label>
          <div className="input-wrapper">
            <span className="input-icon">✉</span>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="login-input"
            />
          </div>
        </div>

        <div className="login-field">
          <div className="login-field-header">
            <label>Password</label>
            <a href="#" className="forgot-link">Forgot password?</a>
          </div>
          <div className="input-wrapper">
            <span className="input-icon">🔒</span>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="login-input"
            />
          </div>
        </div>
      </div>

      <button onClick={handleLogin} className="login-button">
        Sign in →
      </button>

      <p className="login-footer">
        Don't have an account?{" "}
        <a onClick={() => navigate("/register")}>Sign up</a>
      </p>
    </div>
  </div>
);
};

export default Login;