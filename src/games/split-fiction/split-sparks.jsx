'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

const STRIDE = 8; // x, y, z, size, vy, phase, swaySpeed, spriteIndex

function createSplitSparkSprites() {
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

  // 0: Sci-Fi electric cyan diamond spark
  const cyanSpark = makeSprite((octx) => {
    const grad = octx.createRadialGradient(mid, mid, 0, mid, mid, 12);
    grad.addColorStop(0, 'rgba(232, 253, 255, 1)');
    grad.addColorStop(0.32, 'rgba(50, 230, 255, 0.88)');
    grad.addColorStop(0.75, 'rgba(50, 230, 255, 0.18)');
    grad.addColorStop(1, 'rgba(50, 230, 255, 0)');
    octx.fillStyle = grad;
    octx.beginPath();
    octx.moveTo(mid, 3);
    octx.lineTo(size - 4, mid);
    octx.lineTo(mid, size - 3);
    octx.lineTo(4, mid);
    octx.closePath();
    octx.fill();
  });

  // 1: Sci-Fi neon magenta glint
  const magentaGlint = makeSprite((octx) => {
    const grad = octx.createRadialGradient(mid, mid, 0, mid, mid, 11);
    grad.addColorStop(0, 'rgba(255, 224, 244, 1)');
    grad.addColorStop(0.35, 'rgba(248, 73, 185, 0.85)');
    grad.addColorStop(0.76, 'rgba(248, 73, 185, 0.2)');
    grad.addColorStop(1, 'rgba(248, 73, 185, 0)');
    octx.fillStyle = grad;
    octx.beginPath();
    octx.arc(mid, mid, 11, 0, Math.PI * 2);
    octx.fill();
  });

  // 2: Fantasy emerald fairy mote
  const emeraldMote = makeSprite((octx) => {
    const grad = octx.createRadialGradient(mid, mid, 0, mid, mid, 12);
    grad.addColorStop(0, 'rgba(232, 255, 242, 1)');
    grad.addColorStop(0.34, 'rgba(56, 232, 158, 0.85)');
    grad.addColorStop(0.76, 'rgba(56, 232, 158, 0.18)');
    grad.addColorStop(1, 'rgba(56, 232, 158, 0)');
    octx.fillStyle = grad;
    octx.beginPath();
    octx.arc(mid, mid, 12, 0, Math.PI * 2);
    octx.fill();
  });

  // 3: Fantasy warm arcane gold orb
  const goldOrb = makeSprite((octx) => {
    const grad = octx.createRadialGradient(mid, mid, 0, mid, mid, 13);
    grad.addColorStop(0, 'rgba(255, 248, 222, 0.92)');
    grad.addColorStop(0.36, 'rgba(255, 190, 85, 0.72)');
    grad.addColorStop(0.78, 'rgba(255, 190, 85, 0.14)');
    grad.addColorStop(1, 'rgba(255, 190, 85, 0)');
    octx.fillStyle = grad;
    octx.beginPath();
    octx.arc(mid, mid, 13, 0, Math.PI * 2);
    octx.fill();
  });

  return [cyanSpark, magentaGlint, emeraldMote, goldOrb];
}

function seedParticle(data, base, width, height, layer, scatterY) {
  const isFront = layer === 'front';
  const z = isFront ? 0.7 + Math.random() * 0.3 : 0.18 + Math.random() * 0.52;
  const size = isFront ? 3.2 + (z - 0.7) * 12 : 1.4 + z * 2.8;
  const x = Math.random() * (width + 40) - 20;
  const y = scatterY ? Math.random() * height : height + 20 + Math.random() * 60;

  // Sci-fi cyan/magenta on the left, fantasy emerald/gold on the right, crossover near center
  const ratio = width ? x / width : 0.5;
  const fantasyBias = ratio + (Math.random() - 0.5) * 0.24;
  const isFantasy = fantasyBias > 0.5;
  const spriteIndex = isFantasy
    ? (Math.random() < 0.56 ? 2 : 3)
    : (Math.random() < 0.62 ? 0 : 1);

  data[base] = x;
  data[base + 1] = y;
  data[base + 2] = z;
  data[base + 3] = size;
  data[base + 4] = isFront ? -(16 + z * 19) : -(9 + z * 14);
  data[base + 5] = Math.random() * Math.PI * 2;
  data[base + 6] = 0.6 + Math.random() * 0.9;
  data[base + 7] = spriteIndex;
}

/** Dual-realm Split Fiction particles: cyber cyan/magenta sparks and arcane emerald/gold motes. */
export function SplitSparks({ layer = 'back', pointerX }) {
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const sprites = createSplitSparkSprites();
    let width = 0;
    let height = 0;
    let data;

    function syncSize([{ contentRect }]) {
      width = Math.round(contentRect.width);
      height = Math.round(contentRect.height);
      if (width && height) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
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

        const sway = Math.sin(t * swaySpeed + phase) * (11 * z);
        const x = data[b] + (sway + pointerWind * z) * dt;
        const y = data[b + 1] + vy * dt;

        if (y < -40) {
          seedParticle(data, b, width, height, layer, false);
          continue;
        }
        data[b] = x > width + 40 ? -30 : (x < -40 ? width + 30 : x);
        data[b + 1] = y;

        const shimmer = 0.56 + 0.44 * Math.sin(t * 2.1 + phase);
        ctx.globalAlpha = (layer === 'front' ? 0.62 : 0.28 + z * 0.44) * shimmer;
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

  return <canvas ref={canvasRef} className={`split-sparks-canvas split-sparks-canvas-${layer}`} aria-hidden="true" />;
}
