'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

const SPARK_STRIDE = 6; // xFrac, off, speed, size, life, kind

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function easeInOutCubic(x) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function seedSpark(data, base) {
  data[base] = 0.03 + Math.random() * 0.94;
  data[base + 1] = (Math.random() - 0.5) * 26;
  data[base + 2] = 45 + Math.random() * 120;
  data[base + 3] = 1.4 + Math.random() * 2.2;
  data[base + 4] = Math.random();
  data[base + 5] = Math.random();
}

export function setupBroadsideWave(gsap, heroEl, { broadsideScroll }) {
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
      if (broadsideScroll) broadsideScroll.current = this.progress();
    },
  })
    .to('.scene-scroll', { yPercent: -6, scale: 1.06, duration: 1 }, 0)
    .to('.scene-subject', { xPercent: 3, yPercent: -3, scale: 1.07, duration: 0.62, ease: 'sine.inOut' }, 0)
    .to('.hero-copy', { yPercent: -10, autoAlpha: 0, duration: 0.36, ease: 'power1.in' }, 0.1)
    .to('.broadside-wave-veil', { opacity: 0.72, duration: 0.22, ease: 'power2.out' }, 0.02)
    .to('.broadside-wave-veil', { opacity: 0, duration: 0.26, ease: 'power1.in' }, 0.7)
    .set('.hero-surface', { pointerEvents: 'none' }, 0.8)
    .set('.hero-surface', { opacity: 0 }, 1);
}

/** Naval cannon broadside flashes & surging Caribbean turquoise wave clearing the hero upward. */
export function BroadsideWave({ progressRef, surfaceRef }) {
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
      const openT = easeInOutCubic(clamp((p - 0.14) / 0.8, 0, 1));
      const pct = openT * 108 - 4;

      if (p > 0.14) {
        const w0 = clamp(pct - 2.5, -4, 104).toFixed(2);
        const w1 = clamp(pct + 2.5, -4, 104).toFixed(2);
        setMask(`linear-gradient(0deg, transparent 0%, transparent ${w0}%, #000 ${w1}%, #000 100%)`);
      } else {
        setMask('');
      }

      const crestY = height * (1 - clamp(pct, 0, 100) / 100);

      for (let i = 0; i < sparkCount; i++) {
        const b = i * SPARK_STRIDE;
        sparks[b + 4] += dt * 1.15;
        if (sparks[b + 4] >= 1) seedSpark(sparks, b);
      }

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      ctx.strokeStyle = `rgba(160, 246, 238, ${(0.92 * envelope).toFixed(2)})`;
      ctx.lineWidth = compact ? 2.8 : 4;
      ctx.beginPath();
      for (let x = 0; x <= width; x += 24) {
        const wy = crestY + Math.sin(x * 0.014 + p * 12) * (compact ? 6 : 10);
        if (x === 0) ctx.moveTo(x, wy);
        else ctx.lineTo(x, wy);
      }
      ctx.stroke();

      const flashDist = Math.abs(p - 0.24) / 0.16;
      const flashEnv = clamp(1 - flashDist * flashDist, 0, 1);
      if (flashEnv > 0.02) {
        for (const fx of [0.22, 0.52, 0.78]) {
          const cx = width * fx;
          const r = (compact ? 54 : 92) * flashEnv;
          const fg = ctx.createRadialGradient(cx, crestY, 0, cx, crestY, r);
          fg.addColorStop(0, `rgba(255, 244, 198, ${(0.88 * flashEnv).toFixed(2)})`);
          fg.addColorStop(0.45, `rgba(235, 178, 77, ${(0.42 * flashEnv).toFixed(2)})`);
          fg.addColorStop(1, 'rgba(7, 19, 22, 0)');
          ctx.fillStyle = fg;
          ctx.beginPath();
          ctx.arc(cx, crestY, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (let i = 0; i < sparkCount; i++) {
        const b = i * SPARK_STRIDE;
        const life = sparks[b + 4];
        const alpha = Math.sin(life * Math.PI) * envelope;
        const sx = width * sparks[b];
        const sy = crestY + sparks[b + 1] * 1.4 - life * 28;
        ctx.fillStyle = i % 3 === 0
          ? `rgba(235, 178, 77, ${(alpha * 0.88).toFixed(2)})`
          : `rgba(145, 245, 236, ${(alpha * 0.85).toFixed(2)})`;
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

  return <canvas ref={canvasRef} className="broadside-wave-canvas" aria-hidden="true" />;
}
