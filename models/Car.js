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
        return !v || /^(https?:\/\/.+\.(jpg|jpeg|png|gif|webp|avif)|data:image\/[a-z]+;base64,|\/image\/.+\.(jpg|jpeg|png|gif|webp|avif))$/i.test(v);
      },
      message: 'Image must be a valid URL or local path ending with jpg, jpeg, png, gif, webp, or avif'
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
