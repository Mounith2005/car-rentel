import React, { useState, useEffect } from "react";
import axios from "axios";

function Booking({ username }) { // email passed as prop
  const [cars, setCars] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);
  const [email, setEmail] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [message, setMessage] = useState("");

  // Fetch cars and bookings
  useEffect(() => {
    axios.get("/api/cars").then(res => setCars(res.data));
    axios.get("/api/bookings").then(res => setBookings(res.data));
  }, []);

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!selectedCar || !fromDate || !toDate) {
      setMessage("Please select a car and dates");
      return;
    }

    try {
      const res = await axios.post("/api/bookings", {
        carId: selectedCar._id,
        carName: selectedCar.name,
        user: username,
        userEmail: email,
        fromDate,
        toDate,
      });
      
      const booking = res.data.booking;
      const daysDiff = Math.ceil((new Date(toDate) - new Date(fromDate)) / (1000 * 60 * 60 * 24));
      
      setMessage(`${res.data.message} Total: ₹${booking.totalAmount} (${daysDiff} days), Advance: ₹${booking.advanceAmount}`);
      setSelectedCar(null);
      setFromDate("");
      setToDate("");

      // Refresh bookings
      const bookingsRes = await axios.get("/api/bookings");
      setBookings(bookingsRes.data);
    } catch (err) {
      setMessage(err.response?.data?.message || "Booking failed");
    }
  };

  const handleAdvancePayment = async (bookingId) => {
    try {
      const res = await axios.patch(`/api/bookings/${bookingId}/advance-payment`);
      setMessage(res.data.message);
      
      const bookingsRes = await axios.get("/api/bookings");
      setBookings(bookingsRes.data);
    } catch (err) {
      setMessage(err.response?.data?.message || "Payment failed");
    }
  };

  const handleFullPayment = async (bookingId) => {
    try {
      const res = await axios.patch(`/api/bookings/${bookingId}/full-payment`);
      setMessage(res.data.message);
      
      const bookingsRes = await axios.get("/api/bookings");
      setBookings(bookingsRes.data);
    } catch (err) {
      setMessage(err.response?.data?.message || "Payment failed");
    }
  };

  const handleCancel = async (id) => {
    try {
      const res = await axios.delete(`/api/bookings/${id}`);
      setMessage(res.data.message);

      const bookingsRes = await axios.get("/api/bookings");
      setBookings(bookingsRes.data);
    } catch (err) {
      setMessage("Failed to cancel booking");
    }
  };

  const isBooked = (car) => {
    const today = new Date();
    return bookings.find(
      (b) => b.carId === car._id && new Date(b.toDate) >= today
    );
  };

  return (
    <div style={{ padding: "24px", background: "#f5f7fb", minHeight: "100vh" }}>
      <h2 style={{ marginTop: 0, marginBottom: "16px", color: "#111827" }}>Book a Car</h2>
      {message && (
        <div style={{
          marginBottom: "16px",
          padding: "10px 12px",
          background: "#ecfdf5",
          color: "#065f46",
          border: "1px solid #a7f3d0",
          borderRadius: "8px",
          maxWidth: "600px"
        }}>
          {message}
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "20px", marginBottom: "24px" }}>
        {cars.map((car) => {
          const booked = isBooked(car);
          return (
            <div
              key={car._id}
              style={{
                border: selectedCar?._id === car._id ? "2px solid #10b981" : "1px solid #e5e7eb",
                borderRadius: "12px",
                padding: "12px",
                width: "100%",
                cursor: booked ? "not-allowed" : "pointer",
                opacity: booked ? 0.6 : 1,
                boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
                background: "#ffffff"
              }}
              onClick={() => !booked && setSelectedCar(car)}
            >
              <img src={car.image} alt={car.name} style={{ width: "100%", height: "120px", objectFit: "cover", borderRadius: "8px" }} />
              <h4 style={{ margin: "10px 0 6px", color: "#111827" }}>{car.name}</h4>
              <p style={{ margin: 0, color: "#6b7280" }}>{car.seater} seats • ₹{car.rent}</p>
              <p style={{ margin: "6px 0 0", color: "#374151", fontSize: "13px" }}>Top Speed: {car.topSpeed}</p>
              <p style={{ margin: 0, color: "#374151", fontSize: "13px" }}>Mileage: {car.mileage}</p>
              {booked ? (
                <p style={{ marginTop: "8px", color: "#b91c1c", fontWeight: 600 }}>Booked from {new Date(booked.fromDate).toLocaleDateString()} to {new Date(booked.toDate).toLocaleDateString()}</p>
              ) : (
                <p style={{ marginTop: "8px", color: "#059669", fontWeight: 600 }}>Available</p>
              )}
            </div>
          );
        })}
      </div>

      {selectedCar && (
        <form onSubmit={handleBooking} style={styles.form}>
          <h3 style={styles.heading}>Booking: {selectedCar.name}</h3>
          <div style={styles.formGroup}>
            <label style={styles.label}>Email: </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.input}
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>From Date: </label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              required
              style={styles.input}
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>To Date: </label>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              required
              style={styles.input}
            />
          </div>
          <button type="submit" style={styles.button}>Confirm Booking</button>
        </form>
      )}

      <h3 style={{ marginTop: "28px", color: "#111827" }}>Your Bookings</h3>
      <ul style={{ listStyle: "none", padding: 0, maxWidth: "800px" }}>
        {bookings.filter(b => b.user === username).map(b => {
          const daysDiff = Math.ceil((new Date(b.toDate) - new Date(b.fromDate)) / (1000 * 60 * 60 * 24));
          const getPaymentStatusColor = (status) => {
            switch(status) {
              case "pending": return "#f59e0b";
              case "advance_paid": return "#3b82f6";
              case "fully_paid": return "#10b981";
              case "refunded": return "#6b7280";
              default: return "#6b7280";
            }
          };

          return (
            <li key={b._id} style={{
              padding: "16px",
              background: "#ffffff",
              border: "1px solid #e5e7eb",
              borderRadius: "12px",
              marginBottom: "12px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
            }}>
              <div style={{ display: "grid", gap: "8px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ color: "#374151", fontWeight: 600 }}>
                    {b.carName} ({daysDiff} days)
                  </span>
                  <span style={{ 
                    color: getPaymentStatusColor(b.paymentStatus),
                    fontWeight: 600,
                    fontSize: "14px",
                    textTransform: "uppercase"
                  }}>
                    {b.paymentStatus.replace("_", " ")}
                  </span>
                </div>
                
                <div style={{ color: "#6b7280", fontSize: "14px" }}>
                  {new Date(b.fromDate).toLocaleDateString()} to {new Date(b.toDate).toLocaleDateString()}
                </div>
                
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px", fontSize: "14px", marginTop: "8px" }}>
                  <div>
                    <span style={{ color: "#6b7280" }}>Total:</span>
                    <span style={{ fontWeight: 600, marginLeft: "4px" }}>₹{b.totalAmount}</span>
                  </div>
                  <div>
                    <span style={{ color: "#6b7280" }}>Advance:</span>
                    <span style={{ fontWeight: 600, marginLeft: "4px" }}>₹{b.advanceAmount}</span>
                  </div>
                  {b.refundAmount > 0 && (
                    <div>
                      <span style={{ color: "#6b7280" }}>Refund:</span>
                      <span style={{ fontWeight: 600, marginLeft: "4px", color: "#10b981" }}>₹{b.refundAmount}</span>
                    </div>
                  )}
                </div>

                <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
                  {b.paymentStatus === "pending" && (
                    <button 
                      onClick={() => handleAdvancePayment(b._id)} 
                      style={{
                        padding: "8px 12px",
                        backgroundColor: "#3b82f6",
                        color: "#fff",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer",
                        fontSize: "14px"
                      }}
                    >
                      Pay Advance (₹{b.advanceAmount})
                    </button>
                  )}
                  
                  {b.paymentStatus === "advance_paid" && (
                    <button 
                      onClick={() => handleFullPayment(b._id)} 
                      style={{
                        padding: "8px 12px",
                        backgroundColor: "#10b981",
                        color: "#fff",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer",
                        fontSize: "14px"
                      }}
                    >
                      Pay Remaining (₹{b.totalAmount - b.advanceAmount})
                    </button>
                  )}
                  
                  <button 
                    onClick={() => handleCancel(b._id)} 
                    style={{
                      padding: "8px 12px",
                      backgroundColor: "#ef4444",
                      color: "#fff",
                      border: "none",
                      borderRadius: "6px",
                      cursor: "pointer",
                      fontSize: "14px"
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const styles = {
  form: {
    maxWidth: "400px",
    margin: "20px auto",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    backgroundColor: "#f9f9f9",
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#333",
  },
  formGroup: {
    marginBottom: "15px",
    display: "flex",
    flexDirection: "column",
  },
  label: {
    marginBottom: "5px",
    fontWeight: "bold",
    color: "#555",
  },
  input: {
    padding: "8px 10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  button: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    fontSize: "16px",
    cursor: "pointer",
  },
};


export default Booking;
