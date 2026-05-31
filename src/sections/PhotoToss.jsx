import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TOSS_PHOTOS = [
  {
    id: 1,
    title: 'Ananya & Karan',
    tag: 'Royal Union',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800',
    details: 'Taj Lake Palace, Udaipur',
    startX: -800,
    startY: 0,
    targetX: -320, // Wide left
    targetY: -30,
    rot: -12,
  },
  {
    id: 2,
    title: 'Aditi & Kabir',
    tag: 'Mountain Vows',
    image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&q=80&w=800',
    details: 'The Oberoi, Shimla',
    startX: 800,
    startY: 0,
    targetX: 320, // Wide right
    targetY: -40,
    rot: 8,
  },
  {
    id: 3,
    title: 'Riya & Rohan',
    tag: 'Coastal Sunset',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800',
    details: 'Alila Diwa, Goa',
    startX: 0,
    startY: -600,
    targetX: -160, // Flanking left
    targetY: 80,
    rot: -6,
  },
  {
    id: 4,
    title: 'Srishti & Arjun',
    tag: 'Forest Sanctuary',
    image: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=800',
    details: 'Evolve Back, Coorg',
    startX: 0,
    startY: 600,
    targetX: 160, // Flanking right
    targetY: 70,
    rot: 14,
  },
  {
    id: 5,
    title: 'Meera & Dev',
    tag: 'Classic Romance',
    image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800',
    details: 'Umaid Bhawan, Jodhpur',
    startX: -400,
    startY: -400,
    targetX: 0, // CENTER HERO CARD
    targetY: 0,
    rot: -2,
  },
];

