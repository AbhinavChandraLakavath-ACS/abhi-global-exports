'use client';

import React, { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useWebGLVisibility } from './useWebGLVisibility';

interface ContainerLoad3DProps {
  tonnage: number; // 5 to 28 MT
  is40ft: boolean;
}

function ContainerScene({ tonnage, is40ft }: ContainerLoad3DProps) {
  const maxCapacity = is40ft ? 28 : 14;
  const fillRatio = Math.min(1, Math.max(0.15, tonnage / maxCapacity));

  // Stack 3D spice sacks inside container frame (up to 4x4x3 = 48 visual sacks)
  const sacks = useMemo(() => {
    const cols = is40ft ? 6 : 4;
    const rows = 3;
    const layers = 3;
    const totalSlots = cols * rows * layers;
    const activeCount = Math.max(3, Math.round(fillRatio * totalSlots));

    const coords: { pos: [number, number, number]; color: string }[] = [];
    const lengthSpan = is40ft ? 4.4 : 2.9;
    const startX = -lengthSpan / 2 + 0.42;
    const stepX = (lengthSpan - 0.8) / Math.max(1, cols - 1);

    let idx = 0;
    for (let y = 0; y < layers; y++) {
      for (let x = 0; x < cols; x++) {
        for (let z = 0; z < rows; z++) {
          if (idx >= activeCount) break;
          coords.push({
            pos: [startX + x * stepX, -0.52 + y * 0.42, -0.62 + z * 0.62],
            color: (x + y + z) % 2 === 0 ? '#c89d66' : '#b88b52', // Jute & PP sack tones
          });
          idx++;
        }
      }
    }
    return { coords, lengthSpan };
  }, [fillRatio, is40ft]);

  const len = sacks.lengthSpan;

  return (
    <group rotation={[0.15, -0.52, 0]} position={[0, -0.1, 0]}>
      {/* Container Steel Floor */}
      <mesh position={[0, -0.78, 0]}>
        <boxGeometry args={[len + 0.3, 0.1, 2.1]} />
        <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Back Crimson Corrugated Wall */}
      <mesh position={[0, 0.12, -1.0]}>
        <boxGeometry args={[len + 0.3, 1.75, 0.08]} />
        <meshStandardMaterial color="#B71C1C" metalness={0.4} roughness={0.45} />
      </mesh>

      {/* Left End Crimson Wall */}
      <mesh position={[-len / 2 - 0.1, 0.12, 0]}>
        <boxGeometry args={[0.08, 1.75, 2.08]} />
        <meshStandardMaterial color="#991b1b" metalness={0.4} roughness={0.45} />
      </mesh>

      {/* Cutaway Wireframe Roof & Front Frame */}
      <mesh position={[0, 0.12, 0]}>
        <boxGeometry args={[len + 0.3, 1.75, 2.08]} />
        <meshBasicMaterial color="#FFC107" wireframe transparent opacity={0.22} />
      </mesh>

      {/* Stacked Jute / PP Spice Sacks */}
      {sacks.coords.map((bag, i) => (
        <mesh key={i} position={bag.pos} castShadow>
          <boxGeometry args={[0.58, 0.34, 0.52]} />
          <meshStandardMaterial color={bag.color} roughness={0.85} />
        </mesh>
      ))}
    </group>
  );
}

export default function ContainerLoad3D({ tonnage, is40ft }: ContainerLoad3DProps) {
  const { containerRef, isVisible, webglReady } = useWebGLVisibility();

  return (
    <div
      ref={containerRef}
      className="relative w-full h-52 rounded-2xl overflow-hidden bg-[#06070B] border border-white/15"
    >
      {webglReady ? (
        <Canvas
          frameloop={isVisible ? 'always' : 'demand'}
          camera={{ position: [0, 1.8, 5.8], fov: 40 }}
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: true }}
        >
          <ambientLight intensity={0.8} />
          <directionalLight position={[5, 8, 5]} intensity={1.8} color="#fff7ed" />
          <pointLight position={[-4, 2, 4]} intensity={1.1} color="#FFC107" />
          <ContainerScene tonnage={tonnage} is40ft={is40ft} />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.9}
            minPolarAngle={Math.PI / 3.4}
            maxPolarAngle={Math.PI / 2.2}
          />
        </Canvas>
      ) : (
        <div className="w-full h-full flex items-center justify-center text-xs text-gray-400 font-bold">
          {is40ft ? '40ft FCL' : '20ft FCL'} • {tonnage} MT Loaded
        </div>
      )}

      <div className="absolute top-2.5 left-3 liquid-glass-dark px-2.5 py-1 rounded-full text-[10px] font-black text-brand-accent uppercase tracking-wider pointer-events-none">
        Interactive 3D {is40ft ? '40ft' : '20ft'} Container
      </div>
      <div className="absolute bottom-2.5 right-3 liquid-glass-dark px-2.5 py-1 rounded-full text-[10px] font-bold text-gray-300 pointer-events-none">
        Drag to Rotate 360°
      </div>
    </div>
  );
}
