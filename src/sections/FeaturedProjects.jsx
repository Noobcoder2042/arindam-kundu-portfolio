import React from 'react';
import { Play, MapPin, Calendar, Film } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FeaturedProjects() {
  return (
    <section
      id="featured"
      style={{
        background: '#050505',
        position: 'relative',
        zIndex: 5,
        width: '100%',
        color: 'var(--text-primary)',
      }}
    >
      {/* Editorial full screen background cover block */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          padding: '120px 4vw',
        }}
      >
        {/* Full screen backing image */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: 1,
            opacity: 0.25,
            pointerEvents: 'none',
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1800"
            alt="Ananya & Karan Background"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
          {/* Subtle gradient vignette to fade edges */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'linear-gradient(to bottom, #050505 0%, transparent 50%, #050505 100%)',
            }}
          />
        </div>

        {/* Storyboard Container */}
        <div
          style={{
            position: 'relative',
            width: '90%',
            maxWidth: '1200px',
            zIndex: 5,
            display: 'grid',
            gridTemplateColumns: '1.1fr 0.9fr',
            gap: '60px',
            alignItems: 'center',
          }}
          className="featured-grid"
        >
          {/* Details Column */}
          <div style={{ textAlign: 'left' }}>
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
              Featured Film
            </span>
            <h2
              className="font-serif"
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                fontWeight: 300,
                lineHeight: '1.1',
                marginBottom: '20px',
              }}
            >
              Ananya & Karan
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.3rem',
                fontStyle: 'italic',
                color: 'var(--gold-light)',
                marginBottom: '30px',
                lineHeight: '1.4',
              }}
            >
              "A celebration of love, heritage, and timeless royal traditions against the canvas of Udaipur."
            </p>

            {/* Quick Metadata badges */}
            <div
              style={{
                display: 'flex',
                gap: '30px',
                marginBottom: '40px',
                borderTop: '1px solid rgba(255,255,255,0.08)',
                borderBottom: '1px solid rgba(255,255,255,0.08)',
                padding: '20px 0',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MapPin size={16} color="var(--gold-primary)" />
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Udaipur, Rajasthan</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Calendar size={16} color="var(--gold-primary)" />
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>November 2025</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Film size={16} color="var(--gold-primary)" />
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>8K Cine Production</span>
              </div>
            </div>

            {/* Narrative paragraph */}
            <p
              style={{
                fontSize: '0.95rem',
                color: 'var(--text-muted)',
                lineHeight: '1.8',
                marginBottom: '40px',
              }}
            >
              We followed the beautiful journey of Ananya & Karan across three magical days at the Taj Lake Palace. Combining high-end cinematography, dynamic anamorphic lenses, and a rich orchestral score, we preserved the true emotional essence of their vows forever.
            </p>

            <button className="magnetic-btn" style={{ display: 'inline-flex', gap: '10px' }}>
              <Play size={14} fill="currentColor" /> Play Highlight Film
            </button>
          </div>

          {/* Interactive Cinematic Mock Screen Frame */}
          <div style={{ position: 'relative' }}>
            <div
              className="glass-gold"
              style={{
                width: '100%',
                borderRadius: '16px',
                overflow: 'hidden',
                position: 'relative',
                boxShadow: '0 30px 60px rgba(212, 175, 55, 0.1)',
                aspectRatio: '16/9',
                cursor: 'pointer',
              }}
              className="featured-video-card"
            >
              <img
                src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800"
                alt="Cinematic Poster"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.8s ease',
                }}
                className="featured-video-img"
              />
              {/* Overlay with play icon */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  background: 'rgba(5, 5, 5, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'background 0.3s ease',
                }}
                className="featured-video-overlay"
              >
                <div
                  style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    background: 'rgba(212, 175, 55, 0.95)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 30px rgba(212, 175, 55, 0.5)',
                    transition: 'transform 0.4s ease',
                  }}
                  className="play-icon-wrap"
                >
                  <Play size={30} fill="#050505" color="#050505" style={{ marginLeft: '4px' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .featured-video-card:hover .featured-video-img {
          transform: scale(1.05);
        }
        .featured-video-card:hover .featured-video-overlay {
          background: rgba(5, 5, 5, 0.2);
        }
        .featured-video-card:hover .play-icon-wrap {
          transform: scale(1.1);
        }
        @media (max-width: 992px) {
          .featured-grid {
            grid-template-columns: 1fr !important;
            gap: 40px;
          }
        }
      `}</style>
    </section>
  );
}
