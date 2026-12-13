'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

const TRAIL_POINTS = 34;
const LEAF_PALETTES = [
  ['#ffe4a8', '#c98237'], // Golden ginkgo
  ['#f7b86a', '#a94824'], // Russet maple
  ['#fff1c9', '#b89554'], // Straw-gold
];

function createRibbon(width, height, layer, scatterX) {
  const isFront = layer === 'front';
  const z = isFront ? 0.68 + Math.random() * 0.32 : 0.25 + Math.random() * 0.43;
  const x = scatterX ? Math.random() * width : -60 - Math.random() * 240;
  const y = height * (0.1 + Math.random() * 0.8);
  const trail = new Float32Array(TRAIL_POINTS * 2);
  for (let i = 0; i < TRAIL_POINTS; i++) {
    trail[i * 2] = x - i * 8;
    trail[i * 2 + 1] = y;
  }
  return {
    x,
    y,
    z,
    speed: (isFront ? 245 : 185) + Math.random() * 95,
    phase: Math.random() * Math.PI * 2,
    freq: 1.5 + Math.random() * 1.4,
    amp: (isFront ? 32 : 20) + Math.random() * 18,
    alpha: (isFront ? 0.3 : 0.2) + Math.random() * 0.22,
    width: (isFront ? 2.1 : 1.35) + Math.random() * 1.15,
    trail,
  };
}

function resetRibbon(ribbon, height) {
  ribbon.x = -40 - Math.random() * 180;
  ribbon.y = height * (0.08 + Math.random() * 0.82);
  for (let i = 0; i < TRAIL_POINTS; i++) {
    ribbon.trail[i * 2] = ribbon.x;
    ribbon.trail[i * 2 + 1] = ribbon.y;
  }
}

function createLeaf(width, height, layer, scatter) {
  const isFront = layer === 'front';
  const z = isFront ? 0.68 + Math.random() * 0.32 : 0.24 + Math.random() * 0.44;
  return {
    x: scatter ? Math.random() * width : -20 - Math.random() * 120,
    y: scatter ? height * (0.06 + Math.random() * 0.88) : height * (0.05 + Math.random() * 0.85),
    z,
    size: (isFront ? 7.2 : 4.2) + Math.random() * (isFront ? 4.4 : 2.6),
    phase: Math.random() * Math.PI * 2,
    swaySpeed: 1.8 + Math.random() * 2.1,
    rot: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 4.2,
    flipPhase: Math.random() * Math.PI * 2,
    flipSpeed: 2.0 + Math.random() * 2.8,
    palette: LEAF_PALETTES[Math.floor(Math.random() * LEAF_PALETTES.length)],
    alpha: (isFront ? 0.58 : 0.42) + Math.random() * 0.28,
  };
}

function drawLeaf(ctx, leaf) {
  const [light, dark] = leaf.palette;
  const s = leaf.size;
  const flip = Math.max(0.22, Math.abs(Math.cos(leaf.flipPhase)));

  ctx.save();
  ctx.globalAlpha = leaf.alpha;
  ctx.translate(leaf.x, leaf.y);
  ctx.rotate(leaf.rot);
  ctx.scale(1, flip);

  const grad = ctx.createLinearGradient(-s, -s * 0.3, s, s * 0.3);
  grad.addColorStop(0, light);
  grad.addColorStop(1, dark);

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(-s, 0);
  ctx.quadraticCurveTo(-s * 0.15, -s * 0.58, s, -s * 0.06);
  ctx.quadraticCurveTo(s * 0.12, s * 0.54, -s, 0);
  ctx.fill();
  ctx.restore();
}

function drawRibbon(ctx, ribbon) {
  const { trail } = ribbon;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  for (let i = 0; i < TRAIL_POINTS - 1; i++) {
    const t = 1 - i / (TRAIL_POINTS - 1);
    const fade = Math.sin(t * Math.PI);
    const x0 = trail[i * 2];
    const y0 = trail[i * 2 + 1];
    const x1 = trail[(i + 1) * 2];
    const y1 = trail[(i + 1) * 2 + 1];

    if (Math.hypot(x1 - x0, y1 - y0) > 120) continue;

    ctx.strokeStyle = `rgba(255, 243, 212, ${ribbon.alpha * fade})`;
    ctx.lineWidth = Math.max(0.4, ribbon.width * fade);
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();
  }
  ctx.restore();
}

export function GuidingWind({ layer = 'back', pointerX }) {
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
    const ribbonCount = layer === 'front' ? (compact ? 3 : 6) : (compact ? 5 : 9);
    const leafCount = layer === 'front' ? (compact ? 9 : 18) : (compact ? 16 : 34);

    function syncSize() {
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    syncSize();
    const ribbons = Array.from({ length: ribbonCount }, () => createRibbon(width, height, layer, true));
    const leaves = Array.from({ length: leafCount }, () => createLeaf(width, height, layer, true));

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = layer === 'front' ? 5.2 : 0;
    let inView = true;

    function tick(now) {
      rafId = 0;
      if (!inView || document.hidden) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      const gust = 1 + Math.sin(elapsed * 0.52) * 0.22 + Math.sin(elapsed * 1.27 + 1.1) * 0.12;
      const pointerShift = pointerX ? pointerX.get() * 24 : 0;
      for (const ribbon of ribbons) {
        ribbon.phase += ribbon.freq * dt;
        const vx = ribbon.speed * ribbon.z * gust + pointerShift * ribbon.z;
        const vy = -12 + Math.sin(ribbon.phase) * ribbon.amp;

        ribbon.x += vx * dt;
        ribbon.y += vy * dt;

        for (let i = TRAIL_POINTS - 1; i > 0; i--) {
          ribbon.trail[i * 2] = ribbon.trail[(i - 1) * 2];
          ribbon.trail[i * 2 + 1] = ribbon.trail[(i - 1) * 2 + 1];
        }
        ribbon.trail[0] = ribbon.x;
        ribbon.trail[1] = ribbon.y;

        if (ribbon.x > width + 220 || ribbon.y > height + 160 || ribbon.y < -180) {
          resetRibbon(ribbon, height);
        }

        drawRibbon(ctx, ribbon);
      }

      for (const leaf of leaves) {
        leaf.phase += leaf.swaySpeed * dt;
        leaf.flipPhase += leaf.flipSpeed * dt;

        const vx = (135 + leaf.z * 115) * gust + pointerShift * leaf.z;
        const vy = Math.sin(leaf.phase) * (18 + leaf.z * 20) - 6;

        leaf.x += vx * dt;
        leaf.y += vy * dt;
        leaf.rot += leaf.spin * dt;

        if (leaf.x > width + 40 || leaf.y > height + 40 || leaf.y < -60) {
          leaf.x = -24 - Math.random() * 90;
          leaf.y = height * (0.06 + Math.random() * 0.86);
        }

        drawLeaf(ctx, leaf);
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

  return <canvas ref={canvasRef} className={`wind-canvas wind-canvas-${layer}`} aria-hidden="true" />;
}
