const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema(
  {
    name: { 
      type: String, 
      default: "Admin",
      required: [true, 'Admin name is required'],
      trim: true,
      maxlength: [100, 'Admin name cannot exceed 100 characters']
    },
    email: { 
      type: String, 
      required: [true, 'Admin email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
    },
    phone: { 
      type: String, 
      default: "",
      trim: true,
      match: [/^[\+]?[1-9][\d]{0,15}$/, 'Please enter a valid phone number']
    },
    avatar: { 
      type: String, 
      default: "",
      trim: true,
      validate: {
        validator: function(v) {
          return !v || /^(https?:\/\/.+\.(jpg|jpeg|png|gif|webp)|data:image\/[a-z]+;base64,)/i.test(v);
        },
        message: 'Avatar must be a valid URL or base64 data URL'
      }
    },
    isActive: { type: Boolean, default: true },
    lastLogin: { type: Date },
    permissions: [{
      type: String,
      enum: ["read", "write", "delete", "admin"],
      default: ["read", "write", "delete", "admin"]
    }]
  },
  { timestamps: true }
);

// Add indexes for better performance
adminSchema.index({ email: 1 });
adminSchema.index({ isActive: 1 });
adminSchema.index({ createdAt: -1 });

// Update the updatedAt field before saving
adminSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

module.exports = mongoose.model("Admin", adminSchema);


