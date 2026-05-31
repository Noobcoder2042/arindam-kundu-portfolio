import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const REVIEWS = [
  {
    id: 1,
    name: 'Priya & Rahul',
    role: 'Bride & Groom',
    review: "Arindam and his team captured our Udaipur wedding so beautifully. Every single shot is cinematic and tells a story of its own. We were absolutely blown away by the wedding teaser!",
    image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=200',
    rating: 5,
  },
  {
    id: 2,
    name: 'Megha & Rohit',
    role: 'Bride & Groom',
    review: "Absolutely outstanding cinematography! The team blended into the wedding seamlessly and captured the most candid, emotional, and beautiful frames. Highly professional and standard-setting work.",
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    rating: 5,
  },
  {
    id: 3,
    name: 'Sneha & Vivek',
    role: 'Editorial Portrait Clients',
    review: "The luxury outdoor photography session was absolute perfection. Arindam has an eye for lighting and angles that makes every photo look like a premium magazine cover. Highly recommended!",
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    rating: 5,
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  return (
    <section
      id="testimonials"
      style={{
        padding: '120px 4vw',
        background: '#050505',
        position: 'relative',
        zIndex: 5,
        width: '100%',
        color: 'var(--text-primary)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: '90%',
          maxWidth: '800px',
          margin: '0 auto',
          position: 'relative',
          textAlign: 'center',
        }}
      >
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
          Kind Words
        </span>
        <h2
          className="font-serif"
          style={{
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            fontWeight: 300,
            marginBottom: '60px',
          }}
        >
          From Happy <span style={{ fontStyle: 'italic' }}>Clients</span>
        </h2>

        {/* Carousel Content */}
        <div style={{ position: 'relative', minHeight: '380px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="glass-gold"
              style={{
                width: '100%',
                padding: '50px 40px',
                borderRadius: '20px',
                boxShadow: '0 30px 60px rgba(0,0,0,0.4)',
                position: 'relative',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: '30px',
                  right: '40px',
                  opacity: 0.15,
                }}
              >
                <Quote size={50} color="var(--gold-primary)" />
              </div>

              {/* Rating stars */}
              <div style={{ display: 'flex', gap: '5px', justifyContent: 'center', marginBottom: '25px' }}>
                {[...Array(REVIEWS[activeIndex].rating)].map((_, i) => (
                  <Star key={i} size={16} fill="var(--gold-primary)" color="var(--gold-primary)" />
                ))}
              </div>

              {/* Review paragraph */}
              <p
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.1rem, 1.5vw, 1.4rem)',
                  lineHeight: '1.6',
                  color: 'var(--text-primary)',
                  marginBottom: '35px',
                  fontStyle: 'italic',
                }}
              >
                "{REVIEWS[activeIndex].review}"
              </p>

              {/* Reviewer Meta info */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px' }}>
                <img
                  src={REVIEWS[activeIndex].image}
                  alt={REVIEWS[activeIndex].name}
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '2px solid var(--gold-primary)',
                    boxShadow: '0 0 15px rgba(212,175,55,0.2)',
                  }}
                />
                <div style={{ textAlign: 'left' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                    {REVIEWS[activeIndex].name}
                  </h4>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {REVIEWS[activeIndex].role}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel controls */}
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginTop: '40px' }}>
          <button
            onClick={handlePrev}
            style={{
              width: '45px',
              height: '45px',
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(255,255,255,0.03)',
              color: 'var(--text-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--gold-primary)'; e.currentTarget.style.color = 'var(--gold-primary)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={handleNext}
            style={{
              width: '45px',
              height: '45px',
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(255,255,255,0.03)',
              color: 'var(--text-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--gold-primary)'; e.currentTarget.style.color = 'var(--gold-primary)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
