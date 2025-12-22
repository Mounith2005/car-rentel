import React, { useState, useEffect } from "react";
import axios from "axios";

function BookingManagement() {
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [message, setMessage] = useState("");
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get("/api/bookings");
      setBookings(response.data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
      setMessage("Error fetching bookings");
    }
  };

  const handleStatusChange = async (bookingId, newStatus) => {
    try {
      await axios.patch(`/api/bookings/${bookingId}/status`, { status: newStatus });
      setMessage(`Booking ${newStatus} successfully!`);
      fetchBookings();
    } catch (error) {
      console.error("Error updating booking:", error);
      setMessage("Error updating booking");
    }
    setTimeout(() => setMessage(""), 3000);
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;
    
    try {
      await axios.delete(`/api/bookings/${bookingId}`);
      setMessage("Booking cancelled successfully!");
      fetchBookings();
    } catch (error) {
      console.error("Error cancelling booking:", error);
      setMessage("Error cancelling booking");
    }
    setTimeout(() => setMessage(""), 3000);
  };

  const handleApproveBooking = async (bookingId) => {
    try {
      const adminEmail = localStorage.getItem('adminEmail') || 'admin@carrental.com';
      await axios.patch(`/api/bookings/${bookingId}/approve`, { adminEmail });
      setMessage("Booking approved! User can now proceed with payment.");
      fetchBookings();
    } catch (error) {
      console.error("Error approving booking:", error);
      setMessage(error.response?.data?.message || "Error approving booking");
    }
    setTimeout(() => setMessage(""), 3000);
  };

  const filteredBookings = bookings.filter(booking => {
    const matchesFilter = filter === "all" || booking.status === filter;
    const matchesSearch = booking.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.carName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.userEmail.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case "confirmed": return "#059669";
      case "pending": return "#d97706";
      case "cancelled": return "#dc2626";
      case "completed": return "#2563eb";
      default: return "#6b7280";
    }
  };

  const getStatusBadge = (status) => {
    const color = getStatusColor(status);
    return {
      background: `${color}20`,
      color: color,
      padding: "4px 8px",
      borderRadius: "4px",
      fontSize: "12px",
      fontWeight: "600",
      textTransform: "capitalize"
    };
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  };

  const calculateDuration = (fromDate, toDate) => {
    const start = new Date(fromDate);
    const end = new Date(toDate);
    const diffTime = Math.abs(end - start);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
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

  const buttonStyle = {
    background: "#2563eb",
    color: "white",
    border: "none",
    padding: "8px 16px",
    borderRadius: "6px",
    fontSize: "12px",
    fontWeight: "600",
    cursor: "pointer",
    marginRight: "8px",
    transition: "background 0.3s ease"
  };

  const dangerButtonStyle = {
    ...buttonStyle,
    background: "#dc2626"
  };

  const successButtonStyle = {
    ...buttonStyle,
    background: "#059669"
  };

  const inputStyle = {
    padding: "12px 16px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    fontSize: "14px",
    marginRight: "12px"
  };

  return (
    <div style={containerStyle}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: "32px" }}>
          <h1 style={{ margin: 0, marginBottom: "8px", color: "#1f2937", fontSize: "28px" }}>
            Booking Management
          </h1>
          <p style={{ margin: 0, color: "#6b7280", fontSize: "16px" }}>
            Manage and track all car bookings
          </p>
        </div>

        {message && (
          <div style={{
            background: message.includes("successfully") ? "#d1fae5" : "#fee2e2",
            color: message.includes("successfully") ? "#065f46" : "#991b1b",
            padding: "12px 16px",
            borderRadius: "8px",
            marginBottom: "24px",
            border: `1px solid ${message.includes("successfully") ? "#a7f3d0" : "#fecaca"}`
          }}>
            {message}
          </div>
        )}

        {/* Filters and Search */}
        <div style={cardStyle}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <input
                type="text"
                placeholder="Search bookings..."
                style={inputStyle}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <select
                style={inputStyle}
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="all">All Bookings</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            <div style={{ color: "#6b7280", fontSize: "14px" }}>
              {filteredBookings.length} booking(s) found
            </div>
          </div>
        </div>

        {/* Bookings List */}
        <div style={{ display: "grid", gap: "16px" }}>
          {filteredBookings.map(booking => (
            <div key={booking._id} style={cardStyle}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
                <div>
                  <h3 style={{ margin: 0, color: "#111827", fontSize: "18px" }}>
                    {booking.carName} - {booking.user}
                  </h3>
                  <p style={{ margin: "4px 0", color: "#6b7280", fontSize: "14px" }}>
                    {booking.userEmail}
                  </p>
                </div>
                <span style={getStatusBadge(booking.status || "pending")}>
                  {booking.status || "Pending"}
                </span>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px", marginBottom: "16px" }}>
                <div>
                  <p style={{ margin: "0 0 4px 0", color: "#6b7280", fontSize: "12px", fontWeight: "600" }}>PICKUP DATE</p>
                  <p style={{ margin: 0, color: "#111827", fontSize: "14px" }}>
                    {formatDate(booking.fromDate)}
                  </p>
                </div>
                <div>
                  <p style={{ margin: "0 0 4px 0", color: "#6b7280", fontSize: "12px", fontWeight: "600" }}>RETURN DATE</p>
                  <p style={{ margin: 0, color: "#111827", fontSize: "14px" }}>
                    {formatDate(booking.toDate)}
                  </p>
                </div>
                <div>
                  <p style={{ margin: "0 0 4px 0", color: "#6b7280", fontSize: "12px", fontWeight: "600" }}>DURATION</p>
                  <p style={{ margin: 0, color: "#111827", fontSize: "14px" }}>
                    {calculateDuration(booking.fromDate, booking.toDate)} day(s)
                  </p>
                </div>
                <div>
                  <p style={{ margin: "0 0 4px 0", color: "#6b7280", fontSize: "12px", fontWeight: "600" }}>BOOKED ON</p>
                  <p style={{ margin: 0, color: "#111827", fontSize: "14px" }}>
                    {formatDate(booking.createdAt)}
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {/* Hide all approval-related actions if trip is completed */}
                {booking.status !== "completed" && (
                  <>
                    {/* Show approve button only if advance payment is made and not yet approved */}
                    {!booking.adminApproved && 
                     (booking.paymentStatus === "advance_paid" || booking.paymentStatus === "fully_paid") && (
                      <button
                        style={{
                          ...successButtonStyle,
                          background: "#10b981",
                          fontWeight: "600"
                        }}
                        onClick={() => handleApproveBooking(booking._id)}
                      >
                        ✓ Approve Booking
                      </button>
                    )}
                    {/* Show message if advance payment not made yet */}
                    {!booking.adminApproved && booking.paymentStatus === "pending" && (
                      <span style={{
                        padding: "8px 12px",
                        background: "#fef3c7",
                        color: "#92400e",
                        borderRadius: "6px",
                        fontSize: "13px",
                        fontWeight: "600"
                      }}>
                        ⏳ Waiting for advance payment
                      </span>
                    )}
                    {booking.adminApproved && (
                      <span style={{
                        padding: "8px 12px",
                        background: "#d1fae5",
                        color: "#065f46",
                        borderRadius: "6px",
                        fontSize: "13px",
                        fontWeight: "600"
                      }}>
                        ✓ Approved - Trip can proceed
                      </span>
                    )}
                    {booking.status !== "confirmed" && booking.adminApproved && booking.status === "pending" && (
                      <button
                        style={successButtonStyle}
                        onClick={() => handleStatusChange(booking._id, "confirmed")}
                      >
                        Confirm
                      </button>
                    )}
                  </>
                )}
                {booking.status !== "completed" && booking.status === "confirmed" && (
                  <button
                    style={successButtonStyle}
                    onClick={() => handleStatusChange(booking._id, "completed")}
                  >
                    Mark Trip Complete
                  </button>
                )}
                {booking.status === "completed" && (
                  <span style={{
                    padding: "8px 12px",
                    background: "#dbeafe",
                    color: "#1e40af",
                    borderRadius: "6px",
                    fontSize: "13px",
                    fontWeight: "600"
                  }}>
                    ✓ Trip Completed
                  </span>
                )}
                {/* Hide cancel button if trip is completed */}
                {booking.status !== "cancelled" && booking.status !== "completed" && (
                  <button
                    style={dangerButtonStyle}
                    onClick={() => handleCancelBooking(booking._id)}
                  >
                    Cancel
                  </button>
                )}
                <button
                  style={buttonStyle}
                  onClick={() => setSelectedBooking(booking)}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredBookings.length === 0 && (
          <div style={cardStyle}>
            <div style={{ textAlign: "center", padding: "40px" }}>
              <p style={{ margin: 0, color: "#6b7280", fontSize: "16px" }}>
                No bookings found matching your criteria
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Booking Details Modal */}
      {selectedBooking && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(0, 0, 0, 0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000
        }}>
          <div style={{
            background: "#ffffff",
            borderRadius: "12px",
            padding: "24px",
            maxWidth: "600px",
            width: "90%",
            maxHeight: "80vh",
            overflow: "auto"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
              <h2 style={{ margin: 0, color: "#111827", fontSize: "20px" }}>Booking Details</h2>
              <button
                onClick={() => setSelectedBooking(null)}
                style={{
                  background: "none",
                  border: "none",
                  fontSize: "24px",
                  cursor: "pointer",
                  color: "#6b7280"
                }}
              >
                ×
              </button>
            </div>

            <div style={{ display: "grid", gap: "16px" }}>
              <div>
                <p style={{ margin: "0 0 4px 0", color: "#6b7280", fontSize: "12px", fontWeight: "600" }}>CUSTOMER</p>
                <p style={{ margin: 0, color: "#111827", fontSize: "16px" }}>{selectedBooking.user}</p>
                <p style={{ margin: "4px 0 0 0", color: "#6b7280", fontSize: "14px" }}>{selectedBooking.userEmail}</p>
              </div>

              <div>
                <p style={{ margin: "0 0 4px 0", color: "#6b7280", fontSize: "12px", fontWeight: "600" }}>CAR</p>
                <p style={{ margin: 0, color: "#111827", fontSize: "16px" }}>{selectedBooking.carName}</p>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <p style={{ margin: "0 0 4px 0", color: "#6b7280", fontSize: "12px", fontWeight: "600" }}>PICKUP DATE</p>
                  <p style={{ margin: 0, color: "#111827", fontSize: "14px" }}>{formatDate(selectedBooking.fromDate)}</p>
                </div>
                <div>
                  <p style={{ margin: "0 0 4px 0", color: "#6b7280", fontSize: "12px", fontWeight: "600" }}>RETURN DATE</p>
                  <p style={{ margin: 0, color: "#111827", fontSize: "14px" }}>{formatDate(selectedBooking.toDate)}</p>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <p style={{ margin: "0 0 4px 0", color: "#6b7280", fontSize: "12px", fontWeight: "600" }}>STATUS</p>
                  <span style={getStatusBadge(selectedBooking.status || "pending")}>
                    {selectedBooking.status || "Pending"}
                  </span>
                </div>
                <div>
                  <p style={{ margin: "0 0 4px 0", color: "#6b7280", fontSize: "12px", fontWeight: "600" }}>DURATION</p>
                  <p style={{ margin: 0, color: "#111827", fontSize: "14px" }}>
                    {calculateDuration(selectedBooking.fromDate, selectedBooking.toDate)} day(s)
                  </p>
                </div>
              </div>

              <div>
                <p style={{ margin: "0 0 4px 0", color: "#6b7280", fontSize: "12px", fontWeight: "600" }}>BOOKING ID</p>
                <p style={{ margin: 0, color: "#111827", fontSize: "14px", fontFamily: "monospace" }}>
                  {selectedBooking._id}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BookingManagement;

