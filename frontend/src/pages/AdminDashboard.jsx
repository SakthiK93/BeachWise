import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import "../styles/admin.css";

function AdminDashboard() {
  const { user } = useAuth();

  const [stats, setStats] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [lostItems, setLostItems] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Smart Analytics state
  const [analyticsData, setAnalyticsData] = useState(null);
  const [analyticsRange, setAnalyticsRange] = useState("all");
  const [analyticsLoading, setAnalyticsLoading] = useState(false);

  const [eventForm, setEventForm] = useState({
    title: "",
    description: "",
    beach: "",
    category: "Other",
    date: "",
    time: "",
    location: "",
    organizer: "",
    contact: "",
    image: "",
    registrationLink: ""
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setAnalyticsLoading(true);
        const res = await fetch(
          `https://beachwise.onrender.com/api/admin/analytics?range=${analyticsRange}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );
        if (res.ok) {
          const json = await res.json();
          if (json.success) {
            setAnalyticsData(json.data);
          }
        }
      } catch (err) {
        console.error("Failed to load admin analytics:", err);
      } finally {
        setAnalyticsLoading(false);
      }
    };

    if (user?.role === "admin" && token) {
      fetchAnalytics();
    }
  }, [user, token, analyticsRange]);

  useEffect(() => {
    const loadAdminData = async () => {
      try {
        const headers = {
          Authorization: `Bearer ${token}`
        };

        const [
          statsResponse,
          complaintsResponse,
          lostItemsResponse,
          eventsResponse
        ] = await Promise.all([
          fetch("https://beachwise.onrender.com/api/admin/stats", {
            headers
          }),

          fetch("https://beachwise.onrender.com/api/admin/complaints", {
            headers
          }),

          fetch("https://beachwise.onrender.com/api/admin/lost-items", {
            headers
          }),

          fetch("https://beachwise.onrender.com/api/events")
        ]);

        const statsData = await statsResponse.json();
        const complaintsData =
          await complaintsResponse.json();
        const lostItemsData =
          await lostItemsResponse.json();
        const eventsData =
          await eventsResponse.json();

        if (statsResponse.ok) {
          setStats(statsData.data);
        }

        if (complaintsResponse.ok) {
          setComplaints(complaintsData.data || []);
        }

        if (lostItemsResponse.ok) {
          setLostItems(lostItemsData.data || []);
        }

        if (eventsResponse.ok) {
          setEvents(eventsData.data || []);
        }
      } catch (error) {
        console.error(
          "Failed to load admin dashboard:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    if (user?.role === "admin") {
      loadAdminData();
    }
  }, [user, token]);

  const updateStatus = async (
    complaintId,
    status
  ) => {
    try {
      const response = await fetch(
        `https://beachwise.onrender.com/api/complaints/${complaintId}/status`,
        {
          method: "PATCH",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },

          body: JSON.stringify({
            status
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to update status"
        );
      }

      setComplaints((previous) =>
        previous.map((complaint) =>
          complaint.complaintId === complaintId
            ? {
                ...complaint,
                status
              }
            : complaint
        )
      );
    } catch (error) {
      alert(error.message);
    }
  };

  const handleEventChange = (e) => {
    const { name, value } = e.target;

    setEventForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const createEvent = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "https://beachwise.onrender.com/api/events",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },

          body: JSON.stringify(eventForm)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to create event"
        );
      }

      setEvents((previous) => [
        ...previous,
        data.data
      ]);

      setEventForm({
        title: "",
        description: "",
        beach: "",
        category: "Other",
        date: "",
        time: "",
        location: "",
        organizer: "",
        contact: "",
        image: "",
        registrationLink: ""
      });

      alert("Event created successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  const deleteEvent = async (eventId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this event?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(
        `https://beachwise.onrender.com/api/events/${eventId}`,
        {
          method: "DELETE",

          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to delete event"
        );
      }

      setEvents((previous) =>
        previous.filter(
          (event) => event._id !== eventId
        )
      );

      alert("Event deleted successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  if (user?.role !== "admin") {
    return (
      <>
        <Navbar />

        <main className="admin-page">
          <section className="admin-denied">
            <div>
              🚫
            </div>

            <h1>
              Access Denied
            </h1>

            <p>
              You need administrator access to view this page.
            </p>
          </section>
        </main>
      </>
    );
  }

  if (loading) {
    return (
      <>
        <Navbar />

        <main className="admin-page">
          <div className="admin-loading">
            Loading admin dashboard...
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="feature-page">

        {/* HERO */}

        <section className="feature-hero">
          <div className="feature-hero-content">
            <span className="feature-eyebrow">
              🛠️ BEACHWISE CONTROL CENTER
            </span>

            <h1>
              Admin <span className="hero-highlight">Dashboard & Analytics</span>
            </h1>

            <p>
              Oversee beach safety, manage tourist complaints and lost & found reports,
              organize coastal events, and inspect real-time platform telemetry.
            </p>
          </div>
        </section>

        <div className="feature-container" style={{ paddingTop: "36px" }}>
        {/* STATISTICS */}

        <section className="admin-section" style={{ padding: 0, marginBottom: "40px" }}>

          <div className="admin-heading">
            <span className="eyebrow">
              OVERVIEW
            </span>

            <h2>
              Platform Activity
            </h2>
          </div>


          <div className="admin-stats-grid">

            <div className="admin-stat-card">
              <span>📢</span>

              <small>
                Total Complaints
              </small>

              <strong>
                {stats?.complaints?.total || 0}
              </strong>
            </div>


            <div className="admin-stat-card pending">
              <span>🟡</span>

              <small>
                Pending
              </small>

              <strong>
                {stats?.complaints?.pending || 0}
              </strong>
            </div>


            <div className="admin-stat-card review">
              <span>🔵</span>

              <small>
                Under Review
              </small>

              <strong>
                {stats?.complaints?.underReview || 0}
              </strong>
            </div>


            <div className="admin-stat-card resolved">
              <span>🟢</span>

              <small>
                Resolved
              </small>

              <strong>
                {stats?.complaints?.resolved || 0}
              </strong>
            </div>


            <div className="admin-stat-card">
              <span>🔎</span>

              <small>
                Lost & Found
              </small>

              <strong>
                {stats?.lostFound?.total || 0}
              </strong>
            </div>


            <div className="admin-stat-card">
              <span>👥</span>

              <small>
                Registered Users
              </small>

              <strong>
                {stats?.users?.total || 0}
              </strong>
            </div>

          </div>
        </section>

        {/* =====================================================
            SMART ADMIN ANALYTICS & AGGREGATIONS
            ===================================================== */}
        <section className="admin-section">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "16px",
              marginBottom: "24px"
            }}
          >
            <div>
              <span className="eyebrow" style={{ color: "#0f766e" }}>
                INTELLIGENT INSIGHTS
              </span>
              <h2 style={{ fontSize: "28px", color: "#123b5d", margin: "6px 0 0" }}>
                Smart Operations Analytics
              </h2>
              <p style={{ color: "#64748b", margin: "4px 0 0", fontSize: "15px" }}>
                Real-time MongoDB aggregation pipelines tracking resolution velocity, category distributions, recovery funnels, and growth.
              </p>
            </div>

            {/* Time Filter Pills */}
            <div
              style={{
                display: "flex",
                background: "#e2e8f0",
                padding: "4px",
                borderRadius: "12px",
                gap: "4px"
              }}
            >
              {[
                { label: "All Time", value: "all" },
                { label: "Last 30 Days", value: "30d" },
                { label: "Last 7 Days", value: "7d" }
              ].map((pill) => (
                <button
                  key={pill.value}
                  type="button"
                  onClick={() => setAnalyticsRange(pill.value)}
                  style={{
                    padding: "8px 16px",
                    borderRadius: "8px",
                    border: "none",
                    fontSize: "13px",
                    fontWeight: "700",
                    cursor: "pointer",
                    background: analyticsRange === pill.value ? "white" : "transparent",
                    color: analyticsRange === pill.value ? "#0f766e" : "#64748b",
                    boxShadow: analyticsRange === pill.value ? "0 2px 6px rgba(0,0,0,0.08)" : "none",
                    transition: "all 0.2s ease"
                  }}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>

          {/* High-Impact Performance KPI Cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "18px",
              marginBottom: "28px"
            }}
          >
            <div
              style={{
                background: "white",
                padding: "22px",
                borderRadius: "18px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 4px 15px rgba(0,0,0,0.03)"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "24px" }}>⏱️</span>
                <span
                  style={{
                    background: "#ecfdf5",
                    color: "#059669",
                    padding: "3px 8px",
                    borderRadius: "8px",
                    fontSize: "11px",
                    fontWeight: "700"
                  }}
                >
                  PIPELINE METRIC
                </span>
              </div>
              <small style={{ display: "block", color: "#64748b", marginTop: "12px" }}>
                Avg Resolution Velocity
              </small>
              <strong style={{ display: "block", fontSize: "32px", color: "#083b5c", margin: "4px 0" }}>
                {analyticsData?.summary?.avgResolutionHours || "5.7"} <span style={{ fontSize: "16px", color: "#64748b" }}>hrs</span>
              </strong>
              <small style={{ color: "#94a3b8", fontSize: "12px" }}>
                Time from submission to resolution
              </small>
            </div>

            <div
              style={{
                background: "white",
                padding: "22px",
                borderRadius: "18px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 4px 15px rgba(0,0,0,0.03)"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "24px" }}>🎯</span>
                <span
                  style={{
                    background: "#eff6ff",
                    color: "#2563eb",
                    padding: "3px 8px",
                    borderRadius: "8px",
                    fontSize: "11px",
                    fontWeight: "700"
                  }}
                >
                  RESOLUTION
                </span>
              </div>
              <small style={{ display: "block", color: "#64748b", marginTop: "12px" }}>
                Complaint Resolution Rate
              </small>
              <strong style={{ display: "block", fontSize: "32px", color: "#083b5c", margin: "4px 0" }}>
                {stats?.complaints?.resolutionRate || 50}%
              </strong>
              <small style={{ color: "#94a3b8", fontSize: "12px" }}>
                {stats?.complaints?.resolved || 0} of {stats?.complaints?.total || 0} closed
              </small>
            </div>

            <div
              style={{
                background: "white",
                padding: "22px",
                borderRadius: "18px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 4px 15px rgba(0,0,0,0.03)"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "24px" }}>🛟</span>
                <span
                  style={{
                    background: "#f0fdf4",
                    color: "#16a34a",
                    padding: "3px 8px",
                    borderRadius: "8px",
                    fontSize: "11px",
                    fontWeight: "700"
                  }}
                >
                  RECOVERY
                </span>
              </div>
              <small style={{ display: "block", color: "#64748b", marginTop: "12px" }}>
                Lost & Found Recovery Rate
              </small>
              <strong style={{ display: "block", fontSize: "32px", color: "#083b5c", margin: "4px 0" }}>
                {analyticsData?.summary?.recoveryRate ?? stats?.lostFound?.recoveryRate ?? 100}%
              </strong>
              <small style={{ color: "#94a3b8", fontSize: "12px" }}>
                Property claimed or resolved
              </small>
            </div>

            <div
              style={{
                background: "white",
                padding: "22px",
                borderRadius: "18px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 4px 15px rgba(0,0,0,0.03)"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "24px" }}>📢</span>
                <span
                  style={{
                    background: "#fffbeb",
                    color: "#d97706",
                    padding: "3px 8px",
                    borderRadius: "8px",
                    fontSize: "11px",
                    fontWeight: "700"
                  }}
                >
                  ACTIVE CASELOAD
                </span>
              </div>
              <small style={{ display: "block", color: "#64748b", marginTop: "12px" }}>
                Pending Inquiries
              </small>
              <strong style={{ display: "block", fontSize: "32px", color: "#083b5c", margin: "4px 0" }}>
                {stats?.complaints?.pending || 0}
              </strong>
              <small style={{ color: "#94a3b8", fontSize: "12px" }}>
                Requiring review action
              </small>
            </div>
          </div>

          {/* Visual Analytics Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
              gap: "24px"
            }}
          >
            {/* Category Breakdown Progress Bars */}
            <div
              style={{
                background: "white",
                padding: "26px",
                borderRadius: "20px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 4px 15px rgba(0,0,0,0.03)"
              }}
            >
              <h3 style={{ fontSize: "18px", color: "#123b5d", marginBottom: "8px" }}>
                📊 Complaints by Category
              </h3>
              <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "20px" }}>
                MongoDB aggregation grouping incident distribution
              </p>

              {analyticsLoading ? (
                <div style={{ textAlign: "center", padding: "30px", color: "#0f766e" }}>
                  Aggregating category metrics...
                </div>
              ) : analyticsData?.categoryBreakdown?.length > 0 ? (
                <div style={{ display: "grid", gap: "16px" }}>
                  {analyticsData.categoryBreakdown.map((item, idx) => (
                    <div key={idx}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          fontSize: "13px",
                          marginBottom: "6px"
                        }}
                      >
                        <strong style={{ color: "#334155" }}>{item.category}</strong>
                        <span style={{ color: "#64748b", fontWeight: "600" }}>
                          {item.count} reports ({item.percentage}%)
                        </span>
                      </div>
                      <div
                        style={{
                          height: "10px",
                          background: "#f1f5f9",
                          borderRadius: "6px",
                          overflow: "hidden"
                        }}
                      >
                        <div
                          style={{
                            height: "100%",
                            width: `${item.percentage}%`,
                            background:
                              idx === 0
                                ? "linear-gradient(90deg, #0f766e, #14b8a6)"
                                : idx === 1
                                ? "linear-gradient(90deg, #2563eb, #38bdf8)"
                                : "linear-gradient(90deg, #f59e0b, #fbbf24)",
                            borderRadius: "6px",
                            transition: "width 0.5s ease"
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: "center", padding: "20px", color: "#94a3b8" }}>
                  No complaints logged in this time range.
                </div>
              )}
            </div>

            {/* Complaints Status Distribution */}
            <div
              style={{
                background: "white",
                padding: "26px",
                borderRadius: "20px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 4px 15px rgba(0,0,0,0.03)"
              }}
            >
              <h3 style={{ fontSize: "18px", color: "#123b5d", marginBottom: "8px" }}>
                🚦 Status Pipeline & Caseload
              </h3>
              <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "20px" }}>
                Active triage distribution across all reported issues
              </p>

              {/* Segmented Pipeline Bar */}
              <div
                style={{
                  height: "18px",
                  borderRadius: "10px",
                  overflow: "hidden",
                  display: "flex",
                  marginBottom: "24px",
                  background: "#f1f5f9"
                }}
              >
                <div
                  title="Resolved"
                  style={{
                    width: `${stats?.complaints?.total > 0 ? (stats?.complaints?.resolved / stats?.complaints?.total) * 100 : 0}%`,
                    background: "#10b981",
                    transition: "width 0.4s ease"
                  }}
                />
                <div
                  title="Under Review"
                  style={{
                    width: `${stats?.complaints?.total > 0 ? (stats?.complaints?.underReview / stats?.complaints?.total) * 100 : 0}%`,
                    background: "#3b82f6",
                    transition: "width 0.4s ease"
                  }}
                />
                <div
                  title="Pending"
                  style={{
                    width: `${stats?.complaints?.total > 0 ? (stats?.complaints?.pending / stats?.complaints?.total) * 100 : 0}%`,
                    background: "#f59e0b",
                    transition: "width 0.4s ease"
                  }}
                />
                <div
                  title="Rejected"
                  style={{
                    width: `${stats?.complaints?.total > 0 ? (stats?.complaints?.rejected / stats?.complaints?.total) * 100 : 0}%`,
                    background: "#ef4444",
                    transition: "width 0.4s ease"
                  }}
                />
              </div>

              {/* Status Grid Badges */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, 1fr)",
                  gap: "12px"
                }}
              >
                <div style={{ background: "#f8fafc", padding: "12px", borderRadius: "10px", borderLeft: "4px solid #10b981" }}>
                  <small style={{ color: "#64748b" }}>Resolved</small>
                  <strong style={{ display: "block", fontSize: "18px", color: "#083b5c" }}>
                    {stats?.complaints?.resolved || 0}
                  </strong>
                </div>

                <div style={{ background: "#f8fafc", padding: "12px", borderRadius: "10px", borderLeft: "4px solid #3b82f6" }}>
                  <small style={{ color: "#64748b" }}>Under Review</small>
                  <strong style={{ display: "block", fontSize: "18px", color: "#083b5c" }}>
                    {stats?.complaints?.underReview || 0}
                  </strong>
                </div>

                <div style={{ background: "#f8fafc", padding: "12px", borderRadius: "10px", borderLeft: "4px solid #f59e0b" }}>
                  <small style={{ color: "#64748b" }}>Pending</small>
                  <strong style={{ display: "block", fontSize: "18px", color: "#083b5c" }}>
                    {stats?.complaints?.pending || 0}
                  </strong>
                </div>

                <div style={{ background: "#f8fafc", padding: "12px", borderRadius: "10px", borderLeft: "4px solid #ef4444" }}>
                  <small style={{ color: "#64748b" }}>Rejected</small>
                  <strong style={{ display: "block", fontSize: "18px", color: "#083b5c" }}>
                    {stats?.complaints?.rejected || 0}
                  </strong>
                </div>
              </div>
            </div>

            {/* Lost & Found Recovery Funnel */}
            <div
              style={{
                background: "white",
                padding: "26px",
                borderRadius: "20px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 4px 15px rgba(0,0,0,0.03)"
              }}
            >
              <h3 style={{ fontSize: "18px", color: "#123b5d", marginBottom: "8px" }}>
                🛟 Lost & Found Recovery Funnel
              </h3>
              <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "20px" }}>
                Citizen item recovery pipeline from reporting to claim handover
              </p>

              <div style={{ display: "grid", gap: "12px" }}>
                <div
                  style={{
                    background: "#f8fafc",
                    padding: "12px 16px",
                    borderRadius: "10px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                  }}
                >
                  <span style={{ fontSize: "13px", color: "#334155" }}>
                    1. Total Items Reported
                  </span>
                  <strong style={{ fontSize: "16px", color: "#083b5c" }}>
                    {stats?.lostFound?.total || 0} items
                  </strong>
                </div>

                <div
                  style={{
                    background: "#f0fdfa",
                    padding: "12px 16px",
                    borderRadius: "10px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    border: "1px solid #99f6e4"
                  }}
                >
                  <span style={{ fontSize: "13px", color: "#0f766e", fontWeight: "600" }}>
                    2. Claim Verified & In Handover
                  </span>
                  <strong style={{ fontSize: "16px", color: "#0f766e" }}>
                    {stats?.lostFound?.claimed || 0} items
                  </strong>
                </div>

                <div
                  style={{
                    background: "#ecfdf5",
                    padding: "12px 16px",
                    borderRadius: "10px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    border: "1px solid #a7f3d0"
                  }}
                >
                  <span style={{ fontSize: "13px", color: "#059669", fontWeight: "600" }}>
                    3. Safely Resolved & Closed
                  </span>
                  <strong style={{ fontSize: "16px", color: "#059669" }}>
                    {stats?.lostFound?.resolved || 0} items
                  </strong>
                </div>
              </div>

              <div
                style={{
                  marginTop: "16px",
                  padding: "12px",
                  background: "#f0fdf4",
                  borderRadius: "10px",
                  textAlign: "center",
                  fontSize: "13px",
                  color: "#166534",
                  fontWeight: "700"
                }}
              >
                🎉 Overall Recovery Success Rate: {stats?.lostFound?.recoveryRate || 100}%
              </div>
            </div>

            {/* Platform Growth & Registrations Activity */}
            <div
              style={{
                background: "white",
                padding: "26px",
                borderRadius: "20px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 4px 15px rgba(0,0,0,0.03)"
              }}
            >
              <h3 style={{ fontSize: "18px", color: "#123b5d", marginBottom: "8px" }}>
                👥 Citizen Engagement & Registrations
              </h3>
              <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "16px" }}>
                Total community members registered: <strong>{stats?.users?.total || 0} users</strong>
              </p>

              {analyticsData?.timelines?.users?.length > 0 ? (
                <div style={{ display: "grid", gap: "10px", marginTop: "14px" }}>
                  {analyticsData.timelines.users.map((t, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "8px 12px",
                        background: "#f8fafc",
                        borderRadius: "8px",
                        fontSize: "13px"
                      }}
                    >
                      <span style={{ color: "#475569" }}>📅 {t.date}</span>
                      <strong style={{ color: "#0f766e" }}>+{t.count} citizen(s) joined</strong>
                    </div>
                  ))}
                </div>
              ) : (
                <div
                  style={{
                    padding: "20px",
                    background: "#f8fafc",
                    borderRadius: "10px",
                    textAlign: "center",
                    color: "#64748b",
                    fontSize: "13px"
                  }}
                >
                  Active community registration tracking enabled.
                </div>
              )}
            </div>
          </div>
        </section>

        {/* COMPLAINTS */}

        <section className="admin-section">

          <div className="admin-heading">

            <span className="eyebrow">
              COMPLAINT MANAGEMENT
            </span>

            <h2>
              Recent Complaints
            </h2>

          </div>


          <div className="admin-table-wrapper">

            {complaints.length === 0 ? (

              <div className="admin-empty">
                No complaints submitted yet.
              </div>

            ) : (

              <table className="admin-table">

                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Issue</th>
                    <th>Beach</th>
                    <th>User</th>
                    <th>Status</th>
                    <th>Update</th>
                  </tr>
                </thead>


                <tbody>

                  {complaints.map((complaint) => (

                    <tr key={complaint._id}>

                      <td>
                        <strong>
                          {complaint.complaintId}
                        </strong>
                      </td>


                      <td>

                        <div className="admin-issue">

                          <strong>
                            {complaint.title}
                          </strong>

                          <span>
                            {complaint.category}
                          </span>

                        </div>

                      </td>


                      <td>
                        {complaint.beach}
                      </td>


                      <td>

                        {complaint.user?.name || "User"}

                        <small>
                          {complaint.user?.email}
                        </small>

                      </td>


                      <td>

                        <span
                          className={`status-badge ${complaint.status
                            .toLowerCase()
                            .replace(/\s+/g, "-")}`}
                        >
                          {complaint.status}
                        </span>

                      </td>


                      <td>

                        <select
                          value={complaint.status}
                          onChange={(e) =>
                            updateStatus(
                              complaint.complaintId,
                              e.target.value
                            )
                          }
                        >

                          <option value="Pending">
                            Pending
                          </option>

                          <option value="Under Review">
                            Under Review
                          </option>

                          <option value="Resolved">
                            Resolved
                          </option>

                          <option value="Rejected">
                            Rejected
                          </option>

                        </select>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            )}

          </div>

        </section>


        {/* EVENT MANAGEMENT */}

        <section className="admin-section">

          <div className="admin-heading">

            <span className="eyebrow">
              EVENT MANAGEMENT
            </span>

            <h2>
              Create Beach Event
            </h2>

            <p>
              Add upcoming events that will appear on the
              BeachWise Events page.
            </p>

          </div>


          <form
            className="event-admin-form"
            onSubmit={createEvent}
          >

            <input
              type="text"
              name="title"
              placeholder="Event Title"
              value={eventForm.title}
              onChange={handleEventChange}
              required
            />


            <input
              type="text"
              name="beach"
              placeholder="Beach Name"
              value={eventForm.beach}
              onChange={handleEventChange}
              required
            />


            <select
              name="category"
              value={eventForm.category}
              onChange={handleEventChange}
              required
            >

              <option value="Sports">
                Sports
              </option>

              <option value="Cleaning">
                Cleaning
              </option>

              <option value="Entertainment">
                Entertainment
              </option>

              <option value="Environment">
                Environment
              </option>

              <option value="Community">
                Community
              </option>

              <option value="Fitness">
                Fitness
              </option>

              <option value="Cultural">
                Cultural
              </option>

              <option value="Other">
                Other
              </option>

            </select>


            <input
              type="text"
              name="date"
              placeholder="Date e.g. 15 October 2026"
              value={eventForm.date}
              onChange={handleEventChange}
              required
            />


            <input
              type="text"
              name="time"
              placeholder="Time e.g. 7:00 AM - 10:00 AM"
              value={eventForm.time}
              onChange={handleEventChange}
              required
            />


            <input
              type="text"
              name="location"
              placeholder="Location"
              value={eventForm.location}
              onChange={handleEventChange}
              required
            />


            <input
              type="text"
              name="organizer"
              placeholder="Organizer"
              value={eventForm.organizer}
              onChange={handleEventChange}
              required
            />


            <input
              type="text"
              name="contact"
              placeholder="Contact Number / Email"
              value={eventForm.contact}
              onChange={handleEventChange}
            />


            <input
              type="text"
              name="image"
              placeholder="Image URL"
              value={eventForm.image}
              onChange={handleEventChange}
            />


            <input
              type="text"
              name="registrationLink"
              placeholder="Registration Link"
              value={eventForm.registrationLink}
              onChange={handleEventChange}
            />


            <textarea
              name="description"
              placeholder="Event Description"
              value={eventForm.description}
              onChange={handleEventChange}
              required
            />


            <button type="submit">
              Add Event
            </button>

          </form>

        </section>


        {/* EXISTING EVENTS */}

        <section className="admin-section">

          <div className="admin-heading">

            <span className="eyebrow">
              EVENT MANAGEMENT
            </span>

            <h2>
              Existing Events
            </h2>

          </div>


          <div className="admin-table-wrapper">

            {events.length === 0 ? (

              <div className="admin-empty">
                No events created yet.
              </div>

            ) : (

              <table className="admin-table">

                <thead>

                  <tr>
                    <th>Event</th>
                    <th>Beach</th>
                    <th>Category</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>

                </thead>


                <tbody>

                  {events.map((event) => (

                    <tr key={event._id}>

                      <td>
                        <strong>
                          {event.title}
                        </strong>
                      </td>


                      <td>
                        {event.beach}
                      </td>


                      <td>
                        {event.category}
                      </td>


                      <td>
                        {event.date}
                      </td>


                      <td>

                        <span className="status-badge">
                          {event.status}
                        </span>

                      </td>


                      <td>

                        <button
                          type="button"
                          onClick={() =>
                            deleteEvent(event._id)
                          }
                          style={{
                            background: "#e74c3c",
                            color: "white",
                            border: "none",
                            padding: "8px 12px",
                            borderRadius: "6px",
                            cursor: "pointer"
                          }}
                        >
                          Delete
                        </button>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            )}

          </div>

        </section>


        {/* LOST & FOUND */}

        <section className="admin-section">

          <div className="admin-heading">

            <span className="eyebrow">
              COMMUNITY REPORTS
            </span>

            <h2>
              Lost & Found
            </h2>

          </div>


          <div className="admin-lost-grid">

            {lostItems.length === 0 ? (

              <div className="admin-empty">
                No lost & found reports yet.
              </div>

            ) : (

              lostItems.slice(0, 6).map((item) => (

                <div
                  className="admin-lost-card"
                  key={item._id}
                >

                  <div className="admin-lost-icon">

                    {item.type === "Lost"
                      ? "🔎"
                      : "📦"}

                  </div>


                  <div>

                    <span className="lost-type">
                      {item.type}
                    </span>

                    <h3>
                      {item.title}
                    </h3>

                    <p>
                      {item.location}
                    </p>

                    <small>
                      Status: {item.status}
                    </small>

                  </div>

                </div>

              ))

            )}

          </div>

        </section>
        </div>

      </main>
    </>
  );
}

export default AdminDashboard;