'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

const SLASHES = [
  { x1: 0.08, y1: 0.14, x2: 0.94, y2: 0.84, start: 0.02, accent: 'cobalt' },
  { x1: 0.88, y1: 0.08, x2: 0.16, y2: 0.88, start: 0.08, accent: 'violet' },
  { x1: 0.04, y1: 0.62, x2: 0.96, y2: 0.24, start: 0.14, accent: 'cobalt' },
  { x1: 0.34, y1: 0.02, x2: 0.72, y2: 0.96, start: 0.2, accent: 'crimson' },
  { x1: 0.95, y1: 0.56, x2: 0.06, y2: 0.38, start: 0.25, accent: 'cobalt' },
];

const SHARD_COUNT = 36;
const SHARDS = Array.from({ length: SHARD_COUNT }, (_, i) => {
  const angle = (i / SHARD_COUNT) * Math.PI * 2 + Math.sin(i * 2.31) * 0.14;
  const size = 14 + ((i * 19) % 24);
  const speed = 0.92 + ((i * 13) % 10) * 0.03;
  const spin = ((i % 2 === 0 ? 1 : -1) * (1.2 + ((i * 7) % 9) * 0.18));
  const skew = 0.45 + ((i * 11) % 7) * 0.08;
  const kind = i % 5 === 0 ? 'crimson' : (i % 3 === 0 ? 'violet' : 'cobalt');
  const points = i % 2 === 0 ? 3 : 4;
  return { angle, size, speed, spin, skew, kind, points };
});

const RING_ARCS = [
  [[0.1, 1.35], [1.85, 3.1], [3.55, 4.95], [5.35, 6.08]],
  [[0.0, 1.9], [2.25, 3.8], [4.15, 5.75]],
  [[0.4, 1.55], [2.1, 3.5], [4.0, 5.4]],
];

const SPARK_STRIDE = 6; // angle, radOff, speed, size, life, maxLife

function seedRiftSpark(data, base) {
  data[base] = Math.random() * Math.PI * 2;
  data[base + 1] = (Math.random() - 0.5) * 34;
  data[base + 2] = 65 + Math.random() * 145;
  data[base + 3] = 1.4 + Math.random() * 2.3;
  data[base + 5] = 0.55 + Math.random() * 0.95;
  data[base + 4] = Math.random() * data[base + 5];
}

