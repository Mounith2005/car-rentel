const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    carId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "Car", 
      required: [true, 'Car ID is required']
    },
    carName: { 
      type: String, 
      required: [true, 'Car name is required'],
      trim: true,
      maxlength: [100, 'Car name cannot exceed 100 characters']
    },
    user: { 
      type: String, 
      required: [true, 'User name is required'],
      trim: true,
      maxlength: [100, 'User name cannot exceed 100 characters']
    },
    userEmail: { 
      type: String, 
      required: [true, 'User email is required'],
      lowercase: true,
      trim: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
    },
    fromDate: { 
      type: Date, 
      required: [true, 'From date is required'],
      validate: {
        validator: function(v) {
          const today = new Date();
          today.setHours(0, 0, 0, 0); // Reset time to start of day
          return v >= today;
        },
        message: 'From date must be today or in the future'
      }
    },
    toDate: { 
      type: Date, 
      required: [true, 'To date is required'],
      validate: {
        validator: function(v) {
          return v > this.fromDate;
        },
        message: 'To date must be after from date'
      }
    },
    status: { 
      type: String, 
      enum: ["pending", "confirmed", "completed", "cancelled"], 
      default: "pending"
    },
    adminApproved: {
      type: Boolean,
      default: false
    },
    approvedBy: {
      type: String,
      default: null
    },
    approvedAt: {
      type: Date,
      default: null
    },
    totalAmount: { 
      type: Number, 
      default: 0,
      min: [0, 'Total amount cannot be negative']
    },
    advanceAmount: { 
      type: Number, 
      default: 0,
      min: [0, 'Advance amount cannot be negative']
    },
    refundAmount: { 
      type: Number, 
      default: 0,
      min: [0, 'Refund amount cannot be negative']
    },
    paymentStatus: { 
      type: String, 
      enum: ["pending", "advance_paid", "fully_paid", "refunded"], 
      default: "pending"
    },
    notes: { 
      type: String, 
      trim: true,
      maxlength: [500, 'Notes cannot exceed 500 characters']
    },
    pickupLocation: { 
      type: String, 
      trim: true,
      maxlength: [200, 'Pickup location cannot exceed 200 characters']
    },
    returnLocation: { 
      type: String, 
      trim: true,
      maxlength: [200, 'Return location cannot exceed 200 characters']
    },
    driverLicense: { 
      type: String, 
      trim: true,
      maxlength: [50, 'Driver license cannot exceed 50 characters']
    },
    phoneNumber: { 
      type: String, 
      trim: true,
      match: [/^[\+]?[1-9][\d]{0,15}$/, 'Please enter a valid phone number']
    }
  },
  { timestamps: true }
);

// Add indexes for better performance
bookingSchema.index({ carId: 1, fromDate: 1, toDate: 1 });
bookingSchema.index({ userEmail: 1, createdAt: -1 });
bookingSchema.index({ status: 1, paymentStatus: 1 });
bookingSchema.index({ createdAt: -1 });

// Compound index for checking overlapping bookings
bookingSchema.index({ carId: 1, fromDate: 1, toDate: 1, status: 1 });

// Virtual for calculating duration
bookingSchema.virtual('duration').get(function() {
  return Math.ceil((this.toDate - this.fromDate) / (1000 * 60 * 60 * 24));
});

// Ensure virtual fields are serialized
bookingSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model("Booking", bookingSchema);
