import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import "../styles/dashboard.css";

function Dashboard() {
  const { user } = useAuth();

  const [lostItems, setLostItems] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    const fetchActivity = async () => {
      try {
        const headers = {
          Authorization: `Bearer ${token}`
        };

        const [lostResponse, complaintResponse] = await Promise.all([
          fetch("https://beachwise.onrender.com/api/lost-items/my", { headers }),
          fetch("https://beachwise.onrender.com/api/complaints/my", { headers })
        ]);

        const lostData = await lostResponse.json();
        const complaintData = await complaintResponse.json();

        if (lostResponse.ok) {
          setLostItems(lostData.data || []);
        }

        if (complaintResponse.ok) {
          setComplaints(complaintData.data || []);
        }
      } catch (error) {
        console.error("Failed to load dashboard activity:", error);
      } finally {
        setLoading(false);
      }
    };

    if (user && token) {
      fetchActivity();
    }
  }, [user]);

  const userId = user?._id || user?.id;

  const myLostItems = lostItems.filter(
    (item) => (item.user?._id || item.user || "").toString() === userId?.toString()
  );

  const claimedItems = lostItems.filter(
    (item) =>
      item.claimedBy &&
      (item.claimedBy?._id || item.claimedBy).toString() === userId?.toString()
  );

  return (
    <>
      <Navbar />

      <main className="feature-page">

        {/* HERO */}

        <section className="feature-hero">
          <div className="feature-hero-content">
            <span className="feature-eyebrow">
              🏖️ MY BEACHWISE
            </span>

            <h1>
              Welcome back, <span className="hero-highlight">{user?.name?.split(" ")[0]} 👋</span>
            </h1>

            <p>
              Manage your beach activities, track your reports, view claimed belongings
              and review community contributions from one unified coastal portal.
            </p>
          </div>
        </section>

        <div className="feature-container" style={{ paddingTop: "36px" }}>
        {/* QUICK ACTIONS */}

        <section className="dashboard-section" style={{ padding: 0, marginBottom: "40px" }}>

          <div className="dashboard-heading">

            <span className="eyebrow">
              QUICK ACTIONS
            </span>

            <h2>
              What would you like to do?
            </h2>

          </div>


          <div className="dashboard-actions">

            <Link
              to="/beaches"
              className="dashboard-action-card"
            >
              <span className="dashboard-action-icon">
                🌊
              </span>

              <div>
                <h3>
                  Explore Beaches
                </h3>

                <p>
                  Discover beaches and plan your next visit.
                </p>
              </div>

              <span className="action-arrow">
                →
              </span>
            </Link>


            <Link
              to="/lost-found"
              className="dashboard-action-card"
            >
              <span className="dashboard-action-icon">
                🔎
              </span>

              <div>
                <h3>
                  Lost & Found
                </h3>

                <p>
                  Report lost items or help someone find theirs.
                </p>
              </div>

              <span className="action-arrow">
                →
              </span>
            </Link>


            <Link
              to="/complaints"
              className="dashboard-action-card"
            >
              <span className="dashboard-action-icon">
                📢
              </span>

              <div>
                <h3>
                  Report a Beach Issue
                </h3>

                <p>
                  Help keep beaches clean, safe and enjoyable.
                </p>
              </div>

              <span className="action-arrow">
                →
              </span>
            </Link>


            <Link
              to="/safety"
              className="dashboard-action-card"
            >
              <span className="dashboard-action-icon">
                🛟
              </span>

              <div>
                <h3>
                  Safety Guide
                </h3>

                <p>
                  Check important beach safety information.
                </p>
              </div>

              <span className="action-arrow">
                →
              </span>
            </Link>

          </div>

        </section>


        {/* ACTIVITY */}

        <section className="dashboard-section">

          <div className="dashboard-heading">

            <span className="eyebrow">
              YOUR ACTIVITY
            </span>

            <h2>
              Your BeachWise Activity
            </h2>

            <p>
              Track your reports and community contributions.
            </p>

          </div>


          <div className="activity-grid">

            {/* LOST */}

            <div className="activity-card">

              <div className="activity-icon">
                🔎
              </div>

              <div>

                <span>
                  LOST & FOUND
                </span>

                <strong>
                  {loading ? "..." : myLostItems.length}
                </strong>

                <p>
                  Items reported
                </p>

              </div>

            </div>


            {/* COMPLAINTS */}

            <div className="activity-card">

              <div className="activity-icon">
                📢
              </div>

              <div>

                <span>
                  COMPLAINTS
                </span>

                <strong>
                  {loading ? "..." : complaints.length}
                </strong>

                <p>
                  Issues reported
                </p>

              </div>

            </div>


            {/* CLAIMS */}

            <div className="activity-card">

              <div className="activity-icon">
                🤝
              </div>

              <div>

                <span>
                  CLAIMS
                </span>

                <strong>
                  {loading ? "..." : claimedItems.length}
                </strong>

                <p>
                  Items claimed
                </p>

              </div>

            </div>

          </div>

        </section>


        {/* RECENT COMPLAINTS */}

        {complaints.length > 0 && (

          <section className="dashboard-section">

            <div className="dashboard-heading">

              <span className="eyebrow">
                RECENT REPORTS
              </span>

              <h2>
                Your Recent Complaints
              </h2>

            </div>


            <div className="dashboard-actions">

              {complaints.slice(0, 3).map((complaint) => (

                <div
                  className="dashboard-action-card"
                  key={complaint._id}
                >

                  <span className="dashboard-action-icon">
                    📢
                  </span>

                  <div>

                    <h3>
                      {complaint.title}
                    </h3>

                    <p>
                      {complaint.beach}
                    </p>

                    <small>
                      Status: {complaint.status}
                    </small>

                  </div>

                </div>

              ))}

            </div>

          </section>

        )}


        {/* PROFILE */}

        <section className="dashboard-profile">

          <div className="profile-avatar">
            {user?.name?.charAt(0)?.toUpperCase()}
          </div>

          <div className="profile-info">

            <span className="eyebrow">
              YOUR ACCOUNT
            </span>

            <h2>
              {user?.name}
            </h2>

            <p>
              {user?.email}
            </p>

          </div>

        </section>
        </div>

      </main>
    </>
  );
}

export default Dashboard;