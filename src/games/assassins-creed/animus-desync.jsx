'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

const ANGLE_DEG = 118;
const SHARD_STRIDE = 6; // t, off, speed, size, life, kind

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function easeInOutCubic(x) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function seedShard(data, base) {
  data[base] = 0.03 + Math.random() * 0.94;
  data[base + 1] = (Math.random() - 0.5) * 30;
  data[base + 2] = 45 + Math.random() * 120;
  data[base + 3] = 1.6 + Math.random() * 2.4;
  data[base + 4] = Math.random();
  data[base + 5] = Math.random();
}

function getDiagonalLine(width, height, pct) {
  const rad = (ANGLE_DEG * Math.PI) / 180;
  const ux = Math.sin(rad);
  const uy = -Math.cos(rad);
  const lineLen = Math.abs(width * ux) + Math.abs(height * uy);
  const dist = (pct / 100 - 0.5) * lineLen;
  const xTop = width * 0.5 + (dist + height * 0.5 * uy) / ux;
  const xBot = width * 0.5 + (dist - height * 0.5 * uy) / ux;
  return { xTop, xBot };
}

export function setupAnimusDesync(gsap, heroEl, { animusScroll, compact }) {
  return gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: heroEl,
      start: 'top top',
      end: () => `+=${heroEl.offsetHeight}`,
      pin: true,
      pinSpacing: false,
      scrub: 0.24,
    },
    onUpdate() {
      if (animusScroll) animusScroll.current = this.progress();
    },
  })
    .to('.scene-scroll', { yPercent: -6, scale: 1.06, duration: 1 }, 0)
    .to('.scene-subject', { xPercent: compact ? -2 : -4, yPercent: 2, scale: 1.05, duration: 0.62, ease: 'sine.inOut' }, 0)
    .to('.hero-copy', { yPercent: -10, autoAlpha: 0, duration: 0.36, ease: 'power1.in' }, 0.1)
    .to('.animus-desync-veil', { opacity: 0.72, duration: 0.22, ease: 'power2.out' }, 0.02)
    .to('.animus-desync-veil', { opacity: 0, duration: 0.26, ease: 'power1.in' }, 0.7)
    .set('.hero-surface', { pointerEvents: 'none' }, 0.8)
    .set('.hero-surface', { opacity: 0 }, 1);
}

/** Animus 1.28 polygonal memory wireframe lattice & diagonal desynchronization wipe. */
export function AnimusDesync({ progressRef, surfaceRef }) {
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
    let hasDrawn = false;

    const shardCount = compact ? 44 : 74;
    const shards = new Float32Array(shardCount * SHARD_STRIDE);
    for (let i = 0; i < shardCount; i++) seedShard(shards, i * SHARD_STRIDE);

    function syncSize() {
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      compact = width < 700;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      hasDrawn = false;
    }

    syncSize();

    let rafId = 0;
    let lastTime = performance.now();
    let inView = true;

    function setMask(nextMask) {
      if (!surface || nextMask === mask) return;
      surface.style.maskImage = nextMask;
      surface.style.webkitMaskImage = nextMask;
      mask = nextMask;
    }

    function render(now) {
      rafId = 0;
      if (!inView || document.hidden) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const p = progressRef ? progressRef.current : 0;

      if (p <= 0.003) {
        setMask('');
        if (hasDrawn) {
          ctx.clearRect(0, 0, width, height);
          hasDrawn = false;
        }
        rafId = window.requestAnimationFrame(render);
        return;
      }

      if (p >= 0.992) {
        setMask('linear-gradient(#000 0%, transparent 0%)');
        if (hasDrawn) {
          ctx.clearRect(0, 0, width, height);
          hasDrawn = false;
        }
        rafId = window.requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const envelope = Math.min(1, p / 0.06) * Math.min(1, (1 - p) / 0.14);
      const openT = easeInOutCubic(clamp((p - 0.14) / 0.78, 0, 1));
      const pct = openT * 108 - 4;
      if (p > 0.14) {
        const stopA = clamp(pct - 1.4, -4, 104).toFixed(2);
        const stopB = clamp(pct + 1.4, -4, 104).toFixed(2);
        setMask(`linear-gradient(${ANGLE_DEG}deg, transparent 0%, transparent ${stopA}%, #000 ${stopB}%, #000 100%)`);
      } else {
        setMask('');
      }

      const line = getDiagonalLine(width, height, clamp(pct, 0, 100));

      for (let i = 0; i < shardCount; i++) {
        const b = i * SHARD_STRIDE;
        shards[b + 4] += dt * 1.15;
        if (shards[b + 4] >= 1) seedShard(shards, b);
      }

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      ctx.strokeStyle = `rgba(127, 212, 232, ${(0.88 * envelope).toFixed(2)})`;
      ctx.lineWidth = compact ? 1.8 : 2.5;
      ctx.beginPath();
      ctx.moveTo(line.xTop, 0);
      ctx.lineTo(line.xBot, height);
      ctx.stroke();

      const cells = compact ? 8 : 13;
      for (let k = 0; k < cells; k++) {
        const t = k / cells;
        const tNext = (k + 1) / cells;
        const x0 = line.xTop + (line.xBot - line.xTop) * t;
        const y0 = height * t;
        const x1 = line.xTop + (line.xBot - line.xTop) * tNext;
        const y1 = height * tNext;
        const jx = (k % 2 ? 1 : -1) * 46 + Math.sin(p * 18 + k) * 18;
        ctx.strokeStyle = `rgba(176, 240, 255, ${(0.5 * envelope).toFixed(2)})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x0 + jx, (y0 + y1) * 0.5);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      }

      for (let i = 0; i < shardCount; i++) {
        const b = i * SHARD_STRIDE;
        const t = shards[b];
        const life = shards[b + 4];
        const alpha = Math.sin(life * Math.PI) * envelope;
        const sx = line.xTop + (line.xBot - line.xTop) * t + shards[b + 1] * 2.1;
        const sy = height * t + (life - 0.5) * 26;
        const s = shards[b + 3] * 2.2;
        ctx.fillStyle = i % 4 === 0
          ? `rgba(255, 255, 255, ${(alpha * 0.92).toFixed(2)})`
          : `rgba(127, 212, 232, ${(alpha * 0.74).toFixed(2)})`;
        ctx.beginPath();
        ctx.moveTo(sx, sy - s);
        ctx.lineTo(sx + s, sy + s * 0.6);
        ctx.lineTo(sx - s, sy + s * 0.6);
        ctx.closePath();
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

  return <canvas ref={canvasRef} className="animus-desync-canvas" aria-hidden="true" />;
}
