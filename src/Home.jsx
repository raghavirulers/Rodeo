import { useState, useEffect, useRef } from 'react';
import './homepage.css';

const slides = [
  { img: '/assets/step1.png', title: 'Store Shares Data', desc: 'The merchant shares their product catalog and store details to get started on Rodeo.' },
  { img: '/assets/step2.png', title: 'Rodeo Sets Up Store', desc: 'The Rodeo team configures your digital storefront based on the shared data and store details.' },
  { img: '/assets/step3.png', title: 'App Goes Live', desc: 'Your branded customer app is launched and made available for customers to download and use.' },
];

const cats = {
  grocery: { label: 'GROCERY', color: '#7dc24a', count: '250k+' },
  pharmacy: { label: 'PHARMACY', color: '#4fa8e0', count: '80k+' },
  meat: { label: 'MEAT & FRESH', color: '#e05050', count: '60k+' },
  sweets: { label: 'SWEETS', color: '#e0a020', count: '120k+' },
  b2b: { label: 'B2B RETAIL', color: '#6c5ce7', count: '5k+' },
};

const catCards = [
  { key: 'grocery', label: 'Grocery', num: '01', gradient: 'linear-gradient(160deg,#4d7a2a 0%,#7dc24a 60%,#a8e070 100%)' },
  { key: 'pharma', label: 'Pharma', num: '02', gradient: 'linear-gradient(160deg,#1a6a9e 0%,#4fa8e0 60%,#87cdff 100%)' },
  { key: 'meat', label: 'Meat & Fresh', num: '03', gradient: 'linear-gradient(160deg,#9e1a1a 0%,#e05050 60%,#ff9090 100%)' },
  { key: 'sweets', label: 'Sweets & Bakery', num: '04', gradient: 'linear-gradient(160deg,#9e6a00 0%,#e0a020 60%,#ffd060 100%)' },
  { key: 'b2b', label: 'B2B Retail', num: '05', gradient: 'linear-gradient(160deg,#3a2ea0 0%,#6c5ce7 60%,#a89aff 100%)' },
];

const problems = [
  { prob: 'Customers buy elsewhere', sol: 'Sell on your own store' },
  { prob: "You don't own customers", sol: 'Build direct relationships' },
  { prob: "WhatsApp and calls don't scale", sol: 'Automate your orders' },
  { prob: "Your business isn't found online", sol: 'Get discovered online' },
];

const testimonials = [
  { text: "s simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type.", name: 'asdasdasdasd' },
  { text: "s simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type.", name: 'asdasdasdasd' },
];

const integrations = [
  { title: 'POS & Inventory System', subtitle: 'Sync Stock | Pricing | Billing', logos: ['Petpooja', 'GOFRUGAL', 'Posist', 'Torqus'] },
  { title: 'Payment Gateways', subtitle: 'UPI | Cards | wallets | COD', logos: ['Razorpay', 'Phonepe', 'PayU'] },
  { title: 'Delivery & Logistics', subtitle: 'Own fleet | partner logistics', logos: ['Porter', 'Delhivery', 'Shadowfax'] },
  { title: 'Customer Channels', subtitle: 'WhatsApp | notifications | engagement', logos: ['WhatsApp', 'SMS', 'Push Notifications'] },
];

const navLabels = ['About', 'Pricing', 'Customer', 'Offer', 'Contact'];

