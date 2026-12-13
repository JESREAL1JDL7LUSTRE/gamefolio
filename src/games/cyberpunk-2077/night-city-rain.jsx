'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

const STRIDE = 6; // x, y, z, vy, len, tintIndex
const RAIN_TINTS = [
  'rgba(220, 240, 255, ', // cool rain-white
  'rgba(94, 242, 255, ',  // electric cyan reflection
  'rgba(255, 79, 134, ',  // neon crimson-magenta reflection
];

function seedDrop(data, base, width, height, layer, scatterY) {
  const isFront = layer === 'front';
  const z = isFront ? 0.72 + Math.random() * 0.28 : 0.22 + Math.random() * 0.5;
  const isBokeh = isFront && Math.random() < 0.24;

  data[base] = Math.random() * (width + 180) - 90;
  data[base + 1] = scatterY ? Math.random() * height : -40 - Math.random() * 140;
  data[base + 2] = isBokeh ? -z : z;
  data[base + 3] = isBokeh ? 42 + z * 34 : 460 + z * 380;
  data[base + 4] = isBokeh ? 3.2 + Math.random() * 3.8 : 16 + z * 28;
  const r = Math.random();
  data[base + 5] = r < 0.62 ? 0 : (r < 0.84 ? 1 : 2);
}

/** 2.5D Night City neon rain and near-lens bokeh droplets. */
export function NightCityRain({ layer = 'back', pointerX }) {
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.clientWidth || window.innerWidth;
    let height = canvas.clientHeight || window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const compact = width < 700;
    const count = layer === 'front' ? (compact ? 24 : 52) : (compact ? 65 : 130);
    const data = new Float32Array(count * STRIDE);

    function syncSize() {
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    syncSize();
    for (let i = 0; i < count; i++) {
      seedDrop(data, i * STRIDE, width, height, layer, true);
    }

    let rafId = 0;
    let lastTime = performance.now();
    let inView = true;

    function tick(now) {
      rafId = 0;
      if (!inView || document.hidden) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      const pointerWind = pointerX ? pointerX.get() * 34 : 0;

      for (let i = 0; i < count; i++) {
        const base = i * STRIDE;
        let x = data[base];
        let y = data[base + 1];
        const zRaw = data[base + 2];
        const isBokeh = zRaw < 0;
        const z = Math.abs(zRaw);
        const vy = data[base + 3];
        const lenOrRad = data[base + 4];
        const tint = RAIN_TINTS[data[base + 5] | 0];

        const vx = isBokeh ? (-14 + pointerWind * 0.45) * z : (-82 + pointerWind) * z;
        x += vx * dt;
        y += vy * dt;

        if (y > height + 60) {
          seedDrop(data, base, width, height, layer, false);
          continue;
        }
        if (x < -80) x = width + 60;
        else if (x > width + 80) x = -60;

        data[base] = x;
        data[base + 1] = y;

        if (isBokeh) {
          const alpha = 0.08 + (1 - z) * 0.14;
          const grad = ctx.createRadialGradient(x, y, 0, x, y, lenOrRad);
          grad.addColorStop(0, `${tint}${alpha})`);
          grad.addColorStop(0.65, `${tint}${alpha * 0.35})`);
          grad.addColorStop(1, `${tint}0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(x, y, lenOrRad, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const alpha = layer === 'front' ? 0.14 + z * 0.18 : 0.11 + z * 0.2;
          const dx = (vx / vy) * lenOrRad;
          ctx.strokeStyle = `${tint}${alpha})`;
          ctx.lineWidth = layer === 'front' ? 1.25 : 0.9;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + dx, y + lenOrRad);
          ctx.stroke();
        }
      }

      rafId = window.requestAnimationFrame(tick);
    }

    function syncRun() {
      if (inView && !document.hidden) {
        if (!rafId) {
          lastTime = performance.now();
          rafId = window.requestAnimationFrame(tick);
        }
      } else if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    const resizeObserver = new ResizeObserver(syncSize);
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        syncRun();
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(canvas);

    document.addEventListener('visibilitychange', syncRun);
    syncRun();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', syncRun);
    };
  }, [layer, pointerX, reduceMotion]);

  return <canvas ref={canvasRef} className={`rain-canvas rain-canvas-${layer}`} aria-hidden="true" />;
}
