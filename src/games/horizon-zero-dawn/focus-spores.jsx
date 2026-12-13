'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

const STRIDE = 8; // x, y, z, size, vy, phase, swaySpeed, spriteIndex

function createFocusSprites() {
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

  // 0: Hollow glowing Focus cyan triangle
  const focusTriangle = makeSprite((octx) => {
    const grad = octx.createRadialGradient(mid, mid, 0, mid, mid, 14);
    grad.addColorStop(0, 'rgba(52, 224, 247, 0.34)');
    grad.addColorStop(0.65, 'rgba(52, 224, 247, 0.08)');
    grad.addColorStop(1, 'rgba(52, 224, 247, 0)');
    octx.fillStyle = grad;
    octx.beginPath();
    octx.arc(mid, mid, 14, 0, Math.PI * 2);
    octx.fill();

    const r = 8.5;
    octx.strokeStyle = 'rgba(176, 248, 255, 0.92)';
    octx.lineWidth = 1.6;
    octx.beginPath();
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI * 2) / 3 - Math.PI / 2;
      const px = mid + Math.cos(a) * r;
      const py = mid + Math.sin(a) * r;
      if (i === 0) octx.moveTo(px, py);
      else octx.lineTo(px, py);
    }
    octx.closePath();
    octx.stroke();
  });

  // 1: Sunlit frontier pollen & amber machine glint
  const pollenMote = makeSprite((octx) => {
    const grad = octx.createRadialGradient(mid, mid, 0, mid, mid, 12);
    grad.addColorStop(0, 'rgba(255, 244, 212, 0.96)');
    grad.addColorStop(0.32, 'rgba(239, 139, 56, 0.78)');
    grad.addColorStop(0.75, 'rgba(239, 139, 56, 0.16)');
    grad.addColorStop(1, 'rgba(239, 139, 56, 0)');
    octx.fillStyle = grad;
    octx.beginPath();
    octx.arc(mid, mid, 12, 0, Math.PI * 2);
    octx.fill();
  });

  // 2: Override telemetry cyan-white diamond
  const telemetryDiamond = makeSprite((octx) => {
    const grad = octx.createRadialGradient(mid, mid, 0, mid, mid, 11);
    grad.addColorStop(0, 'rgba(232, 253, 255, 0.96)');
    grad.addColorStop(0.42, 'rgba(52, 224, 247, 0.64)');
    grad.addColorStop(1, 'rgba(25, 137, 168, 0)');
    octx.fillStyle = grad;
    octx.beginPath();
    octx.moveTo(mid, mid - 9);
    octx.lineTo(mid + 6, mid);
    octx.lineTo(mid, mid + 9);
    octx.lineTo(mid - 6, mid);
    octx.closePath();
    octx.fill();
  });

  return [focusTriangle, pollenMote, telemetryDiamond];
}

function seedParticle(data, base, width, height, layer, scatterY) {
  const isFront = layer === 'front';
  const z = isFront ? 0.72 + Math.random() * 0.28 : 0.16 + Math.random() * 0.56;
  const size = isFront ? 4.2 + (z - 0.72) * 16 : 1.8 + z * 3.8;

  data[base] = Math.random() * (width + 60) - 30;
  data[base + 1] = scatterY ? Math.random() * height : height + 20 + Math.random() * 60;
  data[base + 2] = z;
  data[base + 3] = size;
  data[base + 4] = isFront ? -(22 + z * 26) : -(10 + z * 20);
  data[base + 5] = Math.random() * Math.PI * 2;
  data[base + 6] = 0.75 + Math.random() * 1.15;
  const r = Math.random();
  data[base + 7] = isFront
    ? (r < 0.48 ? 0 : (r < 0.76 ? 1 : 2))
    : (r < 0.44 ? 0 : (r < 0.74 ? 2 : 1));
}

/** 2.5D Focus cyan telemetry triangles, sunlit pollen, and override glints. */
export function FocusSpores({ layer = 'back', pointerX }) {
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const sprites = createFocusSprites();
    let width = canvas.clientWidth || window.innerWidth;
    let height = canvas.clientHeight || window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const compact = width < 700;
    const count = layer === 'front' ? (compact ? 16 : 30) : (compact ? 42 : 82);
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
      seedParticle(data, i * STRIDE, width, height, layer, true);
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
      const pointerWind = pointerX ? pointerX.get() * 24 : 0;

      for (let i = 0; i < count; i++) {
        const b = i * STRIDE;
        const z = data[b + 2];
        const size = data[b + 3];
        const vy = data[b + 4];
        const phase = data[b + 5];
        const swaySpeed = data[b + 6];
        const spriteIdx = data[b + 7] | 0;

        const sway = Math.sin(t * swaySpeed + phase) * (15 * z);
        const x = data[b] + (sway + (9 + pointerWind) * z) * dt;
        const y = data[b + 1] + vy * dt;

        if (y < -40) {
          seedParticle(data, b, width, height, layer, false);
          continue;
        }
        data[b] = x > width + 40 ? -30 : (x < -40 ? width + 30 : x);
        data[b + 1] = y;

        const twinkle = 0.64 + 0.36 * Math.sin(t * (spriteIdx === 0 ? 3.1 : 2.2) + phase);
        ctx.globalAlpha = (layer === 'front' ? 0.7 : 0.34 + z * 0.46) * twinkle;
        const drawSize = size * 2.2;
        ctx.drawImage(sprites[spriteIdx], data[b] - drawSize * 0.5, y - drawSize * 0.5, drawSize, drawSize);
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

  return <canvas ref={canvasRef} className={`focus-canvas focus-canvas-${layer}`} aria-hidden="true" />;
}
