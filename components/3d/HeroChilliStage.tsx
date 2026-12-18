'use client';

import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float } from '@react-three/drei';
import * as THREE from 'three';
import { useWebGLVisibility } from './useWebGLVisibility';

interface HeroChilliStageProps {
  mouseOffset: { x: number; y: number };
  scrollProgress: number;
}

function ChilliPodMesh({
  mouseOffset,
  scrollProgress,
}: {
  mouseOffset: { x: number; y: number };
  scrollProgress: number;
}) {
  const groupRef = useRef<THREE.Group>(null);

  const { podGeometry, stemGeometry, emberPositions } = useMemo(() => {
    // Organic curved chilli pod curve
    const podPoints: THREE.Vector3[] = [];
    const segments = 32;
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const y = 1.4 - t * 3.0;
      const x = Math.sin(t * Math.PI * 0.85) * 0.45 - 0.15;
      const z = Math.cos(t * Math.PI * 0.45) * 0.12;
      podPoints.push(new THREE.Vector3(x, y, z));
    }
    const podCurve = new THREE.CatmullRomCurve3(podPoints);
    const tubeGeo = new THREE.TubeGeometry(podCurve, 64, 0.32, 24, false);

    // Taper radius along the curve so it tapers to a sharp tip at bottom and plump shoulder at top
    const posAttr = tubeGeo.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < posAttr.count; i++) {
      v.fromBufferAttribute(posAttr, i);
      const t = Math.min(1, Math.max(0, (1.4 - v.y) / 3.0));
      const center = podCurve.getPointAt(t);
      const offset = v.clone().sub(center);
      // Taper curve: rounded cap at top (t=0), plump belly (t=0.22), sharp tip (t=1)
      let profile = 1.0;
      if (t < 0.15) {
        profile = Math.sin((t / 0.15) * (Math.PI / 2)) * 0.92 + 0.08;
      } else {
        profile = Math.pow(1 - (t - 0.15) / 0.85, 0.72);
      }
      const nextPos = center.add(offset.multiplyScalar(Math.max(0.02, profile)));
      posAttr.setXYZ(i, nextPos.x, nextPos.y, nextPos.z);
    }
    tubeGeo.computeVertexNormals();

    // Curved green stalk/calyx at top
    const stemCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.08, 1.32, 0.1),
      new THREE.Vector3(-0.04, 1.65, 0.08),
      new THREE.Vector3(0.14, 1.98, 0.0),
      new THREE.Vector3(0.32, 2.15, -0.05),
    ]);
    const stemGeo = new THREE.TubeGeometry(stemCurve, 24, 0.075, 12, false);

    // Golden & crimson spice embers around pod
    const count = 90;
    const pts = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 6;
      const radius = 1.3 + ((i * 17) % 19) * 0.11;
      pts[i * 3] = Math.cos(angle) * radius;
      pts[i * 3 + 1] = (((i * 29) % 40) - 20) * 0.13;
      pts[i * 3 + 2] = Math.sin(angle) * radius;
    }

    return { podGeometry: tubeGeo, stemGeometry: stemGeo, emberPositions: pts };
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const targetRotY = t * 0.28 + mouseOffset.x * 0.65 + scrollProgress * 1.4;
    const targetRotX = 0.18 + mouseOffset.y * 0.45 - scrollProgress * 0.4;
    groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.08;
    groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.08;
    const s = 1 + scrollProgress * 0.18;
    groupRef.current.scale.setScalar(s);
  });

  return (
    <>
      <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.55}>
        <group ref={groupRef} position={[0.1, -0.1, 0]}>
          {/* Glossy Export Chilli Pod */}
          <mesh geometry={podGeometry} castShadow>
            <meshPhysicalMaterial
              color="#B71C1C"
              emissive="#4a0505"
              emissiveIntensity={0.35}
              roughness={0.22}
              metalness={0.08}
              clearcoat={0.85}
              clearcoatRoughness={0.18}
            />
          </mesh>

          {/* Calyx Cap */}
          <mesh position={[-0.08, 1.32, 0.1]} rotation={[0.15, 0, -0.12]}>
            <coneGeometry args={[0.26, 0.26, 16]} />
            <meshStandardMaterial color="#2e5e2e" roughness={0.65} />
          </mesh>

          {/* Green Stalk */}
          <mesh geometry={stemGeometry}>
            <meshStandardMaterial color="#3b7a3b" roughness={0.6} />
          </mesh>

          {/* Orbital Golden Ring */}
          <mesh rotation={[Math.PI / 2.4, 0.3, 0]}>
            <torusGeometry args={[1.65, 0.012, 12, 96]} />
            <meshBasicMaterial color="#FFC107" transparent opacity={0.32} />
          </mesh>
        </group>
      </Float>

      {/* Golden Spice Embers */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[emberPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.045} color="#FFC107" transparent opacity={0.75} sizeAttenuation />
      </points>
    </>
  );
}

export default function HeroChilliStage({ mouseOffset, scrollProgress }: HeroChilliStageProps) {
  const { containerRef, isVisible, webglReady } = useWebGLVisibility();

  return (
    <div ref={containerRef} className="relative w-full h-full min-h-[360px] lg:min-h-[480px]">
      {webglReady ? (
        <Canvas
          frameloop={isVisible ? 'always' : 'demand'}
          camera={{ position: [0, 0.15, 5.2], fov: 42 }}
          dpr={[1, 1.75]}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          className="w-full h-full"
        >
          <ambientLight intensity={0.65} />
          <directionalLight position={[4, 6, 5]} intensity={2.2} color="#fff7ed" />
          <pointLight position={[-3, -2, 3]} intensity={1.8} color="#E53935" />
          <pointLight position={[2, 2, -2]} intensity={1.2} color="#FFC107" />
          <ChilliPodMesh mouseOffset={mouseOffset} scrollProgress={scrollProgress} />
          <Environment preset="studio" />
        </Canvas>
      ) : (
        /* Graceful Non-WebGL / Low-Power Fallback */
        <div className="w-full h-full flex items-center justify-center p-6">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-2 border-brand-accent/40 shadow-2xl">
            <img
              src="/images/products/teja-s17-solo.jpg"
              alt="Teja S17 Export Grade Red Chilli"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}
    </div>
  );
}
