# Technical Design Document: Arindam Kundu Portfolio

This document outlines the architecture, design systems, and animations powering the elite luxury photography and cinematography portfolio website for **Arindam Kundu**.

---

## 1. Visual & Aesthetic Architecture

To achieve an ultra-premium, agency-level aesthetic, the website is built entirely on bespoke, modern design principles without using standard TailwindCSS grids or generic themes.

### 1.1 Color Systems & Variables
All design tokens are standardized using high-contrast, pure-luxury CSS variables defined inside `src/index.css`:
* **Core Backdrop**: `#000000` (Pure deep cinema black)
* **Gold Highlights**: 
  * `--gold-primary`: `#d4af37` (Metallic gold)
  * `--gold-light`: `#fff5cd` (Pale luxury gold)
  * `--gold-dark`: `#8a6f27` (Deep accent gold)
* **Glassmorphism Base**: `rgba(255, 255, 255, 0.03)` with a high-blur backdrop filter `backdrop-filter: blur(20px)` and sharp gold borders `rgba(212, 175, 55, 0.15)`.

### 1.2 Luxury Typography
We utilize a curated selection of Google Fonts to construct clear editorial weight hierarchy:
* **Display/Headings**: *Syne* & *Cinzel Decorative* (All-caps bold geometric modern sans and classical serif accents)
* **Narrative/Quotes**: *Playfair Display* (Bespoke italics, low letter spacing)
* **UI/Details**: *Inter* & *Outfit* (High-legibility geometric sans-serif)

---

## 2. Cinematic Preloader Pipeline (`src/components/CinematicLoader.jsx`)

The opening sequence operates as a unified, high-performance timeline sequence managed via **GSAP (GreenSock Animation Platform)**. Rather than unmounting component steps dynamically, all visual targets exist concurrently in the DOM with set transform origins to ensure zero-flicker Dolly Zoom scaling.

```mermaid
graph TD
    A[Sequence 1: Welcome to Arindam] -->|Fade Out| B[Sequence 2: Every frame holds a memory.]
    B -->|Fade Out & Play Shutter Synth| C[Sequence 3: Every memory deserves a story.]
    C -->|Dolly Zoom Scale 16x & Open Aperture| D[Main Website Reveal]
```

### 2.1 Interactive Audio Synthesis
The preloader uses the native browser **Web Audio API** to generate cinema-grade sound effects programmatically:
1. **Projector Whir**: A low-frequency `sawtooth` oscillator (`65Hz`) modulated by a secondary `8.5Hz` LFO to simulate authentic film flutter.
2. **Shutter Snap**: A rapid pitch decay `triangle` wave shifting from `1000Hz` to `80Hz` within 100 milliseconds to simulate a physical reflex camera shutter mechanism.

### 2.2 Gold Dust Particles Overlay
A high-performance HTML5 `<canvas>` handles 45 floating gold dust particles. The floating coordinates are simulated through simple vertical vectors (`speedY`) combined with slow trigonometric opacity oscillations to mimic cinematic dust drifting through light beams.

---

## 3. Quad-Layer Parallax Scrolling System

To create visual depth, scrolling offsets are translated into vertical offsets across four independent layers:

1. **Layer 1 (Deep Background)**: Static linear background colors and gold peaks.
2. **Layer 2 (Background)**: Mid-depth elements (film cells, abstract lenses) reacting at `0.15` multiplier.
3. **Layer 3 (Main Content)**: Core portfolio grid, layout text, navigation, and active forms scrolling at 1:1 speed.
4. **Layer 4 (Foreground Overlay)**: Floating photo borders, lens flares, and soft elements moving at `1.35` multiplier, passing in front of headers to establish true 3D spatial separation.

---

## 4. Unique Portfolio Toss Experience (`src/components/PhotoToss.jsx`)

* **Drift Physics**: When elements scroll into view, coordinates are calculated dynamically. The custom mathematical vectors push, spin, and align photographs inside a virtual scattered memory deck.
* **Paper Drop Sound**: Uses the synthesized audio oscillator to create tiny, tactile physical landing taps when the photos drop into place.
* **Interactive Hover Coordinates**: 3D perspective translation shifts in real time relative to the cursor's Cartesian distance from the element's center point.
