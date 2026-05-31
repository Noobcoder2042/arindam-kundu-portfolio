import React from 'react';
import { Camera, Map, Film, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const STATS = [
  {
    id: 1,
    icon: <Camera size={24} color="var(--gold-primary)" />,
    value: '250+',
    label: 'Weddings Captured',
  },
  {
    id: 2,
    icon: <Map size={24} color="var(--gold-primary)" />,
    value: '30+',
    label: 'Cities Travelled',
  },
  {
    id: 3,
    icon: <Film size={24} color="var(--gold-primary)" />,
    value: '100+',
    label: 'Films Delivered',
  },
];

export default function About() {
  return (
    <section
      id="about"
      style={{
        padding: '120px 4vw',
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
          alignItems: 'center',
        }}
        className="about-grid"
      >
        {/* Left Column: Portrait */}
        <div style={{ position: 'relative' }}>
          {/* Glass frame backing */}
          <div
            className="glass-gold"
            style={{
              position: 'absolute',
              top: '20px',
              left: '-20px',
              width: '100%',
              height: '100%',
              borderRadius: '16px',
              zIndex: 1,
            }}
          />
          
          <div
            style={{
              position: 'relative',
              borderRadius: '16px',
              overflow: 'hidden',
              zIndex: 2,
              aspectRatio: '4/5',
              boxShadow: '0 30px 60px rgba(0,0,0,0.5)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800"
              alt="Arindam Kundu Portrait"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          </div>
        </div>

        {/* Right Column: Narrative Biography */}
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
            The Artist Behind the Lens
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
            Turning Moments <br />
            Into <span style={{ fontStyle: 'italic' }}>Cinematic Masterpieces</span>
          </h2>

          {/* Client Description Tags */}
          <div
            style={{
              display: 'flex',
              gap: '10px',
              flexWrap: 'wrap',
              marginBottom: '30px',
            }}
          >
            {['Artist', 'Wedding Photographer', 'Traveller', 'Dreamer', 'Gadget Freak'].map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.65rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  border: '1px solid rgba(212, 175, 55, 0.25)',
                  color: 'var(--gold-primary)',
                  padding: '5px 14px',
                  borderRadius: '100px',
                  background: 'rgba(212, 175, 55, 0.03)',
                  fontWeight: 500,
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <p
            style={{
              fontSize: '0.95rem',
              color: 'var(--text-muted)',
              lineHeight: '1.8',
              marginBottom: '35px',
            }}
          >
            Hi, I'm Arindam Kundu. With over 6+ years of capturing royal wedding films, visual landscapes, and editorial narratives, I thrive in the space where tech meets art. As a gadget freak, I stay ahead of production standards with high-end camera rigs, drones, and stabilizers. As an artist and dreamer, I shape emotions into frames that you will cherish forever.
          </p>

          {/* Animated Statistics Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '20px',
              marginTop: '40px',
            }}
            className="stats-grid"
          >
            {STATS.map((stat) => (
              <div
                key={stat.id}
                className="glass"
                style={{
                  padding: '20px',
                  borderRadius: '12px',
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                }}
              >
                {stat.icon}
                <span
                  className="font-display"
                  style={{
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                  }}
                >
                  {stat.value}
                </span>
                <span
                  style={{
                    fontSize: '0.65rem',
                    letterSpacing: '0.05em',
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                  }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 60px;
          }
          .stats-grid {
            grid-template-columns: 1fr !important;
            gap: 15px;
          }
        }
      `}</style>
    </section>
  );
}
