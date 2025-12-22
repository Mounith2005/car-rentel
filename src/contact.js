import React, { useState } from "react";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("We’ve received your message. Our concierge team will call you shortly.");
    setFormData(initialForm);
  };

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <p className="eyebrow">We’re here round the clock</p>
        <h1>Talk to the Car Rentals concierge team</h1>
        <p className="subhead">
          Whether you need a custom quote, corporate tie-up or on-road assistance, our crew is one message away.
        </p>
      </section>

      <section className="contact-info-grid">
        <article>
          <h3>Instant hotline</h3>
          <p className="contact-detail">+91 800 123 9090</p>
          <small>Mon–Sun · 7am to 11pm IST</small>
        </article>
        <article>
          <h3>Priority email</h3>
          <p className="contact-detail">supportcarrentals@gmail.com</p>
          <small>Avg response &lt; 30 minutes</small>
        </article>
        <article>
          <h3>On-trip helpdesk</h3>
          <p className="contact-detail">Assistance inside the app</p>
          <small>24×7 crash & roadside support</small>
        </article>
      </section>

      <section className="contact-body">
        <div className="contact-panel">
          <h2>Message us</h2>
          <p>Share a few details and our concierge experts will get back within 15 minutes.</p>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <label htmlFor="name">Full name</label>
              <input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="Ananya Sharma" required />
            </div>
            <div className="form-row">
              <label htmlFor="email">Email address</label>
              <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" required />
            </div>
            <div className="form-row">
              <label htmlFor="phone">Phone</label>
              <input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="+91 90000 00000" required />
            </div>
            <div className="form-row">
              <label htmlFor="message">Tell us more</label>
              <textarea id="message" name="message" rows="4" value={formData.message} onChange={handleChange} placeholder="Dates, route, preferred car..." required />
            </div>
            <button type="submit" className="btn primary">Send message</button>
            {status && <p className="form-status">{status}</p>}
          </form>
        </div>

        <div className="contact-panel secondary">
          <h2>Visit our flagship hub</h2>
          <p>Experience the fleet in person, pick up accessories, or host client demos.</p>
          <ul className="contact-list">
            <li>
              <strong>Kongu Engineering College</strong>
              <span>Perundurai, Erode, Tamil Nadu</span>
            </li>
            <li>
              <strong>Walk-ins</strong>
              <span>Open 10am – 8pm, all week</span>
            </li>
            <li>
              <strong>Parking & charging</strong>
              <span>Complimentary for guests</span>
            </li>
          </ul>
          <div className="contact-map">
            <iframe
              title="Car Rentals Kongu Engineering College"
              src="https://www.google.com/maps?q=Kongu+Engineering+College+Perundurai&output=embed"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
