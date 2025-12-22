import React, { useState, useEffect } from "react";
import axios from "axios";

function CarManagement() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCar, setEditingCar] = useState(null);
  const [message, setMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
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

  const filteredCars = cars.filter(car => {
    const matchesSearch = car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (car.category && car.category.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = filterCategory === "all" || car.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const availableCount = cars.filter(c => c.available !== false).length;
  const unavailableCount = cars.filter(c => c.available === false).length;

  return (
    <div className="car-management-page">
      <div className="car-management-shell">
        <section className="car-management-hero">
          <div>
            <p className="eyebrow">Fleet Management</p>
            <h1>Car Management</h1>
            <p className="subhead">
              Add, edit, and manage your rental fleet across Tamil Nadu.
            </p>
          </div>
          <button
            className="btn primary"
            onClick={() => setShowAddForm(true)}
          >
            + Add New Car
          </button>
        </section>

        {/* Stats */}
        <section className="car-management-stats">
          <article className="car-stat-card">
            <p>Total Cars</p>
            <h3>{cars.length}</h3>
            <span>In fleet</span>
          </article>
          <article className="car-stat-card highlight">
            <p>Available</p>
            <h3>{availableCount}</h3>
            <span>Ready to rent</span>
          </article>
          <article className="car-stat-card">
            <p>Unavailable</p>
            <h3>{unavailableCount}</h3>
            <span>Out of service</span>
          </article>
        </section>

        {message && (
          <div className={`car-message ${message.includes("successfully") ? "success" : "error"}`}>
            {message}
          </div>
        )}

        {/* Search and Filter */}
        <section className="car-management-filters">
          <input
            type="text"
            placeholder="Search cars by name or category..."
            className="car-search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            className="car-filter-select"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </section>

        {/* Add/Edit Form */}
        {showAddForm && (
          <div className="car-form-card">
            <div className="car-form-header">
              <h2>{editingCar ? "Edit Car" : "Add New Car"}</h2>
              <button className="text-link" onClick={resetForm}>× Close</button>
            </div>
            <form onSubmit={handleSubmit} className="car-form">
              <div className="car-form-grid">
                <div className="car-form-group">
                  <label>Car Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="car-form-group">
                  <label>Daily Rent (₹)</label>
                  <input
                    type="number"
                    name="rent"
                    value={formData.rent}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="car-form-group">
                  <label>Top Speed (km/h)</label>
                  <input
                    type="text"
                    name="topSpeed"
                    value={formData.topSpeed}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="car-form-group">
                  <label>Mileage (km/l)</label>
                  <input
                    type="text"
                    name="mileage"
                    value={formData.mileage}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="car-form-group">
                  <label>Seater</label>
                  <input
                    type="text"
                    name="seater"
                    value={formData.seater}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="car-form-group">
                  <label>Image URL</label>
                  <input
                    type="url"
                    name="image"
                    value={formData.image}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="car-form-group">
                  <label>Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div className="car-form-group">
                  <label>Fuel Type</label>
                  <select
                    name="fuelType"
                    value={formData.fuelType}
                    onChange={handleInputChange}
                  >
                    {fuelTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                <div className="car-form-group">
                  <label>Transmission</label>
                  <select
                    name="transmission"
                    value={formData.transmission}
                    onChange={handleInputChange}
                  >
                    {transmissions.map(trans => (
                      <option key={trans} value={trans}>{trans}</option>
                    ))}
                  </select>
                </div>
                <div className="car-form-group">
                  <label>Location</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="e.g., Coimbatore, Tamil Nadu"
                  />
                </div>
              </div>
              <div className="car-form-group full-width">
                <label>Description</label>
                <textarea
                  name="description"
                  rows="4"
                  value={formData.description}
                  onChange={handleInputChange}
                />
              </div>
              <div className="car-form-group full-width">
                <label>Features</label>
                <div className="car-features-grid">
                  {features.map(feature => (
                    <label key={feature} className="car-feature-checkbox">
                      <input
                        type="checkbox"
                        name="features"
                        value={feature}
                        checked={formData.features.includes(feature)}
                        onChange={handleInputChange}
                      />
                      <span>{feature}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="car-form-group full-width">
                <label className="car-checkbox-label">
                  <input
                    type="checkbox"
                    name="available"
                    checked={formData.available}
                    onChange={handleInputChange}
                  />
                  <span>Available for rent</span>
                </label>
              </div>
              <div className="car-form-actions">
                <button
                  type="submit"
                  className="btn primary"
                  disabled={loading}
                >
                  {loading ? "Saving..." : editingCar ? "Update Car" : "Add Car"}
                </button>
                <button
                  type="button"
                  className="btn secondary"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Cars Grid */}
        <section className="car-management-grid">
          {filteredCars.length > 0 ? (
            filteredCars.map(car => (
              <div key={car._id} className="car-card">
                <div className="car-card-header">
                  <div>
                    <h3>{car.name}</h3>
                    <p>{car.category || "Economy"}</p>
                  </div>
                  <span className={`car-status-badge ${car.available !== false ? "available" : "unavailable"}`}>
                    {car.available !== false ? "Available" : "Unavailable"}
                  </span>
                </div>
                
                {car.image && (
                  <img
                    src={car.image}
                    alt={car.name}
                    className="car-card-image"
                  />
                )}
                
                <div className="car-card-details">
                  <div className="car-detail-row">
                    <span>Daily Rent:</span>
                    <strong>₹{car.rent}</strong>
                  </div>
                  <div className="car-detail-row">
                    <span>Seats:</span>
                    <span>{car.seater}</span>
                  </div>
                  {car.topSpeed && (
                    <div className="car-detail-row">
                      <span>Top Speed:</span>
                      <span>{car.topSpeed}</span>
                    </div>
                  )}
                  {car.mileage && (
                    <div className="car-detail-row">
                      <span>Mileage:</span>
                      <span>{car.mileage} km/l</span>
                    </div>
                  )}
                  {car.fuelType && (
                    <div className="car-detail-row">
                      <span>Fuel:</span>
                      <span>{car.fuelType}</span>
                    </div>
                  )}
                  {car.location && (
                    <div className="car-detail-row">
                      <span>Location:</span>
                      <span>{car.location}</span>
                    </div>
                  )}
                </div>
                
                {car.features && car.features.length > 0 && (
                  <div className="car-features-list">
                    <p>Features:</p>
                    <div className="car-features-tags">
                      {car.features.map((feature, index) => (
                        <span key={index} className="car-feature-tag">{feature}</span>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="car-card-actions">
                  <button
                    className="btn tertiary"
                    onClick={() => handleEdit(car)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn danger"
                    onClick={() => handleDelete(car._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="car-empty-state">
              <p>No cars found matching your criteria.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default CarManagement;

