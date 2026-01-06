import React from 'react';
import './InspiriaHome.css'; // Retain for basic layout grids

// --- 1. THEME CONSTANTS ---
const THEME = {
  sage: '#749C75',
  peach: '#FCD0A1',
  darkText: '#2C4A34', // A deep forest green for readability
  lightText: '#FFFFFF',
  offWhite: '#FAF9F6',
};

// --- 2. UPDATED ICONS (Soft & Friendly) ---
const IconArrowRight = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

const IconStar = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill={THEME.peach} stroke={THEME.peach} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);

// --- 3. LOGO (Harmonized with new Palette) ---
const TPCLogo = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
    {/* Logo Tiles: Alternating Sage and Peach */}
    <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
      <rect x="10" y="0" width="8" height="8" rx="2" fill="white" />
      <rect x="0" y="10" width="8" height="8" rx="2" fill="white" opacity="0.8"/>
      <rect x="10" y="10" width="8" height="8" rx="2" fill={THEME.peach} />
      <rect x="20" y="10" width="8" height="8" rx="2" fill="white" />
      <rect x="10" y="20" width="8" height="8" rx="2" fill={THEME.peach} />
      <rect x="20" y="20" width="8" height="8" rx="2" fill={THEME.peach} />
      <rect x="30" y="20" width="8" height="8" rx="2" fill="white" />
      <rect x="20" y="30" width="8" height="8" rx="2" fill="white" opacity="0.8"/>
    </svg>
    
    <div style={{ display: 'flex', flexDirection: 'column', lineHeight: '1' }}>
      <span style={{ color: 'white', fontWeight: '700', fontSize: '20px', letterSpacing: '0.5px' }}>TPC-PCE</span>
      <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '8px', letterSpacing: '1px', textTransform: 'uppercase' }}>Train Potential, Promote Skills</span>
    </div>
  </div>
);

// --- Data Configuration ---
const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=400", // Soft team meeting
  "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=400", // Brainstorming
  "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=400", // Presentation
  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=400"  // Workspace
];

const COMMENTS = [
  { text: "The vibe was incredibly welcoming and insightful.", author: "Harsh Patil", role: "BE/IT" },
  { text: "Loved the minimalist approach to the hackathon.", author: "Akshay Savad", role: "BE/IT" },
  { text: "Smooth organization, great networking.", author: "Bhushan Pradhan", role: "BE/COMPS" },
  { text: "It felt like a community, not just an event.", author: "Sneha Iyer", role: "BE/EXTC" },
  { text: "Calm environment, intense coding.", author: "Rahul Verma", role: "BE/MECH" },
];

const INFINITE_COMMENTS = [...COMMENTS, ...COMMENTS]; 

