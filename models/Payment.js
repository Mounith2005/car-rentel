const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  booking: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking',
    required: true
  },
  user: {
    type: String,
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'INR',
    enum: ['USD', 'EUR', 'GBP', 'INR'] // Add more currencies as needed
  },
  paymentMethod: {
    type: String,
    required: true,
    enum: ['credit_card', 'debit_card', 'paypal', 'bank_transfer', 'upi', 'net_banking']
  },
  paymentType: {
    type: String,
    required: true,
    enum: ['advance', 'full', 'remaining'],
    default: 'full'
  },
  paymentStatus: {
    type: String,
    default: 'pending',
    enum: ['pending', 'completed', 'failed', 'refunded']
  },
  transactionId: {
    type: String,
    unique: true
  },
  paymentDate: {
    type: Date,
    default: Date.now
  },
  cardDetails: {
    last4: String,
    brand: String,
    expMonth: Number,
    expYear: Number
  }
}, { timestamps: true });

// Static method to process a payment
paymentSchema.statics.processPayment = async function(bookingId, userId, paymentDetails) {
  try {
    // In a real application, you would integrate with a payment gateway here
    // This is a simplified example that simulates a successful payment
    
    const payment = new this({
      booking: bookingId,
      user: userId,
      amount: paymentDetails.amount,
      currency: paymentDetails.currency || 'INR',
      paymentMethod: paymentDetails.paymentMethod,
      paymentType: paymentDetails.paymentType || 'full',
      paymentStatus: 'completed',
      transactionId: `TXN${Date.now()}${Math.floor(Math.random() * 1000)}`,
      cardDetails: paymentDetails.cardDetails
    });

    await payment.save();
    return payment;
  } catch (error) {
    console.error('Payment processing error:', error);
    throw new Error('Payment processing failed');
  }
};

// Static method to process advance payment
paymentSchema.statics.processAdvancePayment = async function(bookingId, userId, paymentDetails) {
  try {
    const payment = new this({
      booking: bookingId,
      user: userId,
      amount: paymentDetails.amount,
      currency: paymentDetails.currency || 'INR',
      paymentMethod: paymentDetails.paymentMethod,
      paymentType: 'advance',
      paymentStatus: 'completed',
      transactionId: `TXN${Date.now()}${Math.floor(Math.random() * 1000)}`,
      cardDetails: paymentDetails.cardDetails
    });

    await payment.save();
    return payment;
  } catch (error) {
    console.error('Advance payment processing error:', error);
    throw new Error('Advance payment processing failed');
  }
};

// Method to refund a payment
paymentSchema.methods.initiateRefund = async function() {
  try {
    // In a real application, you would integrate with a payment gateway here
    this.paymentStatus = 'refunded';
    await this.save();
    return this;
  } catch (error) {
    console.error('Refund processing error:', error);
    throw new Error('Refund processing failed');
  }
};

module.exports = mongoose.model('Payment', paymentSchema);
