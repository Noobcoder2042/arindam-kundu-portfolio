import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Curated stunning high-contrast wedding imagery for the 3D memory corridor
const CORRIDOR_PHOTOS = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600',
    pos: [-1.8, 0.8, 2.5], // Close left
    rot: [0.1, 0.2, -0.15],
    scale: 0.85,
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&q=80&w=600',
    pos: [1.8, -0.6, 0.5], // Close right
    rot: [-0.15, -0.1, 0.12],
    scale: 0.85,
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=600',
    pos: [-2.0, -1.0, -1.8], // Mid left
    rot: [0.08, 0.15, -0.05],
    scale: 0.95,
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=600',
    pos: [1.6, 1.0, -4.0], // Deep right
    rot: [-0.05, -0.08, 0.08],
    scale: 1.05,
  },
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=600',
    pos: [0, 0, -6.5], // Deep center anchor
    rot: [0.05, -0.05, -0.02],
    scale: 1.25,
  },
];

// Immersive Photo Frame floating along the Z Corridor
function CorridorPhoto({ config, seed }) {
  const meshRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime() + seed * 12;
    if (meshRef.current) {
      meshRef.current.position.y = config.pos[1] + Math.sin(time * 0.4) * 0.08;
      meshRef.current.position.x = config.pos[0] + Math.cos(time * 0.3) * 0.04;
      meshRef.current.rotation.x = config.rot[0] + Math.sin(time * 0.2) * 0.03;
      meshRef.current.rotation.y = config.rot[1] + Math.cos(time * 0.2) * 0.03;
    }
  });

  return (
    <group ref={meshRef} position={config.pos} scale={config.scale}>
      {/* Premium Fine-Art White Ivory paper border */}
      <mesh>
        <boxGeometry args={[1.2, 1.5, 0.02]} />
        <meshStandardMaterial color="#ffffff" roughness={0.65} metalness={0.05} />
      </mesh>

      {/* High contrast B&W wedding image viewport */}
      <mesh position={[0, 0.08, 0.015]}>
        <planeGeometry args={[1.05, 1.2]} />
        <meshStandardMaterial
          color="#0d0d0d"
          roughness={0.4}
          metalness={0.15}
        />
      </mesh>

      {/* Dynamic drop shadow backup glow */}
      <pointLight color="#d4af37" intensity={0.25} distance={2} position={[0, 0, -0.1]} />
    </group>
  );
}

// Drifting Film Strip weaving through depth
function CorridorFilmStrip({ position, rotation, seed }) {
  const meshRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime() + seed * 8;
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(time * 0.35) * 0.15;
      meshRef.current.rotation.z = rotation[2] + Math.cos(time * 0.2) * 0.05;
    }
  });

  return (
    <group ref={meshRef} position={position} rotation={rotation} scale={0.75}>
      <mesh>
        <boxGeometry args={[2.5, 0.35, 0.01]} />
        <meshStandardMaterial color="#111111" transparent={true} opacity={0.3} roughness={0.6} />
      </mesh>
    </group>
  );
}