export default function PhotoToss() {
  const containerRef = useRef(null);
  const photoRefs = useRef([]);
  const audioContextRef = useRef(null);

  // Synthesize soft premium paper card drop sound using Web Audio API
  const playTossSound = () => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const bufferSize = ctx.sampleRate * 0.15;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(380, ctx.currentTime);
      filter.Q.setValueAtTime(1.5, ctx.currentTime);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start();
    } catch (e) {
      // Audio fallback
    }
  };

  useEffect(() => {
    const section = containerRef.current;
    if (!section) return;

    const initAudio = () => {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      window.removeEventListener('click', initAudio);
      window.removeEventListener('scroll', initAudio);
    };
    window.addEventListener('click', initAudio);
    window.addEventListener('scroll', initAudio);

    // Initial position setup off-canvas and dynamic individual triggers
    photoRefs.current.forEach((photo, idx) => {
      if (!photo) return;
      const config = TOSS_PHOTOS[idx];
      const isMobile = window.innerWidth <= 768;

      if (isMobile) {
        // Mobile initial offscreen setup: stack naturally, prepare for float-up
        gsap.set(photo, {
          xPercent: 0,
          yPercent: 0,
          x: 0,
          y: 70,
          opacity: 0,
          scale: 0.96,
          rotationZ: idx % 2 === 0 ? -3 : 3,
        });
      } else {
        // Desktop initial offscreen setup: translate out of viewport
        gsap.set(photo, {
          xPercent: -50,
          yPercent: -50,
          x: config.startX,
          y: config.startY,
          scale: 1.3,
          rotationZ: config.rot * 3,
          opacity: 0,
        });
      }

      // Staggered trigger per card (works beautifully and extremely responsive)
      ScrollTrigger.create({
        trigger: photo,
        start: isMobile ? 'top 88%' : 'top 65%',
        onEnter: () => {
          if (isMobile) {
            gsap.to(photo, {
              xPercent: 0,
              yPercent: 0,
              x: 0,
              y: 0,
              scale: 1,
              rotationZ: idx % 2 === 0 ? -1.5 : 1.5, // subtle organic tilt
              opacity: 1,
              duration: 1.1,
              ease: 'power3.out',
              onStart: () => playTossSound(),
            });
          } else {
            let multiplier = window.innerWidth <= 1024 ? 0.55 : 1;
            gsap.to(photo, {
              x: config.targetX * multiplier,
              y: config.targetY * multiplier,
              scale: 1,
              rotationZ: config.rot,
              opacity: 1,
              duration: 1.4,
              ease: 'back.out(1.15)',
              onStart: () => playTossSound(),
            });
          }
        },
        onLeaveBack: () => {
          if (isMobile) {
            gsap.to(photo, {
              xPercent: 0,
              yPercent: 0,
              x: 0,
              y: 70,
              scale: 0.96,
              rotationZ: idx % 2 === 0 ? -3 : 3,
              opacity: 0,
              duration: 0.7,
              ease: 'power2.in',
            });
          } else {
            gsap.to(photo, {
              x: config.startX,
              y: config.startY,
              scale: 1.3,
              rotationZ: config.rot * 3,
              opacity: 0,
              duration: 0.8,
              ease: 'power2.in',
            });
          }
        }
      });
    });

    return () => {
      window.removeEventListener('click', initAudio);
      window.removeEventListener('scroll', initAudio);
    };
  }, []);

  // 3D Tilt Hover reaction logic (Desktop only)
  const handleMouseMove = (e, index) => {
    if (window.innerWidth <= 768) return;
    const card = photoRefs.current[index];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    gsap.to(card, {
      rotationY: x * 0.08,
      rotationX: -y * 0.08,
      scale: 1.08,
      boxShadow: '0 35px 60px rgba(212,175,55,0.35)',
      zIndex: 100, // bring to front
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = (index) => {
    if (window.innerWidth <= 768) return;
    const card = photoRefs.current[index];
    if (!card) return;
    const config = TOSS_PHOTOS[index];
    gsap.to(card, {
      rotationX: 0,
      rotationY: 0,
      scale: 1,
      rotationZ: config.rot,
      boxShadow: '0 20px 40px rgba(0,0,0,0.8)',
      zIndex: index + 10,
      duration: 0.5,
      ease: 'power2.out',
    });
  };

  return (
    <section
      ref={containerRef}
      id="phototoss"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '110vh', // extra space for natural scrolling
        background: 'radial-gradient(circle, #0e0e0e 0%, #050505 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '100px 4vw 80px 4vw',
        overflow: 'hidden',
        zIndex: 10,
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
      }}
    >
      {/* 1. DEDICATED HEADER AREA (High z-index to guarantee readability) */}
      <div 
        style={{ 
          width: '100%',
          maxWidth: '800px',
          textAlign: 'center', 
          zIndex: 50, // Higher than photo cards
          marginBottom: '50px',
          pointerEvents: 'none',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.75rem',
            letterSpacing: '0.3em',
            color: 'var(--gold-primary)',
            textTransform: 'uppercase',
            fontWeight: 600,
            display: 'block',
            marginBottom: '12px',
          }}
        >
          Signature Experience
        </span>
        <h2
          className="font-serif"
          style={{
            fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
            fontWeight: 300,
            color: 'var(--text-primary)',
            lineHeight: '1.2',
            marginBottom: '15px',
          }}
        >
          Memory <span style={{ fontStyle: 'italic' }}>Toss</span> Deck
        </h2>
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.9rem',
            color: 'var(--text-muted)',
            maxWidth: '520px',
            margin: '0 auto',
            lineHeight: '1.6',
            fontWeight: 300,
          }}
        >
          Scroll to watch visual memories drift and settle onto the collector's table. Hover a photograph to elevate it.
        </p>
      </div>

      {/* 2. CARD CANVAS AREA BELOW THE HEADER */}
      <div
        className="card-canvas-area"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '1200px',
          height: '600px', // Reserved tabletop card dimensions
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          perspective: '1500px',
          zIndex: 20, // Lower than Header
        }}
      >
        {TOSS_PHOTOS.map((photo, index) => (
          <div
            key={photo.id}
            ref={(el) => (photoRefs.current[index] = el)}
            onMouseMove={(e) => handleMouseMove(e, index)}
            onMouseLeave={() => handleMouseLeave(index)}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 'clamp(230px, 18vw, 290px)',
              background: '#ffffff', // Solid luxury white border
              padding: '12px 12px 42px 12px',
              borderRadius: '2px',
              border: '1px solid rgba(255,255,255,0.9)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.8)', // Professional soft-depth shadows
              cursor: 'pointer',
              transformOrigin: 'center center',
              zIndex: index + 10,
              transformStyle: 'preserve-3d',
              backfaceVisibility: 'hidden',
              transition: 'box-shadow 0.3s ease',
            }}
            className="photo-card"
          >
            {/* Fine Art Paper texture overlay */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                opacity: 0.03,
                pointerEvents: 'none',
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
              }}
            />

            {/* High contrast visual box */}
            <div
              style={{
                width: '100%',
                aspectRatio: '4/3',
                overflow: 'hidden',
                position: 'relative',
                background: '#121212',
                filter: 'brightness(1.06) contrast(1.05)',
              }}
            >
              <img
                src={photo.image}
                alt={photo.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            </div>

            {/* Typography stamp */}
            <div
              style={{
                marginTop: '12px',
                textAlign: 'left',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
              }}
            >
              <div>
                <h4
                  className="font-serif"
                  style={{
                    fontSize: '1rem',
                    color: '#1d1d1f',
                    fontWeight: 600,
                  }}
                >
                  {photo.title}
                </h4>
                <p
                  style={{
                    fontSize: '0.6rem',
                    fontFamily: 'var(--font-sans)',
                    color: '#6e6e73',
                    marginTop: '2px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}
                >
                  {photo.details}
                </p>
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: '0.7rem',
                  color: 'var(--gold-dark)',
                }}
              >
                {photo.tag}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* CSS Styles for responsive device stack triggers */}
      <style>{`
        @media (max-width: 768px) {
          #phototoss {
            min-height: auto !important;
            height: auto !important;
            padding: 60px 4vw !important;
          }
          .card-canvas-area {
            position: relative !important;
            height: auto !important;
            display: flex !important;
            flex-direction: column !important;
            gap: 40px !important;
            perspective: none !important;
            margin-top: 30px !important;
            transform: none !important;
          }
          .photo-card {
            position: relative !important;
            top: 0 !important;
            left: 0 !important;
            width: 100% !important;
            max-width: 320px !important;
            margin: 0 auto !important;
            /* transform and opacity are controlled by GSAP dynamically */
          }
        }
      `}</style>
    </section>
  );
}
