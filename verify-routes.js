// Quick verification script to check if payment routes load
console.log('Checking payment routes...\n');

try {
  const paymentRoutes = require('./routes/payments');
  console.log('✓ Payment routes loaded successfully');
  console.log('✓ Routes file exists and has no syntax errors\n');
  
  const Payment = require('./models/Payment');
  console.log('✓ Payment model loaded successfully');
  console.log('✓ Model has no syntax errors\n');
  
  console.log('All checks passed! The routes should work now.');
  console.log('\nAvailable endpoints:');
  console.log('- POST /api/payments/advance');
  console.log('- POST /api/payments/process');
  console.log('- GET /api/payments/booking/:bookingId');
  console.log('- POST /api/payments/refund/:paymentId');
  
} catch (error) {
  console.error('✗ Error loading routes:', error.message);
  console.error('\nFull error:', error);
}
