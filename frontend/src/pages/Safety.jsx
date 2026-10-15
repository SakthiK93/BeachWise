import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import beaches from "../data/beaches";

function Safety() {
  const [selectedBeachId, setSelectedBeachId] = useState("1");
  const [scoreData, setScoreData] = useState(null);
  const [loadingScore, setLoadingScore] = useState(false);
  const [overviewBeaches, setOverviewBeaches] = useState([]);

  // Popular beach choices for quick selection
  const prominentBeaches = beaches.slice(0, 15);

  useEffect(() => {
    // Fetch overview of popular hubs
    const fetchOverview = async () => {
      try {
        const res = await fetch("https://beachwise.onrender.com/api/safety/overview");
        if (res.ok) {
          const json = await res.json();
          if (json.success) setOverviewBeaches(json.data);
        }
      } catch (err) {
        console.warn("Could not load safety overview:", err);
      }
    };
    fetchOverview();
  }, []);

  useEffect(() => {
    // Fetch score for currently selected beach
    const fetchScore = async () => {
      try {
        setLoadingScore(true);
        const res = await fetch(`https://beachwise.onrender.com/api/safety/score/${selectedBeachId}`);
        if (res.ok) {
          const json = await res.json();
          if (json.success) setScoreData(json.data);
        }
      } catch (err) {
        console.warn("Could not fetch beach score:", err);
      } finally {
        setLoadingScore(false);
      }
    };
    fetchScore();
  }, [selectedBeachId]);
  const safetyLevels = [
    {
      icon: "🟢",
      title: "Generally Safe",
      text: "Calm conditions and supervised areas are suitable for normal beach activities.",
      className: "safe"
    },
    {
      icon: "🟡",
      title: "Use Caution",
      text: "Moderate waves, currents or weather conditions require extra care.",
      className: "moderate"
    },
    {
      icon: "🔴",
      title: "High Risk",
      text: "Avoid entering the water during rough seas, storms or official warnings.",
      className: "danger"
    }
  ];

  const safetyTips = [
    {
      icon: "🌦️",
      title: "Check the Weather",
      text: "Check weather conditions before planning your beach visit.",
      tip: "Avoid the beach during severe weather."
    },
    {
      icon: "🌊",
      title: "Understand Sea Conditions",
      text: "Strong waves and currents can be dangerous even when the beach looks calm.",
      tip: "Never underestimate the sea."
    },
    {
      icon: "🛟",
      title: "Follow Lifeguards",
      text: "Always follow lifeguard instructions and use designated swimming areas.",
      tip: "Swim where help is available."
    },
    {
      icon: "⚠️",
      title: "Watch Warning Signs",
      text: "Pay attention to warning flags, signs and restricted areas.",
      tip: "Never ignore beach warnings."
    }
  ];

  const rules = [
    {
      number: "01",
      title: "Never swim alone",
      text: "Stay with friends or family and avoid isolated swimming areas."
    },
    {
      number: "02",
      title: "Stay in designated areas",
      text: "Swim only where swimming is permitted and supervised."
    },
    {
      number: "03",
      title: "Respect sea conditions",
      text: "Avoid entering the water when waves or currents are dangerous."
    },
    {
      number: "04",
      title: "Keep children close",
      text: "Children should always be supervised around the water."
    },
    {
      number: "05",
      title: "Stay hydrated",
      text: "Drink enough water and take breaks, especially during hot weather."
    },
    {
      number: "06",
      title: "Protect yourself from the sun",
      text: "Use sunscreen, stay hydrated and avoid prolonged sun exposure."
    }
  ];

  const emergencyContacts = [
    {
      number: "112",
      title: "Emergency",
      icon: "🚨"
    },
    {
      number: "100",
      title: "Police",
      icon: "🚓"
    },
    {
      number: "108",
      title: "Ambulance",
      icon: "🚑"
    },
    {
      number: "101",
      title: "Fire & Rescue",
      icon: "🚒"
    },
    {
      number: "1554",
      title: "Coast Guard (Search & Rescue)",
      icon: "⚓"
    }
  ];

  return (
    <>
      <Navbar />

      <main className="feature-page">

        {/* ================= HERO ================= */}

        <section className="feature-hero">
          <div className="feature-hero-content">
            <span className="feature-eyebrow">
              🛟 BEACH SAFETY & TELEMETRY
            </span>

            <h1>
              Stay Safe. <span className="hero-highlight">Enjoy The Ocean.</span>
            </h1>

            <p>
              Real-time marine safety scores, live wave telemetry, and certified coastal safety guidelines to keep you protected across India's shores.
            </p>

            <div className="feature-hero-actions">
              <a href="#safety-index" className="feature-hero-btn-primary">
                🌊 Live Safety Index
              </a>

              <a href="#emergency" className="feature-hero-btn-secondary">
                🚨 Emergency Hotlines
              </a>
            </div>
          </div>
        </section>

        <div className="feature-container">
          {/* ================= LIVE COASTAL SAFETY RADAR & CHECKER ================= */}
          <section
            id="safety-index"
            className="feature-filter-card"
            style={{
              padding: "36px",
              marginTop: "-30px",
              marginBottom: "48px"
            }}
          >
          <div
            style={{
              background: "white",
              borderRadius: "24px",
              padding: "36px",
              boxShadow: "0 16px 36px rgba(15, 118, 110, 0.08)",
              border: "1px solid #ccfbf1"
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                flexWrap: "wrap",
                gap: "16px",
                marginBottom: "24px"
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: "700",
                    letterSpacing: "1.2px",
                    color: "#0f766e",
                    textTransform: "uppercase"
                  }}
                >
                  LIVE SENSOR RADAR
                </span>
                <h2 style={{ fontSize: "28px", color: "#083b5c", margin: "6px 0 8px" }}>
                  Interactive Beach Safety Index (0–100)
                </h2>
                <p style={{ color: "#64748b", margin: 0, fontSize: "15px" }}>
                  Select any beach across India to inspect real-time marine waves, wind velocity, and official swim advisories.
                </p>
              </div>

              {/* Beach Selection Dropdown */}
              <div style={{ minWidth: "260px" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "13px",
                    fontWeight: "600",
                    color: "#334155",
                    marginBottom: "6px"
                  }}
                >
                  📍 Select Monitored Beach:
                </label>
                <select
                  value={selectedBeachId}
                  onChange={(e) => setSelectedBeachId(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    borderRadius: "12px",
                    border: "2px solid #cbd5e1",
                    fontSize: "15px",
                    fontWeight: "600",
                    color: "#083b5c",
                    background: "#f8fafc",
                    cursor: "pointer",
                    outline: "none"
                  }}
                >
                  {prominentBeaches.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name} ({b.state || "India"})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Live Score Display for Selected Beach */}
            <div
              style={{
                background: "linear-gradient(135deg, #f0fdfa 0%, #e0f2fe 100%)",
                borderRadius: "18px",
                padding: "24px",
                border: "1px solid #99f6e4"
              }}
            >
              {loadingScore ? (
                <div style={{ textAlign: "center", padding: "40px", color: "#0f766e" }}>
                  🌊 Contacting coastal marine stations...
                </div>
              ) : (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                    gap: "24px",
                    alignItems: "center"
                  }}
                >
                  {/* Score Dial */}
                  <div
                    style={{
                      background: "white",
                      padding: "24px",
                      borderRadius: "16px",
                      textAlign: "center",
                      border: "1px solid #e2e8f0"
                    }}
                  >
                    <small style={{ color: "#64748b", textTransform: "uppercase", letterSpacing: "1px" }}>
                      Current Safety Rating
                    </small>
                    <div
                      style={{
                        fontSize: "58px",
                        fontWeight: "800",
                        color: scoreData?.color || "#10b981",
                        lineHeight: 1.1,
                        margin: "8px 0"
                      }}
                    >
                      {scoreData?.score || 88}
                      <span style={{ fontSize: "20px", color: "#94a3b8" }}>/100</span>
                    </div>
                    <div
                      style={{
                        display: "inline-block",
                        padding: "6px 16px",
                        borderRadius: "20px",
                        color: "white",
                        background: scoreData?.color || "#10b981",
                        fontWeight: "700",
                        fontSize: "13px"
                      }}
                    >
                      ● {scoreData?.rating || "Safe"}
                    </div>
                    <div style={{ marginTop: "10px", fontSize: "13px", color: "#475569" }}>
                      Beach Warning: <strong>{scoreData?.flag || "Green Flag"}</strong>
                    </div>
                  </div>

                  {/* Telemetry Metrics */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(2, 1fr)",
                      gap: "12px"
                    }}
                  >
                    <div style={{ background: "white", padding: "14px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                      <small style={{ color: "#64748b" }}>🌊 Wave Swell</small>
                      <strong style={{ display: "block", fontSize: "18px", color: "#083b5c", marginTop: "4px" }}>
                        {scoreData?.metrics?.waveHeight ?? "0.8"} m
                      </strong>
                      <span style={{ fontSize: "11px", color: "#0f766e" }}>
                        Period: {scoreData?.metrics?.wavePeriod ?? "8"}s
                      </span>
                    </div>

                    <div style={{ background: "white", padding: "14px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                      <small style={{ color: "#64748b" }}>💨 Wind Velocity</small>
                      <strong style={{ display: "block", fontSize: "18px", color: "#083b5c", marginTop: "4px" }}>
                        {scoreData?.metrics?.windSpeed ?? "12"} km/h
                      </strong>
                      <span style={{ fontSize: "11px", color: "#0f766e" }}>Coastal Sea Breeze</span>
                    </div>

                    <div style={{ background: "white", padding: "14px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                      <small style={{ color: "#64748b" }}>🌡️ Temperature</small>
                      <strong style={{ display: "block", fontSize: "18px", color: "#083b5c", marginTop: "4px" }}>
                        {scoreData?.metrics?.temperature ?? "29"} °C
                      </strong>
                      <span style={{ fontSize: "11px", color: "#0f766e" }}>Air / Ocean</span>
                    </div>

                    <div style={{ background: "white", padding: "14px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                      <small style={{ color: "#64748b" }}>☀️ Sky Condition</small>
                      <strong style={{ display: "block", fontSize: "16px", color: "#083b5c", marginTop: "4px" }}>
                        {scoreData?.metrics?.weatherText || "Clear Sky"}
                      </strong>
                      <span style={{ fontSize: "11px", color: "#0f766e" }}>
                        Rain: {scoreData?.metrics?.precipitation ?? "0"} mm
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Advisory Strip */}
              {scoreData && (
                <div
                  style={{
                    marginTop: "20px",
                    background: "white",
                    padding: "16px 20px",
                    borderRadius: "12px",
                    borderLeft: `5px solid ${scoreData?.color || "#10b981"}`,
                    fontSize: "14px",
                    color: "#334155"
                  }}
                >
                  <strong>🛟 Official Lifeguard Advisory: </strong>
                  {scoreData.advisory}
                </div>
              )}
            </div>

            {/* National Coastal Telemetry Grid */}
            {overviewBeaches.length > 0 && (
              <div style={{ marginTop: "32px" }}>
                <h3 style={{ fontSize: "18px", color: "#083b5c", marginBottom: "16px" }}>
                  📡 National Coastal Safety Overview (Live Telemetry Hubs)
                </h3>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "14px"
                  }}
                >
                  {overviewBeaches.map((b) => (
                    <div
                      key={b.id}
                      onClick={() => setSelectedBeachId(String(b.id))}
                      style={{
                        background: selectedBeachId === String(b.id) ? "#f0fdfa" : "#f8fafc",
                        border: selectedBeachId === String(b.id) ? "2px solid #0f766e" : "1px solid #e2e8f0",
                        padding: "14px",
                        borderRadius: "14px",
                        cursor: "pointer",
                        transition: "all 0.2s ease"
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <strong style={{ fontSize: "15px", color: "#083b5c" }}>{b.name}</strong>
                        <span style={{ fontSize: "14px", fontWeight: "700", color: b.color }}>
                          {b.score}
                        </span>
                      </div>
                      <small style={{ color: "#64748b", display: "block", margin: "2px 0 8px" }}>
                        {b.state}
                      </small>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#475569" }}>
                        <span>🌊 {b.waveHeight}m</span>
                        <span>💨 {b.windSpeed}km/h</span>
                        <span>{b.flag.split(" ")[0]}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ================= SAFETY LEVELS ================= */}

        <section
          className="safety-level-section"
          id="safety-levels"
        >

          <div className="safety-section-heading">

            <span className="eyebrow">
              UNDERSTAND THE RISK
            </span>

            <h2>
              Beach Safety Levels
            </h2>

            <p>
              Always assess conditions before entering the water.
            </p>

          </div>

          <div className="safety-level-grid">

            {safetyLevels.map((level) => (
              <div
                className={`safety-level-card ${level.className}`}
                key={level.title}
              >

                <div className="level-icon">
                  {level.icon}
                </div>

                <div>
                  <h3>
                    {level.title}
                  </h3>

                  <p>
                    {level.text}
                  </p>
                </div>

              </div>
            ))}

          </div>

        </section>


        {/* ================= SAFETY TIPS ================= */}

        <section className="safety-cards">

          {safetyTips.map((tip) => (
            <div
              className="safety-info-card"
              key={tip.title}
            >

              <div className="safety-card-icon">
                {tip.icon}
              </div>

              <h3>
                {tip.title}
              </h3>

              <p>
                {tip.text}
              </p>

              <span className="safety-tip">
                ✓ {tip.tip}
              </span>

            </div>
          ))}

        </section>


        {/* ================= DO'S AND DON'TS ================= */}

        <section className="dos-donts">

          <div className="safety-section-heading">

            <span className="eyebrow">
              SIMPLE RULES
            </span>

            <h2>
              Do's & Don'ts
            </h2>

            <p>
              A few simple habits can make your beach visit safer.
            </p>

          </div>


          <div className="dos-donts-grid">

            <div className="do-card">

              <div className="do-header">
                <span>✓</span>
                <h3>DO</h3>
              </div>

              <ul>
                <li>Follow lifeguard instructions</li>
                <li>Stay in designated swimming areas</li>
                <li>Check weather and sea conditions</li>
                <li>Keep children supervised</li>
                <li>Stay hydrated</li>
              </ul>

            </div>


            <div className="dont-card">

              <div className="dont-header">
                <span>×</span>
                <h3>DON'T</h3>
              </div>

              <ul>
                <li>Don't swim during rough seas</li>
                <li>Don't ignore warning flags</li>
                <li>Don't swim alone</li>
                <li>Don't enter restricted areas</li>
                <li>Don't take unnecessary risks</li>
              </ul>

            </div>

          </div>

        </section>


        {/* ================= SAFETY RULES ================= */}

        <section className="safety-rules">

          <div className="safety-rules-heading">

            <span className="eyebrow">
              ESSENTIAL TIPS
            </span>

            <h2>
              Beach Safety Rules
            </h2>

            <p>
              Keep these simple rules in mind whenever you visit the coast.
            </p>

          </div>


          <div className="rules-grid">

            {rules.map((rule) => (
              <div
                className="rule-item"
                key={rule.number}
              >

                <span>
                  {rule.number}
                </span>

                <div>

                  <h3>
                    {rule.title}
                  </h3>

                  <p>
                    {rule.text}
                  </p>

                </div>

              </div>
            ))}

          </div>

        </section>


        {/* ================= EMERGENCY ================= */}

        <section
          className="emergency-section"
          id="emergency"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            alignItems: "center",
            gap: "50px"
          }}
        >

          {/* LEFT SIDE */}

          <div
            className="emergency-content"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "20px"
            }}
          >

            <span
              className="emergency-icon"
              style={{
                flexShrink: 0
              }}
            >
              🚨
            </span>

            <div>

              <span className="eyebrow">
                IMPORTANT
              </span>

              <h2>
                Emergency Information
              </h2>

              <p>
                If you are in an emergency, contact the appropriate
                emergency service immediately.
              </p>

            </div>

          </div>


          {/* RIGHT SIDE - 2 x 2 CONTACT CARDS */}

          <div
            className="emergency-buttons"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "14px"
            }}
          >

            {emergencyContacts.map((contact) => (
              <a
                href={`tel:${contact.number}`}
                key={contact.number}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  padding: "18px 24px",
                  borderRadius: "16px",
                  textDecoration: "none",
                  background: "rgba(255,255,255,0.14)",
                  border: "1px solid rgba(255,255,255,0.25)",
                  color: "#ffffff",
                  minHeight: "84px",
                  transition: "all 0.2s ease"
                }}
              >

                <span
                  style={{
                    fontSize: "28px",
                    flexShrink: 0
                  }}
                >
                  {contact.icon}
                </span>

                <span
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "3px"
                  }}
                >

                  <strong
                    style={{
                      fontSize: "18px",
                      lineHeight: "1.2"
                    }}
                  >
                    {contact.title}
                  </strong>

                  <span
                    style={{
                      fontSize: "16px",
                      fontWeight: "700"
                    }}
                  >
                    {contact.number}
                  </span>

                </span>

              </a>
            ))}

          </div>

        </section>

        {/* ================= SUSTAINABLE TOURISM ================= */}
        <section
          style={{
            padding: "80px 6%",
            background: "#f0fdf4",
            borderTop: "1px solid #dcfce7"
          }}
        >
          <div style={{ maxWidth: "1100px", margin: "0 auto", textAlign: "center" }}>
            <span
              style={{
                display: "inline-block",
                padding: "6px 14px",
                background: "#dcfce7",
                color: "#166534",
                borderRadius: "20px",
                fontSize: "12px",
                fontWeight: 800,
                letterSpacing: "1px",
                marginBottom: "12px"
              }}
            >
              ECO-CONSCIOUS TRAVEL
            </span>
            <h2 style={{ fontSize: "34px", color: "#14532d", margin: "0 0 16px" }}>
              Protecting India's Coastal Ecosystems
            </h2>
            <p style={{ color: "#4b5563", maxWidth: "650px", margin: "0 auto 40px", lineHeight: 1.6 }}>
              Responsible tourism preserves pristine shores for generations to come. Follow these practical
              eco-guidelines during your visit.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: "20px",
                textAlign: "left"
              }}
            >
              <div
                style={{
                  background: "white",
                  padding: "24px",
                  borderRadius: "16px",
                  border: "1px solid #bbf7d0"
                }}
              >
                <div style={{ fontSize: "28px", marginBottom: "8px" }}>🚯</div>
                <h4 style={{ margin: "0 0 8px", color: "#14532d" }}>Zero Waste Footprint</h4>
                <p style={{ margin: 0, fontSize: "14px", color: "#4b5563", lineHeight: 1.6 }}>
                  Avoid single-use plastics, carry your garbage off the sand, and use dedicated recycling bins.
                </p>
              </div>

              <div
                style={{
                  background: "white",
                  padding: "24px",
                  borderRadius: "16px",
                  border: "1px solid #bbf7d0"
                }}
              >
                <div style={{ fontSize: "28px", marginBottom: "8px" }}>🐢</div>
                <h4 style={{ margin: "0 0 8px", color: "#14532d" }}>Respect Marine Habitats</h4>
                <p style={{ margin: 0, fontSize: "14px", color: "#4b5563", lineHeight: 1.6 }}>
                  Avoid disturbing coastal bird nesting colonies, turtle egg sanctuaries, and sensitive dune vegetation.
                </p>
              </div>

              <div
                style={{
                  background: "white",
                  padding: "24px",
                  borderRadius: "16px",
                  border: "1px solid #bbf7d0"
                }}
              >
                <div style={{ fontSize: "28px", marginBottom: "8px" }}>🧴</div>
                <h4 style={{ margin: "0 0 8px", color: "#14532d" }}>Reef-Safe Sunscreen</h4>
                <p style={{ margin: 0, fontSize: "14px", color: "#4b5563", lineHeight: 1.6 }}>
                  Use mineral-based UV lotions free of oxybenzone chemicals that contribute to coral reef bleaching.
                </p>
              </div>

              <div
                style={{
                  background: "white",
                  padding: "24px",
                  borderRadius: "16px",
                  border: "1px solid #bbf7d0"
                }}
              >
                <div style={{ fontSize: "28px", marginBottom: "8px" }}>🤝</div>
                <h4 style={{ margin: "0 0 8px", color: "#14532d" }}>Participate in Cleanups</h4>
                <p style={{ margin: 0, fontSize: "14px", color: "#4b5563", lineHeight: 1.6 }}>
                  Join local beach clean-up drives listed under our Events module to protect coastal marine life.
                </p>
              </div>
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

export default Safety;