import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/events.css";
import Navbar from "../components/Navbar";

function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBeach, setSelectedBeach] = useState("All Beaches");
  const [selectedCategory, setSelectedCategory] =
    useState("All Categories");

  useEffect(() => {
    fetch("https://beachwise.onrender.com/api/events")
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          setEvents(data.data);
        }
      })
      .catch((error) => {
        console.error("Error loading events:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const beaches = [
    "All Beaches",
    ...new Set(events.map((event) => event.beach))
  ];

  const categories = [
    "All Categories",
    ...new Set(events.map((event) => event.category))
  ];

  const filteredEvents = events.filter((event) => {
    const beachMatch =
      selectedBeach === "All Beaches" ||
      event.beach === selectedBeach;

    const categoryMatch =
      selectedCategory === "All Categories" ||
      event.category === selectedCategory;

    return beachMatch && categoryMatch;
  });

  return (
    <>
      <Navbar />

      <main className="feature-page">

        <section className="feature-hero">
          <div className="feature-hero-content">
            <span className="feature-eyebrow">
              🎉 DISCOVER & PARTICIPATE
            </span>

            <h1>
              What's Happening <span className="hero-highlight">at the Beach?</span>
            </h1>

            <p>
              Discover marathons, beach cleanups, sports tournaments,
              entertainment and community events happening across India's beaches.
            </p>
          </div>
        </section>

        <div className="feature-container">
          <div className="feature-filter-card">
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center" }}>
              <div style={{ flex: 1, minWidth: "220px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#083b5c", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.8px" }}>
                  📍 Select Beach
                </label>
                <select
                  className="feature-select"
                  value={selectedBeach}
                  onChange={(e) => setSelectedBeach(e.target.value)}
                >
                  {beaches.map((beach) => (
                    <option key={beach} value={beach}>
                      {beach}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ flex: 1, minWidth: "220px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#083b5c", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.8px" }}>
                  🏷️ Event Category
                </label>
                <select
                  className="feature-select"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <section className="events-section" style={{ padding: "0 0 40px" }}>
            <div className="feature-section-header">
              <span className="feature-section-eyebrow">
                UPCOMING EVENTS
              </span>

              <h2 className="feature-section-title">
                Find Your Next Beach Experience
              </h2>

              <p className="feature-section-desc">
                Explore upcoming events and activities happening near your favourite beaches.
              </p>
            </div>


        {loading ? (
          <div className="events-message">
            Loading events...
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="events-empty">
            <div className="empty-icon">🌊</div>

            <h3>
              No events found
            </h3>

            <p>
              There are no events matching your selection
              right now. Check back soon!
            </p>
          </div>
        ) : (

          <div className="events-grid">

            {filteredEvents.map((event) => (

              <article
                className="event-card"
                key={event._id}
              >

                <div className="event-image">

                  {event.image ? (
                    <img
                      src={event.image}
                      alt={event.title}
                    />
                  ) : (
                    <div className="event-placeholder">
                      🌊
                    </div>
                  )}

                  <span className="event-category">
                    {event.category}
                  </span>

                </div>


                <div className="event-content">

                  <span className="event-status">
                    {event.status}
                  </span>

                  <h3>
                    {event.title}
                  </h3>

                  <p className="event-description">
                    {event.description}
                  </p>


                  <div className="event-details">

                    <div>
                      <span>📍</span>
                      <p>{event.beach}</p>
                    </div>

                    <div>
                      <span>📅</span>
                      <p>{event.date}</p>
                    </div>

                    <div>
                      <span>⏰</span>
                      <p>{event.time}</p>
                    </div>

                  </div>


                  <Link
                    to={`/events/${event._id}`}
                    className="event-button"
                  >
                    View Event
                    <span>→</span>
                  </Link>

                </div>

              </article>

            ))}

          </div>

        )}

          </section>
        </div>

      </main>
    </>
  );
}

export default Events;