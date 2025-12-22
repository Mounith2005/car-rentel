import React from 'react';

/**
 * Placeholder component until the full admin settings experience is restored.
 * The previous implementation was entirely commented out, which caused ESLint
 * to flag a redundant block. This keeps the route alive without warnings while
 * still explaining to users why the page is minimal.
 */
const AdminSettings = () => (
  <div
    style={{
      padding: '48px 24px',
      minHeight: '60vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      textAlign: 'center',
      background: '#f5f7fb',
    }}
  >
    <h1 style={{ marginBottom: 12 }}>Admin Settings</h1>
    <p style={{ maxWidth: 520, color: '#4b5563' }}>
      The detailed settings panel is undergoing maintenance. Please check back
      soon or reach out to the platform administrator if you need an option
      enabled right away.
    </p>
  </div>
);

export default AdminSettings;