export default function Home() {
  const [curSlide, setCurSlide] = useState(0);
  const [fading, setFading] = useState(false);
  const [activeCat, setActiveCat] = useState('grocery');
  const [activeNav, setActiveNav] = useState(2);
  const [isSolution, setIsSolution] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setCurSlide(prev => (prev + 1) % 3);
    }, 2700);
    return () => clearInterval(timerRef.current);
  }, []);

  const handleSlideDot = (i) => {
    clearInterval(timerRef.current);
    setFading(true);
    setTimeout(() => {
      setCurSlide(i);
      setFading(false);
    }, 280);
    timerRef.current = setInterval(() => {
      setCurSlide(prev => (prev + 1) % 3);
    }, 2700);
  };

  const handleNavClick = (i) => {
    setActiveNav(i);
  };

  const cat = cats[activeCat];

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />

      {/* ── HERO ── */}
      <div className="outer">
        <nav className="topnav">
          <div className="nav-dots">
            {navLabels.map((_, i) => (
              <span key={i} className={`nav-dot${activeNav === i ? ' active' : ''}`} />
            ))}
          </div>
          <div className="nav-links">
            {navLabels.map((label, i) => (
              <a
                key={i}
                href="#"
                className={activeNav === i ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); handleNavClick(i); }}
              >
                {label}
              </a>
            ))}
          </div>
        </nav>

        <div className="card">
          <div className="card-logo">
            <img src="/assets/RODEO Approved Logo png Transparent  - DIGITAL 1.svg" alt="Rodeo" />
          </div>

          <div className="layout">
            <div className="left">
              <div className="hero-ticker-text">............. Start Selling Online ...............</div>
              <div className="hero-wrap">
                <div className="big-label" style={{ color: cat.color }}>{cat.label}</div>
                <img className="hero-group" src="/assets/Group 6.png" alt="Devices and Produce" />
              </div>
            </div>

            <div className="right">
              <div className="right-store-badge">Independent Store</div>
              <div className="right-card">
                <div className={`steps-card ${fading ? 'fading' : ''}`}>
                  <img className="sc-img" src={slides[curSlide].img} alt={`Slide ${curSlide + 1}`} />
                  <div className="sc-dots">
                    {[0, 1, 2].map(i => (
                      <button key={i} className={`dot ${curSlide === i ? 'active' : ''}`} onClick={() => handleSlideDot(i)} />
                    ))}
                  </div>
                </div>
                <div className="stats-row">
                  <div className="sbox"><div className="snum">1,000+</div><div className="slbl">Stores</div></div>
                  <div className="sbox"><div className="snum">50+</div><div className="slbl">Cities</div></div>
                  <div className="sbox"><div className="snum">Crores</div><div className="slbl">in Revenue</div></div>
                </div>
                <div className="right-card-bottom">
                  <div className="orders">
                    <div className="olbl">Lakhs</div>
                    <div className="onum">of Orders</div>
                    <div className="cart"><img src="/assets/icon rodeo 1.png" alt="cart" /></div>
                  </div>
                  <div className="clients">
                    <div className="clbl">Our Flagship<br />Clients &amp; Feedback</div>
                    <div className="avs">
                      <div className="av" style={{ background: '#e87c2a' }}>R</div>
                      <div className="av" style={{ background: '#414242' }}> </div>
                      <div className="av" style={{ background: '#414242' }}> </div>
                      <div className="av" style={{ background: '#414242' }}> </div>
                    </div>
                    <div className="cnum">{cat.count}</div>
                    <button className="abtn">→</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bottom-tabs">
            {Object.keys(cats).map(key => (
              <button key={key} className={`tab-btn ${activeCat === key ? 'active' : ''}`} onClick={() => setActiveCat(key)}>
                {key === 'meat' ? 'Meat & Fresh' : key === 'b2b' ? 'B2B Retail' : key === 'sweets' ? 'Sweets & Bakery' : key.charAt(0).toUpperCase() + key.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── CUSTOMERS MOVED ONLINE ── */}
      <section className="s-customers">
        <div className="s-customers-inner">
          <div className="s-customers-count">250k+</div>
          <div className="s-customers-cats">
            <span>Grocery</span>
            <span>Pharmacy</span>
            <span>Meat &amp; Fresh</span>
            <span>Sweets &amp; Bakery</span>
            <span>B2B Retail</span>
          </div>
          <h2 className="s-customers-heading">Your customers have already <span className="s-orange">moved online</span></h2>
          <p className="s-customers-sub">They prefer speed &amp; convenience. If you're not online, they choose someone else.</p>
        </div>
      </section>

      {/* ── PROBLEM / SOLUTION ── */}
      <section className="s-probsol">
        <div className="s-probsol-inner">
          <div className="s-probsol-topbar">
            <button
              className={`s-probsol-toggle${!isSolution ? ' active' : ''}`}
              onClick={() => setIsSolution(false)}
            >
              Your Problem
            </button>
            <button
              className={`s-probsol-bulb${isSolution ? ' glow' : ''}`}
              onClick={() => setIsSolution(true)}
              title="Our Solution"
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18h6" /><path d="M10 22h4" /><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
              </svg>
            </button>
            <button
              className={`s-probsol-toggle${isSolution ? ' active' : ''}`}
              onClick={() => setIsSolution(true)}
            >
              Our Solution
            </button>
          </div>

          <div className="s-probsol-header">
            <span className="s-probsol-hlabel" style={{ color: isSolution ? '#888' : '#1a0f06', fontWeight: isSolution ? 400 : 700 }}>Problem</span>
            <span className="s-probsol-vs">vs</span>
            <span className="s-probsol-hlabel" style={{ color: isSolution ? '#e87c2a' : '#888', fontWeight: isSolution ? 700 : 400 }}>Solution</span>
          </div>

          {problems.map((item, i) => (
            <div className="s-probsol-card" key={i}>
              <div className={`s-probsol-line ${isSolution ? 'dim' : 'bright'}`}>{item.prob}</div>
              <div className={`s-probsol-line ${isSolution ? 'bright' : 'dim'}`}>{item.sol}</div>
            </div>
          ))}

          <p className="s-probsol-note">Don't lose your repeat customers to other apps!</p>
        </div>
      </section>

      {/* ── BUSINESS CATEGORIES ── */}
      <section className="s-bizcats">
        <div className="s-bizcats-inner">
          <h2 className="s-bizcats-heading">We built it for <span className="s-orange">Your Business Category</span></h2>
          <p className="s-bizcats-sub">Supporting independent stores, multi chain stores, enterprises</p>
          <div className="s-bizcats-grid">
            {catCards.map(c => (
              <div key={c.key} className="s-bizcat-card" style={{ background: c.gradient }}>
                <div className="s-bizcat-num">{c.num}</div>
                <div className="s-bizcat-name">{c.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="s-features">
        <div className="s-features-inner">
          <h2 className="s-features-heading">Everything you need to run your <span className="s-orange">Online Business</span></h2>
          <p className="s-features-sub">Rodeo unifies all essentials for digital commerce</p>
          <div className="s-features-layout">
            <div className="s-features-left">
              <div className="s-feature-item s-feature-active">Your Customer App</div>
              <div className="s-feature-item">Store Admin Panel</div>
              <div className="s-feature-item">
                Integrations
                <span className="s-feature-subtag">PoS, Payment, Delivery, Social Media</span>
              </div>
              <div className="s-feature-item">Delivery Management</div>
              <p className="s-features-note">Rodeo connects with the systems you already use so your online and offline operations stay aligned.</p>
            </div>
            <div className="s-features-right">
              <img src="/assets/laptop.png" alt="Laptop dashboard" className="s-device-laptop" />
              <img src="/assets/phone.png" alt="Phone app" className="s-device-phone" />
              <img src="/assets/tablet.png" alt="Tablet view" className="s-device-tablet" />
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="s-statsbar">
        <div className="s-statsbar-inner">
          <p className="s-statsbar-label">Trusted by run your <span className="s-orange">Online Business</span></p>
          <div className="s-statsbar-grid">
            <div className="s-stat-item"><div className="s-stat-num">1,000+</div><div className="s-stat-lbl">Stores</div></div>
            <div className="s-stat-div" />
            <div className="s-stat-item"><div className="s-stat-num">50+</div><div className="s-stat-lbl">Cities</div></div>
            <div className="s-stat-div" />
            <div className="s-stat-item"><div className="s-stat-num">Crores</div><div className="s-stat-lbl">in Revenue</div></div>
            <div className="s-stat-div" />
            <div className="s-stat-item"><div className="s-stat-num">Lakhs</div><div className="s-stat-lbl">of Orders</div></div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="s-testimonials">
        <div className="s-testimonials-inner">
          <h2 className="s-testimonials-heading">Our Testimonials</h2>
          <div className="s-testimonials-grid">
            {testimonials.map((t, i) => (
              <div className="s-testimonial-card" key={i}>
                <p className="s-testimonial-text">{t.text}</p>
                <div className="s-testimonial-author">
                  <div className="s-testimonial-avatar" />
                  <span className="s-testimonial-name">{t.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INTEGRATIONS ── */}
      <section className="s-integrations">
        <div className="s-integrations-inner">
          <h2 className="s-integrations-heading">Works with your existing retail systems</h2>
          <p className="s-integrations-sub">Rodeo connects with the systems you already use so your online and offline operations stay aligned.</p>
          <div className="s-integrations-list">
            {integrations.map((item, i) => (
              <div className="s-integration-row" key={i}>
                <div className="s-integration-info">
                  <div className="s-integration-title">{item.title}</div>
                  <div className="s-integration-subtitle">{item.subtitle}</div>
                </div>
                <div className="s-integration-logos">
                  {item.logos.map((logo, j) => (
                    <span className="s-integration-pill" key={j}>{logo}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── E-COMMERCE / FUTURE READY ── */}
      <section className="s-ecommerce">
        <div className="s-ecommerce-inner">
          <p className="s-ecommerce-tagline">Your business deserves its</p>
          <h2 className="s-ecommerce-heading">own E-Commerce Application</h2>
          <p className="s-ecommerce-powered">— We power it in weeks.</p>
          <p className="s-ecommerce-sub">Built differently from marketplaces and generic platforms</p>
          <div className="s-ecommerce-grid">
            <div className="s-ecommerce-card">
              <div className="s-ecommerce-icon">◆</div>
              <div className="s-ecommerce-title">You own<br />digital business</div>
              <div className="s-ecommerce-desc">Your brand, your customers, your data</div>
            </div>
            <div className="s-ecommerce-card">
              <div className="s-ecommerce-icon">◆</div>
              <div className="s-ecommerce-title">Built for<br />your retail</div>
              <div className="s-ecommerce-desc">grocery, pharmacy, bakery, &amp; B2B</div>
            </div>
            <div className="s-ecommerce-card">
              <div className="s-ecommerce-icon">◆</div>
              <div className="s-ecommerce-title">No tech<br />team required</div>
              <div className="s-ecommerce-desc">Launch and run with ease</div>
            </div>
            <div className="s-ecommerce-card">
              <div className="s-ecommerce-icon">◆</div>
              <div className="s-ecommerce-title">Grow<br />Locally</div>
              <div className="s-ecommerce-desc">Serve customers in your area</div>
            </div>
          </div>
          <div className="s-future-ready">
            <div className="s-future-text">Be Future<br />Ready</div>
            <div className="s-future-badge">
              <span className="s-future-badge-dot">◆</span>
              Trusted by Retail Businesses&nbsp;&nbsp;Growing their Digital Commerce
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA FOOTER ── */}
      <section className="s-cta">
        <div className="s-cta-inner">
          <h2 className="s-cta-heading">
            Take your retail business <span className="s-orange">online</span> with your own<br />digital store
          </h2>
          <p className="s-cta-sub">
            Bring your retail business online with your own branded digital storefront and start serving customers digitally around your store locations.
          </p>
          <button className="s-cta-btn">Book A Demo</button>
        </div>
      </section>
    </>
  );
}
