import React, { useRef } from "react";

const vehicles = [
  
  {name:"Alto K10",Rent:"₹700/day",topSpeed:"150 km/h",mileage:"24 km/l",Seater:"5 Seater",image:"/image/alto-k10-exterior-right-front-three-quarter-62.avif"},
  {name:"Baleno",Rent:"₹800/day",topSpeed:"140 km/h",mileage:"23 km/l",Seater:"5 Seater",image:"/image/baleno-exterior-right-front-three-quarter-71.avif"},
  {name:"Thar",Rent:"₹1000/day",topSpeed:"120 km/h",mileage:"13 km/l",Seater:"5 Seater",image:"/image/thar-exterior-right-front-three-quarter-37.avif"},
  {name:"Sonet",Rent:"₹800/day",topSpeed:"120 km/h",mileage:"21 km/l",Seater:"5 Seater",image:"/image/sonet-exterior-right-front-three-quarter-11.avif"},
  {name:"Scorpio N",Rent:"₹1100/day",topSpeed:"150 km/h",mileage:"15 km/l",Seater:"7 Seater",image:"/image/scorpio-n-exterior-right-front-three-quarter-77.avif"},
  {name:"Innova Crysta",Rent:"₹1300/day",topSpeed:"160 km/h",mileage:"12 km/l",Seater:"7 Seater",image:"/image/innova-crysta-exterior-right-front-three-quarter-2.avif"},
  {name:"Ertiga",Rent:"₹950/day",topSpeed:"155 km/h",mileage:"19 km/l",Seater:"7 Seater",image:"/image/ertiga-exterior-right-front-three-quarter-5.avif"},
  {name:"Dzire",Rent:"₹750/day",topSpeed:"145 km/h",mileage:"22 km/l",Seater:"5 Seater",image:"/image/dzire-exterior-right-front-three-quarter-27.avif"},
  {name:"Creta",Rent:"₹1000/day",topSpeed:"165 km/h",mileage:"17 km/l",Seater:"5 Seater",image:"/image/creta-exterior-right-front-three-quarter-5.avif"},
  {name:"Venue",Rent:"₹850/day",topSpeed:"160 km/h",mileage:"18 km/l",Seater:"5 Seater",image:"/image/venue-exterior-right-front-three-quarter-16.avif"},
  {name:"Seltos",Rent:"₹950/day",topSpeed:"170 km/h",mileage:"16 km/l",Seater:"5 Seater",image:"/image/seltos-exterior-right-front-three-quarter-3.avif"},
  {name:"Carens",Rent:"₹1150/day",topSpeed:"165 km/h",mileage:"15 km/l",Seater:"7 Seater",image:"/image/carens-exterior-right-front-three-quarter-6.avif"},
  {name:"XUV700",Rent:"₹1400/day",topSpeed:"180 km/h",mileage:"14 km/l",Seater:"7 Seater",image:"/image/xuv700-exterior-right-front-three-quarter-4.avif"},
  {name:"Safari",Rent:"₹1200/day",topSpeed:"165 km/h",mileage:"14 km/l",Seater:"7 Seater",image:"/image/safari-facelift-exterior-right-front-three-quarter-39.avif"},
  {name:"Harrier",Rent:"₹1100/day",topSpeed:"170 km/h",mileage:"15 km/l",Seater:"5 Seater",image:"/image/harrier-exterior-right-front-three-quarter-6.avif"},
  {name:"Triber",Rent:"₹750/day",topSpeed:"150 km/h",mileage:"20 km/l",Seater:"7 Seater",image:"/image/triber-exterior-right-front-three-quarter-10.avif"},
  {name:"Kwid",Rent:"₹600/day",topSpeed:"130 km/h",mileage:"22 km/l",Seater:"5 Seater",image:"/image/kwid-exterior-right-front-three-quarter-37.webp"},
  {name:"City",Rent:"₹950/day",topSpeed:"170 km/h",mileage:"18 km/l",Seater:"5 Seater",image:"/image/city-exterior-right-front-three-quarter-78.webp"},
  {name:"Amaze",Rent:"₹800/day",topSpeed:"160 km/h",mileage:"19 km/l",Seater:"5 Seater",image:"/image/amaze-exterior-right-front-three-quarter-4.webp"},
  {name:"Fortuner",Rent:"₹1800/day",topSpeed:"190 km/h",mileage:"12 km/l",Seater:"7 Seater",image:"/image/fortuner-exterior-right-front-three-quarter-21.avif"},
  {name:"Ciaz",Rent:"₹850/day",topSpeed:"165 km/h",mileage:"20 km/l",Seater:"5 Seater",image:"/image/ciaz-exterior-right-front-three-quarter-3.avif"},
  {name:"i20",Rent:"₹800/day",topSpeed:"160 km/h",mileage:"21 km/l",Seater:"5 Seater",image:"/image/i20-exterior-right-front-three-quarter-7.avif"}
];




