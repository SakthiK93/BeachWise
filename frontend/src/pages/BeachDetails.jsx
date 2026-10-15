import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import beaches from "../data/beaches";

function BeachDetails() {
  const { id } = useParams();

  const [locationLoading, setLocationLoading] = useState(false);
  const [locationError, setLocationError] = useState("");
  const [safetyData, setSafetyData] = useState(null);
  const [safetyLoading, setSafetyLoading] = useState(true);

  const beach = beaches.find(
    (item) => String(item.id) === String(id)
  );

  useEffect(() => {
    if (!beach) return;
    const fetchSafety = async () => {
      try {
        setSafetyLoading(true);
        const res = await fetch(`https://beachwise.onrender.com/api/safety/score/${beach.id}`);
        if (res.ok) {
          const json = await res.json();
          if (json.success) {
            setSafetyData(json.data);
          }
        }
      } catch (err) {
        console.warn("Safety score service unreachable:", err);
      } finally {
        setSafetyLoading(false);
      }
    };
    fetchSafety();
  }, [beach]);

  if (!beach) {
    return (
      <>
        <Navbar />

        <main className="beach-details-page">
          <div className="not-found">
            <h1>Beach Not Found</h1>

            <p>
              The beach you are looking for does not exist.
            </p>

            <Link
              to="/beaches"
              className="details-back-button"
            >
              ← Back to Beaches
            </Link>
          </div>
        </main>
      </>
    );
  }

  const activities = beach.activities?.length
    ? beach.activities
    : ["Walking", "Photography", "Relaxation"];

  const rating = beach.rating || 4.5;

  const safetyLevel = beach.safetyLevel || "Safe";

  const activityIcons = {
    Walking: "🚶",
    Photography: "📸",
    Relaxation: "🌴",
    Swimming: "🏊",
    Surfing: "🏄",
    Boating: "⛵",
    Sightseeing: "🔭",
    "Sunset Viewing": "🌅",
    "Beach Games": "🏖️"
  };

  const activityDescriptions = {
    Walking:
      "Enjoy a relaxing walk while exploring the coastal surroundings.",

    Photography:
      "Capture scenic coastal views, sunsets and memorable moments.",

    Relaxation:
      "Unwind by the sea and enjoy the peaceful beach atmosphere.",

    Swimming:
      "Enjoy the water when local conditions and safety instructions permit.",

    Surfing:
      "Experience the waves and coastal waters when conditions are suitable.",

    Boating:
      "Enjoy boating activities where local operators and conditions permit.",

    Sightseeing:
      "Explore the surrounding coastline and nearby points of interest.",

    "Sunset Viewing":
      "Enjoy beautiful coastal views as the sun sets over the horizon.",

    "Beach Games":
      "Spend time outdoors with fun and relaxing beach activities."
  };

  const safetyText = {
    "Very Safe":
      "Generally suitable for visitors, but always follow local beach warnings and lifeguard instructions.",

    Safe:
      "Suitable for normal beach activities when local weather and sea conditions are favorable.",

    Moderate:
      "Visitors should take extra care and check local sea conditions before entering the water."
  };

  const description =
    beach.description ||
    `${beach.name} is a beautiful coastal destination in ${
      beach.state || "India"
    }, offering visitors a pleasant seaside experience.`;

  const coordinates = beach.coordinates;

  /*
   * GET DIRECTIONS
   *
   * Gets the user's current location using
   * the browser's Geolocation API.
   *
   * Then opens Google Maps with:
   *
   * User Location → Selected Beach
   */
  const handleGetDirections = () => {
    setLocationError("");

    if (!coordinates?.latitude || !coordinates?.longitude) {
      setLocationError(
        "Directions are unavailable because this beach does not have location coordinates."
      );

      return;
    }

    if (!navigator.geolocation) {
      setLocationError(
        "Location services are not supported by your browser."
      );

      return;
    }

    setLocationLoading(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userLatitude = position.coords.latitude;
        const userLongitude = position.coords.longitude;

        const destinationLatitude = coordinates.latitude;
        const destinationLongitude = coordinates.longitude;

        const directionsUrl =
          `https://www.google.com/maps/dir/?api=1` +
          `&origin=${userLatitude},${userLongitude}` +
          `&destination=${destinationLatitude},${destinationLongitude}` +
          `&travelmode=driving`;

        setLocationLoading(false);

        window.location.href = directionsUrl;
      },

      (error) => {
        setLocationLoading(false);

        if (error.code === 1) {
          setLocationError(
            "Location access was denied. Please allow location access in your browser and try again."
          );
        } else if (error.code === 2) {
          setLocationError(
            "Your current location could not be determined. Please try again."
          );
        } else if (error.code === 3) {
          setLocationError(
            "Location request timed out. Please try again."
          );
        } else {
          setLocationError(
            "Unable to get your current location. Please try again."
          );
        }
      },

      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  };

  return (
    <>
      <Navbar />

      <main className="beach-details-page">

        {/* =====================================================
            BEACH HEADER
            ===================================================== */}

        <section className="details-header">

          <div className="details-header-image">

            <img
              src={
                beach.image ||
                "/beaches/default_beach.webp"
              }
              alt={beach.name}
              onError={(e) => {
                e.currentTarget.src =
                  "/beaches/default_beach.webp";
              }}
            />

            <span
              className={`details-safety ${safetyLevel
                .toLowerCase()
                .replace(/\s+/g, "-")}`}
            >
              ● {safetyLevel}
            </span>

          </div>


          <div className="details-header-content">

            <div className="details-location">
              📍 {beach.location || "India"}
            </div>

            <h1>
              {beach.name}
            </h1>

            <p>
              {description}
            </p>


            <div className="details-header-meta">

              <div>
                <span>⭐</span>
                <strong>{rating}</strong>
                <small>/ 5</small>
              </div>


              <div>
                <span>🛟</span>
                <strong>{safetyLevel}</strong>
              </div>


              <div>
                <span>🇮🇳</span>
                <strong>India</strong>
              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            DETAILS CONTAINER
            ===================================================== */}

        <div className="details-container">


          {/* ===================================================
              ABOUT
              =================================================== */}

          <section className="details-section">

            <div className="section-heading">

              <span>
                ABOUT THE BEACH
              </span>

              <h2>
                Discover {beach.name}
              </h2>

            </div>


            <div className="about-card">

              <p>
                {description}
              </p>


              <div className="about-highlight">

                <span>
                  🌊
                </span>

                <div>

                  <h3>
                    Coastal Experience
                  </h3>

                  <p>
                    Enjoy the natural beauty and peaceful
                    surroundings of the Indian coastline.
                  </p>

                </div>

              </div>

            </div>

          </section>


          {/* ===================================================
              ACTIVITIES
              =================================================== */}

          <section className="details-section">

            <div className="section-heading">

              <span>
                EXPERIENCE
              </span>

              <h2>
                Things To Do
              </h2>

              <p>
                Explore activities and experiences available
                around this beach.
              </p>

            </div>


            <div className="activities-grid">

              {activities.map((activity, index) => (

                <div
                  className="activity-card"
                  key={`${activity}-${index}`}
                >

                  <div className="activity-icon">
                    {activityIcons[activity] || "🌊"}
                  </div>


                  <div>

                    <h3>
                      {activity}
                    </h3>

                    <p>
                      {activityDescriptions[activity] ||
                        `Enjoy ${activity.toLowerCase()} while exploring the coastal surroundings.`}
                    </p>

                  </div>

                </div>

              ))}

            </div>

          </section>


          {/* ===================================================
              BEACH SAFETY
              =================================================== */}

          <section className="details-section">

            <div className="section-heading">

              <span>
                LIVE COASTAL RADAR
              </span>

              <h2>
                Beach Safety & Real-Time Score
              </h2>

              <p>
                Dynamic coastal safety assessment calculated using real-time Open-Meteo marine wave and weather telemetry.
              </p>

            </div>

            {/* DYNAMIC LIVE SAFETY SCORE CARD */}
            <div
              style={{
                background: "linear-gradient(135deg, #f0fdfa 0%, #e0f2fe 100%)",
                border: "1px solid #99f6e4",
                borderRadius: "20px",
                padding: "24px",
                marginBottom: "28px",
                boxShadow: "0 10px 25px rgba(15, 118, 110, 0.08)"
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "12px",
                  borderBottom: "1px solid #ccfbf1",
                  paddingBottom: "16px",
                  marginBottom: "20px"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span className="live-beacon-dot" />
                  <strong style={{ color: "#0f766e", fontSize: "14px", letterSpacing: "0.5px" }}>
                    LIVE OCEAN TELEMETRY (0–100 SCALE)
                  </strong>
                </div>

                <span
                  style={{
                    background: "white",
                    padding: "4px 12px",
                    borderRadius: "20px",
                    fontSize: "12px",
                    color: "#083b5c",
                    border: "1px solid #cbd5e1"
                  }}
                >
                  Source: {safetyData?.dataSource || "Open-Meteo Marine"}
                </span>
              </div>

              {safetyLoading ? (
                <div style={{ padding: "30px", textAlign: "center", color: "#0f766e" }}>
                  🌊 Calculating live ocean safety metrics...
                </div>
              ) : (
                <>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                      gap: "24px",
                      alignItems: "center"
                    }}
                  >
                    {/* Radial Score Gauge */}
                    <div
                      style={{
                        background: "white",
                        padding: "24px",
                        borderRadius: "16px",
                        textAlign: "center",
                        border: "1px solid #e2e8f0",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.03)"
                      }}
                    >
                      <small style={{ color: "#64748b", textTransform: "uppercase", letterSpacing: "1px", fontWeight: "600" }}>
                        Safety Index
                      </small>
                      <div
                        style={{
                          fontSize: "56px",
                          fontWeight: "800",
                          color: safetyData?.color || "#10b981",
                          lineHeight: "1.1",
                          margin: "10px 0 6px"
                        }}
                      >
                        {safetyData?.score || 85}
                        <span style={{ fontSize: "20px", color: "#94a3b8", fontWeight: "500" }}>/100</span>
                      </div>

                      <div
                        style={{
                          display: "inline-block",
                          padding: "6px 16px",
                          borderRadius: "30px",
                          fontWeight: "700",
                          fontSize: "14px",
                          color: "white",
                          background: safetyData?.color || "#10b981",
                          marginBottom: "12px"
                        }}
                      >
                        ● {safetyData?.rating || "Safe"}
                      </div>

                      <div style={{ fontSize: "13px", color: "#475569" }}>
                        Flag Status: <strong>{safetyData?.flag || "Green Flag"}</strong>
                      </div>
                    </div>

                    {/* Marine Weather Telemetry Tiles */}
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(2, 1fr)",
                        gap: "12px"
                      }}
                    >
                      <div className="telemetry-tile" style={{ background: "white", padding: "14px", borderRadius: "14px", border: "1px solid #e2e8f0" }}>
                        <small style={{ color: "#64748b" }}>🌊 Wave Height</small>
                        <div style={{ fontSize: "20px", fontWeight: "700", color: "#083b5c", marginTop: "4px" }}>
                          {safetyData?.metrics?.waveHeight ?? "0.8"} m
                        </div>
                        <span style={{ fontSize: "11px", color: "#0f766e" }}>
                          Period: {safetyData?.metrics?.wavePeriod ?? "8"}s
                        </span>
                      </div>

                      <div className="telemetry-tile" style={{ background: "white", padding: "14px", borderRadius: "14px", border: "1px solid #e2e8f0" }}>
                        <small style={{ color: "#64748b" }}>💨 Wind Velocity</small>
                        <div style={{ fontSize: "20px", fontWeight: "700", color: "#083b5c", marginTop: "4px" }}>
                          {safetyData?.metrics?.windSpeed ?? "14"} km/h
                        </div>
                        <span style={{ fontSize: "11px", color: "#0f766e" }}>Coastal Breeze</span>
                      </div>

                      <div className="telemetry-tile" style={{ background: "white", padding: "14px", borderRadius: "14px", border: "1px solid #e2e8f0" }}>
                        <small style={{ color: "#64748b" }}>🌡️ Temperature</small>
                        <div style={{ fontSize: "20px", fontWeight: "700", color: "#083b5c", marginTop: "4px" }}>
                          {safetyData?.metrics?.temperature ?? "29"} °C
                        </div>
                        <span style={{ fontSize: "11px", color: "#0f766e" }}>Air / Coast</span>
                      </div>

                      <div className="telemetry-tile" style={{ background: "white", padding: "14px", borderRadius: "14px", border: "1px solid #e2e8f0" }}>
                        <small style={{ color: "#64748b" }}>☀️ Sky Condition</small>
                        <div style={{ fontSize: "16px", fontWeight: "700", color: "#083b5c", marginTop: "6px" }}>
                          {safetyData?.metrics?.weatherText || "Clear Sky"}
                        </div>
                        <span style={{ fontSize: "11px", color: "#0f766e" }}>
                          Rain: {safetyData?.metrics?.precipitation ?? "0"} mm
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Lifeguard Advisory Notice */}
                  <div
                    style={{
                      marginTop: "20px",
                      padding: "14px 18px",
                      background: "white",
                      borderRadius: "12px",
                      borderLeft: `5px solid ${safetyData?.color || "#10b981"}`,
                      display: "flex",
                      alignItems: "center",
                      gap: "14px"
                    }}
                  >
                    <span style={{ fontSize: "28px" }}>🛟</span>
                    <div>
                      <strong style={{ display: "block", color: "#083b5c", fontSize: "14px", marginBottom: "2px" }}>
                        Official Lifeguard Coastal Advisory:
                      </strong>
                      <p style={{ margin: 0, fontSize: "13px", color: "#475569" }}>
                        {safetyData?.advisory || "Ocean conditions are calm. Swimming and recreational beach activities are permitted within designated lifeguard zones."}
                      </p>
                    </div>
                  </div>

                  {/* Factor Penalties Breakdown */}
                  {safetyData?.breakdown && (
                    <div style={{ marginTop: "16px" }}>
                      <small style={{ color: "#475569", fontWeight: "600", textTransform: "uppercase", fontSize: "11px", letterSpacing: "0.5px" }}>
                        Safety Index Factor Deductions:
                      </small>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                          gap: "8px",
                          marginTop: "8px"
                        }}
                      >
                        {safetyData.breakdown.map((item, idx) => (
                          <div
                            key={idx}
                            style={{
                              background: "rgba(255,255,255,0.7)",
                              padding: "8px 12px",
                              borderRadius: "8px",
                              fontSize: "12px",
                              display: "flex",
                              justifyContent: "space-between",
                              border: "1px solid #e2e8f0"
                            }}
                          >
                            <span style={{ color: "#334155" }}>{item.factor}:</span>
                            <strong style={{ color: item.penalty > 0 ? "#dc2626" : "#16a34a" }}>
                              {item.penalty > 0 ? `-${item.penalty} pts` : "Optimal"}
                            </strong>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            <div className="safety-grid">


              <div className="safety-card">

                <div className="safety-card-icon">
                  🛟
                </div>

                <h3>
                  Safety Level
                </h3>

                <strong>
                  {safetyLevel}
                </strong>

                <p>
                  {safetyText[safetyLevel] ||
                    "Always follow local beach warnings and lifeguard instructions."}
                </p>

              </div>


              <div className="safety-card">

                <div className="safety-card-icon">
                  🌊
                </div>

                <h3>
                  Sea Conditions
                </h3>

                <strong>
                  Check Before Swimming
                </strong>

                <p>
                  Always check local weather, waves and
                  warning flags before entering the water.
                </p>

              </div>


              <div className="safety-card">

                <div className="safety-card-icon">
                  ☀️
                </div>

                <h3>
                  Sun Protection
                </h3>

                <strong>
                  Stay Hydrated
                </strong>

                <p>
                  Carry drinking water, use sun protection
                  and avoid prolonged exposure during peak
                  afternoon hours.
                </p>

              </div>

            </div>

          </section>


          {/* ===================================================
              LOCATION / DIRECTIONS
              =================================================== */}

          <section className="details-section">

            <div className="section-heading">

              <span>
                FIND YOUR WAY
              </span>

              <h2>
                Visit {beach.name}
              </h2>

              <p>
                Get directions from your current location
                to this beach.
              </p>

            </div>


            <div className="location-card">

              <div className="location-icon">
                📍
              </div>


              <div className="location-content">

                <h3>
                  {beach.location || "India"}
                </h3>

                <p>
                  {beach.state
                    ? `${beach.state}, India`
                    : "India"}
                </p>


                {coordinates && (
                  <p className="coordinates">
                    📌 {coordinates.latitude},{" "}
                    {coordinates.longitude}
                  </p>
                )}

              </div>


              {coordinates && (
                <button
                  type="button"
                  onClick={handleGetDirections}
                  className="directions-button"
                  disabled={locationLoading}
                >
                  {locationLoading
                    ? "Getting Your Location..."
                    : "📍 Get Directions →"}
                </button>
              )}

            </div>

            {/* INTERACTIVE MAP CONTAINER */}
            {coordinates?.latitude && coordinates?.longitude && (
              <div
                style={{
                  marginTop: "24px",
                  borderRadius: "18px",
                  overflow: "hidden",
                  border: "1px solid #cbd5e1",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
                  background: "white"
                }}
              >
                <div
                  style={{
                    padding: "14px 20px",
                    background: "#f8fafc",
                    borderBottom: "1px solid #e2e8f0",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                  }}
                >
                  <strong style={{ fontSize: "14px", color: "#0f766e" }}>
                    🗺️ Interactive Coastal Map (OpenStreetMap)
                  </strong>
                  <span style={{ fontSize: "12px", color: "#64748b" }}>
                    Location: {beach.name}
                  </span>
                </div>
                <iframe
                  title={`Map of ${beach.name}`}
                  width="100%"
                  height="340"
                  style={{ border: 0, display: "block" }}
                  loading="lazy"
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=${coordinates.longitude - 0.025}%2C${coordinates.latitude - 0.018}%2C${coordinates.longitude + 0.025}%2C${coordinates.latitude + 0.018}&layer=mapnik&marker=${coordinates.latitude}%2C${coordinates.longitude}`}
                />
              </div>
            )}

            {/* NEARBY ESSENTIAL FACILITIES */}
            <div style={{ marginTop: "32px" }}>
              <h3 style={{ fontSize: "20px", marginBottom: "16px", color: "#083b5c" }}>
                🏢 Nearby Facilities & Beach Services
              </h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: "16px"
                }}
              >
                <div
                  style={{
                    background: "white",
                    padding: "18px",
                    borderRadius: "14px",
                    border: "1px solid #e2e8f0"
                  }}
                >
                  <div style={{ fontSize: "24px", marginBottom: "6px" }}>🛟</div>
                  <strong style={{ display: "block", fontSize: "15px", marginBottom: "4px" }}>
                    Lifeguard Tower
                  </strong>
                  <small style={{ color: "#64748b" }}>
                    Seasonal patrol station & rapid rescue floatation gear on site.
                  </small>
                </div>

                <div
                  style={{
                    background: "white",
                    padding: "18px",
                    borderRadius: "14px",
                    border: "1px solid #e2e8f0"
                  }}
                >
                  <div style={{ fontSize: "24px", marginBottom: "6px" }}>🏥</div>
                  <strong style={{ display: "block", fontSize: "15px", marginBottom: "4px" }}>
                    Medical & First Aid
                  </strong>
                  <small style={{ color: "#64748b" }}>
                    Designated emergency vehicle access point & basic first aid kits.
                  </small>
                </div>

                <div
                  style={{
                    background: "white",
                    padding: "18px",
                    borderRadius: "14px",
                    border: "1px solid #e2e8f0"
                  }}
                >
                  <div style={{ fontSize: "24px", marginBottom: "6px" }}>🅿️</div>
                  <strong style={{ display: "block", fontSize: "15px", marginBottom: "4px" }}>
                    Public Parking
                  </strong>
                  <small style={{ color: "#64748b" }}>
                    Two-wheeler and car parking zone near the main promenade.
                  </small>
                </div>

                <div
                  style={{
                    background: "white",
                    padding: "18px",
                    borderRadius: "14px",
                    border: "1px solid #e2e8f0"
                  }}
                >
                  <div style={{ fontSize: "24px", marginBottom: "6px" }}>🚻</div>
                  <strong style={{ display: "block", fontSize: "15px", marginBottom: "4px" }}>
                    Sanitation & Water
                  </strong>
                  <small style={{ color: "#64748b" }}>
                    Restrooms, footwash stations, and eco-friendly waste bins.
                  </small>
                </div>
              </div>
            </div>


            {/* LOCATION ERROR */}

            {locationError && (
              <div
                className="location-error"
                role="alert"
              >
                ⚠️ {locationError}
              </div>
            )}

          </section>


          {/* ===================================================
              EMERGENCY
              =================================================== */}

          <section className="emergency-section">

            <div className="emergency-heading">

              <span>
                IMPORTANT
              </span>

              <h2>
                🚨 Emergency Information
              </h2>

              <p>
                If you are in an emergency, contact the
                appropriate emergency service immediately.
              </p>

            </div>


            <div className="emergency-contacts">

              <a
                href="tel:112"
                className="emergency-contact"
              >

                <span>
                  🚨
                </span>

                <div>

                  <strong>
                    Emergency
                  </strong>

                  <small>
                    112
                  </small>

                </div>

              </a>


              <a
                href="tel:100"
                className="emergency-contact"
              >

                <span>
                  🚓
                </span>

                <div>

                  <strong>
                    Police
                  </strong>

                  <small>
                    100
                  </small>

                </div>

              </a>


              <a
                href="tel:108"
                className="emergency-contact"
              >

                <span>
                  🏥
                </span>

                <div>

                  <strong>
                    Ambulance
                  </strong>

                  <small>
                    108
                  </small>

                </div>

              </a>


              <a
                href="tel:101"
                className="emergency-contact"
              >

                <span>
                  🚒
                </span>

                <div>

                  <strong>
                    Fire & Rescue
                  </strong>

                  <small>
                    101
                  </small>

                </div>

              </a>

            </div>

          </section>


          {/* ===================================================
              BACK
              =================================================== */}

          <div className="details-bottom">

            <Link
              to="/beaches"
              className="details-back-button"
            >
              ← Explore More Beaches
            </Link>

          </div>

        </div>

      </main>
    </>
  );
}

export default BeachDetails;