function easeInOutQuad(x) {
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

/**
 * Scroll-driven Vergil Judgment Cut End transition:
 * Phase 1 slices 5 staggered Yamato dimension cuts across the hero.
 * Phase 2 ignites an expanding Judgment Cut sphere and faceted spatial shards
 * while peeling `.hero-surface` open radially on the exact same progress radius.
 */
export function JudgmentCut({ progressRef, surfaceRef }) {
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const surface = surfaceRef?.current;
    if (reduceMotion) {
      if (surface) {
        surface.style.maskImage = '';
        surface.style.webkitMaskImage = '';
      }
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.clientWidth || window.innerWidth;
    let height = canvas.clientHeight || window.innerHeight;
    let compact = width < 700;
    let mask = '';
    let lastProgress;
    let geom;
    let hasDrawn = false;

    const sparkCount = compact ? 64 : 112;
    const sparks = new Float32Array(sparkCount * SPARK_STRIDE);
    for (let i = 0; i < sparkCount; i++) {
      seedRiftSpark(sparks, i * SPARK_STRIDE);
    }

    function syncSize() {
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      compact = width < 700;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      geom = undefined;
      hasDrawn = false;
    }

    syncSize();

    let rafId = 0;
    let lastTime = performance.now();
    let inView = true;

    function getRiftGeometry(p) {
      const centerPctX = compact ? 50 : 56;
      const centerPctY = compact ? 44 : 48;
      const cx = width * (centerPctX / 100);
      const cy = height * (centerPctY / 100);
      const maxR = Math.hypot(Math.max(cx, width - cx), Math.max(cy, height - cy)) + 90;
      const tRift = Math.max(0, Math.min(1, (p - 0.24) / 0.74));
      const holeR = easeInOutQuad(tRift) * maxR;
      return { cx, cy, centerPctX, centerPctY, holeR, tRift };
    }

    function applyShatterMask(p, geom) {
      if (!surface) return;
      let nextMask = '';
      if (p >= 0.994) {
        nextMask = 'linear-gradient(#000 0%, transparent 0%)';
      } else if (p > 0.003 && geom.holeR > 1) {
        const inner = Math.max(0, geom.holeR - (compact ? 26 : 38));
        const outer = geom.holeR + (compact ? 18 : 26);
        nextMask = `radial-gradient(circle at ${geom.centerPctX}% ${geom.centerPctY}%, transparent ${inner.toFixed(1)}px, #000 ${outer.toFixed(1)}px)`;
      }
      if (nextMask === mask) return;
      surface.style.maskImage = nextMask;
      surface.style.webkitMaskImage = nextMask;
      mask = nextMask;
    }

    function drawTaperedLens(x1, y1, x2, y2, halfWidth, fillStyle) {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy);
      if (len < 2) return;
      const nx = -dy / len;
      const ny = dx / len;
      const mx = (x1 + x2) * 0.5;
      const my = (y1 + y2) * 0.5;

      ctx.fillStyle = fillStyle;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(mx + nx * halfWidth, my + ny * halfWidth, x2, y2);
      ctx.quadraticCurveTo(mx - nx * halfWidth, my - ny * halfWidth, x1, y1);
      ctx.closePath();
      ctx.fill();
    }

    function drawSlash(slash, p) {
      if (p < slash.start) return;
      const drawFrac = Math.min(1, (p - slash.start) / 0.065);
      const fadeOut = 1 - Math.max(0, Math.min(1, (p - 0.42) / 0.26));
      if (fadeOut <= 0.01) return;

      const x1 = slash.x1 * width;
      const y1 = slash.y1 * height;
      const x2 = x1 + (slash.x2 * width - x1) * drawFrac;
      const y2 = y1 + (slash.y2 * height - y1) * drawFrac;
      const flash = Math.max(0, 1 - Math.abs(p - (slash.start + 0.045)) / 0.14);

      const outerColor = slash.accent === 'crimson'
        ? `rgba(230, 36, 77, ${(0.56 * fadeOut).toFixed(2)})`
        : slash.accent === 'violet'
          ? `rgba(128, 86, 255, ${(0.58 * fadeOut).toFixed(2)})`
          : `rgba(56, 191, 255, ${(0.64 * fadeOut).toFixed(2)})`;

      ctx.save();
      // Outer glowing tapered katana lens
      drawTaperedLens(x1, y1, x2, y2, (compact ? 4.8 : 7.5) + flash * 6.5, outerColor);

      // Chromatic crimson edge echo
      drawTaperedLens(
        x1 + 2.5,
        y1 - 1.5,
        x2 + 2.5,
        y2 - 1.5,
        (compact ? 2.0 : 3.2) + flash * 2.2,
        `rgba(230, 36, 77, ${(0.34 * fadeOut).toFixed(2)})`,
      );

      // Razor-pointed white-cyan core filament
      drawTaperedLens(
        x1,
        y1,
        x2,
        y2,
        (compact ? 1.4 : 2.1) + flash * 1.6,
        `rgba(240, 251, 255, ${(0.96 * fadeOut).toFixed(2)})`,
      );
      ctx.restore();
    }

    function render(now) {
      rafId = 0;
      if (!inView || document.hidden) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const t = now * 0.001;
      const p = progressRef ? progressRef.current : 0;
      if (p !== lastProgress || !geom) {
        lastProgress = p;
        geom = getRiftGeometry(p);
        applyShatterMask(p, geom);
      }

      if (p <= 0.003 || p >= 0.994) {
        if (hasDrawn) {
          ctx.clearRect(0, 0, width, height);
          hasDrawn = false;
        }
        rafId = window.requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const envelope = Math.min(1, p / 0.05) * Math.min(1, (1 - p) / 0.14);

      ctx.save();
      ctx.globalAlpha = envelope;
      ctx.globalCompositeOperation = 'lighter';

      // Pass A: Staggered Yamato dimension slashes
      for (let i = 0; i < SLASHES.length; i++) {
        drawSlash(SLASHES[i], p);
      }

      // Pass B: Judgment Cut dimensional orb & concentric rotating energy rings
      if (p > 0.18) {
        const orbEnv = Math.min(1, (p - 0.18) / 0.1) * Math.min(1, (1 - p) / 0.16);
        const orbR = Math.max(compact ? 48 : 68, geom.holeR);

        // Dimensional violet-cobalt core glow
        const haloR = orbR + (compact ? 64 : 96);
        const innerR = orbR - 24;
        const rGrad = ctx.createRadialGradient(geom.cx, geom.cy, innerR, geom.cx, geom.cy, haloR);
        rGrad.addColorStop(0, 'rgba(56, 191, 255, 0)');
        rGrad.addColorStop(0.32, `rgba(116, 76, 255, ${(0.28 * orbEnv).toFixed(2)})`);
        rGrad.addColorStop(0.55, `rgba(56, 191, 255, ${(0.42 * orbEnv).toFixed(2)})`);
        rGrad.addColorStop(0.76, `rgba(230, 36, 77, ${(0.16 * orbEnv).toFixed(2)})`);
        rGrad.addColorStop(1, 'rgba(10, 8, 22, 0)');
        ctx.fillStyle = rGrad;
        ctx.beginPath();
        ctx.arc(geom.cx, geom.cy, haloR, 0, Math.PI * 2);
        ctx.moveTo(geom.cx + innerR, geom.cy);
        ctx.arc(geom.cx, geom.cy, innerR, 0, Math.PI * 2);
        ctx.fill('evenodd');

        // Concentric rotating organic variable-length dimensional arcs locked onto the shatter perimeter
        for (let ring = 0; ring < 3; ring++) {
          const rRadius = Math.max(12, orbR + (ring - 1) * (compact ? 11 : 16));
          const rot = t * (ring % 2 === 0 ? 1.15 : -0.85) + p * (ring + 1) * 2.4;
          ctx.save();
          ctx.translate(geom.cx, geom.cy);
          ctx.rotate(rot);
          ctx.lineCap = 'round';
          ctx.lineWidth = ring === 1 ? 2.8 : 1.5;
          ctx.strokeStyle = ring === 1
            ? `rgba(232, 249, 255, ${(0.9 * orbEnv).toFixed(2)})`
            : ring === 0
              ? `rgba(56, 191, 255, ${(0.66 * orbEnv).toFixed(2)})`
              : `rgba(156, 108, 255, ${(0.54 * orbEnv).toFixed(2)})`;
          for (const [a0, a1] of RING_ARCS[ring]) {
            ctx.beginPath();
            ctx.arc(0, 0, rRadius, a0, a1);
            ctx.stroke();
          }
          ctx.restore();
        }
      }

      // Pass C: Deterministic sharp crystalline shards peeling outward from the rift
      if (geom.tRift > 0.01 && geom.tRift < 0.99) {
        const shardEnv = Math.min(1, geom.tRift / 0.12) * Math.min(1, (1 - geom.tRift) / 0.2);
        for (let i = 0; i < SHARDS.length; i++) {
          const s = SHARDS[i];
          const dist = geom.holeR + (compact ? 16 : 26) * s.speed;
          const sx = geom.cx + Math.cos(s.angle) * dist;
          const sy = geom.cy + Math.sin(s.angle) * dist;
          const sz = s.size * (compact ? 0.72 : 1) * (0.7 + geom.tRift * 0.55);

          ctx.save();
          ctx.translate(sx, sy);
          ctx.rotate(s.angle + p * s.spin);
          ctx.beginPath();
          if (s.points === 3) {
            ctx.moveTo(-sz * 1.1, -sz * 0.18 * s.skew);
            ctx.lineTo(sz * 0.95, -sz * 0.42);
            ctx.lineTo(sz * 0.15, sz * 0.62 * s.skew);
          } else {
            ctx.moveTo(-sz * 1.05, 0);
            ctx.lineTo(0, -sz * 0.46 * s.skew);
            ctx.lineTo(sz * 1.1, -sz * 0.12);
            ctx.lineTo(sz * 0.18, sz * 0.56 * s.skew);
          }
          ctx.closePath();

          ctx.fillStyle = s.kind === 'crimson'
            ? `rgba(230, 36, 77, ${(0.14 * shardEnv).toFixed(2)})`
            : s.kind === 'violet'
              ? `rgba(128, 86, 255, ${(0.16 * shardEnv).toFixed(2)})`
              : `rgba(56, 191, 255, ${(0.18 * shardEnv).toFixed(2)})`;
          ctx.fill();

          ctx.lineWidth = 1.4;
          ctx.strokeStyle = s.kind === 'crimson'
            ? `rgba(255, 130, 158, ${(0.76 * shardEnv).toFixed(2)})`
            : `rgba(220, 247, 255, ${(0.84 * shardEnv).toFixed(2)})`;
          ctx.stroke();
          ctx.restore();
        }
      }

      // Pass D: Surging cobalt & crimson dimensional sparks radiating around the tear
      const sparkOriginR = p > 0.24 ? geom.holeR : (compact ? 42 : 64);
      for (let i = 0; i < sparkCount; i++) {
        const b = i * SPARK_STRIDE;
        sparks[b + 1] += sparks[b + 2] * dt;
        sparks[b + 4] += dt;

        if (sparks[b + 4] >= sparks[b + 5]) {
          seedRiftSpark(sparks, b);
        }

        const r = Math.max(4, sparkOriginR + sparks[b + 1]);
        const sx = geom.cx + Math.cos(sparks[b]) * r;
        const sy = geom.cy + Math.sin(sparks[b]) * r;
        const lifeFrac = sparks[b + 4] / sparks[b + 5];
        const alpha = Math.sin(lifeFrac * Math.PI);

        ctx.fillStyle = i % 5 === 0
          ? `rgba(255, 92, 128, ${(alpha * 0.88).toFixed(2)})`
          : i % 2 === 0
            ? `rgba(232, 250, 255, ${(alpha * 0.94).toFixed(2)})`
            : `rgba(56, 191, 255, ${(alpha * 0.86).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, sparks[b + 3], 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      hasDrawn = true;
      rafId = window.requestAnimationFrame(render);
    }

    function syncRun() {
      if (inView && !document.hidden) {
        if (!rafId) {
          lastTime = performance.now();
          rafId = window.requestAnimationFrame(render);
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
      if (surface) {
        surface.style.maskImage = '';
        surface.style.webkitMaskImage = '';
      }
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', syncRun);
    };
  }, [progressRef, surfaceRef, reduceMotion]);

  return <canvas ref={canvasRef} className="judgment-canvas" aria-hidden="true" />;
}
