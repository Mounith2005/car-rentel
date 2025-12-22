const mongoose = require("mongoose");

const carSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: [true, 'Car name is required'],
    trim: true,
    maxlength: [100, 'Car name cannot exceed 100 characters']
  },
  rent: { 
    type: Number, 
    required: [true, 'Rent amount is required'],
    min: [0, 'Rent amount cannot be negative'],
    max: [100000, 'Rent amount cannot exceed 100,000']
  },
  topSpeed: { 
    type: String, 
    trim: true,
    maxlength: [50, 'Top speed cannot exceed 50 characters']
  },
  mileage: { 
    type: String, 
    trim: true,
    maxlength: [50, 'Mileage cannot exceed 50 characters']
  },
  currentMileage: {
    type: Number,
    default: 0,
    min: [0, 'Mileage cannot be negative']
  },
  fuelLevel: {
    type: Number,
    min: [0, 'Fuel level cannot be negative'],
    max: [100, 'Fuel level cannot exceed 100%'],
    default: 100
  },
  healthStatus: {
    engine: { type: String, enum: ['excellent', 'good', 'needs_maintenance', 'warning'], default: 'excellent' },
    tires: { type: String, enum: ['excellent', 'good', 'needs_maintenance', 'warning'], default: 'excellent' },
    battery: { type: String, enum: ['excellent', 'good', 'needs_maintenance', 'warning'], default: 'excellent' },
    lastCheck: { type: Date, default: Date.now }
  },
  nextMaintenance: {
    type: Date,
    default: () => new Date(+new Date() + 90*24*60*60*1000) // Default to 90 days from now
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  seater: { 
    type: String, 
    trim: true,
    maxlength: [20, 'Seater cannot exceed 20 characters']
  },
  image: { 
    type: String, 
    trim: true,
    validate: {
      validator: function(v) {
        if (!v || v.trim() === '') return true; // Allow empty values
        const value = String(v).trim();
        // Check for HTTP/HTTPS URLs with image extensions
        if (/^https?:\/\/.+\.(jpg|jpeg|png|gif|webp|avif)(\?.*)?$/i.test(value)) return true;
        // Check for base64 data URLs (data:image/[type];base64,[data])
        // Matches: data:image/jpeg;base64,/9j/4AA... or data:image/png;base64,iVBORw0KG...
        if (/^data:image\/(jpeg|jpg|png|gif|webp|avif);base64,.+$/i.test(value)) return true;
        // Check for local paths with image extensions
        if (/^\/image\/.+\.(jpg|jpeg|png|gif|webp|avif)(\?.*)?$/i.test(value)) return true;
        return false;
      },
      message: 'Image must be a valid URL, base64 data URL (data:image/[type];base64,[data]), or local path ending with jpg, jpeg, png, gif, webp, or avif'
    }
  },
  description: { 
    type: String, 
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  category: { 
    type: String, 
    enum: ["Economy", "Compact", "Mid-size", "Full-size", "Luxury", "SUV", "Van"], 
    default: "Economy" 
  },
  features: {
    gps: { type: Boolean, default: false },
    bluetooth: { type: Boolean, default: false },
    sunroof: { type: Boolean, default: false },
    usbPorts: { type: Number, default: 0 },
    androidAuto: { type: Boolean, default: false },
    appleCarPlay: { type: Boolean, default: false },
    childSeat: { type: Boolean, default: false },
    snowChains: { type: Boolean, default: false }
  },
  fuelType: { 
    type: String, 
    enum: ["Gasoline", "Diesel", "Electric", "Hybrid"], 
    default: "Gasoline" 
  },
  transmission: { 
    type: String, 
    enum: ["Automatic", "Manual"], 
    default: "Automatic" 
  },
  features: [{
    type: String,
    trim: true,
    maxlength: [50, 'Feature name cannot exceed 50 characters']
  }],
  location: { 
    type: String, 
    trim: true,
    maxlength: [100, 'Location cannot exceed 100 characters']
  },
  available: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Add indexes for better performance
carSchema.index({ name: 1 });
carSchema.index({ category: 1 });
carSchema.index({ available: 1 });
carSchema.index({ rent: 1 });
carSchema.index({ createdAt: -1 });

// Update the updatedAt field before saving
carSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

module.exports = mongoose.model("Car", carSchema);
