import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-overlay"></div>

      <div className="hero-content">

        <div className="hero-badge">
          🌊 EXPLORE • DISCOVER • STAY SAFE
        </div>

        <h1>
          Your Next
          <br />
          <span>Beach Adventure</span>
          <br />
          Starts Here.
        </h1>

        <p>
          Discover beautiful beaches, explore exciting activities,
          and make every coastal journey safer and more memorable.
        </p>

        <div className="hero-buttons">

          <Link to="/beaches" className="hero-primary-btn">
            Explore Beaches
            <span>→</span>
          </Link>

          <Link to="/safety" className="hero-secondary-btn">
            🛟 Check Safety
          </Link>

        </div>

        <div className="hero-stats">

          <div>
            <strong>1000+</strong>
            <span>Beaches</span>
          </div>

          <div>
            <strong>24/7</strong>
            <span>Safety Info</span>
          </div>

          <div>
            <strong>100%</strong>
            <span>Adventure</span>
          </div>

        </div>

      </div>

      <div className="hero-scroll">
        <span>SCROLL TO EXPLORE</span>
        <div className="scroll-line"></div>
      </div>

    </section>
  );
}

export default Hero;