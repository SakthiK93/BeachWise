import { useState } from "react";
import Navbar from "../components/Navbar";

function TripPlanner() {
  const [destination, setDestination] = useState("Goa");
  const [duration, setDuration] = useState("2 Days");
  const [budget, setBudget] = useState("Moderate / Comfort");
  const [travelGroup, setTravelGroup] = useState("Friends");
  const [selectedInterests, setSelectedInterests] = useState([
    "Surfing & Watersports",
    "Relaxation & Sunsets"
  ]);
  const [season, setSeason] = useState("Winter Peak Season (Pleasant Surf)");

  const [loading, setLoading] = useState(false);
  const [itineraryData, setItineraryData] = useState(null);
  const [error, setError] = useState("");

  const popularDestinations = [
    "Goa",
    "Kerala",
    "Tamil Nadu",
    "Pondicherry",
    "Karnataka",
    "Andaman & Nicobar",
    "Maharashtra",
    "Odisha"
  ];

  const interestOptions = [
    "Surfing & Watersports",
    "Relaxation & Sunsets",
    "Coastal Heritage & Forts",
    "Seafood & Beach Dining",
    "Eco-Tourism & Nature Walks",
    "Photography & Landscapes"
  ];

  const toggleInterest = (interest) => {
    if (selectedInterests.includes(interest)) {
      if (selectedInterests.length > 1) {
        setSelectedInterests(selectedInterests.filter((i) => i !== interest));
      }
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("https://beachwise.onrender.com/api/ai/plan-trip", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          destination,
          duration,
          budget,
          travelGroup,
          interests: selectedInterests,
          season
        })
      });

      const json = await response.json();
      if (!response.ok || !json.success) {
        throw new Error(json.message || "Failed to generate itinerary.");
      }

      setItineraryData(json.data);
      // Smooth scroll to results
      setTimeout(() => {
        document.getElementById("itinerary-results")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } catch (err) {
      console.error("Trip planner error:", err);
      setError(err.message || "Failed to generate itinerary. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <Navbar />

      <main className="feature-page">
        {/* HERO BANNER */}
        <section className="feature-hero">
          <div className="feature-hero-content">
            <span className="feature-eyebrow">
              🤖 INTELLIGENT TRAVEL ENGINE
            </span>
            <h1>
              AI Beach <span className="hero-highlight">Trip Planner</span>
            </h1>
            <p>
              Generate tailored day-by-day coastal itineraries with real Indian beach data, optimal activity timings, cost estimates, and official ocean safety protocols.
            </p>
          </div>
        </section>

        <div className="feature-container">
          {/* PLANNER INPUT FORM */}
          <div className="feature-filter-card" style={{ maxWidth: "1000px", margin: "-30px auto 40px", padding: "36px" }}>
            <form
              onSubmit={handleGenerate}
              style={{
                background: "transparent",
                borderRadius: "0",
                padding: "0",
                boxShadow: "none",
                border: "none"
              }}
            >
            {/* Destination Selection */}
            <div style={{ marginBottom: "24px" }}>
              <label style={{ display: "block", fontSize: "14px", fontWeight: "700", color: "#083b5c", marginBottom: "8px" }}>
                📍 Coastal Destination or Region
              </label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g. Goa, Kovalam, Pondicherry, Varkala, Gokarna..."
                required
                style={{
                  width: "100%",
                  padding: "14px 18px",
                  borderRadius: "12px",
                  border: "2px solid #cbd5e1",
                  fontSize: "16px",
                  outline: "none",
                  boxSizing: "border-box"
                }}
              />
              {/* Popular quick-picks */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "10px" }}>
                <span style={{ fontSize: "12px", color: "#64748b", alignSelf: "center" }}>Popular:</span>
                {popularDestinations.map((dest) => (
                  <button
                    type="button"
                    key={dest}
                    onClick={() => setDestination(dest)}
                    style={{
                      background: destination === dest ? "#0f766e" : "#f1f5f9",
                      color: destination === dest ? "white" : "#334155",
                      border: "none",
                      padding: "5px 12px",
                      borderRadius: "16px",
                      fontSize: "12px",
                      fontWeight: "600",
                      cursor: "pointer"
                    }}
                  >
                    {dest}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid of preferences */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "20px",
                marginBottom: "24px"
              }}
            >
              {/* Duration */}
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: "700", color: "#083b5c", marginBottom: "8px" }}>
                  ⏱️ Trip Duration
                </label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px 14px",
                    borderRadius: "12px",
                    border: "2px solid #cbd5e1",
                    fontSize: "15px",
                    background: "white"
                  }}
                >
                  <option value="1 Day">1 Day (Day Excursion)</option>
                  <option value="2 Days">2 Days (Weekend Trip)</option>
                  <option value="3 Days">3 Days (Long Weekend)</option>
                  <option value="4 Days">4 Days (Extended Coastal Tour)</option>
                </select>
              </div>

              {/* Budget */}
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: "700", color: "#083b5c", marginBottom: "8px" }}>
                  💰 Budget Tier
                </label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px 14px",
                    borderRadius: "12px",
                    border: "2px solid #cbd5e1",
                    fontSize: "15px",
                    background: "white"
                  }}
                >
                  <option value="Budget Backpacking">🎒 Budget (₹500 - ₹1,500 / day)</option>
                  <option value="Moderate / Comfort">⛵ Comfort (₹1,500 - ₹3,500 / day)</option>
                  <option value="Luxury Coastal">🏖️ Luxury (₹4,000+ / day)</option>
                </select>
              </div>

              {/* Travel Group */}
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: "700", color: "#083b5c", marginBottom: "8px" }}>
                  👥 Travel Group
                </label>
                <select
                  value={travelGroup}
                  onChange={(e) => setTravelGroup(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px 14px",
                    borderRadius: "12px",
                    border: "2px solid #cbd5e1",
                    fontSize: "15px",
                    background: "white"
                  }}
                >
                  <option value="Solo Traveler">🧘 Solo Traveler</option>
                  <option value="Couple">💑 Couple</option>
                  <option value="Friends">🏄 Friends Group</option>
                  <option value="Family with Kids">👨‍👩‍👧‍👦 Family with Kids</option>
                </select>
              </div>

              {/* Season */}
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: "700", color: "#083b5c", marginBottom: "8px" }}>
                  ☀️ Travel Season
                </label>
                <select
                  value={season}
                  onChange={(e) => setSeason(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px 14px",
                    borderRadius: "12px",
                    border: "2px solid #cbd5e1",
                    fontSize: "15px",
                    background: "white"
                  }}
                >
                  <option value="Winter Peak Season (Pleasant Surf)">Winter (Nov - Feb, Peak Calm)</option>
                  <option value="Summer Warm Season (Sunny Waves)">Summer (Mar - May, Sunny Warm)</option>
                  <option value="Post-Monsoon (Lush Greenery)">Post-Monsoon (Sep - Oct, Lush)</option>
                  <option value="Monsoon Rains (High Swell)">Monsoon (Jun - Aug, Scenic Swell)</option>
                </select>
              </div>
            </div>

            {/* Activities & Interests Multi-Select */}
            <div style={{ marginBottom: "28px" }}>
              <label style={{ display: "block", fontSize: "14px", fontWeight: "700", color: "#083b5c", marginBottom: "10px" }}>
                🎯 Activity Interests (Choose all that apply)
              </label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {interestOptions.map((item) => {
                  const active = selectedInterests.includes(item);
                  return (
                    <button
                      type="button"
                      key={item}
                      onClick={() => toggleInterest(item)}
                      style={{
                        padding: "8px 16px",
                        borderRadius: "24px",
                        fontSize: "13px",
                        fontWeight: "600",
                        cursor: "pointer",
                        border: active ? "2px solid #0f766e" : "1px solid #cbd5e1",
                        background: active ? "#f0fdfa" : "white",
                        color: active ? "#0f766e" : "#475569",
                        transition: "all 0.15s ease"
                      }}
                    >
                      {active ? "✓ " : "+ "}
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {error && (
              <div style={{ padding: "12px 16px", background: "#fee2e2", color: "#dc2626", borderRadius: "10px", marginBottom: "20px" }}>
                ⚠️ {error}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: "16px",
                background: "linear-gradient(135deg, #0f766e 0%, #083b5c 100%)",
                color: "white",
                border: "none",
                borderRadius: "14px",
                fontSize: "17px",
                fontWeight: "700",
                cursor: loading ? "not-allowed" : "pointer",
                boxShadow: "0 8px 20px rgba(15, 118, 110, 0.25)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "10px"
              }}
            >
              {loading ? (
                <>🌊 Synthesizing Optimal Coastal Plan...</>
              ) : (
                <>✨ Generate Personalized Itinerary →</>
              )}
            </button>
          </form>
        </div>

        {/* RESULTS SECTION */}
        {itineraryData && (
          <div id="itinerary-results" style={{ maxWidth: "1050px", margin: "0 auto", padding: "0 20px" }}>
            {/* Header Result Card */}
            <div
              style={{
                background: "white",
                borderRadius: "20px",
                padding: "30px",
                marginBottom: "28px",
                boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
                border: "1px solid #cbd5e1"
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: "16px",
                  borderBottom: "1px solid #e2e8f0",
                  paddingBottom: "20px"
                }}
              >
                <div>
                  <span
                    style={{
                      background: "#e0f2fe",
                      color: "#0369a1",
                      padding: "4px 12px",
                      borderRadius: "20px",
                      fontSize: "12px",
                      fontWeight: "700"
                    }}
                  >
                    COASTAL ITINERARY
                  </span>
                  <h2 style={{ fontSize: "28px", color: "#083b5c", margin: "8px 0 4px" }}>
                    {itineraryData.destination}
                  </h2>
                  <p style={{ color: "#64748b", margin: 0 }}>
                    {itineraryData.duration} • {itineraryData.travelGroup} • {itineraryData.budgetTier}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handlePrint}
                  style={{
                    background: "#083b5c",
                    color: "white",
                    border: "none",
                    padding: "10px 18px",
                    borderRadius: "10px",
                    fontWeight: "600",
                    fontSize: "14px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px"
                  }}
                >
                  🖨️ Print / Save Itinerary
                </button>
              </div>

              {/* Budget Overview Pills */}
              <div
                style={{
                  marginTop: "20px",
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                  gap: "16px"
                }}
              >
                <div style={{ background: "#f8fafc", padding: "16px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                  <small style={{ color: "#64748b" }}>Estimated Total Budget</small>
                  <strong style={{ display: "block", fontSize: "20px", color: "#0f766e", marginTop: "4px" }}>
                    {itineraryData.estimatedBudget?.totalRange}
                  </strong>
                  <span style={{ fontSize: "11px", color: "#64748b" }}>
                    ~{itineraryData.estimatedBudget?.perPersonPerDay} / person / day
                  </span>
                </div>

                <div style={{ background: "#f8fafc", padding: "16px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                  <small style={{ color: "#64748b" }}>Accommodation Estimate</small>
                  <strong style={{ display: "block", fontSize: "18px", color: "#083b5c", marginTop: "4px" }}>
                    {itineraryData.estimatedBudget?.breakdown?.accommodation}
                  </strong>
                  <span style={{ fontSize: "11px", color: "#64748b" }}>Coastal hotels & homestays</span>
                </div>

                <div style={{ background: "#f8fafc", padding: "16px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                  <small style={{ color: "#64748b" }}>Dining & Fresh Seafood</small>
                  <strong style={{ display: "block", fontSize: "18px", color: "#083b5c", marginTop: "4px" }}>
                    {itineraryData.estimatedBudget?.breakdown?.foodAndDining}
                  </strong>
                  <span style={{ fontSize: "11px", color: "#64748b" }}>Shacks, cafes & regional cuisine</span>
                </div>

                <div style={{ background: "#f8fafc", padding: "16px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                  <small style={{ color: "#64748b" }}>Activities & Transit</small>
                  <strong style={{ display: "block", fontSize: "18px", color: "#083b5c", marginTop: "4px" }}>
                    {itineraryData.estimatedBudget?.breakdown?.activitiesAndWaterSports}
                  </strong>
                  <span style={{ fontSize: "11px", color: "#64748b" }}>Scooter rentals & water sports</span>
                </div>
              </div>
            </div>

            {/* DAY BY DAY SCHEDULE */}
            <div style={{ marginBottom: "36px" }}>
              <h3 style={{ fontSize: "22px", color: "#083b5c", marginBottom: "20px" }}>
                📅 Detailed Day-by-Day Schedule
              </h3>

              {itineraryData.itinerary?.map((dayPlan) => (
                <div
                  key={dayPlan.day}
                  style={{
                    background: "white",
                    borderRadius: "20px",
                    padding: "28px",
                    marginBottom: "24px",
                    boxShadow: "0 6px 20px rgba(0,0,0,0.04)",
                    border: "1px solid #e2e8f0"
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      borderBottom: "2px solid #f1f5f9",
                      paddingBottom: "14px",
                      marginBottom: "20px"
                    }}
                  >
                    <div>
                      <span
                        style={{
                          background: "#0f766e",
                          color: "white",
                          padding: "4px 12px",
                          borderRadius: "16px",
                          fontSize: "12px",
                          fontWeight: "700"
                        }}
                      >
                        DAY {dayPlan.day}
                      </span>
                      <h4 style={{ fontSize: "20px", color: "#083b5c", margin: "6px 0 0" }}>
                        {dayPlan.title}
                      </h4>
                    </div>

                    <div style={{ textAlign: "right" }}>
                      <small style={{ color: "#64748b" }}>Estimated Day Cost</small>
                      <strong style={{ display: "block", color: "#0f766e", fontSize: "16px" }}>
                        ₹{dayPlan.dayBudget?.toLocaleString("en-IN")}
                      </strong>
                    </div>
                  </div>

                  {/* 4 Time Slots Grid */}
                  <div style={{ display: "grid", gap: "16px" }}>
                    {dayPlan.slots?.map((slot, sIdx) => (
                      <div
                        key={sIdx}
                        style={{
                          background: "#f8fafc",
                          borderRadius: "14px",
                          padding: "18px 20px",
                          border: "1px solid #e2e8f0"
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            flexWrap: "wrap",
                            gap: "8px",
                            marginBottom: "8px"
                          }}
                        >
                          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                            <span
                              style={{
                                background: slot.period === "Morning" ? "#fef3c7" : slot.period === "Sunset" ? "#ffedd5" : slot.period === "Afternoon" ? "#e0f2fe" : "#ede9fe",
                                color: slot.period === "Morning" ? "#92400e" : slot.period === "Sunset" ? "#9a3412" : slot.period === "Afternoon" ? "#0369a1" : "#5b21b6",
                                padding: "4px 10px",
                                borderRadius: "8px",
                                fontSize: "11px",
                                fontWeight: "700"
                              }}
                            >
                              {slot.period} ({slot.time})
                            </span>
                            <strong style={{ fontSize: "16px", color: "#083b5c" }}>
                              {slot.title}
                            </strong>
                          </div>

                          <span style={{ fontSize: "13px", fontWeight: "600", color: "#0f766e" }}>
                            ~₹{slot.estimatedCost}
                          </span>
                        </div>

                        <div style={{ fontSize: "13px", color: "#475569", marginBottom: "8px" }}>
                          📍 Location: <strong>{slot.location}</strong>
                        </div>

                        {/* Safety Note */}
                        <div
                          style={{
                            background: "white",
                            padding: "10px 14px",
                            borderRadius: "10px",
                            fontSize: "12px",
                            color: "#083b5c",
                            borderLeft: "4px solid #0f766e",
                            marginBottom: "6px"
                          }}
                        >
                          🛟 <strong>Safety Protocol:</strong> {slot.safetyNote}
                        </div>

                        {/* Local Pro-Tip */}
                        <div style={{ fontSize: "12px", color: "#64748b" }}>
                          💡 <strong>Local Tip:</strong> {slot.tip}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* PACKING CHECKLIST & SAFETY DIRECTIVES */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "24px"
              }}
            >
              {/* Packing Checklist */}
              <div
                style={{
                  background: "white",
                  padding: "26px",
                  borderRadius: "20px",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.03)"
                }}
              >
                <h4 style={{ fontSize: "18px", color: "#083b5c", marginBottom: "16px" }}>
                  🎒 Recommended Coastal Packing Checklist
                </h4>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "10px" }}>
                  {itineraryData.packingChecklist?.map((item, idx) => (
                    <li
                      key={idx}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        fontSize: "14px",
                        color: "#334155"
                      }}
                    >
                      <input type="checkbox" style={{ width: "16px", height: "16px", accentColor: "#0f766e" }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Emergency Contacts */}
              <div
                style={{
                  background: "white",
                  padding: "26px",
                  borderRadius: "20px",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.03)"
                }}
              >
                <h4 style={{ fontSize: "18px", color: "#083b5c", marginBottom: "16px" }}>
                  🚨 Coastal Safety & Emergency Helplines
                </h4>
                <div style={{ display: "grid", gap: "10px" }}>
                  {itineraryData.safetyProtocol?.emergencyHotlines?.map((h, idx) => (
                    <div
                      key={idx}
                      style={{
                        background: "#f8fafc",
                        padding: "10px 14px",
                        borderRadius: "10px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center"
                      }}
                    >
                      <span style={{ fontSize: "13px", color: "#334155" }}>{h.service}</span>
                      <strong style={{ color: "#dc2626", fontSize: "15px" }}>{h.number}</strong>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: "16px", padding: "12px", background: "#fef2f2", borderRadius: "10px", fontSize: "12px", color: "#991b1b" }}>
                  ⚠️ <strong>Rip Current Rule:</strong> {itineraryData.safetyProtocol?.ripCurrentAdvice}
                </div>
              </div>
            </div>
          </div>
        )}
        </div>
      </main>
    </>
  );
}

export default TripPlanner;