// Highly elegant golden dust cloud dispersing across the Z axis
function CorridorDustCloud() {
  const count = 150;
  const meshRef = useRef();
  const particlePositions = useRef(new Float32Array(count * 3));

  useEffect(() => {
    for (let i = 0; i < count; i++) {
      particlePositions.current[i * 3] = (Math.random() - 0.5) * 10;
      particlePositions.current[i * 3 + 1] = (Math.random() - 0.5) * 10;
      particlePositions.current[i * 3 + 2] = (Math.random() * -12) + 4; // Spread deep inside corridor
    }
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.z = time * 0.015;
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particlePositions.current, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#d4af37"
        size={0.06}
        sizeAttenuation={true}
        transparent={true}
        opacity={0.5}
      />
    </points>
  );
}

// Camera Lens placed at the end of the corridor
function CorridorLens({ position }) {
  const groupRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.1;
      groupRef.current.position.y = position[1] + Math.sin(time * 0.4) * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={position} scale={0.8}>
      <mesh>
        <cylinderGeometry args={[0.55, 0.6, 0.8, 32]} />
        <meshStandardMaterial color="#0b0b0b" roughness={0.2} metalness={0.9} />
        <mesh position={[0, 0.3, 0]}>
          <torusGeometry args={[0.56, 0.012, 8, 48]} />
          <meshStandardMaterial color="#d4af37" roughness={0.1} metalness={0.9} />
        </mesh>
      </mesh>
      <mesh position={[0, 0, 0.41]} rotation={[Math.PI / 2, 0, 0]}>
        <sphereGeometry args={[0.52, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshPhysicalMaterial
          color="#d4af37"
          roughness={0.08}
          transmission={0.8}
          transparent={true}
          opacity={0.35}
        />
      </mesh>
      <pointLight color="#d4af37" intensity={1.5} distance={3} position={[0, 0, 0.15]} />
    </group>
  );
}

// Dennis Snellenberg Fly-Through Camera Controller
function CorridorCameraRig({ scrollProgress, mouse }) {
  useFrame((state) => {
    // Fly straight forward along the Z corridor as the user scrolls
    const targetZ = gsap.utils.interpolate(6.0, -9.0, scrollProgress.current);
    const targetY = gsap.utils.interpolate(0.0, -0.3, scrollProgress.current);
    const targetX = gsap.utils.interpolate(0.0, 0.4, scrollProgress.current);

    // Smooth spline interpolation (lerp)
    state.camera.position.z += (targetZ - state.camera.position.z) * 0.08;
    state.camera.position.y += (targetY - state.camera.position.y) * 0.08;
    state.camera.position.x += (targetX - state.camera.position.x) * 0.08;

    // Soft interactive mouse pan
    state.camera.position.x += (mouse.current.x * 0.35 - state.camera.position.x) * 0.02;
    state.camera.position.y += (-mouse.current.y * 0.35 - state.camera.position.y) * 0.02;

    state.camera.lookAt(0, 0, targetZ - 6.0);
  });
  return null;
}

export default function Persistent3DScene() {
  const [hasWebGL, setHasWebGL] = useState(true);
  const scrollProgressRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setHasWebGL(false);
    } catch (e) {
      setHasWebGL(false);
    }

    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgressRef.current = window.scrollY / maxScroll;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    const handleMouseMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  if (!hasWebGL) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 2, // Background layers
        pointerEvents: 'none',
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ width: '100%', height: '100%' }}
      >
        <ambientLight intensity={0.5} />
        
        {/* Soft volumetric light angles */}
        <directionalLight position={[8, 12, 6]} intensity={2.2} color="#f3e5ab" />
        <directionalLight position={[-8, -12, -6]} intensity={0.8} color="#301060" />

        {/* Staggered Memory corridor photos */}
        {CORRIDOR_PHOTOS.map((config, i) => (
          <CorridorPhoto key={config.id} config={config} seed={i} />
        ))}

        {/* Film strips floating deep in space */}
        <CorridorFilmStrip position={[-2.8, 1.6, 1.0]} rotation={[0, 0, -0.1]} seed={1} />
        <CorridorFilmStrip position={[2.8, -1.8, -1.5]} rotation={[0, 0, 0.1]} seed={2} />
        <CorridorFilmStrip position={[-2.4, -2.0, -4.5]} rotation={[0, 0, -0.05]} seed={3} />

        {/* High-end physical camera lens at the end of the journey */}
        <CorridorLens position={[0, -0.2, -8.0]} />

        {/* Cloud of floating memory particles */}
        <CorridorDustCloud />

        {/* Interactive Camera Rig driving the push-forward scroll experience */}
        <CorridorCameraRig scrollProgress={scrollProgressRef} mouse={mouseRef} />
      </Canvas>
    </div>
  );
}
