{/*import React, { useState, useEffect } from "react";
import axios from "axios";

function AdminSettings() {
  const [activeTab, setActiveTab] = useState("general");
  const [settings, setSettings] = useState({
    general: {
      companyName: "Car Rentals",
      businessEmail: "info@carrentals.com",
      businessPhone: "+1 (555) 123-4567",
      businessAddress: "123 Main Street, City, State 12345",
      businessHours: "Mon-Fri: 8AM-6PM, Sat: 9AM-4PM, Sun: Closed",
      currency: "USD",
      timezone: "America/New_York"
    },
    pricing: {
      baseRate: 50,
      weekendMultiplier: 1.5,
      holidayMultiplier: 2.0,
      insuranceRate: 15,
      lateReturnFee: 25,
      cancellationFee: 20
    },
    notifications: {
      bookingConfirmation: true,
      bookingReminder: true,
      paymentConfirmation: true,
      cancellationNotification: true,
      reminderDays: 1,
      smsEnabled: false,
      emailEnabled: true
    },
    security: {
      sessionTimeout: 30,
      maxLoginAttempts: 5,
      requireStrongPassword: true,
      twoFactorAuth: false,
      passwordExpiryDays: 90
    },
    email: {
      fromEmail: "noreply@carrentals.com",
      fromName: "Car Rentals",
      confirmationTemplate: "booking_confirmation",
      reminderTemplate: "booking_reminder",
      cancellationTemplate: "booking_cancellation"
    }
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const tabStyle = {
    padding: "12px 24px",
    border: "none",
    background: "transparent",
    cursor: "pointer",
    borderBottom: "3px solid transparent",
    fontSize: "16px",
    fontWeight: "500",
    transition: "all 0.3s ease"
  };

  const activeTabStyle = {
    ...tabStyle,
    borderBottomColor: "#2563eb",
    color: "#2563eb"
  };

  const sectionStyle = {
    background: "#ffffff",
    borderRadius: "12px",
    padding: "24px",
    marginBottom: "24px",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.05)",
    border: "1px solid #e5e7eb"
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 16px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    fontSize: "14px",
    marginBottom: "16px"
  };

  const labelStyle = {
    display: "block",
    marginBottom: "8px",
    fontWeight: "600",
    color: "#374151",
    fontSize: "14px"
  };

  const buttonStyle = {
    background: "#2563eb",
    color: "white",
    border: "none",
    padding: "12px 24px",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background 0.3s ease"
  };

  const handleSettingChange = (category, field, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [field]: value
      }
    }));
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setMessage("Settings saved successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      setMessage("Error saving settings");
      setTimeout(() => setMessage(""), 3000);
    }
    setLoading(false);
  };

  const renderGeneralSettings = () => (
    <div style={sectionStyle}>
      <h3 style={{ marginTop: 0, color: "#111827", fontSize: "18px" }}>General Settings</h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        <div>
          <label style={labelStyle}>Company Name</label>
          <input
            type="text"
            style={inputStyle}
            value={settings.general.companyName}
            onChange={(e) => handleSettingChange("general", "companyName", e.target.value)}
          />
        </div>
        <div>
          <label style={labelStyle}>Business Email</label>
          <input
            type="email"
            style={inputStyle}
            value={settings.general.businessEmail}
            onChange={(e) => handleSettingChange("general", "businessEmail", e.target.value)}
          />
        </div>
        <div>
          <label style={labelStyle}>Business Phone</label>
          <input
            type="tel"
            style={inputStyle}
            value={settings.general.businessPhone}
            onChange={(e) => handleSettingChange("general", "businessPhone", e.target.value)}
          />
        </div>
        <div>
          <label style={labelStyle}>Currency</label>
          <select
            style={inputStyle}
            value={settings.general.currency}
            onChange={(e) => handleSettingChange("general", "currency", e.target.value)}
          >
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
            <option value="INR">INR</option>
          </select>
        </div>
      </div>
      <div>
        <label style={labelStyle}>Business Address</label>
        <textarea
          style={{...inputStyle, height: "80px", resize: "vertical"}}
          value={settings.general.businessAddress}
          onChange={(e) => handleSettingChange("general", "businessAddress", e.target.value)}
        />
      </div>
      <div>
        <label style={labelStyle}>Business Hours</label>
        <input
          type="text"
          style={inputStyle}
          value={settings.general.businessHours}
          onChange={(e) => handleSettingChange("general", "businessHours", e.target.value)}
        />
      </div>
    </div>
  );

  const renderPricingSettings = () => (
    <div style={sectionStyle}>
      <h3 style={{ marginTop: 0, color: "#111827", fontSize: "18px" }}>Pricing Settings</h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        <div>
          <label style={labelStyle}>Base Daily Rate ($)</label>
          <input
            type="number"
            style={inputStyle}
            value={settings.pricing.baseRate}
            onChange={(e) => handleSettingChange("pricing", "baseRate", parseFloat(e.target.value))}
          />
        </div>
        <div>
          <label style={labelStyle}>Weekend Multiplier</label>
          <input
            type="number"
            step="0.1"
            style={inputStyle}
            value={settings.pricing.weekendMultiplier}
            onChange={(e) => handleSettingChange("pricing", "weekendMultiplier", parseFloat(e.target.value))}
          />
        </div>
        <div>
          <label style={labelStyle}>Holiday Multiplier</label>
          <input
            type="number"
            step="0.1"
            style={inputStyle}
            value={settings.pricing.holidayMultiplier}
            onChange={(e) => handleSettingChange("pricing", "holidayMultiplier", parseFloat(e.target.value))}
          />
        </div>
        <div>
          <label style={labelStyle}>Insurance Rate ($)</label>
          <input
            type="number"
            style={inputStyle}
            value={settings.pricing.insuranceRate}
            onChange={(e) => handleSettingChange("pricing", "insuranceRate", parseFloat(e.target.value))}
          />
        </div>
        <div>
          <label style={labelStyle}>Late Return Fee ($)</label>
          <input
            type="number"
            style={inputStyle}
            value={settings.pricing.lateReturnFee}
            onChange={(e) => handleSettingChange("pricing", "lateReturnFee", parseFloat(e.target.value))}
          />
        </div>
        <div>
          <label style={labelStyle}>Cancellation Fee ($)</label>
          <input
            type="number"
            style={inputStyle}
            value={settings.pricing.cancellationFee}
            onChange={(e) => handleSettingChange("pricing", "cancellationFee", parseFloat(e.target.value))}
          />
        </div>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div style={sectionStyle}>
      <h3 style={{ marginTop: 0, color: "#111827", fontSize: "18px" }}>Notification Settings</h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        <div>
          <label style={{...labelStyle, display: "flex", alignItems: "center", cursor: "pointer"}}>
            <input
              type="checkbox"
              checked={settings.notifications.bookingConfirmation}
              onChange={(e) => handleSettingChange("notifications", "bookingConfirmation", e.target.checked)}
              style={{ marginRight: "8px" }}
            />
            Booking Confirmation Emails
          </label>
        </div>
        <div>
          <label style={{...labelStyle, display: "flex", alignItems: "center", cursor: "pointer"}}>
            <input
              type="checkbox"
              checked={settings.notifications.bookingReminder}
              onChange={(e) => handleSettingChange("notifications", "bookingReminder", e.target.checked)}
              style={{ marginRight: "8px" }}
            />
            Booking Reminder Emails
          </label>
        </div>
        <div>
          <label style={{...labelStyle, display: "flex", alignItems: "center", cursor: "pointer"}}>
            <input
              type="checkbox"
              checked={settings.notifications.paymentConfirmation}
              onChange={(e) => handleSettingChange("notifications", "paymentConfirmation", e.target.checked)}
              style={{ marginRight: "8px" }}
            />
            Payment Confirmation Emails
          </label>
        </div>
        <div>
          <label style={{...labelStyle, display: "flex", alignItems: "center", cursor: "pointer"}}>
            <input
              type="checkbox"
              checked={settings.notifications.cancellationNotification}
              onChange={(e) => handleSettingChange("notifications", "cancellationNotification", e.target.checked)}
              style={{ marginRight: "8px" }}
            />
            Cancellation Notifications
          </label>
        </div>
        <div>
          <label style={labelStyle}>Reminder Days Before Booking</label>
          <input
            type="number"
            style={inputStyle}
            value={settings.notifications.reminderDays}
            onChange={(e) => handleSettingChange("notifications", "reminderDays", parseInt(e.target.value))}
          />
        </div>
        <div>
          <label style={{...labelStyle, display: "flex", alignItems: "center", cursor: "pointer"}}>
            <input
              type="checkbox"
              checked={settings.notifications.smsEnabled}
              onChange={(e) => handleSettingChange("notifications", "smsEnabled", e.target.checked)}
              style={{ marginRight: "8px" }}
            />
            Enable SMS Notifications
          </label>
        </div>
      </div>
    </div>
  );

  const renderSecuritySettings = () => (
    <div style={sectionStyle}>
      <h3 style={{ marginTop: 0, color: "#111827", fontSize: "18px" }}>Security Settings</h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        <div>
          <label style={labelStyle}>Session Timeout (minutes)</label>
          <input
            type="number"
            style={inputStyle}
            value={settings.security.sessionTimeout}
            onChange={(e) => handleSettingChange("security", "sessionTimeout", parseInt(e.target.value))}
          />
        </div>
        <div>
          <label style={labelStyle}>Max Login Attempts</label>
          <input
            type="number"
            style={inputStyle}
            value={settings.security.maxLoginAttempts}
            onChange={(e) => handleSettingChange("security", "maxLoginAttempts", parseInt(e.target.value))}
          />
        </div>
        <div>
          <label style={{...labelStyle, display: "flex", alignItems: "center", cursor: "pointer"}}>
            <input
              type="checkbox"
              checked={settings.security.requireStrongPassword}
              onChange={(e) => handleSettingChange("security", "requireStrongPassword", e.target.checked)}
              style={{ marginRight: "8px" }}
            />
            Require Strong Passwords
          </label>
        </div>
        <div>
          <label style={{...labelStyle, display: "flex", alignItems: "center", cursor: "pointer"}}>
            <input
              type="checkbox"
              checked={settings.security.twoFactorAuth}
              onChange={(e) => handleSettingChange("security", "twoFactorAuth", e.target.checked)}
              style={{ marginRight: "8px" }}
            />
            Enable Two-Factor Authentication
          </label>
        </div>
        <div>
          <label style={labelStyle}>Password Expiry (days)</label>
          <input
            type="number"
            style={inputStyle}
            value={settings.security.passwordExpiryDays}
            onChange={(e) => handleSettingChange("security", "passwordExpiryDays", parseInt(e.target.value))}
          />
        </div>
      </div>
    </div>
  );

  const renderEmailSettings = () => (
    <div style={sectionStyle}>
      <h3 style={{ marginTop: 0, color: "#111827", fontSize: "18px" }}>Email Settings</h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        <div>
          <label style={labelStyle}>From Email</label>
          <input
            type="email"
            style={inputStyle}
            value={settings.email.fromEmail}
            onChange={(e) => handleSettingChange("email", "fromEmail", e.target.value)}
          />
        </div>
        <div>
          <label style={labelStyle}>From Name</label>
          <input
            type="text"
            style={inputStyle}
            value={settings.email.fromName}
            onChange={(e) => handleSettingChange("email", "fromName", e.target.value)}
          />
        </div>
        <div>
          <label style={labelStyle}>Confirmation Template</label>
          <select
            style={inputStyle}
            value={settings.email.confirmationTemplate}
            onChange={(e) => handleSettingChange("email", "confirmationTemplate", e.target.value)}
          >
            <option value="booking_confirmation">Booking Confirmation</option>
            <option value="booking_confirmation_premium">Premium Confirmation</option>
          </select>
        </div>
        <div>
          <label style={labelStyle}>Reminder Template</label>
          <select
            style={inputStyle}
            value={settings.email.reminderTemplate}
            onChange={(e) => handleSettingChange("email", "reminderTemplate", e.target.value)}
          >
            <option value="booking_reminder">Booking Reminder</option>
            <option value="booking_reminder_detailed">Detailed Reminder</option>
          </select>
        </div>
      </div>
      <div>
        <label style={labelStyle}>Cancellation Template</label>
        <select
          style={inputStyle}
          value={settings.email.cancellationTemplate}
          onChange={(e) => handleSettingChange("email", "cancellationTemplate", e.target.value)}
        >
          <option value="booking_cancellation">Booking Cancellation</option>
          <option value="booking_cancellation_refund">Cancellation with Refund</option>
        </select>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case "general":
        return renderGeneralSettings();
      case "pricing":
        return renderPricingSettings();
      case "notifications":
        return renderNotificationSettings();
      case "security":
        return renderSecuritySettings();
      case "email":
        return renderEmailSettings();
      default:
        return renderGeneralSettings();
    }
  };

  return (
    <div style={{ padding: "24px", background: "#f5f7fb", minHeight: "100vh" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: "32px" }}>
          <h1 style={{ margin: 0, marginBottom: "8px", color: "#1f2937", fontSize: "28px" }}>
            Admin Settings
          </h1>
          <p style={{ margin: 0, color: "#6b7280", fontSize: "16px" }}>
            Configure system settings and preferences
          </p>
        </div>

        {message && (
          <div style={{
            background: message.includes("successfully") ? "#d1fae5" : "#fee2e2",
            color: message.includes("successfully") ? "#065f46" : "#991b1b",
            padding: "12px 16px",
            borderRadius: "8px",
            marginBottom: "24px",
            border: `1px solid ${message.includes("successfully") ? "#a7f3d0" : "#fecaca"}`
          }}>
            {message}
          </div>
        )}

       
        <div style={{
          display: "flex",
          borderBottom: "1px solid #e5e7eb",
          marginBottom: "24px",
          background: "#ffffff",
          borderRadius: "12px 12px 0 0",
          overflow: "hidden"
        }}>
          {[
            { id: "general", label: "General" },
            { id: "pricing", label: "Pricing" },
            { id: "notifications", label: "Notifications" },
            { id: "security", label: "Security" },
            { id: "email", label: "Email" }
          ].map(tab => (
            <button
              key={tab.id}
              style={activeTab === tab.id ? activeTabStyle : tabStyle}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        
        <div style={{ background: "#ffffff", borderRadius: "0 0 12px 12px", padding: "0" }}>
          {renderTabContent()}
          
          <div style={{ padding: "24px", borderTop: "1px solid #e5e7eb" }}>
            <button
              style={buttonStyle}
              onClick={handleSave}
              disabled={loading}
            >
              {loading ? "Saving..." : "Save Settings"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminSettings;

*/}