# Payment Route Troubleshooting Guide

## Issue: "Route not found" for payment endpoints

### Quick Fix Steps:

1. **Restart the server** - This is the most common fix
   ```bash
   # Stop the server (Ctrl+C)
   # Then restart:
   node server.js
   ```

2. **Verify the server is running**
   - Check console output for: `Server running on http://localhost:5000`
   - Check for: `MongoDB Connected`
   - Look for any error messages

3. **Test the endpoint directly**
   ```bash
   # Using curl or Postman, test:
   POST http://localhost:5000/api/payments/advance
   
   # With body:
   {
     "bookingId": "your_booking_id_here",
     "paymentMethod": "upi",
     "upiId": "test@paytm"
   }
   ```

### Common Issues and Solutions:

#### 1. Server Not Restarted
**Problem**: Changes to routes require server restart  
**Solution**: Stop server (Ctrl+C) and restart with `node server.js`

#### 2. MongoDB Not Connected
**Problem**: Routes may fail if database isn't connected  
**Solution**: Check MongoDB is running and connection string is correct

#### 3. Port Already in Use
**Problem**: Server can't start on port 5000  
**Solution**: 
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or change port in server.js
```

#### 4. Module Not Found
**Problem**: Missing dependencies  
**Solution**:
```bash
npm install express mongoose cors dotenv bcryptjs @sendgrid/mail google-auth-library
```

### Verification Checklist:

- [ ] Server is running without errors
- [ ] MongoDB is connected
- [ ] No syntax errors in console
- [ ] Routes are registered in server.js (line 25)
- [ ] Payment model loads without errors
- [ ] Frontend is calling correct URL

### Manual Test:

1. Open browser console (F12)
2. Go to Network tab
3. Click "Pay Advance" button
4. Check the request:
   - URL should be: `http://localhost:5000/api/payments/advance`
   - Method: POST
   - Status: Should be 201 (success) or 400/500 (error with message)

### If Still Not Working:

1. Check server console for errors
2. Check browser console for errors
3. Verify the request payload includes:
   - bookingId
   - paymentMethod
   - cardDetails (for card payments) or upiId (for UPI)

### Expected Success Response:

```json
{
  "success": true,
  "payment": {
    "_id": "...",
    "booking": "...",
    "amount": 500,
    "currency": "INR",
    "paymentMethod": "upi",
    "paymentType": "advance",
    "paymentStatus": "completed",
    "transactionId": "TXN1234567890"
  },
  "booking": {
    "paymentStatus": "advance_paid",
    "status": "confirmed"
  },
  "message": "Advance payment of ₹500 processed successfully"
}
```

### Files Changed:

1. `models/Payment.js` - Payment model
2. `routes/payments.js` - Payment routes
3. `src/PaymentModal.js` - Payment UI
4. `src/booking.js` - Integration
5. `server.js` - Route registration (line 25)

### Contact:

If none of these solutions work, check:
1. Server console output
2. Browser console errors
3. Network tab in browser dev tools
