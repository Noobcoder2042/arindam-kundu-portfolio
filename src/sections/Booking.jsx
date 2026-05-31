import React, { useState } from 'react';
import { Send, PhoneCall, Mail, MapPin } from 'lucide-react';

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

export default function Booking() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: 'Wedding',
    details: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your interest! Arindam Kundu will reach out to you within 24 hours.');
    setFormData({ name: '', email: '', phone: '', eventType: 'Wedding', details: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      id="contact"
      style={{
        padding: '120px 4vw 40px 4vw',
        background: '#0a0a0a',
        position: 'relative',
        zIndex: 5,
        width: '100%',
        color: 'var(--text-primary)',
      }}
    >
      <div
        style={{
          width: '90%',
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '0.9fr 1.1fr',
          gap: '80px',
          alignItems: 'start',
          textAlign: 'left',
        }}
        className="booking-grid"
      >
        {/* Left Column: Direct CTA, Connect details */}
        <div>
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.75rem',
              letterSpacing: '0.3em',
              color: 'var(--gold-primary)',
              textTransform: 'uppercase',
              marginBottom: '15px',
              display: 'block',
              fontWeight: 600,
            }}
          >
            Let's Create Magic
          </span>
          <h2
            className="font-serif"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              fontWeight: 300,
              marginBottom: '30px',
              lineHeight: '1.2',
            }}
          >
            Book Your <span style={{ fontStyle: 'italic' }}>Story</span>
          </h2>
          <p
            style={{
              fontSize: '0.95rem',
              color: 'var(--text-muted)',
              lineHeight: '1.8',
              marginBottom: '40px',
            }}
          >
            Whether it's a royal wedding, an editorial campaign, or a scenic journey, let's capture it with premium depth and cinematic visual poetry. Feel free to fill out the form or reach out directly via WhatsApp.
          </p>

          {/* Quick contact list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '40px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <span
                style={{
                  width: '45px',
                  height: '45px',
                  borderRadius: '50%',
                  background: 'rgba(212,175,55,0.05)',
                  border: '1px solid rgba(212,175,55,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Mail size={18} color="var(--gold-primary)" />
              </span>
              <div>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Email</span>
                <p style={{ fontSize: '0.9rem', fontWeight: 500 }}>hello@arindamkundu.com</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <span
                style={{
                  width: '45px',
                  height: '45px',
                  borderRadius: '50%',
                  background: 'rgba(212,175,55,0.05)',
                  border: '1px solid rgba(212,175,55,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <MapPin size={18} color="var(--gold-primary)" />
              </span>
              <div>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Location</span>
                <p style={{ fontSize: '0.9rem', fontWeight: 500 }}>Kolkata & Mumbai, India (Global availability)</p>
              </div>
            </div>
          </div>

          {/* WhatsApp Direct CTA */}
          <a
            href="https://wa.me/919999999999?text=Hi%20Arindam,%20I'd%20like%20to%20book%20a%20cinematic%20shoot!"
            target="_blank"
            rel="noreferrer"
            style={{
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              padding: '14px 28px',
              background: 'rgba(37, 211, 102, 0.1)',
              border: '1px solid rgba(37, 211, 102, 0.4)',
              borderRadius: '100px',
              color: '#25D366',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.8rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              fontWeight: 600,
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(37, 211, 102, 0.2)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(37, 211, 102, 0.1)'; }}
          >
            <PhoneCall size={16} /> Direct WhatsApp Chat
          </a>
        </div>

        {/* Right Column: Premium Booking Form */}
        <div
          className="glass-gold"
          style={{
            padding: '40px',
            borderRadius: '20px',
            boxShadow: '0 30px 60px rgba(0,0,0,0.4)',
          }}
        >
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)' }}>Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '8px',
                  padding: '12px 16px',
                  color: '#fff',
                  fontFamily: 'var(--font-sans)',
                  outline: 'none',
                  transition: 'border-color 0.3s ease',
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--gold-primary)'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)' }}>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '8px',
                  padding: '12px 16px',
                  color: '#fff',
                  fontFamily: 'var(--font-sans)',
                  outline: 'none',
                  transition: 'border-color 0.3s ease',
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--gold-primary)'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)' }}>Shoot Type</label>
              <select
                name="eventType"
                value={formData.eventType}
                onChange={handleChange}
                style={{
                  background: '#0a0a0a',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '8px',
                  padding: '12px 16px',
                  color: '#fff',
                  fontFamily: 'var(--font-sans)',
                  outline: 'none',
                  transition: 'border-color 0.3s ease',
                }}
              >
                <option value="Wedding">Wedding Film & Photography</option>
                <option value="Cinematic">Cinematic Commercial</option>
                <option value="Travel">Landscape & Travel Shoot</option>
                <option value="Portrait">Fine Art Portrait</option>
              </select>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)' }}>Event Details / Story</label>
              <textarea
                name="details"
                value={formData.details}
                onChange={handleChange}
                required
                rows={4}
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '8px',
                  padding: '12px 16px',
                  color: '#fff',
                  fontFamily: 'var(--font-sans)',
                  outline: 'none',
                  resize: 'none',
                  transition: 'border-color 0.3s ease',
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--gold-primary)'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
              />
            </div>

            <button
              type="submit"
              className="magnetic-btn"
              style={{
                width: '100%',
                display: 'inline-flex',
                gap: '10px',
                justifyContent: 'center',
              }}
            >
              <Send size={14} /> Send Proposal
            </button>
          </form>
        </div>
      </div>

      {/* Premium Footer */}
      <footer
        style={{
          marginTop: '100px',
          borderTop: '1px solid rgba(255, 255, 255, 0.05)',
          paddingTop: '40px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px',
        }}
      >
        <div>
          <span className="font-display" style={{ fontSize: '0.9rem', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--text-primary)' }}>
            ARINDAM KUNDU
          </span>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '5px' }}>
            © {new Date().getFullYear()} Arindam Kundu. All rights reserved. Made for cinematic excellence.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '20px' }}>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.target.style.color = 'var(--gold-primary)'} onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}>
            <InstagramIcon size={20} color="var(--text-muted)" />
          </a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.target.style.color = 'var(--gold-primary)'} onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}>
            <YoutubeIcon size={20} color="var(--text-muted)" />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.target.style.color = 'var(--gold-primary)'} onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}>
            <CompassIcon size={20} color="var(--text-muted)" />
          </a>
        </div>
      </footer>

      <style>{`
        @media (max-width: 992px) {
          .booking-grid {
            grid-template-columns: 1fr !important;
            gap: 60px;
          }
        }
      `}</style>
    </section>
  );
}
