# Payment System Guide

## Overview
This car rental application now includes a comprehensive payment system that allows users to pay advance amounts for their bookings.

## Features

### 1. Payment Model (`models/Payment.js`)
- Tracks all payment transactions
- Supports multiple payment methods:
  - Credit Card
  - Debit Card
  - UPI
  - Net Banking
  - PayPal
  - Bank Transfer
- Records payment type (advance, full, remaining)
- Generates unique transaction IDs
- Stores card details securely (last 4 digits only)

### 2. Payment Routes (`routes/payments.js`)
- **POST /api/payments/advance** - Process advance payment
- **POST /api/payments/process** - Process full payment
- **GET /api/payments/booking/:bookingId** - Get payment details
- **POST /api/payments/refund/:paymentId** - Initiate refund (admin)

### 3. Payment Modal UI (`src/PaymentModal.js`)
A beautiful, user-friendly payment modal with:
- Multiple payment method selection
- Card details input with validation
- UPI ID input
- Bank selection for net banking
- Real-time form validation
- Secure payment indicator
- Responsive design

## How to Use

### For Users:

1. **Book a Car**
   - Select a car from the available list
   - Choose your dates
   - Submit the booking

2. **Pay Advance**
   - Click the "Pay Advance" button on your booking
   - A payment modal will appear
   - Select your preferred payment method:
     - **UPI**: Enter your UPI ID (e.g., yourname@paytm)
     - **Credit/Debit Card**: Enter card details
     - **Net Banking**: Select your bank
   - Click "Pay ₹[amount]" to complete the payment

3. **Payment Confirmation**
   - You'll receive a success message
   - Your booking status will update to "advance_paid"
   - A unique transaction ID will be generated

### Sample Payment Data for Testing:

#### UPI Payment
```javascript
{
  "paymentMethod": "upi",
  "upiId": "test@paytm"
}
```

#### Card Payment
```javascript
{
  "paymentMethod": "credit_card",
  "cardDetails": {
    "last4": "4242",
    "brand": "Visa",
    "expMonth": 12,
    "expYear": 2025
  }
}
```

## API Examples

### Process Advance Payment
```javascript
POST /api/payments/advance
Content-Type: application/json

{
  "bookingId": "booking_id_here",
  "paymentMethod": "upi",
  "upiId": "yourname@paytm"
}
```

### Response
```json
{
  "success": true,
  "payment": {
    "_id": "payment_id",
    "booking": "booking_id",
    "amount": 500,
    "currency": "INR",
    "paymentMethod": "upi",
    "paymentType": "advance",
    "paymentStatus": "completed",
    "transactionId": "TXN1234567890123"
  },
  "booking": {
    "paymentStatus": "advance_paid",
    "status": "confirmed"
  },
  "message": "Advance payment of ₹500 processed successfully"
}
```

## Payment Flow

1. User creates a booking → Status: "pending", Payment: "pending"
2. User pays advance → Status: "confirmed", Payment: "advance_paid"
3. User pays remaining → Status: "confirmed", Payment: "fully_paid"
4. Booking completed → Status: "completed"
5. If cancelled → Status: "cancelled", Payment: "refunded"

## Security Notes

⚠️ **Important**: This is a sample implementation for demonstration purposes.

For production use, you should:
1. Integrate with a real payment gateway (Stripe, Razorpay, PayPal, etc.)
2. Implement proper authentication and authorization
3. Use HTTPS for all payment transactions
4. Never store full card numbers or CVV
5. Implement PCI DSS compliance
6. Add rate limiting to prevent abuse
7. Implement proper error handling and logging
8. Add webhook handlers for payment status updates
9. Implement 3D Secure for card payments
10. Add fraud detection mechanisms

## Testing the Payment System

1. Start your server:
   ```bash
   node server.js
   ```

2. Start the React app:
   ```bash
   npm start
   ```

3. Create a booking and click "Pay Advance"
4. The payment modal will open
5. Select a payment method and fill in the details
6. Click pay and watch the payment process

## Future Enhancements

- [ ] Integration with Razorpay/Stripe
- [ ] Payment history page
- [ ] Email receipts
- [ ] Refund management
- [ ] Payment analytics
- [ ] Multiple currency support
- [ ] Saved payment methods
- [ ] Auto-payment reminders
- [ ] Invoice generation

## Support

For issues or questions, please create an issue in the repository.
