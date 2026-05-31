import React, { useEffect, useState } from 'react';

export default function ParallaxLayer({ children }) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate parallax displacements
  const y1 = scrollY * 0.15; // Slowest background (Layer 1)
  const y2 = scrollY * 0.35; // Medium background (Layer 2)
  const y4 = -scrollY * 0.25; // Foreground moving faster/upward (Layer 4)

  return (
    <div className="parallax-container">
      {/* Layer 1 (Deep Background): Mountains, clouds, gradients */}
      <div
        className="parallax-layer-1"
        style={{
          transform: `translate3d(0, ${y1}px, 0)`,
          background: 'linear-gradient(to bottom, #050505 0%, #0a0a0a 100%)',
        }}
      >
        {/* Soft glowing vector mountains & background stars/clouds */}
        <div
          style={{
            position: 'absolute',
            bottom: '10%',
            left: 0,
            width: '100%',
            height: '400px',
            opacity: 0.08,
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 320'%3E%3Cpath fill='%23d4af37' fill-opacity='1' d='M0,224L120,208C240,192,480,160,720,160C960,160,1200,192,1320,208L1440,224L1440,320L1320,320C1200,320,960,320,720,320C480,320,240,320,120,320L0,320Z'%3E%3C/path%3E%3C/svg%3E")`,
            backgroundSize: 'cover',
            filter: 'blur(4px)',
          }}
        />
      </div>

      {/* Layer 2 (Background): Film strips, camera silhouettes, abstract elements */}
      <div
        className="parallax-layer-2"
        style={{
          transform: `translate3d(0, ${y2}px, 0)`,
        }}
      >
        {/* Film strip elements on side */}
        <div
          style={{
            position: 'absolute',
            top: '30%',
            right: '5%',
            width: '60px',
            height: '500px',
            borderLeft: '2px dashed rgba(212, 175, 55, 0.15)',
            borderRight: '2px dashed rgba(212, 175, 55, 0.15)',
            opacity: 0.1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-around',
            alignItems: 'center',
          }}
        >
          {[...Array(6)].map((_, i) => (
            <div key={i} style={{ width: '30px', height: '40px', border: '1px solid rgba(212, 175, 55, 0.2)', borderRadius: '4px' }} />
          ))}
        </div>

        <div
          style={{
            position: 'absolute',
            top: '60%',
            left: '3%',
            width: '60px',
            height: '500px',
            borderLeft: '2px dashed rgba(212, 175, 55, 0.15)',
            borderRight: '2px dashed rgba(212, 175, 55, 0.15)',
            opacity: 0.08,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-around',
            alignItems: 'center',
          }}
        >
          {[...Array(6)].map((_, i) => (
            <div key={i} style={{ width: '30px', height: '40px', border: '1px solid rgba(212, 175, 55, 0.2)', borderRadius: '4px' }} />
          ))}
        </div>
      </div>

      {/* Layer 3 (Main Content): Normal scroll */}
      <div className="parallax-layer-3">
        {children}
      </div>

      {/* Layer 4 (Foreground): Floating photo frames, dust, flare */}
      <div
        className="parallax-layer-4"
        style={{
          transform: `translate3d(0, ${y4}px, 0)`,
        }}
      >
        {/* Floating golden visual light flares */}
        <div
          style={{
            position: 'absolute',
            top: '15%',
            left: '10%',
            width: '150px',
            height: '150px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(212, 175, 55, 0.08) 0%, transparent 70%)',
            filter: 'blur(10px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '25%',
            right: '8%',
            width: '250px',
            height: '250px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(212, 175, 55, 0.05) 0%, transparent 70%)',
            filter: 'blur(15px)',
          }}
        />

        {/* Floating photo frame silhouette */}
        <div
          className="glass-gold"
          style={{
            position: 'absolute',
            top: '40%',
            right: '12%',
            width: '120px',
            height: '160px',
            opacity: 0.12,
            transform: 'rotate(15deg)',
            borderRadius: '8px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
          }}
        />
        <div
          className="glass-gold"
          style={{
            position: 'absolute',
            top: '75%',
            left: '8%',
            width: '100px',
            height: '130px',
            opacity: 0.08,
            transform: 'rotate(-25deg)',
            borderRadius: '6px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
          }}
        />
      </div>
    </div>
  );
}
