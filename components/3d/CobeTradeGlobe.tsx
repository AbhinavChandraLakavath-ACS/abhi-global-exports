'use client';

import React, { useEffect, useRef } from 'react';
import createGlobe from 'cobe';
import { useWebGLVisibility } from './useWebGLVisibility';

export interface GlobePort {
  id: string;
  name: string;
  lat: number;
  lng: number;
}

interface CobeTradeGlobeProps {
  origin: [number, number];
  destinations: GlobePort[];
  selectedId: string;
}

function locationToAngles(lat: number, lng: number): [number, number] {
  return [Math.PI - ((lng * Math.PI) / 180 - Math.PI / 2), (lat * Math.PI) / 180];
}

export default function CobeTradeGlobe({ origin, destinations, selectedId }: CobeTradeGlobeProps) {
  const { containerRef, isVisible, webglReady } = useWebGLVisibility();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [initPhi, initTheta] = locationToAngles(origin[0], origin[1]);
  const focusRef = useRef<[number, number]>([initPhi, initTheta]);
  const currentPhiRef = useRef<number>(initPhi);
  const currentThetaRef = useRef<number>(initTheta);

  useEffect(() => {
    const target = destinations.find((d) => d.id === selectedId);
    if (target) {
      // Aim roughly midway between Telangana Origin & Selected Destination
      const midLat = (origin[0] + target.lat) * 0.45;
      const midLng = (origin[1] + target.lng) * 0.5;
      focusRef.current = locationToAngles(midLat, midLng);
    }
  }, [selectedId, destinations, origin]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !webglReady) return;

    let width = canvas.offsetWidth || 480;
    const onResize = () => {
      if (canvasRef.current) {
        width = canvasRef.current.offsetWidth || 480;
      }
    };
    window.addEventListener('resize', onResize);

    const globe = createGlobe(canvas, {
      devicePixelRatio: Math.min(2, window.devicePixelRatio || 1),
      width: width * 2,
      height: width * 2,
      phi: currentPhiRef.current,
      theta: currentThetaRef.current,
      dark: 1,
      diffuse: 1.4,
      mapSamples: 14000,
      mapBrightness: 5.5,
      baseColor: [0.09, 0.11, 0.17],
      markerColor: [0.9, 0.22, 0.21],
      glowColor: [0.72, 0.11, 0.11],
      arcColor: [1.0, 0.76, 0.03],
      arcWidth: 0.45,
      arcHeight: 0.28,
      markers: [
        { location: origin, size: 0.09, color: [1.0, 0.76, 0.03] },
        ...destinations.map((d) => ({
          location: [d.lat, d.lng] as [number, number],
          size: d.id === selectedId ? 0.08 : 0.045,
          color: (d.id === selectedId ? [1.0, 0.76, 0.03] : [0.9, 0.22, 0.21]) as [number, number, number],
        })),
      ],
      arcs: destinations.map((d) => ({
        from: origin,
        to: [d.lat, d.lng] as [number, number],
        color: (d.id === selectedId ? [1.0, 0.76, 0.03] : [0.9, 0.22, 0.21]) as [number, number, number],
        progress: d.id === selectedId ? 1 : 0.85,
      })),
    });

    let rafId = 0;
    const animate = () => {
      if (isVisible) {
        const [targetPhi, targetTheta] = focusRef.current;
        const distPhi = targetPhi - currentPhiRef.current;
        const distTheta = targetTheta - currentThetaRef.current;
        currentPhiRef.current += distPhi * 0.05 + 0.0018;
        currentThetaRef.current += distTheta * 0.05;

        globe.update({
          width: width * 2,
          height: width * 2,
          phi: currentPhiRef.current,
          theta: currentThetaRef.current,
        });
      }
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      globe.destroy();
    };
  }, [origin, destinations, selectedId, isVisible, webglReady]);

  if (!webglReady) return null;

  return (
    <div ref={containerRef} className="w-full flex items-center justify-center">
      <canvas
        ref={canvasRef}
        className="w-full max-w-[480px] aspect-square cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D Global Chilli Trade Route Globe"
      />
    </div>
  );
}
