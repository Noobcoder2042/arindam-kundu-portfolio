import React, { useEffect, useState } from 'react';
import { Play, ArrowRight } from 'lucide-react';

// Custom lightweight inline SVG icons for bottom metrics to ensure reliability
const LaurelWreathIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 3c-.5 2.5-1.5 4.5-3 6.5C1.8 11.2 1 13.5 1 16c0 3.5 2.5 6 6 6h1" />
    <path d="M18 3c.5 2.5 1.5 4.5 3 6.5 1.2 1.7 2 4 2 6.5 0 3.5-2.5 6-6 6h-1" />
    <path d="M12 2v20" />
    <path d="M8 7c-.7 1.2-1.5 2.5-1.5 4 0 2 1.2 3.5 2.5 4.5" />
    <path d="M16 7c.7 1.2 1.5 2.5 1.5 4 0 2-1.2 3.5-2.5 4.5" />
  </svg>
);

const CameraIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
    <circle cx="12" cy="13" r="3" />
  </svg>
);

const TrophyIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34" />
    <path d="M12 2a6 6 0 0 1 6 6v5a6 6 0 0 1-6 6 6 6 0 0 1-6-6V8a6 6 0 0 1 6-6z" />
  </svg>
);

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Moving Gold Dust Particles Canvas Animation
  useEffect(() => {
    const canvas = document.getElementById('gold-dust-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = [];
    const particleCount = 65;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.5 + 0.6,
        speedX: (Math.random() - 0.5) * 0.25,
        speedY: -Math.random() * 0.4 - 0.15, // drifting slowly upwards
        opacity: Math.random() * 0.6 + 0.1,
        fadeSpeed: Math.random() * 0.004 + 0.0015,
        growing: Math.random() > 0.5,
      });
    }

    const resize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        // Draw glowing golden volumetric particle using radial gradient
        const radialGrad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.5);
        radialGrad.addColorStop(0, `rgba(255, 244, 200, ${p.opacity})`); // central bright spark
        radialGrad.addColorStop(0.3, `rgba(212, 175, 55, ${p.opacity * 0.6})`); // gold-primary
        radialGrad.addColorStop(1, 'rgba(212, 175, 55, 0)'); // fade outer ring

        ctx.fillStyle = radialGrad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Animate drift coordinates
        p.x += p.speedX;
        p.y += p.speedY;

        // Subtle flicker of light opacity
        if (p.growing) {
          p.opacity += p.fadeSpeed;
          if (p.opacity >= 0.75) p.growing = false;
        } else {
          p.opacity -= p.fadeSpeed;
          if (p.opacity <= 0.1) p.growing = true;
        }

        // Recycle particles when floating out of viewport bounds
        if (p.y < -15) {
          p.y = height + 15;
          p.x = Math.random() * width;
        }
        if (p.x < -15 || p.x > width + 15) {
          p.x = Math.random() * width;
          p.y = height + 15;
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handleWatchShowreel = () => {
    const el = document.getElementById('portfolio');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Parallax and virtual camera push values matching Dennis Snellenberg feel
  const cameraScale = 1 + scrollY * 0.0003;
  const cameraTranslateY = scrollY * 0.15;

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        background: '#050505',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        overflow: 'hidden',
        zIndex: 10,
      }}
    >
      {/* 1. CINEMATOGRAPHIC BACKDROP LAYER (Using the provided high-end asset) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      >
        <img
          src="/hero-bg.jpg"
          className="hero-bg-img"
          alt="Arindam Kundu Cinematic Backlit Couple and Lens"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center center',
            transform: `scale(${cameraScale}) translate3d(0, ${cameraTranslateY}px, 0)`,
            transition: 'transform 0.1s ease-out',
            filter: 'brightness(0.9) contrast(1.05)',
          }}
        />
        {/* Soft atmospheric vignettes for ultimate depth */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'radial-gradient(circle at 30% 50%, transparent 20%, rgba(5, 5, 5, 0.4) 60%, rgba(5, 5, 5, 0.85) 90%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'linear-gradient(to bottom, transparent 40%, rgba(5, 5, 5, 0.4) 80%, rgba(5, 5, 5, 0.9) 100%)',
          }}
        />
      </div>

      {/* 2. ATMOSPHERIC BOKEH & HIGH-PERFORMANCE DUST PARTICLES CANVAS */}
      <canvas
        id="gold-dust-canvas"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />
      <div className="bokeh-layer" style={{ zIndex: 2 }}>
        <div className="bokeh b1" />
        <div className="bokeh b2" />
        <div className="bokeh b3" />
      </div>

      {/* 3. CORE CONTENT OVERLAY */}
      <div
        style={{
          position: 'relative',
          width: '90%',
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1.3fr 0.7fr',
          alignItems: 'center',
          zIndex: 10,
          height: '80%',
          paddingTop: '80px',
        }}
        className="hero-grid"
      >
        {/* LEFT COLUMN: Editorial Text Block */}
        <div 
          style={{ 
            textAlign: 'left', 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'flex-start',
            paddingRight: '20px'
          }}
        >
          {/* Label Row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.7rem',
                letterSpacing: '0.4em',
                textTransform: 'uppercase',
                color: 'var(--gold-primary)',
                fontWeight: 600,
                display: 'inline-block',
              }}
            >
              CRAFTING VISUAL POETRY
            </span>
          </div>

          {/* Majestic Serif Heading */}
          <h1
            className="font-serif"
            style={{
              fontSize: 'clamp(2.8rem, 5.5vw, 5rem)',
              lineHeight: '1.1',
              fontWeight: 300,
              color: '#ffffff',
              marginBottom: '25px',
              letterSpacing: '-0.01em',
            }}
          >
            Capturing <span className="stories-italic">Stories</span> <br />
            That Last Forever.
          </h1>

          {/* Cinematic Paragraph Description */}
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(0.85rem, 0.95vw, 1.05rem)',
              color: 'rgba(255, 255, 255, 0.7)',
              maxWidth: '460px',
              marginBottom: '35px',
              lineHeight: '1.8',
              fontWeight: 300,
            }}
          >
            Luxury wedding films, editorial portraits, and high-end visual masterpieces crafted for dreamers.
          </p>

          {/* Clean Rounded Capsule Buttons */}
          <div style={{ display: 'flex', gap: '25px', alignItems: 'center' }}>
            <button
              onClick={handleWatchShowreel}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '14px 30px',
                borderRadius: '100px',
                background: 'transparent',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                color: '#ffffff',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#ffffff';
                e.currentTarget.style.color = '#000000';
                e.currentTarget.style.borderColor = '#ffffff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = '#ffffff';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
              }}
            >
              <Play size={12} fill="currentColor" /> Watch Showreel
            </button>

            <button
              onClick={handleWatchShowreel}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: 'none',
                border: 'none',
                color: '#ffffff',
                cursor: 'pointer',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                fontWeight: 600,
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--gold-primary)'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#ffffff'}
            >
              Explore Work <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {/* Empty column on right to let background couple and camera lens shine through */}
        <div style={{ pointerEvents: 'none' }} />
      </div>

      {/* 4. ABSOLUTE LEFT SIDEBAR: JOURNEY INDICATOR (Completely isolated to prevent text overlap) */}
      <div 
        style={{ 
          position: 'absolute',
          left: '3vw',
          bottom: '120px',
          display: 'flex', 
          flexDirection: 'column', 
          gap: '15px', 
          alignItems: 'center',
          zIndex: 20,
          pointerEvents: 'auto'
        }}
        className="journey-indicator"
      >
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.55rem',
            letterSpacing: '0.35em',
            color: 'rgba(255, 255, 255, 0.4)',
            textTransform: 'uppercase',
            writingMode: 'vertical-lr',
            transform: 'rotate(180deg)',
            marginBottom: '15px',
          }}
        >
          SCROLL TO BEGIN YOUR JOURNEY
        </span>
        <div
          style={{
            width: '1px',
            height: '60px',
            background: 'linear-gradient(to bottom, rgba(212, 175, 55, 0.8), transparent)',
            position: 'relative',
          }}
        >
          <div 
            style={{
              position: 'absolute',
              top: 0,
              left: '-2px',
              width: '5px',
              height: '5px',
              borderRadius: '50%',
              background: 'var(--gold-primary)',
              boxShadow: '0 0 10px var(--gold-primary)',
              animation: 'pulseDot 2s infinite alternate',
            }}
          />
        </div>
      </div>

      {/* 5. BOTTOM BAR WITH METRICS (Justified to the right) */}
      <div
        className="hero-metrics-container"
        style={{
          position: 'absolute',
          bottom: '80px',
          width: '90%',
          maxWidth: '1400px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'flex-end',
          zIndex: 20,
          pointerEvents: 'none',
        }}
      >
        {/* Right Side Golden Metrics - Sleek and translucent */}
        <div 
          style={{ 
            display: 'flex', 
            gap: '40px',
            background: 'rgba(10, 10, 10, 0.45)',
            backdropFilter: 'blur(12px)',
            padding: '15px 30px',
            borderRadius: '12px',
            border: '1px solid rgba(255,255,255,0.05)',
            pointerEvents: 'auto',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
          }} 
          className="hero-metrics"
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <LaurelWreathIcon />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{ fontSize: '1.25rem', fontWeight: 600, color: '#ffffff', lineHeight: '1.1' }}
              >
                50+
              </span>
              <span style={{ fontSize: '0.55rem', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginTop: '2px' }}>
                Weddings
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <CameraIcon />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{ fontSize: '1.25rem', fontWeight: 600, color: '#ffffff', lineHeight: '1.1' }}
              >
                8+
              </span>
              <span style={{ fontSize: '0.55rem', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginTop: '2px' }}>
                Years
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <TrophyIcon />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{ fontSize: '1.25rem', fontWeight: 600, color: '#ffffff', lineHeight: '1.1' }}
              >
                10+
              </span>
              <span style={{ fontSize: '0.55rem', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginTop: '2px' }}>
                Awards
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 6. TORN PAPER EFFECT TRANSITION MASK (Beautiful Cream Torn Paper Border) */}
      <div
        style={{
          position: 'absolute',
          bottom: '-1px',
          left: 0,
          width: '100%',
          height: '40px',
          zIndex: 30,
          pointerEvents: 'none',
        }}
      >
        <svg
          viewBox="0 0 1440 40"
          width="100%"
          height="100%"
          preserveAspectRatio="none"
          style={{ fill: '#e6dfd3' }}
        >
          {/* Detailed, highly realistic organic torn paper border path */}
          <path d="M0,40 L1440,40 L1440,15 C1360,18 1280,12 1200,8 C1120,4 1040,16 960,18 C880,20 800,8 720,6 C640,4 560,18 480,20 C400,22 320,10 240,6 C160,2 80,12 0,10 Z" />
        </svg>
      </div>

      <style>{`
        .stories-italic {
          font-family: var(--font-serif);
          font-style: italic;
          font-weight: 400;
          color: var(--gold-primary);
          background: linear-gradient(135deg, var(--gold-light) 0%, var(--gold-primary) 50%, var(--gold-dark) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          position: relative;
        }

        .bokeh-layer {
          position: absolute;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }
        .bokeh {
          position: absolute;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(212, 175, 55, 0.15) 0%, transparent 70%);
          filter: blur(16px);
          animation: floatBokeh 20s infinite alternate ease-in-out;
        }
        .b1 { width: 300px; height: 300px; left: 5%; top: 10%; animation-delay: 0s; }
        .b2 { width: 350px; height: 350px; right: 15%; top: 25%; animation-delay: -4s; }
        .b3 { width: 200px; height: 200px; left: 35%; bottom: 15%; animation-delay: -8s; }

        @keyframes floatBokeh {
          0% { transform: translate(0, 0) scale(1); opacity: 0.4; }
          100% { transform: translate(40px, -40px) scale(1.15); opacity: 0.8; }
        }

        @keyframes pulseDot {
          0% { transform: scale(1); opacity: 0.8; box-shadow: 0 0 5px var(--gold-primary); }
          100% { transform: scale(1.5); opacity: 1; box-shadow: 0 0 15px var(--gold-primary); }
        }

        @media (max-width: 992px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            padding-top: 120px !important;
            gap: 20px;
          }
          .hero-grid > div {
            padding-right: 0 !important;
          }
          .hero-metrics {
            display: none !important;
          }
        }

        @media (max-width: 768px) {
          .hero-bg-img {
            object-position: 70% center !important;
          }
          .journey-indicator {
            display: none !important;
          }
          .hero-metrics-container {
            bottom: 50px !important;
            width: 95% !important;
          }
          .hero-metrics {
            display: flex !important;
            gap: 15px !important;
            padding: 10px 18px !important;
            border-radius: 8px !important;
            width: 100% !important;
            justify-content: space-around !important;
            background: rgba(10, 10, 10, 0.65) !important;
            border: 1px solid rgba(255, 255, 255, 0.08) !important;
          }
          .hero-metrics svg {
            width: 15px !important;
            height: 15px !important;
          }
          .hero-metrics span {
            font-size: 0.95rem !important;
          }
          .hero-metrics span:last-child {
            font-size: 0.48rem !important;
            letter-spacing: 0.05em !important;
          }
          /* Grid mobile overrides */
          .hero-grid {
            grid-template-columns: 1fr !important;
            width: 92% !important;
            padding-top: 130px !important;
            text-align: center !important;
          }
          .hero-grid > div {
            align-items: center !important;
            text-align: center !important;
            padding-right: 0 !important;
          }
          .hero-grid h1 {
            font-size: clamp(2rem, 7.5vw, 2.7rem) !important;
            margin-bottom: 18px !important;
            line-height: 1.2 !important;
          }
          .hero-grid p {
            max-width: 100% !important;
            font-size: 0.82rem !important;
            margin-bottom: 25px !important;
            line-height: 1.7 !important;
            color: rgba(255, 255, 255, 0.6) !important;
          }
          /* Buttons mobile scaling */
          .hero-grid button {
            padding: 10px 22px !important;
            font-size: 0.68rem !important;
          }
          .hero-grid button:last-child {
            font-size: 0.68rem !important;
          }
        }
      `}</style>
    </section>
  );
}