export default function InspiriaHome() {
  
  // --- INJECT CUSTOM ANIMATIONS ---
  // We add a gentle 'float' and 'fade up' animation style
  React.useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
      @keyframes float {
        0% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
        100% { transform: translateY(0px); }
      }
      @keyframes fadeUp {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .animate-float { animation: float 6s ease-in-out infinite; }
      .animate-fade-up { animation: fadeUp 1s ease-out forwards; }
      
      /* Smooth Scrolling for the whole page */
      html { scroll-behavior: smooth; }
    `;
    document.head.appendChild(styleSheet);
    return () => document.head.removeChild(styleSheet);
  }, []);

  // --- STYLES ---

  // 1. Page Background: Clean Off-White
  const pageContainerStyle = {
    backgroundColor: THEME.offWhite,
    minHeight: '100vh',
    color: THEME.darkText,
    fontFamily: "'DM Sans', 'Inter', sans-serif", // Suggesting a softer font
    paddingTop: '80px',
    overflowX: 'hidden'
  };

  // 2. Header: Solid Sage Green (#749C75)
  // Matches the top block of your reference image
  const headerStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '80px',
    backgroundColor: THEME.sage, 
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 40px',
    zIndex: 1000,
    boxSizing: 'border-box',
    boxShadow: '0 4px 20px rgba(116, 156, 117, 0.25)', // Soft green shadow
  };

  const linkStyle = {
    color: 'white',
    textDecoration: 'none',
    fontSize: '15px',
    fontWeight: '500',
    marginLeft: '30px',
    opacity: 0.9,
    transition: 'opacity 0.3s ease'
  };

  // 3. CTA Button: Peach (#FCD0A1) 
  // pops against the Green header
  const ctaButtonStyle = {
    backgroundColor: THEME.peach,
    color: THEME.darkText,
    padding: '10px 28px',
    borderRadius: '12px', // Softer, less rounded than pill
    fontWeight: '700',
    fontSize: '14px',
    border: 'none',
    marginLeft: '30px',
    cursor: 'pointer',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s'
  };

  // 4. Hero Section: Using the Peach color as a soft accent background
  const heroSectionStyle = {
    background: `linear-gradient(180deg, ${THEME.offWhite} 0%, #fff0dc 100%)`, // Very subtle peach fade
    textAlign: 'center',
    padding: '100px 20px',
    minHeight: '50vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center'
  };

  return (
    <div className="inspiria-container" style={pageContainerStyle}>
      
      {/* HEADER */}
      <header style={headerStyle}>
        <TPCLogo />
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <nav className="header-nav" style={{ display: 'flex' }}>
            {['Home', 'About', 'Team', 'Stats', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} style={linkStyle} 
                 onMouseOver={(e) => e.target.style.opacity = 1}
                 onMouseOut={(e) => e.target.style.opacity = 0.9}
              >
                {item}
              </a>
            ))}
          </nav>
          <button style={ctaButtonStyle}>INSPIRIA 5.0</button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section style={heroSectionStyle}>
        {/* The Title uses the Sage Green */}
        <div className="animate-fade-up" style={{ marginBottom: '20px' }}>
          <span style={{ 
            fontSize: '14px', 
            fontWeight: 'bold', 
            letterSpacing: '2px', 
            color: THEME.sage, 
            textTransform: 'uppercase',
            display: 'block',
            marginBottom: '10px'
          }}>
            Annual Tech Fest
          </span>
          <h1 style={{ 
            fontSize: '4.5rem', 
            fontWeight: '800', 
            margin: '0', 
            color: THEME.darkText,
            lineHeight: '1.1' 
          }}>
            INSPIRIA <span style={{ color: THEME.sage }}>5.0</span>
          </h1>
        </div>
        
        <p className="animate-fade-up" style={{ 
          fontSize: '1.25rem', 
          maxWidth: '550px', 
          margin: '0 auto 3rem', 
          color: '#5a6e60', 
          lineHeight: '1.6',
          animationDelay: '0.2s'
        }}>
          Cultivating skills, nurturing talent. Join us for a season of growth, innovation, and community.
        </p>
        
        <button className="animate-fade-up" style={{ 
          padding: '16px 40px', 
          fontSize: '1.1rem', 
          backgroundColor: THEME.sage, 
          color: 'white',
          border: 'none',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          cursor: 'pointer',
          boxShadow: '0 10px 20px rgba(116, 156, 117, 0.3)',
          animationDelay: '0.4s'
        }}>
          Explore Events <IconArrowRight />
        </button>
      </section>

      {/* GALLERY GRID */}
      <section id="gallery" style={{ padding: '80px 40px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: '40px', maxWidth: '1200px', margin: '0 auto 40px' }}>
          <h2 style={{ fontSize: '2.5rem', color: THEME.darkText, margin: 0 }}>Captured Moments</h2>
          <div style={{ height: '2px', width: '100px', backgroundColor: THEME.peach }}></div>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '30px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {GALLERY_IMAGES.map((img, i) => (
            <div key={i} className="animate-float" style={{ 
              borderRadius: '20px', 
              overflow: 'hidden', 
              boxShadow: '0 15px 30px rgba(0,0,0,0.05)',
              animationDelay: `${i * 1.5}s`, // Stagger the float animation
              height: '320px'
            }}>
              <img src={img} alt="Gallery" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} 
                   onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                   onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
              />
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS (Peach Background Band) */}
      <section style={{ 
        backgroundColor: '#fff8f0', // Very light peach
        padding: '100px 0', 
        borderTop: `1px solid ${THEME.peach}` 
      }}>
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h2 style={{ fontSize: '2rem', color: THEME.darkText }}>What People Say</h2>
        </div>
        
        {/* Marquee Container */}
        <div style={{ overflow: 'hidden', width: '100%' }}>
          <div style={{ 
            display: 'flex', 
            width: 'fit-content', 
            gap: '30px',
            // Note: In a real app, you'd add the keyframes for 'scroll'
            animation: 'marquee 40s linear infinite', 
            paddingLeft: '20px'
          }}>
            {INFINITE_COMMENTS.map((comment, index) => (
              <div key={index} style={{
                backgroundColor: 'white',
                border: '1px solid rgba(0,0,0,0.05)',
                borderRadius: '16px',
                padding: '30px',
                minWidth: '300px',
                boxShadow: '0 4px 15px rgba(0,0,0,0.03)'
              }}>
                <div style={{ marginBottom: '15px' }}><IconStar /><IconStar /><IconStar /><IconStar /><IconStar /></div>
                <p style={{ color: '#555', lineHeight: '1.5', fontStyle: 'italic', marginBottom: '20px' }}>"{comment.text}"</p>
                <div>
                  <strong style={{ color: THEME.sage, display: 'block' }}>{comment.author}</strong>
                  <span style={{ fontSize: '12px', color: '#999', textTransform: 'uppercase' }}>{comment.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ 
        backgroundColor: THEME.sage, 
        color: 'white', 
        padding: '60px 20px', 
        textAlign: 'center' 
      }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>TPC-PCE</h3>
        <p style={{ opacity: 0.8, maxWidth: '400px', margin: '0 auto 30px' }}>
          Empowering the next generation of tech leaders with skills, opportunities, and community.
        </p>
        <p style={{ fontSize: '0.9rem', opacity: 0.6 }}>© 2026 Inspiria. Designed with care.</p>
      </footer>
    </div>
  );
}