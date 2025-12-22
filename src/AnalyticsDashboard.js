import React, { useState, useEffect } from "react";
import axios from "axios";

function AnalyticsDashboard() {
  const [analytics, setAnalytics] = useState({
    totalBookings: 0,
    totalRevenue: 0,
    paidRevenue: 0,
    advanceCollected: 0,
    activeBookings: 0,
    completedBookings: 0,
    pendingBookings: 0,
    totalCars: 0,
    monthlyBookings: [],
    popularCars: [],
    revenueByMonth: [],
    avgDuration: 0
  });
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState("30"); // days

  useEffect(() => {
    fetchAnalytics();
  }, [dateRange]);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const [bookingsResponse, carsResponse] = await Promise.all([
        axios.get("/api/bookings"),
        axios.get("/api/cars")
      ]);

      const bookings = bookingsResponse.data;
      const cars = carsResponse.data;

      // Calculate analytics
      const totalBookings = bookings.length;
      const activeBookings = bookings.filter(b => b.status === "confirmed").length;
      const completedBookings = bookings.filter(b => b.status === "completed").length;
      const pendingBookings = bookings.filter(b => b.status === "pending" && !b.adminApproved).length;
      const totalCars = cars.length;
      
      // Calculate total revenue using actual booking amounts
      const totalRevenue = bookings.reduce((sum, booking) => {
        return sum + (booking.totalAmount || 0);
      }, 0);
      
      // Calculate paid revenue (advance + full payments)
      const paidRevenue = bookings
        .filter(b => b.paymentStatus === "advance_paid" || b.paymentStatus === "fully_paid")
        .reduce((sum, booking) => sum + (booking.totalAmount || 0), 0);
      
      // Calculate advance payments collected
      const advanceCollected = bookings
        .filter(b => b.paymentStatus === "advance_paid" || b.paymentStatus === "fully_paid")
        .reduce((sum, booking) => sum + (booking.advanceAmount || 0), 0);

      // Popular cars
      const carBookings = {};
      bookings.forEach(booking => {
        carBookings[booking.carName] = (carBookings[booking.carName] || 0) + 1;
      });
      const popularCars = Object.entries(carBookings)
        .map(([name, count]) => ({ name, bookings: count }))
        .sort((a, b) => b.bookings - a.bookings)
        .slice(0, 5);

      // Monthly bookings (last 6 months)
      const monthlyBookings = [];
      for (let i = 5; i >= 0; i--) {
        const date = new Date();
        date.setMonth(date.getMonth() - i);
        const month = date.toLocaleDateString("en-IN", { month: "short", year: "numeric" });
        const monthBookings = bookings.filter(booking => {
          const bookingDate = new Date(booking.createdAt);
          return bookingDate.getMonth() === date.getMonth() && bookingDate.getFullYear() === date.getFullYear();
        }).length;
        monthlyBookings.push({ month, bookings: monthBookings });
      }

      // Revenue by month (using actual booking amounts)
      const revenueByMonth = [];
      for (let i = 5; i >= 0; i--) {
        const date = new Date();
        date.setMonth(date.getMonth() - i);
        const month = date.toLocaleDateString("en-IN", { month: "short", year: "numeric" });
        const monthRevenue = bookings.filter(booking => {
          const bookingDate = new Date(booking.createdAt);
          return bookingDate.getMonth() === date.getMonth() && bookingDate.getFullYear() === date.getFullYear();
        }).reduce((sum, booking) => {
          return sum + (booking.totalAmount || 0);
        }, 0);
        revenueByMonth.push({ month, revenue: monthRevenue });
      }

      // Calculate average booking duration
      const totalDays = bookings.reduce((sum, booking) => {
        const days = Math.ceil((new Date(booking.toDate) - new Date(booking.fromDate)) / (1000 * 60 * 60 * 24));
        return sum + Math.max(days, 1);
      }, 0);
      const avgDuration = totalBookings > 0 ? (totalDays / totalBookings).toFixed(1) : 0;

      setAnalytics({
        totalBookings,
        totalRevenue,
        paidRevenue,
        advanceCollected,
        activeBookings,
        completedBookings,
        pendingBookings,
        totalCars,
        monthlyBookings,
        popularCars,
        revenueByMonth,
        avgDuration
      });
    } catch (error) {
      console.error("Error fetching analytics:", error);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="analytics-page">
        <div className="analytics-shell">
          <div style={{ textAlign: "center", padding: "60px 20px" }}>
            <p style={{ color: "#6b7280", fontSize: "16px" }}>Loading analytics...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="analytics-page">
      <div className="analytics-shell">
        <section className="analytics-hero">
          <div>
            <p className="eyebrow">Business Intelligence</p>
            <h1>Analytics Dashboard</h1>
            <p className="subhead">
              Track performance, revenue, and fleet utilization across Tamil Nadu operations.
            </p>
          </div>
          <select
            className="analytics-date-select"
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          >
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
            <option value="365">Last year</option>
          </select>
        </section>

        {/* Key Metrics */}
        <section className="analytics-stats-grid">
          <article className="analytics-stat-card highlight">
            <p>Total Revenue</p>
            <h3>₹{analytics.totalRevenue.toLocaleString('en-IN')}</h3>
            <span>All-time bookings</span>
          </article>
          <article className="analytics-stat-card highlight">
            <p>Paid Revenue</p>
            <h3>₹{analytics.paidRevenue.toLocaleString('en-IN')}</h3>
            <span>Confirmed payments</span>
          </article>
          <article className="analytics-stat-card">
            <p>Total Bookings</p>
            <h3>{analytics.totalBookings}</h3>
            <span>All bookings</span>
          </article>
          <article className="analytics-stat-card">
            <p>Active Trips</p>
            <h3>{analytics.activeBookings}</h3>
            <span>Currently on road</span>
          </article>
          <article className="analytics-stat-card">
            <p>Completed Trips</p>
            <h3>{analytics.completedBookings}</h3>
            <span>Finished bookings</span>
          </article>
          <article className="analytics-stat-card">
            <p>Pending Approvals</p>
            <h3>{analytics.pendingBookings}</h3>
            <span>Requires attention</span>
          </article>
          <article className="analytics-stat-card">
            <p>Advance Collected</p>
            <h3>₹{analytics.advanceCollected.toLocaleString('en-IN')}</h3>
            <span>Advance payments</span>
          </article>
          <article className="analytics-stat-card">
            <p>Fleet Size</p>
            <h3>{analytics.totalCars}</h3>
            <span>Available vehicles</span>
          </article>
        </section>

        <section className="analytics-charts-section">
          {/* Monthly Bookings Chart */}
          <div className="analytics-chart-card">
            <div className="analytics-chart-header">
              <div>
                <p className="eyebrow">Trend Analysis</p>
                <h2>Bookings Trend (Last 6 Months)</h2>
              </div>
            </div>
            <div className="analytics-chart-container">
              {analytics.monthlyBookings.map((item, index) => {
                const maxBookings = Math.max(...analytics.monthlyBookings.map(m => m.bookings), 1);
                const height = maxBookings > 0 ? (item.bookings / maxBookings) * 280 : 0;
                return (
                  <div key={index} className="analytics-chart-bar">
                    <div
                      className="analytics-bar-fill"
                      style={{
                        height: `${height}px`,
                        background: "linear-gradient(to top, #1f5eff, #6c8cff)",
                      }}
                    />
                    <div className="analytics-bar-label">{item.month}</div>
                    <div className="analytics-bar-value">{item.bookings}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Revenue Chart */}
          <div className="analytics-chart-card">
            <div className="analytics-chart-header">
              <div>
                <p className="eyebrow">Revenue Analysis</p>
                <h2>Revenue Trend (Last 6 Months)</h2>
              </div>
            </div>
            <div className="analytics-chart-container">
              {analytics.revenueByMonth.map((item, index) => {
                const maxRevenue = Math.max(...analytics.revenueByMonth.map(m => m.revenue), 1);
                const height = maxRevenue > 0 ? (item.revenue / maxRevenue) * 280 : 0;
                return (
                  <div key={index} className="analytics-chart-bar">
                    <div
                      className="analytics-bar-fill"
                      style={{
                        height: `${height}px`,
                        background: "linear-gradient(to top, #10b981, #34d399)",
                      }}
                    />
                    <div className="analytics-bar-label">{item.month}</div>
                    <div className="analytics-bar-value">₹{item.revenue.toLocaleString('en-IN')}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="analytics-insights-section">
          {/* Popular Cars */}
          <div className="analytics-insight-card">
            <div className="analytics-chart-header">
              <div>
                <p className="eyebrow">Fleet Performance</p>
                <h2>Most Popular Cars</h2>
              </div>
            </div>
            <div className="analytics-popular-cars">
              {analytics.popularCars.length > 0 ? (
                analytics.popularCars.map((car, index) => (
                  <div key={index} className="analytics-popular-car-item">
                    <div className="analytics-car-rank">#{index + 1}</div>
                    <div className="analytics-car-info">
                      <h3>{car.name}</h3>
                      <p>{car.bookings} booking{car.bookings !== 1 ? 's' : ''}</p>
                    </div>
                    <div className="analytics-car-badge">{car.bookings}</div>
                  </div>
                ))
              ) : (
                <p style={{ textAlign: "center", color: "#6b7280", padding: "20px" }}>No booking data available</p>
              )}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="analytics-insight-card">
            <div className="analytics-chart-header">
              <div>
                <p className="eyebrow">Performance Metrics</p>
                <h2>Key Statistics</h2>
              </div>
            </div>
            <div className="analytics-quick-stats">
              <div className="analytics-quick-stat">
                <p className="label">Average Booking Duration</p>
                <h3>{analytics.avgDuration} days</h3>
              </div>
              <div className="analytics-quick-stat">
                <p className="label">Avg Revenue per Booking</p>
                <h3>₹{analytics.totalBookings > 0 ? Math.round(analytics.totalRevenue / analytics.totalBookings).toLocaleString('en-IN') : 0}</h3>
              </div>
              <div className="analytics-quick-stat">
                <p className="label">Completion Rate</p>
                <h3>{analytics.totalBookings > 0 ? Math.round((analytics.completedBookings / analytics.totalBookings) * 100) : 0}%</h3>
              </div>
              <div className="analytics-quick-stat">
                <p className="label">Fleet Utilization</p>
                <h3>{analytics.totalCars > 0 ? Math.round((analytics.activeBookings / analytics.totalCars) * 100) : 0}%</h3>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default AnalyticsDashboard;








