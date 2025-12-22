import React, { useState } from 'react';

function PaymentModal({ booking, onClose, onPaymentSuccess }) {
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [upiId, setUpiId] = useState('');
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  const handlePayment = async (e) => {
    e.preventDefault();
    setProcessing(true);
    setError('');

    try {
      let paymentData = {
        bookingId: booking._id,
        paymentMethod,
      };

      // Add payment method specific details
      if (paymentMethod === 'credit_card' || paymentMethod === 'debit_card') {
        if (!cardNumber || !cardName || !expiryDate || !cvv) {
          setError('Please fill in all card details');
          setProcessing(false);
          return;
        }

        const [expMonth, expYear] = expiryDate.split('/');
        paymentData.cardDetails = {
          last4: cardNumber.slice(-4),
          brand: getCardBrand(cardNumber),
          expMonth: parseInt(expMonth),
          expYear: parseInt('20' + expYear),
        };
      } else if (paymentMethod === 'upi') {
        if (!upiId) {
          setError('Please enter UPI ID');
          setProcessing(false);
          return;
        }
        paymentData.upiId = upiId;
      }

      // Simulate payment processing (replace with actual API call)
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Call the success callback
      onPaymentSuccess(paymentData);
      
    } catch (err) {
      setError(err.message || 'Payment failed. Please try again.');
      setProcessing(false);
    }
  };

  const getCardBrand = (number) => {
    const firstDigit = number.charAt(0);
    if (firstDigit === '4') return 'Visa';
    if (firstDigit === '5') return 'Mastercard';
    if (firstDigit === '3') return 'Amex';
    return 'Unknown';
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <h2 style={styles.title}>Pay Advance Amount</h2>
          <button onClick={onClose} style={styles.closeButton}>×</button>
        </div>

        <div style={styles.bookingInfo}>
          <p><strong>Car:</strong> {booking.carName}</p>
          <p><strong>Amount to Pay:</strong> ₹{booking.advanceAmount}</p>
          <p style={{ fontSize: '12px', color: '#6b7280' }}>
            Remaining: ₹{booking.totalAmount - booking.advanceAmount}
          </p>
        </div>

        {error && (
          <div style={styles.error}>
            {error}
          </div>
        )}

        <form onSubmit={handlePayment}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Payment Method</label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              style={styles.select}
            >
              <option value="upi">UPI</option>
              <option value="credit_card">Credit Card</option>
              <option value="debit_card">Debit Card</option>
              <option value="net_banking">Net Banking</option>
            </select>
          </div>

          {paymentMethod === 'upi' && (
            <div style={styles.formGroup}>
              <label style={styles.label}>UPI ID</label>
              <input
                type="text"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                placeholder="example@upi"
                style={styles.input}
                required
              />
              <p style={styles.hint}>Enter your UPI ID (e.g., yourname@paytm)</p>
            </div>
          )}

          {(paymentMethod === 'credit_card' || paymentMethod === 'debit_card') && (
            <>
              <div style={styles.formGroup}>
                <label style={styles.label}>Card Number</label>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value.replace(/\s/g, '').slice(0, 16))}
                  placeholder="1234 5678 9012 3456"
                  style={styles.input}
                  maxLength="16"
                  required
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Cardholder Name</label>
                <input
                  type="text"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  placeholder="John Doe"
                  style={styles.input}
                  required
                />
              </div>

              <div style={styles.row}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Expiry Date</label>
                  <input
                    type="text"
                    value={expiryDate}
                    onChange={(e) => {
                      let value = e.target.value.replace(/\D/g, '');
                      if (value.length >= 2) {
                        value = value.slice(0, 2) + '/' + value.slice(2, 4);
                      }
                      setExpiryDate(value);
                    }}
                    placeholder="MM/YY"
                    style={styles.input}
                    maxLength="5"
                    required
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>CVV</label>
                  <input
                    type="password"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.slice(0, 3))}
                    placeholder="123"
                    style={styles.input}
                    maxLength="3"
                    required
                  />
                </div>
              </div>
            </>
          )}

          {paymentMethod === 'net_banking' && (
            <div style={styles.formGroup}>
              <label style={styles.label}>Select Bank</label>
              <select style={styles.select} required>
                <option value="">Choose your bank</option>
                <option value="sbi">State Bank of India</option>
                <option value="hdfc">HDFC Bank</option>
                <option value="icici">ICICI Bank</option>
                <option value="axis">Axis Bank</option>
                <option value="kotak">Kotak Mahindra Bank</option>
              </select>
            </div>
          )}

          <div style={styles.buttonGroup}>
            <button
              type="button"
              onClick={onClose}
              style={styles.cancelButton}
              disabled={processing}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={styles.payButton}
              disabled={processing}
            >
              {processing ? 'Processing...' : `Pay ₹${booking.advanceAmount}`}
            </button>
          </div>
        </form>

        <div style={styles.secureInfo}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
          </svg>
          <span style={{ marginLeft: '8px', fontSize: '12px', color: '#6b7280' }}>
            Secure payment powered by industry-standard encryption
          </span>
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modal: {
    backgroundColor: '#fff',
    borderRadius: '12px',
    padding: '24px',
    maxWidth: '500px',
    width: '90%',
    maxHeight: '90vh',
    overflowY: 'auto',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  title: {
    margin: 0,
    fontSize: '24px',
    color: '#111827',
  },
  closeButton: {
    background: 'none',
    border: 'none',
    fontSize: '32px',
    cursor: 'pointer',
    color: '#6b7280',
    padding: 0,
    width: '32px',
    height: '32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookingInfo: {
    backgroundColor: '#f3f4f6',
    padding: '16px',
    borderRadius: '8px',
    marginBottom: '20px',
  },
  error: {
    backgroundColor: '#fee2e2',
    color: '#991b1b',
    padding: '12px',
    borderRadius: '8px',
    marginBottom: '16px',
    fontSize: '14px',
  },
  formGroup: {
    marginBottom: '16px',
    flex: 1,
  },
  label: {
    display: 'block',
    marginBottom: '6px',
    fontWeight: '600',
    color: '#374151',
    fontSize: '14px',
  },
  input: {
    width: '100%',
    padding: '10px 12px',
    border: '1px solid #d1d5db',
    borderRadius: '6px',
    fontSize: '14px',
    boxSizing: 'border-box',
  },
  select: {
    width: '100%',
    padding: '10px 12px',
    border: '1px solid #d1d5db',
    borderRadius: '6px',
    fontSize: '14px',
    boxSizing: 'border-box',
    backgroundColor: '#fff',
  },
  hint: {
    fontSize: '12px',
    color: '#6b7280',
    marginTop: '4px',
  },
  row: {
    display: 'flex',
    gap: '12px',
  },
  buttonGroup: {
    display: 'flex',
    gap: '12px',
    marginTop: '24px',
  },
  cancelButton: {
    flex: 1,
    padding: '12px',
    backgroundColor: '#f3f4f6',
    color: '#374151',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  payButton: {
    flex: 1,
    padding: '12px',
    backgroundColor: '#3b82f6',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  secureInfo: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '20px',
    paddingTop: '20px',
    borderTop: '1px solid #e5e7eb',
  },
};

export default PaymentModal;
