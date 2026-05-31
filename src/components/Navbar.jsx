import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

// Custom sleek inline SVG icons to prevent Lucide resolution bugs
const InstagramIcon = ({ size = 20, color = "#86868b" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'stroke 0.3s' }}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const YoutubeIcon = ({ size = 20, color = "#86868b" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'stroke 0.3s' }}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

const CompassIcon = ({ size = 20, color = "#86868b" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'stroke 0.3s' }}>
    <circle cx="12" cy="12" r="10" />
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
  </svg>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={scrolled ? 'glass' : ''}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 100,
        transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        padding: scrolled ? '15px 4vw' : '30px 4vw',
        background: scrolled ? 'rgba(5, 5, 5, 0.85)' : 'transparent',
        borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      {/* Brand Logo */}
      <div 
        onClick={() => scrollToSection('hero')}
        style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column' }}
      >
        <span 
          className="font-display nav-logo-text" 
          style={{ 
            fontSize: '1.45rem', 
            fontWeight: 800, 
            letterSpacing: '0.08em',
            background: 'linear-gradient(135deg, #ffffff 0%, var(--gold-light) 60%, var(--gold-primary) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textTransform: 'uppercase',
            lineHeight: '1',
          }}
        >
          ARINDAM KUNDU
        </span>
        <span 
          style={{ 
            fontFamily: 'var(--font-sans)',
            fontSize: '0.48rem', 
            letterSpacing: '0.55em', 
            color: 'rgba(255,255,255,0.4)', 
            marginTop: '6px',
            textTransform: 'uppercase'
          }}
        >
          Cinematographer & Photographer
        </span>
      </div>

      {/* Desktop Navigation Links */}
      <div 
        className="desktop-menu" 
        style={{ 
          display: 'flex', 
          gap: '2.5vw', 
          alignItems: 'center' 
        }}
      >
        {['portfolio', 'featured', 'about', 'testimonials', 'contact'].map((item) => (
          <button
            key={item}
            onClick={() => scrollToSection(item)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-muted)',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.75rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              transition: 'color 0.3s ease',
              outline: 'none',
            }}
            onMouseEnter={(e) => e.target.style.color = 'var(--gold-primary)'}
            onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
          >
            {item}
          </button>
        ))}

        <button 
          onClick={() => scrollToSection('contact')}
          className="magnetic-btn"
          style={{
            padding: '10px 20px',
            fontSize: '0.7rem',
            marginLeft: '15px'
          }}
        >
          Book a Shoot
        </button>
      </div>

      {/* Mobile Menu Trigger */}
      <div 
        className="mobile-trigger" 
        style={{ display: 'none', cursor: 'pointer' }}
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X size={24} color="#d4af37" /> : <Menu size={24} color="#d4af37" />}
      </div>

      {/* Mobile Menu Panel (Fully responsive with high index dedicated close button) */}
      {mobileMenuOpen && (
        <div
          className="glass"
          style={{
            position: 'fixed',
            top: 0,
            right: 0,
            width: '100%',
            height: '100vh',
            zIndex: 999, // higher to guarantee overlay sits on top of everything
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '40px',
            background: 'rgba(5, 5, 5, 0.99)',
          }}
        >
          {/* Absolute close button inside panel overlay */}
          <div
            style={{
              position: 'absolute',
              top: '32px',
              right: '4.5vw',
              cursor: 'pointer',
              zIndex: 1000,
              padding: '10px',
            }}
            onClick={() => setMobileMenuOpen(false)}
          >
            <X size={26} color="#d4af37" />
          </div>

          {['portfolio', 'featured', 'about', 'testimonials', 'contact'].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-display)',
                fontSize: '1.5rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              {item}
            </button>
          ))}
          <button 
            onClick={() => scrollToSection('contact')}
            className="magnetic-btn"
            style={{ marginTop: '20px' }}
          >
            Book a Shoot
          </button>
          
          <div style={{ display: 'flex', gap: '20px', marginTop: '40px' }}>
            <InstagramIcon size={20} color="#86868b" />
            <YoutubeIcon size={20} color="#86868b" />
            <CompassIcon size={20} color="#86868b" />
          </div>
        </div>
      )}

      {/* Inline styles for responsive Navbar */}
      <style>{`
        @media (max-width: 992px) {
          .desktop-menu {
            display: none !important;
          }
          .mobile-trigger {
            display: block !important;
          }
        }
        @media (max-width: 768px) {
          .nav-logo-text {
            font-size: 1.12rem !important;
            letter-spacing: 0.05em !important;
          }
        }
      `}</style>
    </nav>
  );
}
