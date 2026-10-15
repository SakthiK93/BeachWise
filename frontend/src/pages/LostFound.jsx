import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import "./LostFound.css";

const API_URL = "https://beachwise.onrender.com/api/lost-items";

const categories = [
  "All Categories",
  "Electronics",
  "Wallet",
  "Bags",
  "Keys",
  "Accessories",
  "Documents",
  "Clothing",
  "Other"
];

function getIcon(category) {
  switch (category) {
    case "Electronics":
      return "📱";
    case "Wallet":
      return "👛";
    case "Bags":
      return "🎒";
    case "Keys":
      return "🔑";
    case "Accessories":
      return "🕶️";
    case "Documents":
      return "📄";
    case "Clothing":
      return "👕";
    default:
      return "📦";
  }
}

function normalizeItem(item) {
  const category = item.category || "Other";
  const itemId = item._id || item.id;

  return {
    ...item,
    id: itemId,
    _id: itemId,
    itemName: item.title || "Unnamed Item",
    description: item.description || "No description provided.",
    type: item.type === "Found" ? "Found" : "Lost",
    beach: item.location || "Location not specified",
    image: item.image || "",
    contact: item.contact || "Contact not provided",
    category,
    date: item.date || "Not specified",
    time: item.time || "Not specified",
    status: item.status || "Active",
    icon: getIcon(category),
    user: item.user,
    claimedBy: item.claimedBy,
    coordinates: item.coordinates
  };
}

