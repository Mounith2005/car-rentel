import React, { useState, useEffect } from "react";
import axios from "axios";

function CarManagement() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCar, setEditingCar] = useState(null);
  const [message, setMessage] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    rent: "",
    topSpeed: "",
    mileage: "",
    seater: "",
    image: "",
    description: "",
    category: "Economy",
    fuelType: "Gasoline",
    transmission: "Automatic",
    features: [],
    location: "",
    available: true
  });

  const categories = ["Economy", "Compact", "Mid-size", "Full-size", "Luxury", "SUV", "Van"];
  const fuelTypes = ["Gasoline", "Diesel", "Electric", "Hybrid"];
  const transmissions = ["Automatic", "Manual"];
  const features = ["GPS", "Bluetooth", "Air Conditioning", "Leather Seats", "Sunroof", "Backup Camera", "Heated Seats"];

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const response = await axios.get("/api/cars");
      setCars(response.data);
    } catch (error) {
      console.error("Error fetching cars:", error);
      setMessage("Error fetching cars");
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox" && name === "features") {
      const newFeatures = checked 
        ? [...formData.features, value]
        : formData.features.filter(f => f !== value);
      setFormData(prev => ({ ...prev, features: newFeatures }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingCar) {
        await axios.put(`/api/cars/${editingCar._id}`, formData);
        setMessage("Car updated successfully!");
      } else {
        await axios.post("/api/cars", formData);
        setMessage("Car added successfully!");
      }
      fetchCars();
      resetForm();
    } catch (error) {
      console.error("Error saving car:", error);
      setMessage("Error saving car");
    }
    setLoading(false);
    setTimeout(() => setMessage(""), 3000);
  };

  const handleEdit = (car) => {
    setEditingCar(car);
    setFormData({
      name: car.name || "",
      rent: car.rent || "",
      topSpeed: car.topSpeed || "",
      mileage: car.mileage || "",
      seater: car.seater || "",
      image: car.image || "",
      description: car.description || "",
      category: car.category || "Economy",
      fuelType: car.fuelType || "Gasoline",
      transmission: car.transmission || "Automatic",
      features: car.features || [],
      location: car.location || "",
      available: car.available !== false
    });
    setShowAddForm(true);
  };

  const handleDelete = async (carId) => {
    if (!window.confirm("Are you sure you want to delete this car?")) return;
    
    try {
      await axios.delete(`/api/cars/${carId}`);
      setMessage("Car deleted successfully!");
      fetchCars();
    } catch (error) {
      console.error("Error deleting car:", error);
      setMessage("Error deleting car");
    }
    setTimeout(() => setMessage(""), 3000);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      rent: "",
      topSpeed: "",
      mileage: "",
      seater: "",
      image: "",
      description: "",
      category: "Economy",
      fuelType: "Gasoline",
      transmission: "Automatic",
      features: [],
      location: "",
      available: true
    });
    setShowAddForm(false);
    setEditingCar(null);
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
    padding: "12px 24px",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    marginRight: "8px",
    transition: "background 0.3s ease"
  };

  const secondaryButtonStyle = {
    ...buttonStyle,
    background: "#6b7280"
  };

  const dangerButtonStyle = {
    ...buttonStyle,
    background: "#dc2626"
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 16px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    fontSize: "14px",
    marginBottom: "16px"
  };

  const labelStyle = {
    display: "block",
    marginBottom: "8px",
    fontWeight: "600",
    color: "#374151",
    fontSize: "14px"
  };

  return (
    <div style={containerStyle}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
          <div>
            <h1 style={{ margin: 0, marginBottom: "8px", color: "#1f2937", fontSize: "28px" }}>
              Car Management
            </h1>
            <p style={{ margin: 0, color: "#6b7280", fontSize: "16px" }}>
              Manage your fleet of rental cars
            </p>
          </div>
          <button
            style={buttonStyle}
            onClick={() => setShowAddForm(true)}
          >
            Add New Car
          </button>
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

        {/* Add/Edit Form */}
        {showAddForm && (
          <div style={cardStyle}>
            <h3 style={{ marginTop: 0, color: "#111827", fontSize: "20px" }}>
              {editingCar ? "Edit Car" : "Add New Car"}
            </h3>
            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                <div>
                  <label style={labelStyle}>Car Name</label>
                  <input
                    type="text"
                    name="name"
                    style={inputStyle}
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div>
                  <label style={labelStyle}>Daily Rent ($)</label>
                  <input
                    type="number"
                    name="rent"
                    style={inputStyle}
                    value={formData.rent}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div>
                  <label style={labelStyle}>Top Speed (km/h)</label>
                  <input
                    type="text"
                    name="topSpeed"
                    style={inputStyle}
                    value={formData.topSpeed}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Mileage (km/l)</label>
                  <input
                    type="text"
                    name="mileage"
                    style={inputStyle}
                    value={formData.mileage}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Seater</label>
                  <input
                    type="text"
                    name="seater"
                    style={inputStyle}
                    value={formData.seater}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Image URL</label>
                  <input
                    type="url"
                    name="image"
                    style={inputStyle}
                    value={formData.image}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Category</label>
                  <select
                    name="category"
                    style={inputStyle}
                    value={formData.category}
                    onChange={handleInputChange}
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Fuel Type</label>
                  <select
                    name="fuelType"
                    style={inputStyle}
                    value={formData.fuelType}
                    onChange={handleInputChange}
                  >
                    {fuelTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Transmission</label>
                  <select
                    name="transmission"
                    style={inputStyle}
                    value={formData.transmission}
                    onChange={handleInputChange}
                  >
                    {transmissions.map(trans => (
                      <option key={trans} value={trans}>{trans}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Location</label>
                  <input
                    type="text"
                    name="location"
                    style={inputStyle}
                    value={formData.location}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              <div>
                <label style={labelStyle}>Description</label>
                <textarea
                  name="description"
                  style={{...inputStyle, height: "100px", resize: "vertical"}}
                  value={formData.description}
                  onChange={handleInputChange}
                />
              </div>
              <div>
                <label style={labelStyle}>Features</label>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "8px" }}>
                  {features.map(feature => (
                    <label key={feature} style={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
                      <input
                        type="checkbox"
                        name="features"
                        value={feature}
                        checked={formData.features.includes(feature)}
                        onChange={handleInputChange}
                        style={{ marginRight: "8px" }}
                      />
                      {feature}
                    </label>
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", marginTop: "16px" }}>
                <input
                  type="checkbox"
                  name="available"
                  checked={formData.available}
                  onChange={handleInputChange}
                  style={{ marginRight: "8px" }}
                />
                <label style={{ cursor: "pointer" }}>Available for rent</label>
              </div>
              <div style={{ marginTop: "24px" }}>
                <button
                  type="submit"
                  style={buttonStyle}
                  disabled={loading}
                >
                  {loading ? "Saving..." : editingCar ? "Update Car" : "Add Car"}
                </button>
                <button
                  type="button"
                  style={secondaryButtonStyle}
                  onClick={resetForm}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Cars Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", gap: "24px" }}>
          {cars.map(car => (
            <div key={car._id} style={cardStyle}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
                <div>
                  <h3 style={{ margin: 0, color: "#111827", fontSize: "18px" }}>{car.name}</h3>
                  <p style={{ margin: "4px 0", color: "#6b7280", fontSize: "14px" }}>{car.category}</p>
                </div>
                <span style={{
                  background: car.available ? "#d1fae5" : "#fee2e2",
                  color: car.available ? "#065f46" : "#991b1b",
                  padding: "4px 8px",
                  borderRadius: "4px",
                  fontSize: "12px",
                  fontWeight: "600"
                }}>
                  {car.available ? "Available" : "Unavailable"}
                </span>
              </div>
              
              {car.image && (
                <img
                  src={car.image}
                  alt={car.name}
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                    borderRadius: "8px",
                    marginBottom: "16px"
                  }}
                />
              )}
              
              <div style={{ marginBottom: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                  <span style={{ color: "#6b7280", fontSize: "14px" }}>Daily Rent:</span>
                  <span style={{ fontWeight: "600", color: "#111827" }}>${car.rent}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                  <span style={{ color: "#6b7280", fontSize: "14px" }}>Seats:</span>
                  <span style={{ color: "#111827" }}>{car.seater}</span>
                </div>
                {car.topSpeed && (
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                    <span style={{ color: "#6b7280", fontSize: "14px" }}>Top Speed:</span>
                    <span style={{ color: "#111827" }}>{car.topSpeed} km/h</span>
                  </div>
                )}
                {car.mileage && (
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                    <span style={{ color: "#6b7280", fontSize: "14px" }}>Mileage:</span>
                    <span style={{ color: "#111827" }}>{car.mileage} km/l</span>
                  </div>
                )}
                {car.fuelType && (
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                    <span style={{ color: "#6b7280", fontSize: "14px" }}>Fuel Type:</span>
                    <span style={{ color: "#111827" }}>{car.fuelType}</span>
                  </div>
                )}
                {car.location && (
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                    <span style={{ color: "#6b7280", fontSize: "14px" }}>Location:</span>
                    <span style={{ color: "#111827" }}>{car.location}</span>
                  </div>
                )}
              </div>
              
              {car.features && car.features.length > 0 && (
                <div style={{ marginBottom: "16px" }}>
                  <p style={{ margin: "0 0 8px 0", color: "#6b7280", fontSize: "14px", fontWeight: "600" }}>Features:</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
                    {car.features.map((feature, index) => (
                      <span
                        key={index}
                        style={{
                          background: "#f3f4f6",
                          color: "#374151",
                          padding: "2px 6px",
                          borderRadius: "4px",
                          fontSize: "12px"
                        }}
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  style={buttonStyle}
                  onClick={() => handleEdit(car)}
                >
                  Edit
                </button>
                <button
                  style={dangerButtonStyle}
                  onClick={() => handleDelete(car._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CarManagement;

