import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";

const vehicles = [
  {
    name: "Alto K10",
    Rent: "₹700/day",
    topSpeed: "150 km/h",
    mileage: "24 km/l",
    Seater: "5 Seater",
    image: "/image/alto-k10-exterior-right-front-three-quarter-62.avif",
  },
  {
    name: "Baleno",
    Rent: "₹800/day",
    topSpeed: "140 km/h",
    mileage: "23 km/l",
    Seater: "5 Seater",
    image: "/image/baleno-exterior-right-front-three-quarter-71.avif",
  },
  {
    name: "Thar",
    Rent: "₹1000/day",
    topSpeed: "120 km/h",
    mileage: "13 km/l",
    Seater: "5 Seater",
    image: "/image/thar-exterior-right-front-three-quarter-37.avif",
  },
  {
    name: "Sonet",
    Rent: "₹800/day",
    topSpeed: "120 km/h",
    mileage: "21 km/l",
    Seater: "5 Seater",
    image: "/image/sonet-exterior-right-front-three-quarter-11.avif",
  },
  {
    name: "Scorpio N",
    Rent: "₹1100/day",
    topSpeed: "150 km/h",
    mileage: "15 km/l",
    Seater: "7 Seater",
    image: "/image/scorpio-n-exterior-right-front-three-quarter-77.avif",
  },
  {
    name: "Innova Crysta",
    Rent: "₹1300/day",
    topSpeed: "160 km/h",
    mileage: "12 km/l",
    Seater: "7 Seater",
    image: "/image/innova-crysta-exterior-right-front-three-quarter-2.avif",
  },
  {
    name: "Ertiga",
    Rent: "₹950/day",
    topSpeed: "155 km/h",
    mileage: "19 km/l",
    Seater: "7 Seater",
    image: "/image/ertiga-exterior-right-front-three-quarter-5.avif",
  },
  {
    name: "Dzire",
    Rent: "₹750/day",
    topSpeed: "145 km/h",
    mileage: "22 km/l",
    Seater: "5 Seater",
    image: "/image/dzire-exterior-right-front-three-quarter-27.avif",
  },
  {
    name: "Creta",
    Rent: "₹1000/day",
    topSpeed: "165 km/h",
    mileage: "17 km/l",
    Seater: "5 Seater",
    image: "/image/creta-exterior-right-front-three-quarter-5.avif",
  },
  {
    name: "Venue",
    Rent: "₹850/day",
    topSpeed: "160 km/h",
    mileage: "18 km/l",
    Seater: "5 Seater",
    image: "/image/venue-exterior-right-front-three-quarter-16.avif",
  },
  {
    name: "Seltos",
    Rent: "₹950/day",
    topSpeed: "170 km/h",
    mileage: "16 km/l",
    Seater: "5 Seater",
    image: "/image/seltos-exterior-right-front-three-quarter-3.avif",
  },
  {
    name: "Carens",
    Rent: "₹1150/day",
    topSpeed: "165 km/h",
    mileage: "15 km/l",
    Seater: "7 Seater",
    image: "/image/carens-exterior-right-front-three-quarter-6.avif",
  },
  {
    name: "XUV700",
    Rent: "₹1400/day",
    topSpeed: "180 km/h",
    mileage: "14 km/l",
    Seater: "7 Seater",
    image: "/image/xuv700-exterior-right-front-three-quarter-4.avif",
  },
  {
    name: "Safari",
    Rent: "₹1200/day",
    topSpeed: "165 km/h",
    mileage: "14 km/l",
    Seater: "7 Seater",
    image: "/image/safari-facelift-exterior-right-front-three-quarter-39.avif",
  },
  {
    name: "Harrier",
    Rent: "₹1100/day",
    topSpeed: "170 km/h",
    mileage: "15 km/l",
    Seater: "5 Seater",
    image: "/image/harrier-exterior-right-front-three-quarter-6.avif",
  },
  {
    name: "Triber",
    Rent: "₹750/day",
    topSpeed: "150 km/h",
    mileage: "20 km/l",
    Seater: "7 Seater",
    image: "/image/triber-exterior-right-front-three-quarter-10.avif",
  },
  {
    name: "Kwid",
    Rent: "₹600/day",
    topSpeed: "130 km/h",
    mileage: "22 km/l",
    Seater: "5 Seater",
    image: "/image/kwid-exterior-right-front-three-quarter-37.webp",
  },
  {
    name: "City",
    Rent: "₹950/day",
    topSpeed: "170 km/h",
    mileage: "18 km/l",
    Seater: "5 Seater",
    image: "/image/city-exterior-right-front-three-quarter-78.webp",
  },
  {
    name: "Amaze",
    Rent: "₹800/day",
    topSpeed: "160 km/h",
    mileage: "19 km/l",
    Seater: "5 Seater",
    image: "/image/amaze-exterior-right-front-three-quarter-4.webp",
  },
  {
    name: "Fortuner",
    Rent: "₹1800/day",
    topSpeed: "190 km/h",
    mileage: "12 km/l",
    Seater: "7 Seater",
    image: "/image/fortuner-exterior-right-front-three-quarter-21.avif",
  },
  {
    name: "Ciaz",
    Rent: "₹850/day",
    topSpeed: "165 km/h",
    mileage: "20 km/l",
    Seater: "5 Seater",
    image: "/image/ciaz-exterior-right-front-three-quarter-3.avif",
  },
  {
    name: "i20",
    Rent: "₹800/day",
    topSpeed: "160 km/h",
    mileage: "21 km/l",
    Seater: "5 Seater",
    image: "/image/i20-exterior-right-front-three-quarter-7.avif",
  },
];