function Home() {
  const scrollRef = useRef();

  const scroll = (scrollOffset) => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft += scrollOffset;
    }
  };

  return (
    <div style={{ background: "#0b1220", minHeight: "100vh" }}>
      <style>{`
        .hero-gradient {
          background: radial-gradient(1200px 600px at -10% -20%, rgba(37,99,235,0.3), transparent 60%),
                      radial-gradient(1000px 500px at 110% 10%, rgba(34,197,94,0.25), transparent 60%),
                      linear-gradient(135deg, #0b1220 0%, #0f172a 60%, #0b1220 100%);
          position: relative;
          overflow: hidden;
        }
        .hero-gradient:after {
          content: "";
          position: absolute;
          inset: 0;
          background: radial-gradient(800px 400px at 30% 120%, rgba(59,130,246,0.15), transparent 60%);
          pointer-events: none;
        }
        .glow-btn {
          box-shadow: 0 10px 30px rgba(34,197,94,0.35);
        }
        .glow-btn:hover { box-shadow: 0 14px 40px rgba(34,197,94,0.45); transform: translateY(-1px); }
        .glass {
          backdrop-filter: blur(8px);
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.08);
        }
        .card-hover { transition: transform .18s ease, box-shadow .18s ease; }
        .card-hover:hover { transform: translateY(-4px); box-shadow: 0 16px 30px rgba(2,6,23,0.25); }
        .scroll-hide { scrollbar-width: none; }
        .scroll-hide::-webkit-scrollbar { display: none; }
        .grad-text { background: linear-gradient(90deg,#93c5fd,#a7f3d0,#facc15); -webkit-background-clip: text; background-clip: text; color: transparent; }
      `}</style>
      {/* Hero */}
      <section className="hero-gradient" style={{ color: "#ffffff", padding: "78px 20px 56px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: "28px", alignItems: "center" }}>
          <div>
            <h1 style={{ margin: 0, fontSize: "48px", lineHeight: 1.15 }}><span className="grad-text">Drive Your Journey</span>, On Your Terms</h1>
            <p style={{ marginTop: "14px", color: "#cbd5e1", fontSize: "17px" }}>
              Affordable, reliable car rentals for every occasion. Pick your ride and go.
            </p>
            <div style={{ marginTop: "20px", display: "flex", gap: "12px" }}>
              <a href="/login" style={{
                padding: "12px 16px",
                background: "linear-gradient(180deg,#22c55e,#16a34a)",
                color: "#0b1120",
                borderRadius: "12px",
                fontWeight: 700,
                textDecoration: "none"
              }} className="glow-btn">Get Started</a>
              <a href="/signup" style={{
                padding: "12px 16px",
                background: "rgba(255,255,255,0.06)",
                color: "#e2e8f0",
                border: "1px solid #475569",
                borderRadius: "12px",
                fontWeight: 600,
                textDecoration: "none"
              }}>Create Account</a>
            </div>
          </div>
          <div style={{
            borderRadius: "16px",
            padding: "12px"
          }} className="glass">
            <img src="/image/creta-exterior-right-front-three-quarter-5.avif" alt="Featured Car" style={{ width: "100%", borderRadius: "12px", objectFit: "cover", height: "300px" }} />
          </div>
        </div>
        {/* Stats */}
        <div style={{ maxWidth: "1100px", margin: "26px auto 0", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "12px" }}>
          {[
            {k: "+50", v: "Cars"}, {k: "+20", v: "Cities"}, {k: "24/7", v: "Support"}, {k: "10K+", v: "Happy Users"}
          ].map((s,i) => (
            <div key={i} className="glass" style={{ textAlign: "center", padding: "14px 10px", borderRadius: "12px" }}>
              <div style={{ fontSize: "22px", fontWeight: 800, color: "#fff" }}>{s.k}</div>
              <div style={{ fontSize: "12px", color: "#cbd5e1" }}>{s.v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "32px 20px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "18px" }}>
          {[
            { title: "Flexible Rentals", desc: "Daily or weekly plans that fit your schedule." },
            { title: "Wide Selection", desc: "Hatchbacks to SUVs – pick your perfect ride." },
            { title: "Easy Booking", desc: "Book online in minutes, pick up and go." },
            { title: "Trusted Service", desc: "Clean, well-maintained cars, always ready." }
          ].map((f, i) => (
            <div key={i} style={{ background: "#0f172a", border: "1px solid #1f2937", borderRadius: "14px", padding: "16px", boxShadow: "0 10px 28px rgba(2,6,23,0.35)" }} className="card-hover">
              <h3 style={{ margin: 0, color: "#e2e8f0", fontSize: "18px" }}>{f.title}</h3>
              <p style={{ marginTop: "6px", color: "#94a3b8", fontSize: "14px" }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Carousel */}
      <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "8px 20px 36px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
          <h2 style={{ margin: 0, color: "#e2e8f0" }}>Popular Car Rentals</h2>
          <div style={{ display: "flex", gap: "8px" }}>
            <button onClick={() => scroll(-300)} style={navBtn}>{"❮"}</button>
            <button onClick={() => scroll(300)} style={navBtn}>{"❯"}</button>
          </div>
        </div>
        <div ref={scrollRef} className="scroll-hide" style={{ display: "flex", gap: "16px", overflowX: "auto", scrollBehavior: "smooth", paddingBottom: "6px" }}>
          {vehicles.map((v, i) => (
            <div key={i} style={{ minWidth: "240px", maxWidth: "240px", background: "#0f172a", border: "1px solid #1f2937", borderRadius: "14px", boxShadow: "0 14px 30px rgba(2,6,23,0.4)", overflow: "hidden" }} className="card-hover">
              <div style={{ position: "relative" }}>
                <img src={v.image} alt={v.name} style={{ width: "100%", height: "160px", objectFit: "cover" }} />
                <span style={{ position: "absolute", top: 8, left: 8, background: "#f59e0b", color: "#0b1120", padding: "4px 8px", borderRadius: "8px", fontWeight: 700, fontSize: "12px" }}>Popular</span>
              </div>
              <div style={{ padding: "12px" }}>
                <h3 style={{ margin: 0, color: "#e2e8f0", fontSize: "18px" }}>{v.name}</h3>
                <p style={{ margin: "6px 0", color: "#94a3b8" }}>{v.Rent} <span style={{ color: "#64748b" }}>Onwards</span></p>
                <div style={{ display: "flex", justifyContent: "space-between", color: "#94a3b8", fontSize: "12px" }}>
                  <div><strong>{v.topSpeed}</strong><div>Top Speed</div></div>
                  <div><strong>{v.mileage}</strong><div>Mileage</div></div>
                  <div><strong>{v.Seater}</strong></div>
                </div>
                <a href="/login" style={{ display: "block", marginTop: "10px", textAlign: "center", padding: "10px 12px", background: "linear-gradient(180deg,#2563eb,#1d4ed8)", color: "#ffffff", borderRadius: "12px", textDecoration: "none", fontWeight: 600, boxShadow: "0 12px 24px rgba(37,99,235,0.28)" }}>Book Now</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 20px 36px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
          {[
            {q: "Best rental experience! Clean cars and easy booking.", a: "Ananya"},
            {q: "Affordable and reliable. Will rent again!", a: "Rahul"},
            {q: "Quick pickup and friendly support.", a: "Karthik"}
          ].map((t,i) => (
            <div key={i} className="glass" style={{ padding: "16px", borderRadius: "12px", color: "#e2e8f0" }}>
              <p style={{ margin: 0, marginBottom: 8, color: "#cbd5e1" }}>“{t.q}”</p>
              <div style={{ fontWeight: 700 }}>{t.a}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer CTA */}
      <section style={{ background: "linear-gradient(90deg,#0b1220,#0f172a)", color: "#e5e7eb", padding: "24px 20px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
          <div>
            <h3 style={{ margin: 0, color: "#ffffff" }}>Ready to hit the road?</h3>
            <p style={{ margin: 0, marginTop: 6, color: "#cbd5e1" }}>Sign in or create an account to start booking.</p>
          </div>
          <div style={{ display: "flex", gap: "10px" }}>
            <a href="/login" style={footerBtnPrimary}>Login</a>
            <a href="/signup" style={footerBtnSecondary}>Sign up</a>
          </div>
        </div>
      </section>
    </div>
  );
}

const navBtn = {
  border: "1px solid #e5e7eb",
  background: "#ffffff",
  color: "#111827",
  borderRadius: "10px",
  width: 40,
  height: 36,
  cursor: "pointer"
};

const footerBtnPrimary = {
  padding: "10px 14px",
  background: "#22c55e",
  color: "#0b1120",
  borderRadius: "10px",
  textDecoration: "none",
  fontWeight: 700
};

const footerBtnSecondary = {
  padding: "10px 14px",
  background: "transparent",
  color: "#e5e7eb",
  border: "1px solid #e5e7eb33",
  borderRadius: "10px",
  textDecoration: "none",
  fontWeight: 600
};

export default Home;
 