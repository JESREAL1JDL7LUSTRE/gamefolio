'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

const STRIDE = 8; // x, y, z, size, vy, phase, swaySpeed, spriteIndex

function createFrontierSprites() {
  const size = 32;
  const mid = size / 2;

  function makeSprite(drawFn) {
    const offscreen = document.createElement('canvas');
    offscreen.width = size;
    offscreen.height = size;
    const octx = offscreen.getContext('2d');
    drawFn(octx);
    return offscreen;
  }

  // 0: Crisp Bunker Hill winter snow crystal
  const snow = makeSprite((octx) => {
    const grad = octx.createRadialGradient(mid, mid, 0, mid, mid, 12);
    grad.addColorStop(0, 'rgba(246, 250, 255, 0.96)');
    grad.addColorStop(0.4, 'rgba(198, 224, 246, 0.56)');
    grad.addColorStop(1, 'rgba(198, 224, 246, 0)');
    octx.fillStyle = grad;
    octx.beginPath();
    octx.arc(mid, mid, 12, 0, Math.PI * 2);
    octx.fill();
  });

  // 1: Distant frost mote
  const frost = makeSprite((octx) => {
    const grad = octx.createRadialGradient(mid, mid, 0, mid, mid, 11);
    grad.addColorStop(0, 'rgba(232, 244, 255, 0.85)');
    grad.addColorStop(0.4, 'rgba(140, 184, 222, 0.42)');
    grad.addColorStop(1, 'rgba(140, 184, 222, 0)');
    octx.fillStyle = grad;
    octx.beginPath();
    octx.arc(mid, mid, 11, 0, Math.PI * 2);
    octx.fill();
  });

  // 2: Musket-powder ember
  const spark = makeSprite((octx) => {
    const grad = octx.createRadialGradient(mid, mid, 0, mid, mid, 11);
    grad.addColorStop(0, 'rgba(255, 228, 184, 0.92)');
    grad.addColorStop(0.36, 'rgba(217, 65, 54, 0.68)');
    grad.addColorStop(1, 'rgba(217, 65, 54, 0)');
    octx.fillStyle = grad;
    octx.beginPath();
    octx.arc(mid, mid, 11, 0, Math.PI * 2);
    octx.fill();
  });

  return [snow, frost, spark];
}

function seedParticle(data, base, width, height, layer, scatterY) {
  const isFront = layer === 'front';
  const z = isFront ? 0.72 + Math.random() * 0.28 : 0.18 + Math.random() * 0.54;
  const size = isFront ? 3.2 + (z - 0.72) * 13 : 1.5 + z * 2.8;

  data[base] = Math.random() * (width + 60) - 30;
  data[base + 1] = scatterY ? Math.random() * height : -20 - Math.random() * 60;
  data[base + 2] = z;
  data[base + 3] = size;
  data[base + 4] = isFront ? 22 + z * 24 : 11 + z * 16;
  data[base + 5] = Math.random() * Math.PI * 2;
  data[base + 6] = 0.65 + Math.random() * 1.05;
  const r = Math.random();
  data[base + 7] = r < 0.54 ? 0 : (r < 0.86 ? 1 : 2);
}

/** Wind-driven Revolutionary War snow flurries and musket-powder sparks. */
export function FrontierSnow({ layer = 'back', pointerX }) {
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const sprites = createFrontierSprites();
    let width = 0;
    let height = 0;
    let data;

    function syncSize([{ contentRect }]) {
      width = Math.round(contentRect.width);
      height = Math.round(contentRect.height);
      if (width && height) {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const pixelWidth = Math.round(width * dpr);
        const pixelHeight = Math.round(height * dpr);
        if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
        if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        if (!data) {
          const compact = width < 700;
          const count = layer === 'front' ? (compact ? 20 : 38) : (compact ? 40 : 80);
          data = new Float32Array(count * STRIDE);
          for (let base = 0; base < data.length; base += STRIDE) {
            seedParticle(data, base, width, height, layer, true);
          }
        }
      }
      syncRun();
    }

    let rafId = 0;
    let lastTime = performance.now();
    let inView = true;

    function tick(now) {
      rafId = 0;
      if (!inView || document.hidden) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      const t = now * 0.001;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'source-over';
      const pointerWind = pointerX ? pointerX.get() * 18 : 0;

      for (let b = 0; b < data.length; b += STRIDE) {
        const z = data[b + 2];
        const size = data[b + 3];
        const vy = data[b + 4];
        const phase = data[b + 5];
        const swaySpeed = data[b + 6];
        const spriteIdx = data[b + 7] | 0;

        const sway = Math.sin(t * swaySpeed + phase) * (22 * z);
        const x = data[b] + (sway + (-26 + pointerWind) * z) * dt;
        const y = data[b + 1] + vy * dt;

        if (y > height + 40) {
          seedParticle(data, b, width, height, layer, false);
          continue;
        }
        data[b] = x > width + 40 ? -30 : (x < -40 ? width + 30 : x);
        data[b + 1] = y;

        const shimmer = 0.6 + 0.4 * Math.sin(t * 2 + phase);
        ctx.globalAlpha = (layer === 'front' ? 0.78 : 0.34 + z * 0.44) * shimmer;
        const drawSize = size * 2.15;
        ctx.drawImage(sprites[spriteIdx], data[b] - drawSize * 0.5, y - drawSize * 0.5, drawSize, drawSize);
      }

      rafId = window.requestAnimationFrame(tick);
    }

    function syncRun() {
      if (width && height && inView && !document.hidden) {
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

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', syncRun);
    };
  }, [layer, pointerX, reduceMotion]);

  return <canvas ref={canvasRef} className={`frontier-snow-canvas frontier-snow-${layer}`} aria-hidden="true" />;
}
