import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function CinematicLoader({ onComplete }) {
  const containerRef = useRef(null);
  const audioContextRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);
  const [showAperture, setShowAperture] = useState(false);

  // Web Audio compliant sound synthesis for projector hum and shutter snap
  const playSynthesizedSound = (type) => {
    try {
      if (isMuted) return;
      if (!audioContextRef.current) {
        audioContextRef.current = new (
          window.AudioContext || window.webkitAudioContext
        )();
      }
      const ctx = audioContextRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      if (type === "projector") {
        // Projector whir: Low frequency hum with amplitude flutter modulation
        const osc = ctx.createOscillator();
        const modulator = ctx.createOscillator();
        const modGain = ctx.createGain();
        const gain = ctx.createGain();

        osc.type = "sawtooth";
        osc.frequency.value = 65; // low hum

        modulator.frequency.value = 8.5; // flutter frequency
        modGain.gain.value = 16;

        gain.gain.setValueAtTime(0.015, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 3.0); // fade out

        modulator.connect(modGain);
        modGain.connect(osc.frequency);
        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        modulator.start();
        osc.stop(ctx.currentTime + 3.0);
      } else if (type === "shutter") {
        // Shutter click: snap snap
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "triangle";
        osc.frequency.setValueAtTime(1000, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.1);

        gain.gain.setValueAtTime(0.18, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 0.15);
      }
    } catch (e) {
      // Audio fallback
    }
  };

  // Canvas Gold Particles Animation inside Loader
  useEffect(() => {
    const canvas = document.getElementById("loader-gold-dust-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = [];
    const particleCount = 45;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.6 + 0.5,
        speedX: (Math.random() - 0.5) * 0.2,
        speedY: -Math.random() * 0.35 - 0.1, // floating up slowly
        opacity: Math.random() * 0.55 + 0.05,
        fadeSpeed: Math.random() * 0.003 + 0.001,
        growing: Math.random() > 0.5,
      });
    }

    const resize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", resize);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        // Glowing gold particles
        const radialGrad = ctx.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          p.size * 2.5,
        );
        radialGrad.addColorStop(0, `rgba(255, 245, 205, ${p.opacity})`);
        radialGrad.addColorStop(0.3, `rgba(212, 175, 55, ${p.opacity * 0.6})`);
        radialGrad.addColorStop(1, "rgba(212, 175, 55, 0)");

        ctx.fillStyle = radialGrad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Move
        p.x += p.speedX;
        p.y += p.speedY;

        // Opacity flicker
        if (p.growing) {
          p.opacity += p.fadeSpeed;
          if (p.opacity >= 0.7) p.growing = false;
        } else {
          p.opacity -= p.fadeSpeed;
          if (p.opacity <= 0.05) p.growing = true;
        }

        // Recycle
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10 || p.x > width + 10) {
          p.x = Math.random() * width;
          p.y = height + 10;
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // Preloader main GSAP timeline
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Set initial positions offscreen
    gsap.set(".seq-text-1", { opacity: 0, scale: 0.95, y: 15 });
    gsap.set(".seq-text-2", { opacity: 0, scale: 0.95, y: 15 });
    gsap.set(".seq-text-3", { opacity: 0, scale: 0.95, y: 15 });

    // Play projector sound on load
    playSynthesizedSound("projector");

    const tl = gsap.timeline({
      onComplete: () => {
        onComplete();
      },
    });

    // SEQUENCE 1: "Welcome to Arindam Kundu..." fades in on Black screen
    tl.to(".seq-text-1", {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 1.1,
      ease: "power2.out",
    })
      // Sequence 1 fades out completely, returning screen to pure black
      .to(".seq-text-1", {
        opacity: 0,
        scale: 1.05,
        y: -15,
        duration: 0.8,
        delay: 1.5,
        ease: "power2.in",
      })

      // SEQUENCE 2: Content 1 ("Every frame holds a memory.") fades in on Black screen
      .to(".seq-text-2", {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.1,
        ease: "power2.out",
      })
      // Sequence 2 fades out completely, returning screen to pure black
      .to(".seq-text-2", {
        opacity: 0,
        scale: 1.05,
        y: -15,
        duration: 0.8,
        delay: 1.5,
        ease: "power2.in",
        onComplete: () => {
          playSynthesizedSound("shutter");
        },
      })

      // SEQUENCE 3: Content 2 ("Every memory deserves a story.") fades in on Black screen
      .to(
        ".seq-text-3",
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.1,
          ease: "power2.out",
          onComplete: () => {
            setShowAperture(true); // Mount aperture blades just in time
          },
        }
      )

      // SEQUENCE 4: DOLLY ZOOM REVEAL (Content 2 rushes into screen, camera opening)
      // Dolly Zoom on Text: Scales up massively to push past the camera viewpoint
      .to(".seq-text-3", {
        scale: 16,
        opacity: 0,
        duration: 2.2,
        ease: "power3.inOut",
        delay: 1.2,
      })
      // Fade out the entire black loader wrapper container smoothly starting immediately with the zoom
      .to(container, { opacity: 0, duration: 1.8, ease: "power2.inOut" }, "<")
      // Camera Aperture opening blades retracting outwards starting immediately with the zoom
      .to(
        ".aperture-blade-1",
        {
          transform: "rotate(-45deg) translate(-100%, -100%)",
          duration: 1.8,
          ease: "power4.inOut",
        },
        "<",
      )
      .to(
        ".aperture-blade-2",
        {
          transform: "rotate(45deg) translate(100%, -100%)",
          duration: 1.8,
          ease: "power4.inOut",
        },
        "<",
      )
      .to(
        ".aperture-blade-3",
        {
          transform: "rotate(135deg) translate(100%, 100%)",
          duration: 1.8,
          ease: "power4.inOut",
        },
        "<",
      )
      .to(
        ".aperture-blade-4",
        {
          transform: "rotate(-135deg) translate(-100%, 100%)",
          duration: 1.8,
          ease: "power4.inOut",
        },
        "<",
      );

    return () => {
      tl.kill();
    };
  }, []);

  const handleSkip = () => {
    onComplete();
  };

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "#000000",
        zIndex: 99999,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Moving gold particles canvas */}
      <canvas
        id="loader-gold-dust-canvas"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 5,
          pointerEvents: "none",
        }}
      />

      {/* Cinematic slow-moving dust/grain overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          opacity: 0.08,
          backgroundSize: "200px 200px",
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          pointerEvents: "none",
          animation: "filmGrainFlicker 0.15s infinite steps(4)",
        }}
      />

      {/* Warm golden light leak backdrop vignette */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.04) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />


      {/* Cinema Anamorphic Aspect Ratio Bars (Top and Bottom) */}
      <div
        className="cinema-bar cinema-bar-top"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "10vh",
          background: "#000000",
          zIndex: 40,
        }}
      />
      <div
        className="cinema-bar cinema-bar-bottom"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: "10vh",
          background: "#000000",
          zIndex: 40,
        }}
      />



      {/* Typography Sequencer Overlay (All mounted in DOM to allow continuous Dolly Zoom animations) */}
      <div
        style={{
          position: "relative",
          maxWidth: "85%",
          width: "700px",
          height: "250px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 20,
        }}
      >
        {/* SEQUENCE 1: Welcome Intro */}
        <div
          className="seq-text-1"
          style={{
            position: "absolute",
            opacity: 0,
            textAlign: "center",
            transformOrigin: "center center",
            width: "100%",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "0.75rem",
              letterSpacing: "0.4em",
              textTransform: "uppercase",
              color: "rgba(255, 255, 255, 0.4)",
              fontWeight: 600,
              display: "block",
              marginBottom: "18px",
              whiteSpace: "nowrap",
            }}
          >
            Welcome to
          </span>
          <h1
            className="font-display"
            style={{
              fontSize: "clamp(2rem, 5.5vw, 3.8rem)",
              fontWeight: 800,
              letterSpacing: "0.08em",
              background:
                "linear-gradient(135deg, #ffffff 0%, var(--gold-light) 60%, var(--gold-primary) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textTransform: "uppercase",
              lineHeight: "1.1",
              marginBottom: "15px",
              whiteSpace: "nowrap",
            }}
          >
            Arindam
          </h1>
          <span
            style={{
              fontFamily: "var(--font-serif)",
              fontStyle: "italic",
              fontSize: "1.2rem",
              color: "rgba(255, 255, 255, 0.5)",
              letterSpacing: "0.05em",
              whiteSpace: "nowrap",
            }}
          >
            Visual Storytelling Experience
          </span>
        </div>

        {/* SEQUENCE 2: Content 1 */}
        <div
          className="seq-text-2"
          style={{
            position: "absolute",
            opacity: 0,
            textAlign: "center",
            transformOrigin: "center center",
            width: "100%",
          }}
        >
          <h2
            className="font-serif"
            style={{
              fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)",
              fontWeight: 300,
              color: "#ffffff",
              fontStyle: "italic",
              lineHeight: "1.4",
              letterSpacing: "0.02em",
              whiteSpace: "nowrap",
            }}
          >
            "Every frame holds a memory."
          </h2>
        </div>

        {/* SEQUENCE 3 & 4: Content 2 (Zoom Target) */}
        <div
          className="seq-text-3"
          style={{
            position: "absolute",
            opacity: 0,
            textAlign: "center",
            transformOrigin: "center center",
            width: "100%",
          }}
        >
          <h2
            className="font-serif"
            style={{
              fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)",
              fontWeight: 300,
              color: "#ffffff",
              fontStyle: "italic",
              lineHeight: "1.4",
              letterSpacing: "0.02em",
              whiteSpace: "nowrap",
            }}
          >
            "Every memory deserves a story."
          </h2>
        </div>
      </div>

      {/* CAMERA APERTURE LENS BLADES TRANSITION LAYER (Phase 4 reveal effect) */}
      {showAperture && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            zIndex: 90,
            pointerEvents: "none",
          }}
        >
          {/* Blade 1 (Top Left) */}
          <div
            className="aperture-blade-1"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: "#0a0a0a",
              clipPath: "polygon(0 0, 100% 0, 50% 50%, 0 100%)",
              borderRight: "1px solid rgba(212,175,55,0.15)",
              transformOrigin: "50% 50%",
            }}
          />
          {/* Blade 2 (Top Right) */}
          <div
            className="aperture-blade-2"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: "#0a0a0a",
              clipPath: "polygon(100% 0, 100% 100%, 50% 50%, 0 0)",
              borderBottom: "1px solid rgba(212,175,55,0.15)",
              transformOrigin: "50% 50%",
            }}
          />
          {/* Blade 3 (Bottom Right) */}
          <div
            className="aperture-blade-3"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: "#0a0a0a",
              clipPath: "polygon(100% 100%, 0 100%, 50% 50%, 100% 0)",
              borderLeft: "1px solid rgba(212,175,55,0.15)",
              transformOrigin: "50% 50%",
            }}
          />
          {/* Blade 4 (Bottom Left) */}
          <div
            className="aperture-blade-4"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: "#0a0a0a",
              clipPath: "polygon(0 100%, 0 0, 50% 50%, 100% 100%)",
              borderTop: "1px solid rgba(212,175,55,0.15)",
              transformOrigin: "50% 50%",
            }}
          />
        </div>
      )}

      <style>{`
        @keyframes filmGrainFlicker {
          0% { transform: translate(0, 0); }
          25% { transform: translate(-2px, -3px); }
          50% { transform: translate(3px, 1px); }
          75% { transform: translate(-1px, 2px); }
          100% { transform: translate(2px, -1px); }
        }
        @media (max-width: 768px) {
          .seq-text-1 h1 {
            font-size: 1.3rem !important;
            letter-spacing: 0.03em !important;
          }
          .seq-text-1 span:first-child {
            font-size: 0.62rem !important;
            letter-spacing: 0.25em !important;
          }
          .seq-text-1 span:last-child {
            font-size: 0.88rem !important;
          }
          .seq-text-2 h2, .seq-text-3 h2 {
            font-size: 1.1rem !important;
            letter-spacing: 0.01em !important;
          }
        }
      `}</style>
    </div>
  );
}
