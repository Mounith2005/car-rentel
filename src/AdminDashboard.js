import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [cars, setCars] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, carsRes, bookingsRes] = await Promise.all([
          axios.get("/api/admin/users"),
          axios.get("/api/admin/cars"),
          axios.get("/api/bookings")
        ]);
        setUsers(usersRes.data);
        setCars(carsRes.data);
        setBookings(bookingsRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const today = new Date();
  const activeBookings = bookings.filter(b => new Date(b.toDate) >= today && new Date(b.fromDate) <= today);
  const pendingBookings = bookings.filter(b => b.paymentStatus === "pending" || !b.adminApproved);
  const totalRevenue = bookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);
  const paidRevenue = bookings.filter(b => b.paymentStatus === "fully_paid" || b.paymentStatus === "advance_paid")
    .reduce((sum, b) => sum + (b.totalAmount || 0), 0);

  const quickActions = [
    { title: "Manage Cars", icon: "🚗", link: "/admin/cars", color: "#1f5eff" },
    { title: "View Bookings", icon: "📋", link: "/admin/bookings", color: "#10b981" },
    { title: "Analytics", icon: "📊", link: "/admin/analytics", color: "#f59e0b" },
    { title: "Settings", icon: "⚙️", link: "/admin/settings", color: "#8b5cf6" },
  ];

  return (
    <div className="admin-dashboard-page">
      <div className="admin-dashboard-shell">
        <section className="admin-hero">
          <div>
            <p className="eyebrow">Admin Control Center</p>
            <h1>Manage your fleet & operations</h1>
            <p className="subhead">
              Monitor bookings, revenue, and fleet status across Tamil Nadu from one unified dashboard.
            </p>
          </div>
        </section>

        <section className="admin-stats-grid">
          <article className="admin-stat-card">
            <p>Total Users</p>
            <h3>{users.length}</h3>
            <span>Registered accounts</span>
          </article>
          <article className="admin-stat-card">
            <p>Fleet Size</p>
            <h3>{cars.length}</h3>
            <span>Available vehicles</span>
          </article>
          <article className="admin-stat-card">
            <p>Active Bookings</p>
            <h3>{activeBookings.length}</h3>
            <span>Currently on road</span>
          </article>
          <article className="admin-stat-card">
            <p>Pending Approvals</p>
            <h3>{pendingBookings.length}</h3>
            <span>Requires attention</span>
          </article>
          <article className="admin-stat-card highlight">
            <p>Total Revenue</p>
            <h3>₹{totalRevenue.toLocaleString()}</h3>
            <span>All-time bookings</span>
          </article>
          <article className="admin-stat-card highlight">
            <p>Paid Revenue</p>
            <h3>₹{paidRevenue.toLocaleString()}</h3>
            <span>Confirmed payments</span>
          </article>
        </section>

        <section className="admin-quick-actions">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Quick Access</p>
              <h2>Navigate to management tools</h2>
            </div>
          </div>
          <div className="admin-actions-grid">
            {quickActions.map((action) => (
              <Link key={action.title} to={action.link} className="admin-action-card">
                <span className="icon" style={{ background: `${action.color}15`, color: action.color }}>
                  {action.icon}
                </span>
                <h3>{action.title}</h3>
              </Link>
            ))}
          </div>
        </section>

        <section className="admin-tables-section">
          <div className="admin-table-card">
            <div className="admin-table-header">
              <h2>Users ({users.length})</h2>
              <span className="pill subtle">All registered</span>
            </div>
            {loading ? (
              <p style={{ textAlign: "center", padding: "20px", color: "#6b7280" }}>Loading users...</p>
            ) : users.length === 0 ? (
              <p style={{ textAlign: "center", padding: "20px", color: "#6b7280" }}>No users found</p>
            ) : (
              <div className="admin-table-wrapper">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Username</th>
                      <th>Email</th>
                      <th>Phone</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u._id}>
                        <td>{u.fullName || "-"}</td>
                        <td>{u.username}</td>
                        <td>{u.email || "-"}</td>
                        <td>{u.phone || "-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="admin-table-card">
            <div className="admin-table-header">
              <h2>Fleet ({cars.length})</h2>
              <Link to="/admin/cars" className="text-link">Manage →</Link>
            </div>
            {loading ? (
              <p style={{ textAlign: "center", padding: "20px", color: "#6b7280" }}>Loading cars...</p>
            ) : cars.length === 0 ? (
              <p style={{ textAlign: "center", padding: "20px", color: "#6b7280" }}>No cars in fleet</p>
            ) : (
              <div className="admin-table-wrapper">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Car</th>
                      <th>Rent/Day</th>
                      <th>Top Speed</th>
                      <th>Mileage</th>
                      <th>Seater</th>
                      <th>Image</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cars.map((c) => (
                      <tr key={c._id}>
                        <td><strong>{c.name}</strong></td>
                        <td>₹{c.rent}</td>
                        <td>{c.topSpeed}</td>
                        <td>{c.mileage}</td>
                        <td>{c.seater}</td>
                        <td>
                          {c.image ? (
                            <img src={c.image} alt={c.name} className="admin-car-thumb" />
                          ) : (
                            <span style={{ color: "#9ca3af" }}>—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default AdminDashboard;
