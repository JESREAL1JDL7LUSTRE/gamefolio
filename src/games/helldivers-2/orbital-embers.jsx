'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

const STRIDE = 8; // x, y, z, size, vy, phase, swaySpeed, spriteIndex
const POD_STRIDE = 5; // x, y, speed, length, delay

function createOrbitalSprites() {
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

  // 0: Super Earth tactical gold ember
  const goldEmber = makeSprite((octx) => {
    const grad = octx.createRadialGradient(mid, mid, 0, mid, mid, 12);
    grad.addColorStop(0, 'rgba(255, 250, 212, 1)');
    grad.addColorStop(0.32, 'rgba(255, 231, 0, 0.88)');
    grad.addColorStop(0.74, 'rgba(255, 168, 28, 0.2)');
    grad.addColorStop(1, 'rgba(255, 168, 28, 0)');
    octx.fillStyle = grad;
    octx.beginPath();
    octx.arc(mid, mid, 12, 0, Math.PI * 2);
    octx.fill();
  });

  // 1: Molten thermite orange spark
  const thermiteSpark = makeSprite((octx) => {
    const grad = octx.createRadialGradient(mid, mid, 0, mid, mid, 11);
    grad.addColorStop(0, 'rgba(255, 234, 198, 1)');
    grad.addColorStop(0.34, 'rgba(255, 91, 31, 0.85)');
    grad.addColorStop(0.75, 'rgba(255, 62, 16, 0.2)');
    grad.addColorStop(1, 'rgba(255, 62, 16, 0)');
    octx.fillStyle = grad;
    octx.beginPath();
    octx.arc(mid, mid, 11, 0, Math.PI * 2);
    octx.fill();
  });

  // 2: Pale Super Earth orbital dust diamond
  const orbitalAsh = makeSprite((octx) => {
    const grad = octx.createRadialGradient(mid, mid, 0, mid, mid, 11);
    grad.addColorStop(0, 'rgba(220, 244, 255, 0.92)');
    grad.addColorStop(0.38, 'rgba(130, 216, 255, 0.55)');
    grad.addColorStop(1, 'rgba(130, 216, 255, 0)');
    octx.fillStyle = grad;
    octx.beginPath();
    octx.moveTo(mid, 4);
    octx.lineTo(size - 5, mid);
    octx.lineTo(mid, size - 4);
    octx.lineTo(5, mid);
    octx.closePath();
    octx.fill();
  });

  return [goldEmber, thermiteSpark, orbitalAsh];
}

function seedParticle(data, base, width, height, layer, scatterY) {
  const isFront = layer === 'front';
  const z = isFront ? 0.7 + Math.random() * 0.3 : 0.18 + Math.random() * 0.52;
  const size = isFront ? 3 + (z - 0.7) * 11 : 1.3 + z * 2.6;

  data[base] = Math.random() * (width + 40) - 20;
  data[base + 1] = scatterY ? Math.random() * height : height + 20 + Math.random() * 60;
  data[base + 2] = z;
  data[base + 3] = size;
  data[base + 4] = isFront ? -(18 + z * 22) : -(10 + z * 16);
  data[base + 5] = Math.random() * Math.PI * 2;
  data[base + 6] = 0.65 + Math.random() * 0.95;
  const r = Math.random();
  data[base + 7] = r < 0.45 ? 0 : (r < 0.82 ? 1 : 2);
}

function seedPodStreak(pods, base, width, height, initial) {
  pods[base] = width * (0.12 + Math.random() * 0.82);
  pods[base + 1] = initial ? Math.random() * height : -(80 + Math.random() * 240);
  pods[base + 2] = 170 + Math.random() * 140;
  pods[base + 3] = 42 + Math.random() * 44;
  pods[base + 4] = initial ? Math.random() * 4.5 : 1.5 + Math.random() * 5.0;
}

/** Helldivers 2 orbital battlefield embers & distant Hellpod reentry streaks. */
export function OrbitalEmbers({ layer = 'back', pointerX }) {
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const sprites = createOrbitalSprites();
    let width = 0;
    let height = 0;
    let data;
    let pods;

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
          const count = layer === 'front' ? (compact ? 18 : 34) : (compact ? 36 : 68);
          data = new Float32Array(count * STRIDE);
          for (let base = 0; base < data.length; base += STRIDE) {
            seedParticle(data, base, width, height, layer, true);
          }

          const podCount = layer === 'front' ? (compact ? 2 : 4) : (compact ? 2 : 3);
          pods = new Float32Array(podCount * POD_STRIDE);
          for (let base = 0; base < pods.length; base += POD_STRIDE) {
            seedPodStreak(pods, base, width, height, true);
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
      ctx.globalCompositeOperation = 'lighter';
      const pointerWind = pointerX ? pointerX.get() * 18 : 0;

      // Drifting warzone embers
      for (let b = 0; b < data.length; b += STRIDE) {
        const z = data[b + 2];
        const size = data[b + 3];
        const vy = data[b + 4];
        const phase = data[b + 5];
        const swaySpeed = data[b + 6];
        const spriteIdx = data[b + 7] | 0;

        const sway = Math.sin(t * swaySpeed + phase) * (10 * z);
        const x = data[b] + (sway + (8 + pointerWind) * z) * dt;
        const y = data[b + 1] + vy * dt;

        if (y < -40) {
          seedParticle(data, b, width, height, layer, false);
          continue;
        }
        data[b] = x > width + 40 ? -30 : (x < -40 ? width + 30 : x);
        data[b + 1] = y;

        const shimmer = 0.58 + 0.42 * Math.sin(t * 2.2 + phase);
        ctx.globalAlpha = (layer === 'front' ? 0.64 : 0.3 + z * 0.44) * shimmer;
        const drawSize = size * 2.15;
        ctx.drawImage(sprites[spriteIdx], data[b] - drawSize * 0.5, y - drawSize * 0.5, drawSize, drawSize);
      }

      // Subtle distant Hellpod drop streaks
      if (pods) {
        ctx.lineWidth = layer === 'front' ? 1.5 : 1.1;
        ctx.lineCap = 'round';
        for (let b = 0; b < pods.length; b += POD_STRIDE) {
          if (pods[b + 4] > 0) {
            pods[b + 4] -= dt;
            continue;
          }
          const speed = pods[b + 2];
          const len = pods[b + 3];
          pods[b] -= speed * 0.24 * dt;
          pods[b + 1] += speed * dt;

          const hx = pods[b];
          const hy = pods[b + 1];
          const tx = hx + len * 0.24;
          const ty = hy - len;

          if (ty > height + 40) {
            seedPodStreak(pods, b, width, height, false);
            continue;
          }

          const g = ctx.createLinearGradient(tx, ty, hx, hy);
          g.addColorStop(0, 'rgba(255, 91, 31, 0)');
          g.addColorStop(0.65, 'rgba(255, 198, 48, 0.55)');
          g.addColorStop(1, 'rgba(255, 248, 210, 0.9)');
          ctx.globalAlpha = layer === 'front' ? 0.55 : 0.35;
          ctx.strokeStyle = g;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(hx, hy);
          ctx.stroke();
        }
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

  return <canvas ref={canvasRef} className={`orbital-embers-canvas orbital-embers-canvas-${layer}`} aria-hidden="true" />;
}
