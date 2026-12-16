'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

const STRIDE = 8; // x, y, z, size, vy, phase, swaySpeed, spriteIndex

function createLevantSprites() {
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

  // 0: Warm Levantine sandstone dust mote
  const dust = makeSprite((octx) => {
    const grad = octx.createRadialGradient(mid, mid, 0, mid, mid, 12);
    grad.addColorStop(0, 'rgba(255, 244, 218, 0.96)');
    grad.addColorStop(0.35, 'rgba(218, 194, 148, 0.58)');
    grad.addColorStop(1, 'rgba(218, 194, 148, 0)');
    octx.fillStyle = grad;
    octx.beginPath();
    octx.arc(mid, mid, 12, 0, Math.PI * 2);
    octx.fill();
  });

  // 1: Drifting white eagle feather
  const feather = makeSprite((octx) => {
    octx.save();
    octx.translate(mid, mid);
    octx.rotate(-0.42);
    const grad = octx.createLinearGradient(-12, 0, 12, 0);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
    grad.addColorStop(0.28, 'rgba(244, 238, 225, 0.88)');
    grad.addColorStop(0.58, 'rgba(255, 252, 244, 0.95)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    octx.fillStyle = grad;
    octx.beginPath();
    octx.moveTo(-12, 0);
    octx.quadraticCurveTo(0, -4.5, 12, -0.8);
    octx.quadraticCurveTo(2, 3.8, -12, 0);
    octx.fill();
    octx.strokeStyle = 'rgba(255, 250, 236, 0.78)';
    octx.lineWidth = 0.8;
    octx.beginPath();
    octx.moveTo(-11, 0);
    octx.lineTo(11, -0.4);
    octx.stroke();
    octx.restore();
  });

  // 2: Pale Animus memory glint
  const glint = makeSprite((octx) => {
    const grad = octx.createRadialGradient(mid, mid, 0, mid, mid, 11);
    grad.addColorStop(0, 'rgba(214, 248, 255, 0.92)');
    grad.addColorStop(0.38, 'rgba(127, 212, 232, 0.54)');
    grad.addColorStop(1, 'rgba(127, 212, 232, 0)');
    octx.fillStyle = grad;
    octx.beginPath();
    octx.arc(mid, mid, 11, 0, Math.PI * 2);
    octx.fill();
  });

  return [dust, feather, glint];
}

function seedParticle(data, base, width, height, layer, scatterY) {
  const isFront = layer === 'front';
  const z = isFront ? 0.72 + Math.random() * 0.28 : 0.18 + Math.random() * 0.54;
  const size = isFront ? 3.5 + (z - 0.72) * 14 : 1.5 + z * 3;

  data[base] = Math.random() * (width + 60) - 30;
  data[base + 1] = scatterY ? Math.random() * height : -20 - Math.random() * 60;
  data[base + 2] = z;
  data[base + 3] = size;
  data[base + 4] = isFront ? 15 + z * 18 : 8 + z * 13;
  data[base + 5] = Math.random() * Math.PI * 2;
  data[base + 6] = 0.5 + Math.random() * 0.85;
  const r = Math.random();
  data[base + 7] = r < 0.44 ? 0 : (r < 0.82 ? 1 : 2);
}

/** Sunlit Levantine dust motes, white eagle feathers, and faint Animus glints. */
export function LevantFeathers({ layer = 'back', pointerX }) {
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const sprites = createLevantSprites();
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
          const count = layer === 'front' ? (compact ? 18 : 34) : (compact ? 38 : 74);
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
      ctx.globalCompositeOperation = 'lighter';
      const pointerWind = pointerX ? pointerX.get() * 18 : 0;

      for (let b = 0; b < data.length; b += STRIDE) {
        const z = data[b + 2];
        const size = data[b + 3];
        const vy = data[b + 4];
        const phase = data[b + 5];
        const swaySpeed = data[b + 6];
        const spriteIdx = data[b + 7] | 0;

        const sway = Math.sin(t * swaySpeed + phase) * (18 * z);
        const x = data[b] + (sway + (9 + pointerWind) * z) * dt;
        const y = data[b + 1] + vy * dt;

        if (y > height + 40) {
          seedParticle(data, b, width, height, layer, false);
          continue;
        }
        data[b] = x > width + 40 ? -30 : (x < -40 ? width + 30 : x);
        data[b + 1] = y;

        const shimmer = 0.58 + 0.42 * Math.sin(t * 1.9 + phase);
        ctx.globalAlpha = (layer === 'front' ? 0.64 : 0.28 + z * 0.42) * shimmer;
        const drawSize = size * 2.2;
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

  return <canvas ref={canvasRef} className={`levant-feathers-canvas levant-feathers-${layer}`} aria-hidden="true" />;
}
