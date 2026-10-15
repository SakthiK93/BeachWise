import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function About() {
  return (
    <>
      <Navbar />

      <main className="feature-page">
        {/* HERO */}
        <section className="feature-hero">
          <div className="feature-hero-content">
            <span className="feature-eyebrow">
              🏖️ ABOUT THE PLATFORM
            </span>

            <h1>
              Empowering Smarter, <span className="hero-highlight">Safer Beach Tourism</span>
            </h1>

            <p>
              BeachWise is a centralized Full Stack web portal developed to solve the fragmented coastal
              tourism ecosystem by uniting beach discovery, real-time safety advisories, community lost & found,
              and emergency access into one seamless experience.
            </p>

            <div className="feature-hero-actions">
              <Link to="/beaches" className="feature-hero-btn-primary">
                Explore Beaches →
              </Link>
              <Link to="/safety" className="feature-hero-btn-secondary">
                🛟 View Safety Guidelines
              </Link>
            </div>
          </div>
        </section>

        <div className="feature-container" style={{ paddingTop: "48px" }}>
        {/* CORE OBJECTIVES SECTION */}
        <section style={{ padding: "0 0 60px", maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 50px" }}>
            <span style={{ color: "#087f8c", fontSize: "13px", fontWeight: 800, letterSpacing: "2px" }}>
              OUR OBJECTIVES
            </span>
            <h2 style={{ fontSize: "36px", margin: "12px 0", color: "#073b43" }}>
              Why BeachWise Was Built
            </h2>
            <p style={{ color: "#64748b", lineHeight: 1.6 }}>
              Traditional travel platforms treat beaches only as scenic attractions, ignoring vital safety
              flags, changing ocean currents, and on-ground tourist assistance.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "24px"
            }}
          >
            <div
              style={{
                background: "white",
                padding: "32px",
                borderRadius: "18px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 8px 24px rgba(15, 50, 60, 0.05)"
              }}
            >
              <div style={{ fontSize: "34px", marginBottom: "16px" }}>🗺️</div>
              <h3 style={{ fontSize: "20px", color: "#073b43", marginBottom: "10px" }}>
                Centralized Discovery
              </h3>
              <p style={{ color: "#64748b", lineHeight: 1.6, fontSize: "14px" }}>
                Access verified information for over 1,000 Indian coastal destinations, including GPS
                coordinates, wave conditions, nearby amenities, and available water sports.
              </p>
            </div>

            <div
              style={{
                background: "white",
                padding: "32px",
                borderRadius: "18px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 8px 24px rgba(15, 50, 60, 0.05)"
              }}
            >
              <div style={{ fontSize: "34px", marginBottom: "16px" }}>🛟</div>
              <h3 style={{ fontSize: "20px", color: "#073b43", marginBottom: "10px" }}>
                Proactive Beach Safety
              </h3>
              <p style={{ color: "#64748b", lineHeight: 1.6, fontSize: "14px" }}>
                Color-coded safety flags, wave hazard warnings, official lifeguard station guidelines,
                and one-tap emergency call connectivity.
              </p>
            </div>

            <div
              style={{
                background: "white",
                padding: "32px",
                borderRadius: "18px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 8px 24px rgba(15, 50, 60, 0.05)"
              }}
            >
              <div style={{ fontSize: "34px", marginBottom: "16px" }}>📍</div>
              <h3 style={{ fontSize: "20px", color: "#073b43", marginBottom: "10px" }}>
                Lost & Found Network
              </h3>
              <p style={{ color: "#64748b", lineHeight: 1.6, fontSize: "14px" }}>
                A community-backed registry where visitors can report lost belongings or children with exact
                GPS pin coordinates, managed securely under authenticated ownership.
              </p>
            </div>

            <div
              style={{
                background: "white",
                padding: "32px",
                borderRadius: "18px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 8px 24px rgba(15, 50, 60, 0.05)"
              }}
            >
              <div style={{ fontSize: "34px", marginBottom: "16px" }}>📢</div>
              <h3 style={{ fontSize: "20px", color: "#073b43", marginBottom: "10px" }}>
                Community & Grievances
              </h3>
              <p style={{ color: "#64748b", lineHeight: 1.6, fontSize: "14px" }}>
                Report littering, broken facilities, or hazards with instant tracking IDs, and participate
                in coastal cleanup drives and marathons.
              </p>
            </div>
          </div>
        </section>
        </div>

        {/* FOOTER */}
        <footer
          style={{
            padding: "40px 6%",
            background: "#073b43",
            color: "white",
            textAlign: "center"
          }}
        >
          <h3 style={{ margin: "0 0 8px", fontSize: "22px" }}>🏖️ BeachWise</h3>
          <p style={{ margin: 0, color: "#94a3b8", fontSize: "14px" }}>
            Explore beaches. Stay safe. Travel smarter. © 2026 BeachWise Portal.
          </p>
        </footer>
      </main>
    </>
  );
}

export default About;