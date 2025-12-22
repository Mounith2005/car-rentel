import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";

const membershipPerks = [
  { label: "Zero security deposit", icon: "✅" },
  { label: "Priority roadside help", icon: "⚡" },
  { label: "Complimentary car swap", icon: "🔁" },
];

const preferenceToggles = [
  {
    label: "Ride reminders",
    status: "Enabled",
    description: "SMS + WhatsApp alerts 1 hour before pickup",
  },
  {
    label: "Weekly offers",
    status: "Enabled",
    description: "Personalised deals for weekend drives",
  },
  {
    label: "Trip reports",
    status: "Email only",
    description: "Detailed invoices after every drive",
  },
];

const formatDate = (date) => {
  if (!date) return "-";
  try {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "-";
  }
};

function Profile({ username }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("/api/bookings");
        setBookings(res.data.filter((b) => b.user === username));
      } catch (e) {
        setError("Failed to load bookings");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [username]);

  const today = useMemo(() => new Date(), []);
  const upcomingTrips = useMemo(
    () => bookings.filter((b) => new Date(b.fromDate) >= today),
    [bookings, today]
  );
  const completedTrips = useMemo(
    () => bookings.filter((b) => new Date(b.fromDate) < today),
    [bookings, today]
  );
  const lastTrip = completedTrips[0];
  const travelDays = bookings.reduce((acc, b) => {
    const start = new Date(b.fromDate);
    const end = new Date(b.toDate);
    const diff = Math.round((end - start) / (1000 * 60 * 60 * 24)) || 1;
    return acc + Math.max(diff, 1);
  }, 0);

  const statCards = [
    { label: "Total trips", value: bookings.length || "0", helper: "Completed drives" },
    { label: "Upcoming trips", value: upcomingTrips.length || "0", helper: "Confirmed" },
    { label: "Travel days", value: travelDays || "0", helper: "This year" },
    { label: "Last trip", value: lastTrip ? lastTrip.carName : "—", helper: lastTrip ? formatDate(lastTrip.toDate) : "No history" },
  ];

  const sortedBookings = [...bookings].sort(
    (a, b) => new Date(b.fromDate) - new Date(a.fromDate)
  );

  return (
    <div className="profile-page">
      <div className="profile-shell">
        <section className="profile-hero">
          <div>
            <p className="eyebrow">Welcome back, {username || "traveller"}</p>
            <h1>All your drives, neatly organised.</h1>
            <p className="subhead">
              Track your bookings, membership perks, and concierge settings without digging through emails.
            </p>
            <div className="profile-hero-actions">
              <button className="btn primary" onClick={() => (window.location.href = "/Booking")}>
                Book another ride
              </button>
              <button className="btn ghost" onClick={() => (window.location.href = "/contact")}>
                Need concierge help?
              </button>
            </div>
          </div>
          <div className="profile-membership">
            <span className="pill">Elite member</span>
            <h3>Concierge Collection</h3>
            <p>Exclusive upgrades, faster support, curated itineraries.</p>
            <ul>
              {membershipPerks.map((perk) => (
                <li key={perk.label}>
                  <span>{perk.icon}</span>
                  {perk.label}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="profile-stats-grid">
          {statCards.map((stat) => (
            <article key={stat.label} className="profile-stat-card">
              <p>{stat.label}</p>
              <h3>{stat.value}</h3>
              <span>{stat.helper}</span>
            </article>
          ))}
        </section>

        <section className="profile-panels">
          <div className="profile-card">
            <div className="profile-card-header">
              <h2>Account snapshot</h2>
              <button className="text-link" onClick={() => (window.location.href = "/contact")}>
                Edit details
              </button>
            </div>
            <div className="profile-account-grid">
              <div>
                <p className="label">Username</p>
                <p className="value">{username || "—"}</p>
              </div>
              <div>
                <p className="label">Membership tier</p>
                <p className="value">Concierge</p>
              </div>
              <div>
                <p className="label">Default pickup city</p>
                <p className="value">{bookings[0]?.pickupCity || "Coimbatore"}</p>
              </div>
              <div>
                <p className="label">Support line</p>
                <p className="value">+91 800 123 9090</p>
              </div>
            </div>
          </div>

          <div className="profile-card">
            <div className="profile-card-header">
              <h2>Travel preferences</h2>
              <span className="pill subtle">Auto-synced</span>
            </div>
            <ul className="profile-preferences">
              {preferenceToggles.map((pref) => (
                <li key={pref.label}>
                  <div>
                    <strong>{pref.label}</strong>
                    <p>{pref.description}</p>
                  </div>
                  <span>{pref.status}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="profile-bookings">
          <div className="profile-card-header">
            <h2>Your bookings</h2>
            {loading && <span className="pill subtle">Fetching trips…</span>}
            {error && <span className="pill danger">{error}</span>}
          </div>

          {!loading && sortedBookings.length === 0 && (
            <div className="profile-empty">
              <p>No bookings yet. Start your first trip!</p>
              <button className="btn primary" onClick={() => (window.location.href = "/Booking")}>
                Explore cars
              </button>
            </div>
          )}

          <ul className="profile-booking-list">
            {sortedBookings.map((b) => {
              const isUpcoming = new Date(b.fromDate) >= today;
              return (
                <li key={b._id} className="profile-booking-card">
                  <div>
                    <p className="label">Car</p>
                    <h3>{b.carName}</h3>
                  </div>
                  <div>
                    <p className="label">Pickup</p>
                    <p className="value">{formatDate(b.fromDate)}</p>
                  </div>
                  <div>
                    <p className="label">Drop-off</p>
                    <p className="value">{formatDate(b.toDate)}</p>
                  </div>
                  <div>
                    <p className="label">Status</p>
                    <span className={`pill ${isUpcoming ? "success" : "subtle"}`}>
                      {isUpcoming ? "Upcoming" : "Completed"}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}

export default Profile;