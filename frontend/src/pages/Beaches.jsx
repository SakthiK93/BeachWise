import { useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import beaches from "../data/beaches";

const DEFAULT_IMAGE = "/beaches/default_beach.webp";

function Beaches() {
  const [search, setSearch] = useState("");
  const [activity, setActivity] = useState("All");
  const [safety, setSafety] = useState("All");
  const [displayCount, setDisplayCount] = useState(24);

  const filteredBeaches = beaches.filter((beach) => {
    const searchText = search.toLowerCase().trim();

    const matchesSearch =
      beach.name?.toLowerCase().includes(searchText) ||
      beach.location?.toLowerCase().includes(searchText) ||
      beach.state?.toLowerCase().includes(searchText);

    const matchesActivity =
      activity === "All" ||
      beach.activities?.some(
        (item) => item.toLowerCase() === activity.toLowerCase()
      );

    const matchesSafety =
      safety === "All" ||
      beach.safetyLevel?.toLowerCase() === safety.toLowerCase();

    return matchesSearch && matchesActivity && matchesSafety;
  });

  return (
    <>
      <Navbar />

      <main className="feature-page">

        <section className="feature-hero">
          <div className="feature-hero-content">
            <span className="feature-eyebrow">
              🌊 DISCOVER THE COAST
            </span>

            <h1>
              Find Your <span className="hero-highlight">Perfect Beach</span>
            </h1>

            <p>
              Explore beautiful coastal destinations across India, discover exciting
              activities and check important safety information before you visit.
            </p>
          </div>
        </section>

        <div className="feature-container">
          <div className="feature-filter-card">
            <div className="explore-search-card" style={{ margin: 0, padding: 0, boxShadow: "none", border: "none", background: "transparent", width: "100%" }}>
              <div className="search-wrapper">
                <span className="search-icon">🔍</span>

                <input
                  type="text"
                  placeholder="Search beaches or locations..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <select
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
              >
                <option value="All">All Activities</option>
                <option value="Walking">Walking</option>
                <option value="Surfing">Surfing</option>
                <option value="Swimming">Swimming</option>
                <option value="Photography">Photography</option>
                <option value="Sightseeing">Sightseeing</option>
                <option value="Boating">Boating</option>
                <option value="Sunset Viewing">Sunset Viewing</option>
                <option value="Relaxation">Relaxation</option>
              </select>

              <select
                value={safety}
                onChange={(e) => setSafety(e.target.value)}
              >
                <option value="All">All Safety Levels</option>
                <option value="Very Safe">Very Safe</option>
                <option value="Safe">Safe</option>
                <option value="Moderate">Moderate</option>
                <option value="High Risk">High Risk</option>
              </select>
            </div>
          </div>

          <section className="beaches-results" style={{ padding: 0 }}>
            <div className="results-header">
              <div>
                <span className="eyebrow">
                  EXPLORE
                </span>

                <h2>
                  Coastal Destinations
                </h2>
              </div>

            <div className="results-count">
              {filteredBeaches.length} beaches found
            </div>
          </div>

          {filteredBeaches.length === 0 ? (

            <div className="no-results">
              <div>🏝️</div>

              <h3>
                No beaches found
              </h3>

              <p>
                Try changing your search or filters.
              </p>
            </div>

          ) : (
            <>
              <div className="beaches-grid">

              {filteredBeaches.slice(0, displayCount).map((beach) => (

                <article
                  className="beach-list-card"
                  key={beach.id}
                >

                  <div className="beach-image-wrapper">

                    <img
                      src={beach.image || DEFAULT_IMAGE}
                      alt={beach.name}
                      className="beach-card-image"
                      onError={(e) => {
                        if (e.currentTarget.src.endsWith("default_beach.webp")) {
                          return;
                        }

                        e.currentTarget.src = DEFAULT_IMAGE;
                      }}
                    />

                    <span className="safety-badge">
                      <span className="safety-dot">●</span>
                      {beach.safetyLevel || "Safe"}
                    </span>

                  </div>

                  <div className="beach-list-content">

                    <div className="beach-location">
                      📍 {beach.location || beach.state || "India"}
                    </div>

                    <h3>
                      {beach.name}
                    </h3>

                    <p className="beach-description">
                      {beach.description ||
                        `${beach.name} is a beautiful coastal destination in India.`}
                    </p>

                    <div className="beach-meta">

                      <span className="rating">
                        ⭐ {beach.rating || "4.5"}
                      </span>

                      <span className="primary-activity">
                        🌊 {beach.activities?.[0] || "Relaxation"}
                      </span>

                    </div>

                    <div className="beach-activities">

                      {beach.activities?.slice(1, 4).map(
                        (activityItem, index) => (

                          <span
                            className="activity-tag"
                            key={`${beach.id}-${activityItem}-${index}`}
                          >
                            {activityItem}
                          </span>

                        )
                      )}

                    </div>

                    <Link
                      to={`/beach/${beach.id}`}
                      className="view-button"
                    >
                      <span>Explore Beach</span>
                      <span className="button-arrow">→</span>
                    </Link>

                  </div>

                </article>

              ))}

            </div>

            {filteredBeaches.length > displayCount && (
              <div style={{ textAlign: "center", margin: "40px 0" }}>
                <button
                  type="button"
                  onClick={() => setDisplayCount((prev) => prev + 24)}
                  style={{
                    padding: "14px 34px",
                    borderRadius: "30px",
                    border: "none",
                    background: "#087f8c",
                    color: "white",
                    fontWeight: 700,
                    fontSize: "15px",
                    cursor: "pointer",
                    boxShadow: "0 6px 20px rgba(8, 127, 140, 0.25)"
                  }}
                >
                  Load More Beaches ({filteredBeaches.length - displayCount} remaining) ↓
                </button>
              </div>
            )}
          </>
        )}

          </section>
        </div>

      </main>
    </>
  );
}

export default Beaches;