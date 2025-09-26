import { Link } from "react-router-dom";
import "./Auth.css";

export default function SignupPage() {
  return (
    <div className="auth-container">
      <div className="card">
        <h1 className="title">
          Join <span className="highlight">Roommate Finder</span>
        </h1>
        <p className="subtitle">Create your account to start your journey!</p>

        {/* Tabs */}
        <div className="tab-buttons">
          <Link to="/login" className="tab-button">Sign In</Link>
          <button className="tab-button active">Sign Up</button>
        </div>

        {/* Sign Up Form */}
        <form className="login-form active-form">
          <div className="form-group">
            <label>Full Name</label>
            <div className="input-wrapper">
              <input type="text" placeholder="Your full name" />
            </div>
          </div>

          <div className="form-group">
            <label>College Email</label>
            <div className="input-wrapper">
              <input type="email" placeholder="your.email@university.edu" />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="input-wrapper">
              <input type="password" placeholder="••••••••" />
            </div>
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <div className="input-wrapper">
              <input type="password" placeholder="••••••••" />
            </div>
          </div>

          <button type="submit" className="sign-in-button">Sign Up</button>
        </form>
      </div>
    </div>
  );
}
