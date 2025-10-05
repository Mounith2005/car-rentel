import React, { useState, useEffect } from "react";
import axios from "axios";

function AnalyticsDashboard() {
  const [analytics, setAnalytics] = useState({
    totalBookings: 0,
    totalRevenue: 0,
    activeBookings: 0,
    totalCars: 0,
    monthlyBookings: [],
    popularCars: [],
    revenueByMonth: []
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
      const totalCars = cars.length;
      
      // Calculate total revenue (assuming $50 base rate per day)
      const totalRevenue = bookings.reduce((sum, booking) => {
        const days = Math.ceil((new Date(booking.toDate) - new Date(booking.fromDate)) / (1000 * 60 * 60 * 24));
        return sum + (days * 50); // $50 per day
      }, 0);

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
        const month = date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
        const monthBookings = bookings.filter(booking => {
          const bookingDate = new Date(booking.createdAt);
          return bookingDate.getMonth() === date.getMonth() && bookingDate.getFullYear() === date.getFullYear();
        }).length;
        monthlyBookings.push({ month, bookings: monthBookings });
      }

      // Revenue by month
      const revenueByMonth = [];
      for (let i = 5; i >= 0; i--) {
        const date = new Date();
        date.setMonth(date.getMonth() - i);
        const month = date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
        const monthRevenue = bookings.filter(booking => {
          const bookingDate = new Date(booking.createdAt);
          return bookingDate.getMonth() === date.getMonth() && bookingDate.getFullYear() === date.getFullYear();
        }).reduce((sum, booking) => {
          const days = Math.ceil((new Date(booking.toDate) - new Date(booking.fromDate)) / (1000 * 60 * 60 * 24));
          return sum + (days * 50);
        }, 0);
        revenueByMonth.push({ month, revenue: monthRevenue });
      }

      setAnalytics({
        totalBookings,
        totalRevenue,
        activeBookings,
        totalCars,
        monthlyBookings,
        popularCars,
        revenueByMonth
      });
    } catch (error) {
      console.error("Error fetching analytics:", error);
    }
    setLoading(false);
  };

  const containerStyle = {
    padding: "24px",
    background: "#f5f7fb",
    minHeight: "100vh"
  };

  const cardStyle = {
    background: "#ffffff",
    borderRadius: "12px",
    padding: "24px",
    marginBottom: "24px",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.05)",
    border: "1px solid #e5e7eb"
  };

  const statCardStyle = {
    background: "#ffffff",
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.05)",
    border: "1px solid #e5e7eb",
    textAlign: "center"
  };

  const inputStyle = {
    padding: "8px 12px",
    border: "1px solid #d1d5db",
    borderRadius: "6px",
    fontSize: "14px",
    marginBottom: "16px"
  };

  if (loading) {
    return (
      <div style={containerStyle}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", padding: "40px" }}>
            <p style={{ color: "#6b7280", fontSize: "16px" }}>Loading analytics...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
          <div>
            <h1 style={{ margin: 0, marginBottom: "8px", color: "#1f2937", fontSize: "28px" }}>
              Analytics Dashboard
            </h1>
            <p style={{ margin: 0, color: "#6b7280", fontSize: "16px" }}>
              Business insights and performance metrics
            </p>
          </div>
          <select
            style={inputStyle}
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          >
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
            <option value="365">Last year</option>
          </select>
        </div>

        {/* Key Metrics */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "24px", marginBottom: "32px" }}>
          <div style={statCardStyle}>
            <div style={{ color: "#2563eb", fontSize: "32px", fontWeight: "bold", marginBottom: "8px" }}>
              {analytics.totalBookings}
            </div>
            <div style={{ color: "#6b7280", fontSize: "14px", fontWeight: "600" }}>
              Total Bookings
            </div>
          </div>
          <div style={statCardStyle}>
            <div style={{ color: "#059669", fontSize: "32px", fontWeight: "bold", marginBottom: "8px" }}>
              ${analytics.totalRevenue.toLocaleString()}
            </div>
            <div style={{ color: "#6b7280", fontSize: "14px", fontWeight: "600" }}>
              Total Revenue
            </div>
          </div>
          <div style={statCardStyle}>
            <div style={{ color: "#d97706", fontSize: "32px", fontWeight: "bold", marginBottom: "8px" }}>
              {analytics.activeBookings}
            </div>
            <div style={{ color: "#6b7280", fontSize: "14px", fontWeight: "600" }}>
              Active Bookings
            </div>
          </div>
          <div style={statCardStyle}>
            <div style={{ color: "#7c3aed", fontSize: "32px", fontWeight: "bold", marginBottom: "8px" }}>
              {analytics.totalCars}
            </div>
            <div style={{ color: "#6b7280", fontSize: "14px", fontWeight: "600" }}>
              Total Cars
            </div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginBottom: "32px" }}>
          {/* Monthly Bookings Chart */}
          <div style={cardStyle}>
            <h3 style={{ marginTop: 0, color: "#111827", fontSize: "18px", marginBottom: "20px" }}>
              Bookings Trend (Last 6 Months)
            </h3>
            <div style={{ height: "300px", display: "flex", alignItems: "end", justifyContent: "space-between", gap: "8px" }}>
              {analytics.monthlyBookings.map((item, index) => {
                const maxBookings = Math.max(...analytics.monthlyBookings.map(m => m.bookings));
                const height = maxBookings > 0 ? (item.bookings / maxBookings) * 250 : 0;
                return (
                  <div key={index} style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
                    <div
                      style={{
                        width: "100%",
                        height: `${height}px`,
                        background: "linear-gradient(to top, #2563eb, #3b82f6)",
                        borderRadius: "4px 4px 0 0",
                        marginBottom: "8px",
                        minHeight: "4px"
                      }}
                    />
                    <div style={{ fontSize: "12px", color: "#6b7280", textAlign: "center" }}>
                      {item.month}
                    </div>
                    <div style={{ fontSize: "14px", fontWeight: "600", color: "#111827" }}>
                      {item.bookings}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Revenue Chart */}
          <div style={cardStyle}>
            <h3 style={{ marginTop: 0, color: "#111827", fontSize: "18px", marginBottom: "20px" }}>
              Revenue Trend (Last 6 Months)
            </h3>
            <div style={{ height: "300px", display: "flex", alignItems: "end", justifyContent: "space-between", gap: "8px" }}>
              {analytics.revenueByMonth.map((item, index) => {
                const maxRevenue = Math.max(...analytics.revenueByMonth.map(m => m.revenue));
                const height = maxRevenue > 0 ? (item.revenue / maxRevenue) * 250 : 0;
                return (
                  <div key={index} style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
                    <div
                      style={{
                        width: "100%",
                        height: `${height}px`,
                        background: "linear-gradient(to top, #059669, #10b981)",
                        borderRadius: "4px 4px 0 0",
                        marginBottom: "8px",
                        minHeight: "4px"
                      }}
                    />
                    <div style={{ fontSize: "12px", color: "#6b7280", textAlign: "center" }}>
                      {item.month}
                    </div>
                    <div style={{ fontSize: "14px", fontWeight: "600", color: "#111827" }}>
                      ${item.revenue.toLocaleString()}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Popular Cars */}
        <div style={cardStyle}>
          <h3 style={{ marginTop: 0, color: "#111827", fontSize: "18px", marginBottom: "20px" }}>
            Most Popular Cars
          </h3>
          <div style={{ display: "grid", gap: "16px" }}>
            {analytics.popularCars.map((car, index) => (
              <div key={index} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px", background: "#f9fafb", borderRadius: "8px" }}>
                <div>
                  <div style={{ fontWeight: "600", color: "#111827", fontSize: "16px" }}>
                    #{index + 1} {car.name}
                  </div>
                  <div style={{ color: "#6b7280", fontSize: "14px" }}>
                    {car.bookings} booking{car.bookings !== 1 ? 's' : ''}
                  </div>
                </div>
                <div style={{ background: "#e5e7eb", borderRadius: "50%", width: "40px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", color: "#374151" }}>
                  {car.bookings}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div style={cardStyle}>
          <h3 style={{ marginTop: 0, color: "#111827", fontSize: "18px", marginBottom: "20px" }}>
            Quick Statistics
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px" }}>
            <div>
              <div style={{ color: "#6b7280", fontSize: "14px", marginBottom: "4px" }}>Average Booking Duration</div>
              <div style={{ fontSize: "24px", fontWeight: "bold", color: "#111827" }}>
                {analytics.totalBookings > 0 ? Math.round(analytics.totalRevenue / analytics.totalBookings / 50) : 0} days
              </div>
            </div>
            <div>
              <div style={{ color: "#6b7280", fontSize: "14px", marginBottom: "4px" }}>Average Revenue per Booking</div>
              <div style={{ fontSize: "24px", fontWeight: "bold", color: "#111827" }}>
                ${analytics.totalBookings > 0 ? Math.round(analytics.totalRevenue / analytics.totalBookings) : 0}
              </div>
            </div>
            <div>
              <div style={{ color: "#6b7280", fontSize: "14px", marginBottom: "4px" }}>Booking Success Rate</div>
              <div style={{ fontSize: "24px", fontWeight: "bold", color: "#111827" }}>
                {analytics.totalBookings > 0 ? Math.round((analytics.activeBookings / analytics.totalBookings) * 100) : 0}%
              </div>
            </div>
            <div>
              <div style={{ color: "#6b7280", fontSize: "14px", marginBottom: "4px" }}>Cars Utilization Rate</div>
              <div style={{ fontSize: "24px", fontWeight: "bold", color: "#111827" }}>
                {analytics.totalCars > 0 ? Math.round((analytics.activeBookings / analytics.totalCars) * 100) : 0}%
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsDashboard;






