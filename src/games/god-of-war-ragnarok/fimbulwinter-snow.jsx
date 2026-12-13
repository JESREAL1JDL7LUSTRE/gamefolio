'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

const STRIDE = 8; // x, y, z, radius, baseVy, phase, swaySpeed, spriteIndex

function createSnowSprites() {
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

  // 0: Soft fine glacial crystal
  const crystal = makeSprite((octx) => {
    const grad = octx.createRadialGradient(mid, mid, 0, mid, mid, 14);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.32, 'rgba(230, 246, 255, 0.85)');
    grad.addColorStop(1, 'rgba(205, 236, 255, 0)');
    octx.fillStyle = grad;
    octx.beginPath();
    octx.arc(mid, mid, 14, 0, Math.PI * 2);
    octx.fill();
  });

  // 1: Asymmetric snow clump (multi-lobed organic flake)
  const clump = makeSprite((octx) => {
    const lobes = [
      [mid - 2.5, mid - 1.5, 9.5, 0.85],
      [mid + 3, mid + 1, 8.5, 0.78],
      [mid - 0.5, mid + 3.2, 8, 0.7],
    ];
    for (const [cx, cy, r, peak] of lobes) {
      const grad = octx.createRadialGradient(cx, cy, 0, cx, cy, r);
      grad.addColorStop(0, `rgba(248, 252, 255, ${peak})`);
      grad.addColorStop(0.55, `rgba(220, 241, 255, ${peak * 0.4})`);
      grad.addColorStop(1, 'rgba(210, 238, 255, 0)');
      octx.fillStyle = grad;
      octx.beginPath();
      octx.arc(cx, cy, r, 0, Math.PI * 2);
      octx.fill();
    }
  });

  // 2: Soft out-of-focus foreground bokeh disc
  const bokeh = makeSprite((octx) => {
    const grad = octx.createRadialGradient(mid, mid, 0, mid, mid, 15);
    grad.addColorStop(0, 'rgba(244, 251, 255, 0.72)');
    grad.addColorStop(0.42, 'rgba(218, 242, 255, 0.42)');
    grad.addColorStop(0.78, 'rgba(185, 228, 255, 0.14)');
    grad.addColorStop(1, 'rgba(175, 224, 255, 0)');
    octx.fillStyle = grad;
    octx.beginPath();
    octx.arc(mid, mid, 15, 0, Math.PI * 2);
    octx.fill();
  });

  // 3: Crisp icy pinpoint glint
  const glint = makeSprite((octx) => {
    const grad = octx.createRadialGradient(mid, mid, 0, mid, mid, 12);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.22, 'rgba(240, 250, 255, 0.92)');
    grad.addColorStop(0.6, 'rgba(186, 228, 255, 0.25)');
    grad.addColorStop(1, 'rgba(186, 228, 255, 0)');
    octx.fillStyle = grad;
    octx.beginPath();
    octx.arc(mid, mid, 12, 0, Math.PI * 2);
    octx.fill();
  });

  return [crystal, clump, bokeh, glint];
}

function seedParticle(data, base, width, height, layer, scatterY) {
  const isFront = layer === 'front';
  const z = isFront ? 0.72 + Math.random() * 0.28 : 0.15 + Math.random() * 0.57;
  const radius = isFront ? 2.8 + (z - 0.72) * 14.2 : 0.85 + z * 2.45;
  const baseVy = isFront ? 78 + z * 62 : 24 + z * 58;

  data[base] = Math.random() * (width + 80) - 40;
  data[base + 1] = scatterY ? Math.random() * height : -radius * 3 - Math.random() * 40;
  data[base + 2] = z;
  data[base + 3] = radius;
  data[base + 4] = baseVy;
  data[base + 5] = Math.random() * Math.PI * 2;
  data[base + 6] = (isFront ? 0.85 : 1.05) + Math.random() * 1.45;
  data[base + 7] = isFront
    ? (Math.random() < 0.65 ? 2 : 1)
    : (Math.random() < 0.45 ? 0 : (Math.random() < 0.65 ? 1 : 3));
}

/** Non-repeating 2.5D Fimbulwinter snowfall with wind turbulence, bokeh sprites, and velocity streaks. */
export function FimbulwinterSnow({ layer = 'back', pointerX }) {
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const sprites = createSnowSprites();
    let width = canvas.clientWidth || window.innerWidth;
    let height = canvas.clientHeight || window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const isCompact = width < 700;
    const count = layer === 'front' ? (isCompact ? 22 : 44) : (isCompact ? 72 : 145);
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
    let elapsed = layer === 'front' ? 13.7 : 0;
    let inView = true;

    function tick(now) {
      rafId = 0;
      if (!inView || document.hidden) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      const gust = 22 + Math.sin(elapsed * 0.41) * 28 + Math.sin(elapsed * 1.13 + 1.4) * 15;
      const pointerShift = pointerX ? pointerX.get() * 18 : 0;

      for (let i = 0; i < count; i++) {
        const base = i * STRIDE;
        let x = data[base];
        let y = data[base + 1];
        const z = data[base + 2];
        const r = data[base + 3];
        const baseVy = data[base + 4];
        let phase = data[base + 5];
        const swaySpeed = data[base + 6];
        const sprite = sprites[data[base + 7] | 0];

        phase += swaySpeed * dt;
        data[base + 5] = phase;

        const sway = Math.cos(phase) * (12 + z * 20);
        const vx = (gust + pointerShift) * z + sway;
        const vy = baseVy * (1 + Math.sin(phase * 0.65) * 0.16);

        x += vx * dt;
        y += vy * dt;

        const pad = r * 4 + 24;
        if (y > height + pad) {
          seedParticle(data, base, width, height, layer, false);
          continue;
        }
        if (x > width + pad) x = -pad;
        else if (x < -pad) x = width + pad;

        data[base] = x;
        data[base + 1] = y;

        const alpha = layer === 'front'
          ? 0.16 + (1 - (z - 0.72) / 0.28) * 0.24
          : 0.18 + z * 0.56;

        const speed = Math.hypot(vx, vy);
        const stretch = 1 + Math.min(0.95, speed / 155);
        const angle = Math.atan2(vy, vx);
        const drawSize = r * 2.8;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(x, y);
        ctx.rotate(angle);
        ctx.scale(stretch, 1);
        ctx.drawImage(sprite, -drawSize * 0.5, -drawSize * 0.5, drawSize, drawSize);
        ctx.restore();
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

  return <canvas ref={canvasRef} className={`snow-canvas snow-canvas-${layer}`} aria-hidden="true" />;
}
