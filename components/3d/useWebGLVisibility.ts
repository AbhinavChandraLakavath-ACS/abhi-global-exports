'use client';

import { useEffect, useRef, useState } from 'react';

export function useWebGLVisibility() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      queueMicrotask(() => setWebglReady(Boolean(gl)));
    } catch {
      queueMicrotask(() => setWebglReady(false));
    }
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { rootMargin: '120px' }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return { containerRef, isVisible, webglReady };
}
