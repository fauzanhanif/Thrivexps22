import React, { useEffect, useRef } from 'react';

interface CanvasSurfaceProps {
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Lightweight procedural Canvas surface inspired by Canvas UI's tactile topographic
 * and paper field engines. Caches the dot grid offscreen on resize, throttles idle
 * drift, pauses off-screen or when tab is hidden, and honors prefers-reduced-motion.
 */
export const CanvasSurface: React.FC<CanvasSurfaceProps> = ({
  variant = 'light',
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = reducedMotionQuery.matches;
    let inView = true;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const gridLayer = document.createElement('canvas');
    const gridCtx = gridLayer.getContext('2d');

    const pointer = { x: 0.72, y: 0.35, targetX: 0.72, targetY: 0.35, active: false };
    let phase = 0;
    let lastTime = performance.now();
    let lastDraw = 0;

    const buildGridLayer = () => {
      if (!gridCtx || !width || !height) return;
      gridLayer.width = Math.floor(width * dpr);
      gridLayer.height = Math.floor(height * dpr);
      gridCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gridCtx.clearRect(0, 0, width, height);

      const step = 32;
      gridCtx.fillStyle =
        variant === 'light' ? 'rgba(17, 19, 21, 0.08)' : 'rgba(255, 255, 255, 0.09)';
      for (let gx = step; gx < width; gx += step) {
        for (let gy = step; gy < height; gy += step) {
          gridCtx.fillRect(gx - 0.75, gy - 0.75, 1.5, 1.5);
        }
      }
    };

    const drawFrame = (t: number) => {
      if (!width || !height) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const px = pointer.x * width;
      const py = pointer.y * height;

      // Ambient pointer spotlight
      const gradRadius = Math.max(width, height) * 0.55;
      const radial = ctx.createRadialGradient(px, py, 0, px, py, gradRadius);
      if (variant === 'light') {
        radial.addColorStop(0, 'rgba(245, 183, 0, 0.13)');
        radial.addColorStop(0.45, 'rgba(245, 183, 0, 0.04)');
        radial.addColorStop(1, 'rgba(250, 249, 246, 0)');
      } else {
        radial.addColorStop(0, 'rgba(245, 183, 0, 0.14)');
        radial.addColorStop(0.5, 'rgba(245, 183, 0, 0.03)');
        radial.addColorStop(1, 'rgba(17, 19, 21, 0)');
      }
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, width, height);

      // Blit cached architectural grid dots
      ctx.drawImage(gridLayer, 0, 0, width, height);

      // Fine topographic contour curves
      const contourCount = 5;
      for (let i = 0; i < contourCount; i++) {
        ctx.beginPath();
        const baseY = height * (0.22 + i * 0.15);
        const amp = 16 + i * 4;
        for (let x = 0; x <= width; x += 32) {
          const dist = Math.hypot(x - px, baseY - py);
          const pull = Math.max(0, 1 - dist / 340) * 14;
          const y =
            baseY +
            Math.sin(x * 0.0045 + t * 0.35 + i * 0.8) * amp +
            Math.cos(x * 0.009 - t * 0.2 + i) * 6 -
            pull;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          variant === 'light'
            ? `rgba(148, 86, 0, ${0.05 + (i % 2) * 0.02})`
            : `rgba(245, 183, 0, ${0.055 + (i % 2) * 0.025})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      buildGridLayer();
      drawFrame(phase);
    };

    const tick = (now: number) => {
      if (!inView || document.hidden || reducedMotion) {
        rafId = 0;
        return;
      }
      // Cap smooth render cadence around 30fps for zero main-thread contention
      if (now - lastDraw >= 32) {
        const dt = Math.min((now - lastTime) / 1000, 0.1);
        lastTime = now;
        lastDraw = now;
        phase += dt;

        if (!pointer.active) {
          pointer.targetX = 0.72 + Math.sin(phase * 0.32) * 0.08;
          pointer.targetY = 0.36 + Math.cos(phase * 0.41) * 0.07;
        }
        pointer.x += (pointer.targetX - pointer.x) * 0.1;
        pointer.y += (pointer.targetY - pointer.y) * 0.1;

        drawFrame(phase);
      }
      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (reducedMotion || rafId || !inView || document.hidden) return;
      lastTime = performance.now();
      lastDraw = 0;
      rafId = requestAnimationFrame(tick);
    };

    const stop = () => {
      if (!rafId) return;
      cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointer.active = true;
      pointer.targetX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      pointer.targetY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      if (reducedMotion) {
        pointer.x = pointer.targetX;
        pointer.y = pointer.targetY;
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const observer = new IntersectionObserver((entries) => {
      inView = entries[entries.length - 1]?.isIntersecting ?? true;
      if (inView) start();
      else stop();
    });

    const resizeObserver = new ResizeObserver(resize);

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    const onMotionChange = () => {
      reducedMotion = reducedMotionQuery.matches;
      if (reducedMotion) {
        stop();
        drawFrame(0);
      } else {
        start();
      }
    };

    resize();
    observer.observe(parent);
    resizeObserver.observe(parent);
    parent.addEventListener('pointermove', onPointerMove, { passive: true });
    parent.addEventListener('pointerleave', onPointerLeave, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    reducedMotionQuery.addEventListener('change', onMotionChange);
    start();

    return () => {
      stop();
      observer.disconnect();
      resizeObserver.disconnect();
      parent.removeEventListener('pointermove', onPointerMove);
      parent.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      reducedMotionQuery.removeEventListener('change', onMotionChange);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
};
