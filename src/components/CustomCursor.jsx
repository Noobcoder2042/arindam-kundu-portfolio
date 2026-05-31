import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const onMouseMove = (e) => {
      if (dotRef.current && ringRef.current) {
        dotRef.current.style.left = `${e.clientX}px`;
        dotRef.current.style.top = `${e.clientY}px`;
        
        // Slightly delay or animate ring with GSAP or CSS transform
        ringRef.current.style.left = `${e.clientX}px`;
        ringRef.current.style.top = `${e.clientY}px`;
      }
      setHidden(false);
    };

    const onMouseLeave = () => {
      setHidden(true);
    };

    const addHoverEvents = () => {
      const interactives = document.querySelectorAll('a, button, input, textarea, select, .interactive-hover');
      interactives.forEach((el) => {
        el.addEventListener('mouseenter', () => setHovered(true));
        el.addEventListener('mouseleave', () => setHovered(false));
      });
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    
    // Add hover events
    addHoverEvents();

    // Create an observer to bind events to new elements dynamically
    const observer = new MutationObserver(addHoverEvents);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        className={`custom-cursor ${hovered ? 'hovered-link' : ''}`}
        style={{
          opacity: hidden ? 0 : 1,
        }}
      />
      <div
        ref={dotRef}
        className="custom-cursor-dot"
        style={{
          opacity: hidden ? 0 : 1,
        }}
      />
    </>
  );
}
