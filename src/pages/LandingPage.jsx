import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./LandingPage.css";

export default function LandingPage() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div>
      {/* Navbar */}
      <header className="navbar">
        <div className="logo">RoommateFinderPortal</div>
        <nav>
          <Link to="/">Home</Link>
          <Link to='/survey'>Compatibility Survey</Link>
          <Link to="/matches">Find a Roommate</Link>
          <Link to="/rooms">Explore Rooms</Link>
          <Link to="/marketplace">Marketplace</Link>
        </nav>

        <div className="auth">
          {user ? (
            <>
              <span className="welcome-text">Welcome, {user}</span>
              <button className="btn" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn">
                Log In
              </Link>
              <Link to="/signup" className="btn primary">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>Find Compatible Roommates with Ease.</h1>
          <p>
            Connect with students who share your lifestyle and preferences for
            an ideal living experience. Your perfect match is just a click away!
          </p>
          <div>
            <Link to={user ? "/find" : "/login"} className="btn primary">
              Get Started
            </Link>
            <button className="btn">Learn More</button>
          </div>
        </div>
        <img
          src="https://draperandkramer.com/wp-content/uploads/2021/06/insights-how-to-find-compatible-and-trustworthy-roommates-draperandkramer_20210609_header-image.png"
          alt="Roommates"
          className="hero-img"
        />
      </section>

      {/* Features */}
      <section className="features">
        <div className="feature">
          <img
            src="https://www.meadowscrossing.net/wp-content/uploads/2013/10/perfect-roommate.jpg"
            alt="compatibility"
          />
          <div>
            <h2>Intelligent Compatibility Matching</h2>
            <p>
              Our advanced algorithm analyzes your lifestyle, habits, and
              preferences to connect you with highly compatible roommates.
            </p>
          </div>
        </div>

        <div className="feature reverse">
          <div>
            <h2>Ensured Safety & Verification</h2>
            <p>
              Your safety is our priority. We implement robust verification and
              friend endorsements to build a trusted community.
            </p>
          </div>
          <img
            src="https://skillquotientgroup.com/wp-content/uploads/2023/07/business-corporate-protection-safety-security-concept-scaled.jpg"
            alt="safety"
          />
        </div>

        <div className="feature">
          <img
            src="https://aicompetence.org/wp-content/uploads/2024/10/image-226-6-1024x585.jpg"
            alt="ar"
          />
          <div>
            <h2>Immersive Living Experience with AR</h2>
            <p>
              Explore rooms virtually with our AR/3D showcase. Get a feel for
              your future home before you even step inside!
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <h2>What Our Students Say</h2>
        <div className="cards">
          <div className="card">
            <h4>Sarah J.</h4>
            <p>
              “Finding a roommate used to be a nightmare, but this portal made
              it so easy to connect with someone who actually gets me!”
            </p>
          </div>
          <div className="card">
            <h4>Michael D.</h4>
            <p>
              “The AR showcase is a game changer! I felt like I was already
              living there before visiting.”
            </p>
          </div>
          <div className="card">
            <h4>Emily R.</h4>
            <p>
              “I found my perfect study buddy and friend through this platform.
              The compatibility survey really works!”
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Ready to Find Your Perfect Match?</h2>
        <p>
          Join thousands of students finding their ideal living partners. Start
          your journey today!
        </p>
        <Link to={user ? "/find" : "/signup"} className="btn white">
          Start Your Journey
        </Link>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-left">
          <h3>RoommateFinderPortal</h3>
          <p>Find your perfect roommate with ease.</p>
          <p>© 2025 All rights reserved.</p>
        </div>
        <div className="footer-links">
          <div>
            <h4>Quick Links</h4>
            <p>Home</p>
            <p>Survey</p>
            <p>Marketplace</p>
          </div>
          <div>
            <h4>Company</h4>
            <p>About Us</p>
            <p>Careers</p>
          </div>
          <div>
            <h4>Support</h4>
            <p>Help Center</p>
            <p>Contact Us</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
