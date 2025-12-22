const express = require('express');
const router = express.Router();
const Payment = require('../models/Payment');
const Booking = require('../models/Booking');

// @route   POST /api/payments/process
// @desc    Process a payment for a booking
// @access  Public (for demo purposes)
router.post('/process', async (req, res) => {
  try {
    const { bookingId, paymentMethod, cardDetails } = req.body;
    
    // Get the booking
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // In a real app, you would validate the payment method and card details here
    // and calculate the amount based on booking details
    
    const paymentDetails = {
      amount: booking.totalAmount, // Using totalAmount from Booking model
      currency: 'INR',
      paymentMethod,
      paymentType: 'full',
      cardDetails: {
        last4: cardDetails?.last4,
        brand: cardDetails?.brand,
        expMonth: cardDetails?.expMonth,
        expYear: cardDetails?.expYear
      }
    };

    // Process the payment (using booking user email as userId)
    const payment = await Payment.processPayment(bookingId, booking.userEmail, paymentDetails);
    
    // Update booking status to confirmed
    booking.status = 'confirmed';
    booking.paymentStatus = 'fully_paid';
    await booking.save();

    res.status(201).json({
      success: true,
      payment,
      message: 'Payment processed successfully'
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      success: false, 
      message: 'Payment processing failed',
      error: error.message 
    });
  }
});

// @route   POST /api/payments/advance
// @desc    Process advance payment for a booking
// @access  Public (for demo purposes)
router.post('/advance', async (req, res) => {
  try {
    const { bookingId, paymentMethod, cardDetails, upiId } = req.body;
    
    // Get the booking
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if admin has approved the booking
    if (!booking.adminApproved) {
      return res.status(403).json({ 
        message: 'Payment not allowed. Booking must be approved by admin first.',
        adminApproved: false
      });
    }

    // Check if advance payment is already made
    if (booking.paymentStatus !== 'pending') {
      return res.status(400).json({ message: 'Advance payment already processed' });
    }

    const paymentDetails = {
      amount: booking.advanceAmount,
      currency: 'INR',
      paymentMethod,
      paymentType: 'advance',
      cardDetails: paymentMethod === 'credit_card' || paymentMethod === 'debit_card' ? {
        last4: cardDetails?.last4,
        brand: cardDetails?.brand,
        expMonth: cardDetails?.expMonth,
        expYear: cardDetails?.expYear
      } : undefined
    };

    // Process the advance payment (using booking user email as userId for now)
    const payment = await Payment.processAdvancePayment(bookingId, booking.userEmail, paymentDetails);
    
    // Update booking payment status
    booking.paymentStatus = 'advance_paid';
    booking.status = 'confirmed';
    await booking.save();

    res.status(201).json({
      success: true,
      payment,
      booking,
      message: `Advance payment of ₹${booking.advanceAmount} processed successfully`
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      success: false, 
      message: 'Advance payment processing failed',
      error: error.message 
    });
  }
});

// @route   GET /api/payments/booking/:bookingId
// @desc    Get payment details for a booking
// @access  Public
router.get('/booking/:bookingId', async (req, res) => {
  try {
    const payment = await Payment.findOne({ 
      booking: req.params.bookingId
    }).populate('booking');

    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    res.json(payment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/payments/refund/:paymentId
// @desc    Initiate a refund for a payment
// @access  Public (for demo)
router.post('/refund/:paymentId', async (req, res) => {
  try {
    // In a real app, you would check if the user is an admin here
    
    const payment = await Payment.findById(req.params.paymentId);
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    if (payment.paymentStatus !== 'completed') {
      return res.status(400).json({ message: 'Only completed payments can be refunded' });
    }

    // Process refund
    const refundedPayment = await payment.initiateRefund();
    
    // Update booking status
    await Booking.findByIdAndUpdate(payment.booking, { status: 'cancelled' });

    res.json({
      success: true,
      payment: refundedPayment,
      message: 'Refund processed successfully'
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      success: false, 
      message: 'Refund processing failed',
      error: error.message 
    });
  }
});

module.exports = router;
