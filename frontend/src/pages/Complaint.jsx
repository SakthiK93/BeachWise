import { useState } from "react";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import "../styles/complaints.css";

function Complaint() {
  const { user, isAuthenticated } = useAuth();

  const [activeTab, setActiveTab] = useState("report"); // "report" | "track"
  const [formData, setFormData] = useState({
    beach: "",
    category: "",
    title: "",
    description: "",
    location: "",
    contact: user?.email || ""
  });

  const [image, setImage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [complaintId, setComplaintId] = useState("");

  // Tracking state
  const [trackIdInput, setTrackIdInput] = useState("");
  const [trackingLoading, setTrackingLoading] = useState(false);
  const [trackedComplaint, setTrackedComplaint] = useState(null);
  const [trackError, setTrackError] = useState("");

  const categories = [
    "Littering / Garbage",
    "Explicit / Inappropriate Behaviour",
    "Noise Disturbance",
    "Water Pollution",
    "Unsafe Activity",
    "Damaged Facilities",
    "Stray Animals",
    "Other"
  ];

  const beaches = [
    "Marina Beach",
    "Besant Nagar Beach",
    "Elliot's Beach",
    "Mahabalipuram Beach",
    "Kovalam Beach",
    "Covelong Beach",
    "Other"
  ];

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) {
      setImage("");
      return;
    }

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file.");
      e.target.value = "";
      setImage("");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size should be less than 5 MB.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submitting) return;

    if (!isAuthenticated) {
      alert("Please log in to submit a complaint.");
      return;
    }

    setSubmitting(true);

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Authentication required. Please log in again.");
      }

      const response = await fetch("https://beachwise.onrender.com/api/complaints", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          image
        })
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error("Your session has expired. Please log in again.");
        }
        throw new Error(data.message || "Failed to submit complaint.");
      }

      if (!data.success || !data.data) {
        throw new Error(data.message || "Unexpected response from server.");
      }

      setComplaintId(data.data.complaintId || data.data._id || "");
      setSubmitted(true);
    } catch (error) {
      alert(error.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleTrackSubmit = async (e) => {
    e.preventDefault();
    setTrackError("");
    setTrackedComplaint(null);

    if (!trackIdInput.trim()) {
      setTrackError("Please enter a valid Complaint ID.");
      return;
    }

    setTrackingLoading(true);

    try {
      const res = await fetch(
        `https://beachwise.onrender.com/api/complaints/track/${encodeURIComponent(
          trackIdInput.trim()
        )}`
      );
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "No complaint found with this ID.");
      }

      setTrackedComplaint(data.data);
    } catch (err) {
      setTrackError(err.message || "Failed to track complaint.");
    } finally {
      setTrackingLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      beach: "",
      category: "",
      title: "",
      description: "",
      location: "",
      contact: user?.email || ""
    });
    setImage("");
    setComplaintId("");
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <>
        <Navbar />
        <main className="complaint-page">
          <section className="complaint-success">
            <div className="success-icon">✓</div>
            <span className="eyebrow">COMPLAINT REGISTERED</span>
            <h1>Thank You for Reporting</h1>
            <p>
              Your complaint has been successfully submitted and stored in our database.
              Keep your Complaint ID to track status updates.
            </p>

            {complaintId && (
              <div className="complaint-id-box">
                <span>COMPLAINT ID</span>
                <strong>{complaintId}</strong>
              </div>
            )}

            <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
              <button
                type="button"
                className="new-complaint-btn"
                onClick={resetForm}
              >
                Raise Another Complaint
              </button>
              <button
                type="button"
                className="new-complaint-btn"
                style={{ background: "#087f8c", color: "white" }}
                onClick={() => {
                  setTrackIdInput(complaintId);
                  setActiveTab("track");
                  setSubmitted(false);
                }}
              >
                Track Status Now →
              </button>
            </div>
          </section>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="feature-page">
        <section className="feature-hero">
          <div className="feature-hero-content">
            <span className="feature-eyebrow">
              🛡️ BEACH GRIEVANCE PORTAL
            </span>
            <h1>
              Beach Issue & <span className="hero-highlight">Grievance Portal</span>
            </h1>
            <p>
              Help us keep India's beaches clean, safe and enjoyable for everyone.
              Submit complaints or track existing investigations in real time.
            </p>

            <div className="feature-hero-actions">
              <button
                type="button"
                className={`feature-hero-tab ${activeTab === "report" ? "active" : ""}`}
                onClick={() => setActiveTab("report")}
              >
                📝 Raise a Grievance
              </button>
              <button
                type="button"
                className={`feature-hero-tab ${activeTab === "track" ? "active" : ""}`}
                onClick={() => setActiveTab("track")}
              >
                🔍 Track Grievance Status
              </button>
            </div>
          </div>
        </section>

        <div className="feature-container" style={{ paddingTop: "36px" }}>
        {activeTab === "track" ? (
          <section className="complaint-section" id="track-section">
            <div className="complaint-heading">
              <span className="eyebrow">STATUS TRACKER</span>
              <h2>Track Your Complaint</h2>
              <p>Enter your Complaint ID (e.g. BW-17288...) to check real-time progress.</p>
            </div>

            <form
              onSubmit={handleTrackSubmit}
              style={{
                maxWidth: "600px",
                margin: "0 auto 30px",
                display: "flex",
                gap: "12px"
              }}
            >
              <input
                type="text"
                placeholder="Enter Complaint ID (e.g. BW-06748225)"
                value={trackIdInput}
                onChange={(e) => setTrackIdInput(e.target.value)}
                style={{
                  flex: 1,
                  padding: "12px 18px",
                  borderRadius: "10px",
                  border: "1px solid #cbd5e1",
                  fontSize: "15px"
                }}
                required
              />
              <button
                type="submit"
                disabled={trackingLoading}
                style={{
                  background: "#087f8c",
                  color: "white",
                  padding: "12px 24px",
                  border: "none",
                  borderRadius: "10px",
                  fontWeight: 700,
                  cursor: "pointer"
                }}
              >
                {trackingLoading ? "Searching..." : "Track Status"}
              </button>
            </form>

            {trackError && (
              <div
                style={{
                  maxWidth: "600px",
                  margin: "0 auto",
                  padding: "14px",
                  background: "#fee2e2",
                  color: "#dc2626",
                  borderRadius: "8px",
                  textAlign: "center"
                }}
              >
                ⚠️ {trackError}
              </div>
            )}

            {trackedComplaint && (
              <div
                style={{
                  maxWidth: "600px",
                  margin: "20px auto",
                  background: "white",
                  padding: "24px",
                  borderRadius: "16px",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
                  border: "1px solid #e2e8f0"
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "16px"
                  }}
                >
                  <span style={{ fontSize: "13px", fontWeight: 700, color: "#64748b" }}>
                    ID: {trackedComplaint.complaintId}
                  </span>
                  <span
                    style={{
                      padding: "6px 14px",
                      borderRadius: "20px",
                      fontWeight: 800,
                      fontSize: "12px",
                      background:
                        trackedComplaint.status === "Resolved"
                          ? "#d1fae5"
                          : trackedComplaint.status === "Under Review"
                          ? "#dbeafe"
                          : trackedComplaint.status === "Rejected"
                          ? "#fee2e2"
                          : "#fef3c7",
                      color:
                        trackedComplaint.status === "Resolved"
                          ? "#059669"
                          : trackedComplaint.status === "Under Review"
                          ? "#2563eb"
                          : trackedComplaint.status === "Rejected"
                          ? "#dc2626"
                          : "#d97706"
                    }}
                  >
                    ● {trackedComplaint.status}
                  </span>
                </div>

                <h3 style={{ margin: "0 0 8px", fontSize: "20px" }}>
                  {trackedComplaint.title}
                </h3>
                <p style={{ color: "#475569", lineHeight: 1.6, margin: "0 0 16px" }}>
                  {trackedComplaint.description}
                </p>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "12px",
                    paddingTop: "16px",
                    borderTop: "1px solid #f1f5f9",
                    fontSize: "13px",
                    color: "#64748b"
                  }}
                >
                  <div>
                    <strong>🏖️ Beach:</strong> {trackedComplaint.beach}
                  </div>
                  <div>
                    <strong>🏷️ Category:</strong> {trackedComplaint.category}
                  </div>
                  <div>
                    <strong>📅 Reported:</strong>{" "}
                    {new Date(trackedComplaint.createdAt).toLocaleDateString()}
                  </div>
                  <div>
                    <strong>🔄 Last Updated:</strong>{" "}
                    {new Date(trackedComplaint.updatedAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
            )}
          </section>
        ) : (
          <section className="complaint-section" id="complaint-form">
            <div className="complaint-heading">
              <span className="eyebrow">COMPLAINT PORTAL</span>
              <h2>Tell Us What Happened</h2>
              <p>Provide details below so the issue can be reviewed and addressed by beach authorities.</p>
            </div>

            <form className="complaint-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="beach">
                  Beach <span>*</span>
                </label>
                <select
                  id="beach"
                  name="beach"
                  value={formData.beach}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a Beach</option>
                  {beaches.map((beach) => (
                    <option key={beach} value={beach}>
                      {beach}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="category">
                  Issue Category <span>*</span>
                </label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a Category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="title">
                  Complaint Title <span>*</span>
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Example: Overflowing trash bins near promenade"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="location">Specific Location / Landmark</label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Example: Near Lifeguard Tower 4, north entrance"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact">
                  Contact Information <span>*</span>
                </label>
                <input
                  type="text"
                  id="contact"
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  placeholder="Email or Phone Number"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="image">Attach Photo (Optional)</label>
                <input
                  type="file"
                  id="image"
                  accept="image/*"
                  onChange={handleImageChange}
                />
                <small>Upload a photo of the issue if available (max 5 MB).</small>

                {image && (
                  <div className="preview-container">
                    <img src={image} alt="Complaint preview" className="image-preview" />
                    <button
                      type="button"
                      className="remove-image-btn"
                      onClick={() => setImage("")}
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="description">
                  Description <span>*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows="4"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe the issue in detail..."
                  required
                />
              </div>

              <button
                type="submit"
                className="submit-btn"
                disabled={submitting}
              >
                {submitting ? "Submitting Complaint..." : "Submit Complaint"}
              </button>
            </form>
          </section>
        )}
        </div>
      </main>
    </>
  );
}

export default Complaint;
