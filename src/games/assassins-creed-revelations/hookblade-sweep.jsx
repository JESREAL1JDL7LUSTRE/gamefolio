'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

const ANGLE_DEG = 108;
const SPARK_STRIDE = 5; // t, off, size, life, kind

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function easeInOutCubic(x) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function seedSpark(data, base) {
  data[base] = 0.04 + Math.random() * 0.92;
  data[base + 1] = (Math.random() - 0.5) * 32;
  data[base + 2] = 1.4 + Math.random() * 2.4;
  data[base + 3] = Math.random();
  data[base + 4] = Math.random();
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

export function setupHookbladeSweep(gsap, heroEl, { hookbladeScroll, compact }) {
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
      if (hookbladeScroll) hookbladeScroll.current = this.progress();
    },
  })
    .to('.scene-scroll', { yPercent: -6, scale: 1.06, duration: 1 }, 0)
    .to('.scene-subject', { xPercent: compact ? 3 : 5, yPercent: -2, scale: 1.06, duration: 0.62, ease: 'sine.inOut' }, 0)
    .to('.hero-copy', { yPercent: -10, autoAlpha: 0, duration: 0.36, ease: 'power1.in' }, 0.1)
    .to('.hookblade-sweep-veil', { opacity: 0.72, duration: 0.22, ease: 'power2.out' }, 0.02)
    .to('.hookblade-sweep-veil', { opacity: 0, duration: 0.26, ease: 'power1.in' }, 0.7)
    .set('.hero-surface', { pointerEvents: 'none' }, 0.8)
    .set('.hero-surface', { opacity: 0 }, 1);
}

/** Ezio's Ottoman Hookblade arc & rotating Masyaf Memory Seal geometry on scroll. */
export function HookbladeSweep({ progressRef, surfaceRef }) {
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

    const sparkCount = compact ? 42 : 70;
    const sparks = new Float32Array(sparkCount * SPARK_STRIDE);
    for (let i = 0; i < sparkCount; i++) seedSpark(sparks, i * SPARK_STRIDE);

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
        const stopA = clamp(pct - 1.3, -4, 104).toFixed(2);
        const stopB = clamp(pct + 1.3, -4, 104).toFixed(2);
        setMask(`linear-gradient(${ANGLE_DEG}deg, transparent 0%, transparent ${stopA}%, #000 ${stopB}%, #000 100%)`);
      } else {
        setMask('');
      }

      const line = getDiagonalLine(width, height, clamp(pct, 0, 100));

      for (let i = 0; i < sparkCount; i++) {
        const b = i * SPARK_STRIDE;
        sparks[b + 3] += dt * 1.15;
        if (sparks[b + 3] >= 1) seedSpark(sparks, b);
      }

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // Rotating Memory Seal rings centered near the hero focal plane
      const cx = compact ? width * 0.5 : width * 0.65;
      const cy = height * 0.46;
      const radius = (compact ? 64 : 108) * (0.9 + 0.18 * p);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(p * Math.PI * 1.1);
      ctx.strokeStyle = `rgba(217, 164, 75, ${(0.34 * envelope).toFixed(2)})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.72, 0.25, Math.PI * 1.75);
      ctx.stroke();
      ctx.restore();

      // Primary golden Hookblade spark trail
      ctx.strokeStyle = `rgba(255, 224, 152, ${(0.88 * envelope).toFixed(2)})`;
      ctx.lineWidth = compact ? 2.4 : 3.6;
      ctx.beginPath();
      ctx.moveTo(line.xTop, 0);
      ctx.lineTo(line.xBot, height);
      ctx.stroke();

      // Outer crimson-amber heat bloom
      ctx.strokeStyle = `rgba(184, 58, 45, ${(0.56 * envelope).toFixed(2)})`;
      ctx.lineWidth = compact ? 10 : 14;
      ctx.beginPath();
      ctx.moveTo(line.xTop, 0);
      ctx.lineTo(line.xBot, height);
      ctx.stroke();

      for (let i = 0; i < sparkCount; i++) {
        const b = i * SPARK_STRIDE;
        const t = sparks[b];
        const life = sparks[b + 3];
        const alpha = Math.sin(life * Math.PI) * envelope;
        const sx = line.xTop + (line.xBot - line.xTop) * t + sparks[b + 1] * 1.8;
        const sy = height * t + (life - 0.5) * 20;
        ctx.fillStyle = sparks[b + 4] > 0.35
          ? `rgba(217, 164, 75, ${(alpha * 0.88).toFixed(2)})`
          : `rgba(184, 58, 45, ${(alpha * 0.86).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, sparks[b + 2], 0, Math.PI * 2);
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

  return <canvas ref={canvasRef} className="hookblade-sweep-canvas" aria-hidden="true" />;
}
