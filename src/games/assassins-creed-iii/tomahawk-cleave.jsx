'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

const ANGLE_DEG = 64;
const SPARK_STRIDE = 6; // t, off, speed, size, life, kind

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function easeInOutCubic(x) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function seedSpark(data, base) {
  data[base] = 0.03 + Math.random() * 0.94;
  data[base + 1] = (Math.random() - 0.5) * 28;
  data[base + 2] = 48 + Math.random() * 125;
  data[base + 3] = 1.4 + Math.random() * 2.2;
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

export function setupTomahawkCleave(gsap, heroEl, { tomahawkScroll, compact }) {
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
      if (tomahawkScroll) tomahawkScroll.current = this.progress();
    },
  })
    .to('.scene-scroll', { yPercent: -6, scale: 1.06, duration: 1 }, 0)
    .to('.scene-subject', { xPercent: compact ? -6 : -9, yPercent: -3, rotation: -3, scale: 1.08, duration: 0.62, ease: 'sine.inOut' }, 0)
    .to('.hero-copy', { yPercent: -10, autoAlpha: 0, duration: 0.36, ease: 'power1.in' }, 0.1)
    .to('.tomahawk-cleave-veil', { opacity: 0.72, duration: 0.22, ease: 'power2.out' }, 0.02)
    .to('.tomahawk-cleave-veil', { opacity: 0, duration: 0.26, ease: 'power1.in' }, 0.7)
    .set('.hero-surface', { pointerEvents: 'none' }, 0.8)
    .set('.hero-surface', { opacity: 0 }, 1);
}

/** Frost-steel Assassin Tomahawk arc cleaving diagonally across the Bunker Hill hero. */
export function TomahawkCleave({ progressRef, surfaceRef }) {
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

    const sparkCount = compact ? 44 : 74;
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
      const openT = easeInOutCubic(clamp((p - 0.15) / 0.78, 0, 1));
      const pct = openT * 108 - 4;

      if (p > 0.15) {
        const stopA = clamp(pct - 1.1, -4, 104).toFixed(2);
        const stopB = clamp(pct + 1.1, -4, 104).toFixed(2);
        setMask(`linear-gradient(${ANGLE_DEG}deg, transparent 0%, transparent ${stopA}%, #000 ${stopB}%, #000 100%)`);
      } else {
        setMask('');
      }

      const line = getDiagonalLine(width, height, clamp(pct, 0, 100));

      for (let i = 0; i < sparkCount; i++) {
        const b = i * SPARK_STRIDE;
        sparks[b + 4] += dt * 1.15;
        if (sparks[b + 4] >= 1) seedSpark(sparks, b);
      }

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      ctx.strokeStyle = `rgba(232, 244, 255, ${(0.95 * envelope).toFixed(2)})`;
      ctx.lineWidth = compact ? 2.5 : 3.6;
      ctx.beginPath();
      ctx.moveTo(line.xTop, 0);
      ctx.quadraticCurveTo((line.xTop + line.xBot) * 0.5 + 36, height * 0.5, line.xBot, height);
      ctx.stroke();

      ctx.strokeStyle = `rgba(140, 184, 222, ${(0.55 * envelope).toFixed(2)})`;
      ctx.lineWidth = compact ? 10 : 16;
      ctx.beginPath();
      ctx.moveTo(line.xTop, 0);
      ctx.lineTo(line.xBot, height);
      ctx.stroke();

      for (let i = 0; i < sparkCount; i++) {
        const b = i * SPARK_STRIDE;
        const t = sparks[b];
        const life = sparks[b + 4];
        const alpha = Math.sin(life * Math.PI) * envelope;
        const sx = line.xTop + (line.xBot - line.xTop) * t + sparks[b + 1] * 2;
        const sy = height * t + (life - 0.5) * 24;
        ctx.fillStyle = i % 4 === 0
          ? `rgba(217, 65, 54, ${(alpha * 0.9).toFixed(2)})`
          : `rgba(220, 240, 255, ${(alpha * 0.85).toFixed(2)})`;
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

  return <canvas ref={canvasRef} className="tomahawk-cleave-canvas" aria-hidden="true" />;
}
