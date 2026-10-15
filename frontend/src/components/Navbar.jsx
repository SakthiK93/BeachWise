import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const {
    user,
    isAuthenticated,
    logout
  } = useAuth();

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate("/login");
  };

  const closeMenu = () => {
    setMobileMenuOpen(false);
  };

  const userName = user?.name ? user.name.split(" ")[0] : "User";
  const userInitial = userName.charAt(0).toUpperCase();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* LEFT SECTION: Logo + All Page Navigation Options Placed Directly on Left */}
        <div className="navbar-left">
          <Link to="/" className="logo" onClick={closeMenu}>
            <span className="logo-icon">🏖️</span>
            <span className="logo-text">BeachWise</span>
          </Link>

          <div className={`nav-links ${mobileMenuOpen ? "mobile-open" : ""}`}>
            <Link
              to="/"
              className={location.pathname === "/" ? "active" : ""}
              onClick={closeMenu}
            >
              Home
            </Link>

            <Link
              to="/beaches"
              className={location.pathname === "/beaches" ? "active" : ""}
              onClick={closeMenu}
            >
              Explore
            </Link>

            <Link
              to="/trip-planner"
              className={`nav-ai-pill ${location.pathname === "/trip-planner" ? "active" : ""}`}
              onClick={closeMenu}
            >
              <span>✨ AI Planner</span>
            </Link>

            <Link
              to="/safety"
              className={location.pathname === "/safety" ? "active" : ""}
              onClick={closeMenu}
            >
              Safety
            </Link>

            <Link
              to="/events"
              className={location.pathname === "/events" ? "active" : ""}
              onClick={closeMenu}
            >
              Events
            </Link>

            <Link
              to="/lost-found"
              className={location.pathname === "/lost-found" ? "active" : ""}
              onClick={closeMenu}
            >
              Lost & Found
            </Link>

            <Link
              to="/complaints"
              className={location.pathname === "/complaints" ? "active" : ""}
              onClick={closeMenu}
            >
              Report Issue
            </Link>

            <Link
              to="/about"
              className={location.pathname === "/about" ? "active" : ""}
              onClick={closeMenu}
            >
              About
            </Link>

            {isAuthenticated && user?.role === "admin" && (
              <Link
                to="/admin"
                className={`admin-nav-pill ${location.pathname === "/admin" ? "active" : ""}`}
                onClick={closeMenu}
              >
                🛠️ Admin
              </Link>
            )}

            {/* Mobile-only auth links in drawer */}
            <div className="mobile-only-auth">
              {isAuthenticated ? (
                <div className="mobile-user-box">
                  <Link
                    to="/dashboard"
                    className="mobile-user-name"
                    onClick={closeMenu}
                  >
                    <span className="user-avatar-circle">{userInitial}</span>
                    <span>Hi, {userName}</span>
                    {user?.role === "admin" && <span className="admin-chip">Admin</span>}
                  </Link>
                  <button className="logout-button mobile-logout" onClick={handleLogout}>
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="login-button mobile-login-btn"
                  onClick={closeMenu}
                >
                  Sign In →
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT SECTION: Desktop User Profile & Actions */}
        <div className="desktop-navbar-user">
          {isAuthenticated ? (
            <div className="navbar-user">
              <Link
                to="/dashboard"
                className="user-profile-badge"
                title="Go to Dashboard"
              >
                <span className="user-avatar-circle">{userInitial}</span>
                <span className="user-name-text">Hi, {userName}</span>
                {user?.role === "admin" && (
                  <span className="admin-chip">Admin</span>
                )}
              </Link>

              <button
                className="logout-button"
                onClick={handleLogout}
                title="Sign out of account"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="login-button"
            >
              Sign In →
            </Link>
          )}
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          className="hamburger-btn"
          aria-label="Toggle navigation menu"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? "✕" : "☰"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;