const quickStats = [
  { label: "Upcoming Trips", value: "02", helper: "This month" },
  { label: "Reward Points", value: "1,250", helper: "Worth ₹800" },
  { label: "Saved Hours", value: "18h", helper: "Compared to taxis" },
];

const quickActions = [
  {
    title: "Continue Booking",
    description: "Finish an in-progress reservation",
    action: "booking",
    icon: "🧾",
  },
  {
    title: "View Trips",
    description: "Check upcoming and past rides",
    action: "trips",
    icon: "🧭",
  },
  {
    title: "Need Assistance?",
    description: "Chat with our concierge team",
    action: "support",
    icon: "💬",
  },
];

const perks = [
  {
    title: "Concierge Delivery",
    copy: "Doorstep drop & pickup across 20+ cities.",
  },
  {
    title: "Zero Deposit",
    copy: "Pay only for the ride. No hidden security fee.",
  },
  {
    title: "Smart Insurance",
    copy: "Complete coverage with roadside assistance.",
  },
];

function LoginHome({ username, onLogout }) {
  const scrollRef = useRef();
  const fleetRef = useRef();
  const navigate = useNavigate();

  const scroll = (scrollOffset) => {
    if (scrollRef.current) scrollRef.current.scrollLeft += scrollOffset;
  };

  const handleLogout = () => {
    if (onLogout) onLogout();
    navigate("/");
  };

  const handleBookNow = (vehicle) => {
    navigate("/Booking", { state: { vehicle } });
  };

  const handleQuickAction = (action) => {
    switch (action) {
      case "booking":
        navigate("/Booking");
        break;
      case "trips":
        navigate("/profile");
        break;
      case "support":
      default:
        navigate("/contact");
        break;
    }
  };

  const handleBrowseFleet = () => {
    if (fleetRef.current) {
      fleetRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="loginhome-page">
      <section className="dashboard-hero">
        <div className="hero-copy">
          <p className="eyebrow">Hi {username || "there"}, welcome back 👋</p>
          <h1>Plan your next drive with confidence.</h1>
          <p className="subhead">
            Premium, sanitized cars with instant confirmations and concierge
            support across Tamil Nadu.
          </p>
          <div className="hero-ctas">
            <button className="btn primary" onClick={() => navigate("/Booking")}>
              Book a ride
            </button>
            <button className="btn ghost" onClick={handleBrowseFleet}>
              Browse fleet
            </button>
          </div>
        </div>
        <div className="hero-panel">
          <div className="hero-panel__stats">
            <span>Last trip</span>
            <strong>320 km • 3d • Coimbatore</strong>
          </div>
          <div className="hero-panel__cta">
            <p>Ready for weekend getaways?</p>
            <button className="btn secondary" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </section>

      <section className="stats-section">
        {quickStats.map((stat) => (
          <article key={stat.label} className="stat-card">
            <p>{stat.label}</p>
            <h3>{stat.value}</h3>
            <span>{stat.helper}</span>
          </article>
        ))}
      </section>

      <section className="quick-action-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Shortcuts</p>
            <h2>Jump back into your journey</h2>
          </div>
        </div>
        <div className="quick-action-grid">
          {quickActions.map((card) => (
            <button
              key={card.title}
              className="quick-action-card"
              onClick={() => handleQuickAction(card.action)}
            >
              <span className="icon">{card.icon}</span>
              <div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="fleet-section" ref={fleetRef}>
        <div className="section-heading">
          <div>
            <p className="eyebrow">Top picks</p>
            <h2>Popular cars near you</h2>
          </div>
          <button className="text-link" onClick={handleBrowseFleet}>
            View all models →
          </button>
        </div>
        <div className="carousel-wrapper">
          <button className="arrow left" onClick={() => scroll(-300)}>
            ❮
          </button>
          <div className="carousel" ref={scrollRef}>
            {vehicles.map((v, i) => (
              <div className="card" key={i}>
                <div className="popular-badge">Popular</div>
                <img src={v.image} alt={v.name} />
                <h3>{v.name}</h3>
                <p className="price">
                  {v.Rent} <span>Onwards</span>
                </p>
                <div className="specs">
                  <div>
                    <strong>{v.topSpeed}</strong>
                    <span>Top Speed</span>
                  </div>
                  <div>
                    <strong>{v.mileage}</strong>
                    <span>Mileage</span>
                  </div>
                  <div>
                    <strong>{v.Seater}</strong>
                    <span>Seating</span>
                  </div>
                </div>
                <button className="btn tertiary" onClick={() => handleBookNow(v)}>
                  Book now
                </button>
              </div>
            ))}
          </div>
          <button className="arrow right" onClick={() => scroll(300)}>
            ❯
          </button>
        </div>
      </section>

      <section className="perks-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Why travellers choose us</p>
            <h2>More than rentals, it’s a full-service experience</h2>
          </div>
        </div>
        <div className="perks-grid">
          {perks.map((perk) => (
            <article key={perk.title} className="perk-card">
              <h3>{perk.title}</h3>
              <p>{perk.copy}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default LoginHome;