function LostFound() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeType, setActiveType] = useState("All");
  const [category, setCategory] = useState("All Categories");
  const [search, setSearch] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [formType, setFormType] = useState("Lost");
  const [submitting, setSubmitting] = useState(false);
  const [locationCapturing, setLocationCapturing] = useState(false);
  const [formError, setFormError] = useState("");

  const [formData, setFormData] = useState({
    itemName: "",
    category: "Electronics",
    beach: "",
    date: "",
    time: "",
    contact: "",
    description: "",
    image: "",
    latitude: "",
    longitude: ""
  });

  const getAuthHeaders = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("Please log in to continue.");
    }
    return {
      Authorization: `Bearer ${token}`
    };
  };

  useEffect(() => {
    let isMounted = true;

    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch items");
        return res.json();
      })
      .then((data) => {
        if (isMounted && data.success && Array.isArray(data.data)) {
          setItems(data.data.map(normalizeItem));
        }
      })
      .catch((err) => {
        if (isMounted) {
          console.error("Error fetching items:", err);
          setError("Unable to connect to the backend server.");
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleRefetch = () => {
    setLoading(true);
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data)) {
          setItems(data.data.map(normalizeItem));
          setError("");
        }
      })
      .catch((err) => {
        setError(err.message || "Failed to reload items.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const filteredItems = useMemo(() => {
    const searchText = search.toLowerCase().trim();

    return items.filter((item) => {
      const matchesType = activeType === "All" || item.type === activeType;

      const matchesCategory =
        category === "All Categories" || item.category === category;

      const matchesSearch =
        !searchText ||
        item.itemName.toLowerCase().includes(searchText) ||
        item.beach.toLowerCase().includes(searchText) ||
        item.category.toLowerCase().includes(searchText) ||
        item.description.toLowerCase().includes(searchText);

      return matchesType && matchesCategory && matchesSearch;
    });
  }, [items, activeType, category, search]);

  const lostItems = filteredItems.filter((item) => item.type === "Lost");
  const foundItems = filteredItems.filter((item) => item.type === "Found");

  const openForm = (type) => {
    if (!isAuthenticated) {
      alert("Please log in to report a lost or found item.");
      navigate("/login");
      return;
    }

    setFormType(type);
    setFormError("");
    setFormData({
      itemName: "",
      category: "Electronics",
      beach: "",
      date: new Date().toISOString().split("T")[0],
      time: "",
      contact: user?.email || "",
      description: "",
      image: "",
      latitude: "",
      longitude: ""
    });

    setShowForm(true);
  };

  const closeForm = () => {
    if (!submitting) {
      setShowForm(false);
      setFormError("");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCaptureLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    setLocationCapturing(true);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocationCapturing(false);
        const lat = pos.coords.latitude.toFixed(6);
        const lng = pos.coords.longitude.toFixed(6);
        setFormData((prev) => ({
          ...prev,
          latitude: lat,
          longitude: lng
        }));
      },
      (geoErr) => {
        setLocationCapturing(false);
        alert(`Location access denied or unavailable: ${geoErr.message}`);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size should be less than 5 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({
        ...prev,
        image: reader.result
      }));
    };
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setFormData((prev) => ({
      ...prev,
      image: ""
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    if (!isAuthenticated) {
      alert("Your session has expired. Please log in again.");
      navigate("/login");
      return;
    }

    if (
      !formData.itemName.trim() ||
      !formData.beach.trim() ||
      !formData.date ||
      !formData.description.trim() ||
      !formData.contact.trim()
    ) {
      setFormError("Please fill in all required fields.");
      return;
    }

    const payload = {
      title: formData.itemName.trim(),
      description: formData.description.trim(),
      type: formType,
      category: formData.category,
      location: formData.beach.trim(),
      date: formData.date,
      time: formData.time || "Not specified",
      image: formData.image || "",
      contact: formData.contact.trim(),
      status: "Active"
    };

    if (formData.latitude && formData.longitude) {
      payload.coordinates = {
        latitude: parseFloat(formData.latitude),
        longitude: parseFloat(formData.longitude)
      };
    }

    try {
      setSubmitting(true);

      const headers = {
        "Content-Type": "application/json",
        ...getAuthHeaders()
      };

      const response = await fetch(API_URL, {
        method: "POST",
        headers,
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to submit report.");
      }

      const savedItem = normalizeItem(data.data);
      setItems((prev) => [savedItem, ...prev]);
      setShowForm(false);
      alert(`${formType} item report submitted successfully!`);
    } catch (err) {
      console.error("Submission error:", err);
      setFormError(err.message || "Failed to submit report. Please check your network.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleClaim = async (id) => {
    if (!isAuthenticated) {
      alert("Please log in to claim an item.");
      navigate("/login");
      return;
    }

    const targetItem = items.find((it) => it.id === id || it._id === id);
    const userId = user?._id || user?.id;
    const ownerId = targetItem?.user?._id || targetItem?.user;

    if (targetItem && ownerId && userId && ownerId.toString() === userId.toString()) {
      alert("You reported this item yourself and cannot claim it.");
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to claim this item? The reporter will be notified that this item has been claimed."
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}/${id}/claim`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders()
        },
        body: JSON.stringify({ claimNotes: "Claimed through BeachWise portal" })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to claim item.");
      }

      setItems((prev) =>
        prev.map((item) => {
          if (item.id === id || item._id === id) {
            return {
              ...item,
              status: "Claimed",
              claimedBy: user
            };
          }
          return item;
        })
      );

      alert("Item successfully claimed! Status updated.");
    } catch (err) {
      console.error("Claim error:", err);
      alert(err.message || "Unable to claim item.");
    }
  };

  const handleResolve = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}/resolve`, {
        method: "PATCH",
        headers: getAuthHeaders()
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to resolve item.");
      }

      setItems((prev) =>
        prev.map((item) => {
          if (item.id === id || item._id === id) {
            return {
              ...item,
              status: "Resolved"
            };
          }
          return item;
        })
      );

      alert("Item marked as resolved!");
    } catch (err) {
      alert(err.message || "Unable to resolve item.");
    }
  };

  const renderItemCard = (item) => {
    const userId = user?._id || user?.id;
    const ownerId = item.user?._id || item.user;
    const isOwner = Boolean(userId && ownerId && ownerId.toString() === userId.toString());
    const isClaimedByMe = Boolean(
      userId &&
        item.claimedBy &&
        (item.claimedBy._id || item.claimedBy).toString() === userId.toString()
    );

    return (
      <article className="lost-found-card" key={item.id}>
        <div
          className={`lf-card-top ${
            item.type === "Lost" ? "lost" : "found"
          }`}
        >
          <span className="lf-type-badge">
            {item.type === "Lost" ? "🔴 LOST" : "🟢 FOUND"}
          </span>

          <span
            style={{
              padding: "4px 10px",
              borderRadius: "12px",
              fontSize: "11px",
              fontWeight: 700,
              background:
                item.status === "Active"
                  ? "rgba(16, 185, 129, 0.2)"
                  : item.status === "Claimed"
                  ? "rgba(245, 158, 11, 0.2)"
                  : "rgba(107, 114, 128, 0.2)",
              color:
                item.status === "Active"
                  ? "#059669"
                  : item.status === "Claimed"
                  ? "#d97706"
                  : "#4b5563"
            }}
          >
            ● {item.status.toUpperCase()}
          </span>

          <span className="lf-item-icon">{item.icon}</span>
        </div>

        <div className="lf-card-body">
          {item.image ? (
            <div className="lf-card-image">
              <img src={item.image} alt={item.itemName} />
            </div>
          ) : (
            <div className="lf-card-image lf-no-image">
              <span>{item.icon}</span>
              <small>No photo available</small>
            </div>
          )}

          <div className="lf-card-category">{item.category}</div>

          <h3>{item.itemName}</h3>

          <p>{item.description}</p>

          <div className="lf-card-details">
            <div>
              <span>📍</span>
              <strong>{item.beach}</strong>
              {item.coordinates?.latitude && (
                <small style={{ display: "block", color: "#087f8c", fontSize: "11px" }}>
                  GPS: {item.coordinates.latitude}, {item.coordinates.longitude}
                </small>
              )}
            </div>

            <div>
              <span>📅</span>
              <span>{item.date}</span>
            </div>

            <div>
              <span>🕐</span>
              <span>{item.time}</span>
            </div>
          </div>

          <div className="lf-card-footer">
            <span style={{ fontSize: "12px", color: "#64748b" }}>
              {isOwner || isAuthenticated ? (
                <>📞 {item.contact}</>
              ) : (
                <>🔒 Login to view contact</>
              )}
            </span>

            {isOwner ? (
              <div style={{ display: "flex", gap: "6px" }}>
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    padding: "4px 8px",
                    borderRadius: "8px",
                    background: "#e0f2fe",
                    color: "#0369a1"
                  }}
                >
                  Your Report
                </span>
                {item.status === "Claimed" && (
                  <button
                    type="button"
                    className="claim-button"
                    style={{ background: "#059669" }}
                    onClick={() => handleResolve(item.id)}
                  >
                    Mark Resolved
                  </button>
                )}
              </div>
            ) : item.status === "Active" ? (
              <button
                type="button"
                className="claim-button"
                onClick={() => handleClaim(item.id)}
              >
                Claim Item
              </button>
            ) : (
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: 700,
                  color: isClaimedByMe ? "#059669" : "#d97706"
                }}
              >
                {isClaimedByMe ? "✓ Claimed by you" : "Claimed"}
              </span>
            )}
          </div>
        </div>
      </article>
    );
  };

  const renderSection = (title, subtitle, sectionItems) => {
    if (sectionItems.length === 0) {
      return null;
    }

    return (
      <section className="lf-report-section">
        <div className="lf-report-section-header">
          <div>
            <span>
              {title === "Lost Items" ? "LOOKING FOR" : "COMMUNITY FINDS"}
            </span>
            <h3>{title}</h3>
            <p>{subtitle}</p>
          </div>
          <strong>{sectionItems.length}</strong>
        </div>

        <div className="lost-found-grid">{sectionItems.map(renderItemCard)}</div>
      </section>
    );
  };

  return (
    <>
      <Navbar />

      <main className="feature-page">
        {/* HERO */}
        <section className="feature-hero">
          <div className="feature-hero-content">
            <span className="feature-eyebrow">
              🤝 BEACH COMMUNITY
            </span>
            <h1>
              Lost & <span className="hero-highlight">Found Portal</span>
            </h1>
            <p>
              Help reunite lost belongings with their owners and report items
              you find along India's coastline.
            </p>

            <div className="feature-hero-actions">
              <button
                type="button"
                className="feature-hero-btn-primary"
                onClick={() => openForm("Lost")}
              >
                🔍 Report Lost Item
              </button>

              <button
                type="button"
                className="feature-hero-btn-secondary"
                onClick={() => openForm("Found")}
              >
                🤝 Report Found Item
              </button>
            </div>
          </div>
        </section>

        {/* CONTENT */}
        <div className="feature-container" style={{ paddingTop: "24px" }}>
          <section className="lost-found-content" style={{ padding: 0 }}>
          <div className="lost-found-intro">
            <div>
              <span className="lost-found-section-label">
                COMMUNITY ASSISTANCE
              </span>
              <h2>
                Find what you lost.
                <br />
                Return what you found.
              </h2>
            </div>
            <p>
              Browse recently reported items from beaches across India. If you
              have lost or found something, submit a report with coordinates and
              help someone get it back.
            </p>
          </div>

          {/* STATS */}
          <div className="lost-found-stat-grid">
            <div className="lost-found-stat-card">
              <div className="lf-stat-icon">🔎</div>
              <div>
                <strong>
                  {items.filter((item) => item.type === "Lost").length}
                </strong>
                <span>Lost Reports</span>
              </div>
            </div>

            <div className="lost-found-stat-card">
              <div className="lf-stat-icon">🤝</div>
              <div>
                <strong>
                  {items.filter((item) => item.type === "Found").length}
                </strong>
                <span>Found Reports</span>
              </div>
            </div>

            <div className="lost-found-stat-card">
              <div className="lf-stat-icon">🏖️</div>
              <div>
                <strong>
                  {items.filter((item) => item.status === "Claimed").length}
                </strong>
                <span>Items Claimed</span>
              </div>
            </div>
          </div>

          {/* SEARCH & CONTROLS */}
          <div className="lost-found-controls">
            <div className="lf-search-box">
              <span>🔍</span>
              <input
                type="text"
                placeholder="Search items, beaches or categories..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="lf-filter-select"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* FILTER BUTTONS */}
          <div className="lost-found-tabs">
            <button
              className={activeType === "All" ? "active" : ""}
              onClick={() => setActiveType("All")}
            >
              All Reports
            </button>

            <button
              className={activeType === "Lost" ? "active lost-tab" : ""}
              onClick={() => setActiveType("Lost")}
            >
              🔴 Lost Items
            </button>

            <button
              className={activeType === "Found" ? "active found-tab" : ""}
              onClick={() => setActiveType("Found")}
            >
              🟢 Found Items
            </button>
          </div>

          {/* RESULTS */}
          <div className="lost-found-results-header">
            <div>
              <span>ACTIVE REPORTS</span>
              <h3>
                {filteredItems.length}{" "}
                {filteredItems.length === 1 ? "report" : "reports"} available
              </h3>
            </div>

            <button
              className="lf-small-report-button"
              onClick={() => openForm("Lost")}
            >
              + Report Item
            </button>
          </div>

          {/* LOADING */}
          {loading && (
            <div className="lost-found-empty">
              <div>⏳</div>
              <h3>Loading reports...</h3>
              <p>Fetching the latest lost and found reports.</p>
            </div>
          )}

          {/* ERROR */}
          {!loading && error && (
            <div className="lost-found-empty">
              <div>⚠️</div>
              <h3>{error}</h3>
              <p>Make sure the backend is running on port 5000.</p>
              <button className="lf-small-report-button" onClick={handleRefetch}>
                Try Again
              </button>
            </div>
          )}

          {/* EMPTY */}
          {!loading && !error && filteredItems.length === 0 && (
            <div className="lost-found-empty">
              <div>🏝️</div>
              <h3>No reports found</h3>
              <p>Try changing your search or filters.</p>
            </div>
          )}

          {/* ALL VIEW */}
          {!loading && !error && filteredItems.length > 0 && activeType === "All" && (
            <>
              {renderSection(
                "Lost Items",
                "Items reported missing by beach visitors.",
                lostItems
              )}

              {renderSection(
                "Found Items",
                "Items found by members of the beach community.",
                foundItems
              )}
            </>
          )}

          {/* LOST ONLY */}
          {!loading && !error && activeType === "Lost" && lostItems.length > 0 && (
            <section className="lf-report-section">
              <div className="lf-report-section-header">
                <div>
                  <span>LOOKING FOR</span>
                  <h3>Lost Items</h3>
                  <p>Items reported missing by beach visitors.</p>
                </div>
                <strong>{lostItems.length}</strong>
              </div>
              <div className="lost-found-grid">{lostItems.map(renderItemCard)}</div>
            </section>
          )}

          {/* FOUND ONLY */}
          {!loading && !error && activeType === "Found" && foundItems.length > 0 && (
            <section className="lf-report-section">
              <div className="lf-report-section-header">
                <div>
                  <span>COMMUNITY FINDS</span>
                  <h3>Found Items</h3>
                  <p>Items found by members of the beach community.</p>
                </div>
                <strong>{foundItems.length}</strong>
              </div>
              <div className="lost-found-grid">{foundItems.map(renderItemCard)}</div>
            </section>
          )}
        </section>
      </div>
    </main>

      {/* REPORT MODAL */}
      {showForm && (
        <div className="lf-modal-backdrop" onClick={closeForm}>
          <div className="lf-modal" onClick={(e) => e.stopPropagation()}>
            <div className="lf-modal-header">
              <div>
                <span>
                  {formType === "Lost" ? "LOST ITEM REPORT" : "FOUND ITEM REPORT"}
                </span>
                <h2>Report {formType} Item</h2>
              </div>

              <button
                className="lf-close-button"
                onClick={closeForm}
                disabled={submitting}
              >
                ×
              </button>
            </div>

            {formError && (
              <div
                style={{
                  background: "#fef2f2",
                  color: "#dc2626",
                  padding: "12px 16px",
                  borderRadius: "8px",
                  margin: "12px 24px",
                  fontSize: "14px"
                }}
              >
                ⚠️ {formError}
              </div>
            )}

            <form className="lf-form" onSubmit={handleSubmit}>
              {/* ITEM NAME */}
              <div className="lf-form-group">
                <label>Item Name *</label>
                <input
                  type="text"
                  name="itemName"
                  placeholder="Example: Black Samsung Phone or Blue Handbag"
                  value={formData.itemName}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* CATEGORY + LOCATION */}
              <div className="lf-form-row">
                <div className="lf-form-group">
                  <label>Category *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  >
                    {categories
                      .filter((item) => item !== "All Categories")
                      .map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                  </select>
                </div>

                <div className="lf-form-group">
                  <label>Beach / Location *</label>
                  <input
                    type="text"
                    name="beach"
                    placeholder="Example: Marina Beach, near Lifeguard Post 2"
                    value={formData.beach}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* LOCATION PIN BUTTON */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  background: "#f0fdfa",
                  padding: "10px 14px",
                  borderRadius: "10px",
                  border: "1px dashed #0d9488",
                  marginBottom: "16px"
                }}
              >
                <button
                  type="button"
                  onClick={handleCaptureLocation}
                  disabled={locationCapturing}
                  style={{
                    background: "#0d9488",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    padding: "8px 14px",
                    fontSize: "13px",
                    fontWeight: 600,
                    cursor: "pointer"
                  }}
                >
                  {locationCapturing ? "Capturing GPS..." : "📍 Pin Current Beach GPS"}
                </button>
                <span style={{ fontSize: "12px", color: "#0f766e" }}>
                  {formData.latitude
                    ? `Captured: Lat ${formData.latitude}, Lng ${formData.longitude}`
                    : "Attach exact coordinates to help visitors find the spot"}
                </span>
              </div>

              {/* DATE + TIME */}
              <div className="lf-form-row">
                <div className="lf-form-group">
                  <label>Date *</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="lf-form-group">
                  <label>Approximate Time</label>
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* CONTACT */}
              <div className="lf-form-group">
                <label>Contact Information *</label>
                <input
                  type="text"
                  name="contact"
                  placeholder="Email or phone number"
                  value={formData.contact}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* IMAGE */}
              <div className="lf-form-group">
                <label>Item Photo (Optional)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                />
                <small>Upload a clear photo of the item. Maximum 5 MB.</small>

                {formData.image && (
                  <div className="lf-image-preview">
                    <img src={formData.image} alt="Item preview" />
                    <button
                      type="button"
                      onClick={removeImage}
                      disabled={submitting}
                    >
                      Remove Photo
                    </button>
                  </div>
                )}
              </div>

              {/* DESCRIPTION */}
              <div className="lf-form-group">
                <label>Description *</label>
                <textarea
                  name="description"
                  rows="3"
                  placeholder="Describe the item, distinctive marks, and where it was lost or found..."
                  value={formData.description}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="lf-form-notice">
                <span>🔐</span>
                <p>
                  Your report is safely linked to your authenticated account and
                  remains manageable from your dashboard.
                </p>
              </div>

              {/* ACTIONS */}
              <div className="lf-form-actions">
                <button
                  type="button"
                  className="lf-cancel-button"
                  onClick={closeForm}
                  disabled={submitting}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="lf-submit-button"
                  disabled={submitting}
                >
                  {submitting ? "Submitting..." : `Submit ${formType} Report`}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default LostFound;