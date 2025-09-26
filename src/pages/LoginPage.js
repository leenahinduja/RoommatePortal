import { useContext, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./Auth.css";

export default function LoginPage() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (fullName.trim()) {
      login(fullName); // save name in context + localStorage
      navigate("/");   // redirect to home
    }
  };

  return (
    <div className="auth-container">
      <div className="card">
        <h1 className="title">
          Welcome to <br /> <span className="highlight">Roommate Finder</span>
        </h1>
        <p className="subtitle">
          Find your perfect student roommate with ease <br /> and confidence.
        </p>

        {/* Tabs */}
        <div className="tab-buttons">
          <button className="tab-button active">Sign In</button>
          <Link to="/signup" className="tab-button">Sign Up</Link>
        </div>

        {/* Login Form */}
        <form className="login-form active-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <div className="input-wrapper">
              <input
                type="text"
                placeholder="Your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>College Email</label>
            <div className="input-wrapper">
              <input
                type="email"
                placeholder="your.email@university.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="input-wrapper">
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="sign-in-button">Sign In</button>
        </form>
      </div>
    </div>
  );
}
