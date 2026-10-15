import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import BeachCard from "../components/BeachCard";

import marina from "../assets/marina.png";
import covelong from "../assets/covelong.png";
import mahabalipuram from "../assets/mahabalipuram.png";

function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      {/* Featured Beaches */}
      <section className="featured-section">
        <div className="section-heading">
          <span>EXPLORE THE COAST</span>

          <h2>Featured Beaches</h2>

          <p>
            Discover beautiful destinations and find your next beach adventure.
          </p>
        </div>

        <div className="beach-grid">

          <BeachCard
            id={36}
            name="Marina Beach"
            location="Chennai, Tamil Nadu"
            description="One of India's most iconic beaches, known for its long shoreline and beautiful early morning and evening atmosphere."
            image={marina}
          />

          <BeachCard
            id={38}
            name="Covelong Beach"
            location="Chennai, Tamil Nadu"
            description="A peaceful coastal destination known for surfing, water activities and a relaxing beach experience."
            image={covelong}
          />

          <BeachCard
            id={37}
            name="Mahabalipuram Beach"
            location="Mahabalipuram, Tamil Nadu"
            description="A scenic coastal destination combining beaches, heritage monuments and beautiful ocean views."
            image={mahabalipuram}
          />

        </div>
      </section>

      {/* Beach Safety Preview */}
      <section className="safety-preview">

        <div className="section-heading">
          <span>STAY INFORMED</span>

          <h2>Beach Safety Comes First</h2>

          <p>
            Check weather conditions, sea conditions and important safety
            information before you enter the water.
          </p>
        </div>

        <div className="safety-grid">

          <div className="safety-card">
            <div className="safety-icon">🌦️</div>

            <h3>Weather</h3>

            <p>
              Stay updated with current weather conditions.
            </p>
          </div>

          <div className="safety-card">
            <div className="safety-icon">🌊</div>

            <h3>Sea Conditions</h3>

            <p>
              Understand wave and sea conditions before swimming.
            </p>
          </div>

          <div className="safety-card">
            <div className="safety-icon">🚨</div>

            <h3>Emergency</h3>

            <p>
              Quickly find nearby emergency services and contacts.
            </p>
          </div>

        </div>
      </section>
    </>
  );
}

export default Home;