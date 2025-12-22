# Admin Approval Workflow for Payments

## Overview
Users can now only pay advance amounts **after admin approval**. This adds an extra layer of verification before accepting payments.

## Workflow Steps

### 1. User Creates Booking
- User selects a car and dates
- Submits booking request
- **Status**: `pending`
- **Payment Status**: `pending`
- **Admin Approved**: `false`

### 2. Admin Reviews & Approves
- Admin logs into admin dashboard
- Views pending bookings
- Clicks **"✓ Approve Booking"** button
- **Status**: `pending` (unchanged)
- **Payment Status**: `pending` (unchanged)
- **Admin Approved**: `true`
- User receives notification (if email enabled)

### 3. User Pays Advance
- User sees **"Pay Advance"** button (only after approval)
- Clicks button and payment modal opens
- Completes payment
- **Status**: `confirmed`
- **Payment Status**: `advance_paid`

### 4. User Pays Remaining Amount
- After advance payment, user can pay remaining
- **Status**: `confirmed`
- **Payment Status**: `fully_paid`

### 5. Booking Completion
- Admin marks booking as completed
- **Status**: `completed`

## User Experience

### Before Admin Approval:
```
┌─────────────────────────────────────┐
│ Booking: Toyota Camry               │
│ Status: Pending                     │
│ Payment: Pending                    │
│                                     │
│ ⏳ Waiting for Admin Approval      │
│ [Cancel]                            │
└─────────────────────────────────────┘
```

### After Admin Approval:
```
┌─────────────────────────────────────┐
│ Booking: Toyota Camry               │
│ Status: Pending                     │
│ Payment: Pending                    │
│                                     │
│ [Pay Advance (₹500)]  [Cancel]     │
└─────────────────────────────────────┘
```

## Admin Dashboard

### Pending Bookings View:
```
┌─────────────────────────────────────────────┐
│ Booking #1234                               │
│ User: John Doe                              │
│ Car: Toyota Camry                           │
│ Status: Pending                             │
│                                             │
│ [✓ Approve Booking]  [Cancel]  [Details]   │
└─────────────────────────────────────────────┘
```

### After Approval:
```
┌─────────────────────────────────────────────┐
│ Booking #1234                               │
│ User: John Doe                              │
│ Car: Toyota Camry                           │
│ Status: Pending                             │
│                                             │
│ ✓ Approved  [Confirm]  [Cancel]  [Details] │
└─────────────────────────────────────────────┘
```

## API Endpoints

### Approve Booking (Admin)
```http
PATCH /api/bookings/:id/approve
Content-Type: application/json

{
  "adminEmail": "admin@example.com"
}
```

**Response:**
```json
{
  "message": "Booking approved successfully. User can now proceed with payment.",
  "booking": {
    "_id": "...",
    "adminApproved": true,
    "approvedBy": "admin@example.com",
    "approvedAt": "2025-10-22T15:45:00.000Z"
  }
}
```

### Pay Advance (User)
```http
POST /api/payments/advance
Content-Type: application/json

{
  "bookingId": "booking_id_here",
  "paymentMethod": "upi",
  "upiId": "user@paytm"
}
```

**Success Response:**
```json
{
  "success": true,
  "payment": { ... },
  "booking": {
    "paymentStatus": "advance_paid",
    "status": "confirmed"
  },
  "message": "Advance payment of ₹500 processed successfully"
}
```

**Error Response (Not Approved):**
```json
{
  "message": "Payment not allowed. Booking must be approved by admin first.",
  "adminApproved": false
}
```

## Database Schema Changes

### Booking Model - New Fields:
```javascript
{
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
  }
}
```

## Security Features

1. **Payment Protection**: Users cannot bypass approval by directly calling payment API
2. **Admin Tracking**: System records which admin approved and when
3. **Audit Trail**: All approval actions are logged with timestamps
4. **Email Notifications**: Users are notified when booking is approved (if configured)

## Testing the Workflow

### As Admin:
1. Login to admin dashboard
2. Navigate to Booking Management
3. Find a pending booking (adminApproved: false)
4. Click "✓ Approve Booking"
5. Verify booking shows "✓ Approved" badge

### As User:
1. Create a new booking
2. Check booking list - should show "⏳ Waiting for Admin Approval"
3. Try to pay (button should not be visible)
4. After admin approval, "Pay Advance" button appears
5. Click and complete payment
6. Booking status updates to "confirmed"

## Benefits

✅ **Quality Control**: Admin can verify booking details before accepting payment  
✅ **Fraud Prevention**: Prevents unauthorized or suspicious bookings  
✅ **Availability Check**: Admin can confirm car is actually available  
✅ **Customer Service**: Admin can contact customer if needed before payment  
✅ **Business Logic**: Allows for custom approval rules (pricing, dates, etc.)

## Configuration

### Enable/Disable Approval Requirement:
To make approval optional, modify the payment route:

```javascript
// In routes/payments.js
// Comment out or remove this check:
if (!booking.adminApproved) {
  return res.status(403).json({ 
    message: 'Payment not allowed. Booking must be approved by admin first.',
    adminApproved: false
  });
}
```

### Auto-Approval:
To automatically approve bookings, add this to booking creation:

```javascript
// In routes/bookings.js
const booking = new Booking({
  // ... other fields
  adminApproved: true,  // Auto-approve
  approvedBy: 'system',
  approvedAt: new Date()
});
```

## Email Notifications

When admin approves a booking, user receives:
- Subject: "Booking Approved - Payment Required"
- Details: Booking info, payment amount, next steps
- Call to action: Link to complete payment

## Future Enhancements

- [ ] Rejection reason tracking
- [ ] Approval expiry (auto-cancel if not paid within X days)
- [ ] Multi-level approval workflow
- [ ] Approval notifications via SMS
- [ ] Bulk approval actions
- [ ] Approval analytics dashboard
- [ ] Conditional auto-approval rules
