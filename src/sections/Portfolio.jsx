import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const CATEGORIES = ['All', 'Weddings', 'Cinematic', 'Travel', 'Portraits'];

const PROJECTS = [
  {
    id: 1,
    title: 'The Royal Heritage Wedding',
    category: 'Weddings',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200',
    location: 'Udaipur, Rajasthan',
    year: '2025',
  },
  {
    id: 2,
    title: 'Whispering Peaks of Ladakh',
    category: 'Travel',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1200',
    location: 'Ladakh, India',
    year: '2026',
  },
  {
    id: 3,
    title: 'Symphony of Lights & Love',
    category: 'Cinematic',
    image: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=1200',
    location: 'Amalfi Coast, Italy',
    year: '2025',
  },
  {
    id: 4,
    title: 'Minimalist Editorial Portrait',
    category: 'Portraits',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1200',
    location: 'Studio, Mumbai',
    year: '2026',
  },
  {
    id: 5,
    title: 'Enchanted Wilderness Union',
    category: 'Weddings',
    image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&q=80&w=1200',
    location: 'Coorg, Karnataka',
    year: '2024',
  },
  {
    id: 6,
    title: 'Golden Hour Dreams',
    category: 'Travel',
    image: 'https://images.unsplash.com/photo-1472214222541-d510753a4907?auto=format&fit=crop&q=80&w=1200',
    location: 'Cappadocia, Turkey',
    year: '2025',
  },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const scrollContainerRef = useRef(null);

  const filteredProjects = PROJECTS.filter(
    (p) => activeCategory === 'All' || p.category === activeCategory
  );

  return (
    <section
      id="portfolio"
      style={{
        padding: '120px 4vw',
        background: '#0a0a0a',
        position: 'relative',
        zIndex: 5,
        width: '100%',
        overflow: 'hidden',
      }}
    >
      {/* Section Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: '60px',
          flexWrap: 'wrap',
          gap: '20px',
        }}
      >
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
            Timeless Gallery
          </span>
          <h2
            className="font-serif"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              color: 'var(--text-primary)',
              fontWeight: 300,
            }}
          >
            Crafted <span style={{ fontStyle: 'italic' }}>Moments</span>
          </h2>
        </div>

        {/* Filter categories */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="interactive-hover"
              style={{
                background: activeCategory === cat ? 'var(--gold-primary)' : 'rgba(255,255,255,0.02)',
                border: `1px solid ${activeCategory === cat ? 'var(--gold-primary)' : 'rgba(255, 255, 255, 0.08)'}`,
                color: activeCategory === cat ? '#050505' : 'var(--text-muted)',
                padding: '8px 20px',
                borderRadius: '100px',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.7rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.4s ease',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Horizontal Scroll Grid container */}
      <div
        ref={scrollContainerRef}
        style={{
          display: 'flex',
          gap: '30px',
          overflowX: 'auto',
          paddingBottom: '40px',
          scrollBehavior: 'smooth',
          scrollbarWidth: 'none', // Firefox
        }}
        className="horizontal-scroll"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              initial={{ opacity: 0, x: 50, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -50, scale: 0.95 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              key={project.id}
              style={{
                flex: '0 0 auto',
                width: 'clamp(280px, 35vw, 420px)',
                position: 'relative',
                borderRadius: '12px',
                overflow: 'hidden',
                aspectRatio: '3/4',
                cursor: 'pointer',
                boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                border: '1px solid rgba(255,255,255,0.05)',
              }}
              className="project-card"
            >
              {/* Image with zoom effect */}
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                  className="project-img"
                />
                {/* Dark overlay */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: '100%',
                    height: '50%',
                    background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%)',
                    zIndex: 2,
                  }}
                />
              </div>

              {/* Project Metadata */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '30px',
                  left: '30px',
                  right: '30px',
                  zIndex: 5,
                  textAlign: 'left',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '10px',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.65rem',
                      letterSpacing: '0.2em',
                      color: 'var(--gold-primary)',
                      textTransform: 'uppercase',
                      fontWeight: 600,
                    }}
                  >
                    {project.category}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.65rem',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {project.year}
                  </span>
                </div>
                <h3
                  className="font-serif"
                  style={{
                    fontSize: '1.4rem',
                    color: 'var(--text-primary)',
                    fontWeight: 400,
                    lineHeight: '1.2',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  {project.title}
                  <span className="arrow" style={{ transition: 'transform 0.4s ease' }}>
                    <ArrowUpRight size={18} color="var(--gold-primary)" />
                  </span>
                </h3>
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.7rem',
                    color: 'var(--text-muted)',
                    display: 'block',
                    marginTop: '5px',
                  }}
                >
                  {project.location}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <style>{`
        .horizontal-scroll::-webkit-scrollbar {
          display: none;
        }
        .project-card:hover .project-img {
          transform: scale(1.08);
        }
        .project-card:hover .arrow {
          transform: translate(3px, -3px);
        }
      `}</style>
    </section>
  );
}
