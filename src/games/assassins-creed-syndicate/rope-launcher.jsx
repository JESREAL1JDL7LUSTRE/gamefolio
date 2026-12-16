'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

const SPARK_STRIDE = 6; // angle, off, speed, size, life, kind

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function easeInOutCubic(x) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function seedSpark(data, base) {
  data[base] = Math.random() * Math.PI * 2;
  data[base + 1] = (Math.random() - 0.5) * 26;
  data[base + 2] = 44 + Math.random() * 110;
  data[base + 3] = 1.4 + Math.random() * 2.2;
  data[base + 4] = Math.random();
  data[base + 5] = Math.random();
}

export function setupRopeLauncher(gsap, heroEl, { ropeScroll }) {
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
      if (ropeScroll) ropeScroll.current = this.progress();
    },
  })
    .to('.scene-scroll', { yPercent: -6, scale: 1.06, duration: 1 }, 0)
    .to('.scene-subject', { xPercent: 2, yPercent: -6, scale: 1.07, duration: 0.62, ease: 'sine.inOut' }, 0)
    .to('.hero-copy', { yPercent: -10, autoAlpha: 0, duration: 0.36, ease: 'power1.in' }, 0.1)
    .to('.rope-launcher-veil', { opacity: 0.72, duration: 0.22, ease: 'power2.out' }, 0.02)
    .to('.rope-launcher-veil', { opacity: 0, duration: 0.26, ease: 'power1.in' }, 0.7)
    .set('.hero-surface', { pointerEvents: 'none' }, 0.8)
    .set('.hero-surface', { opacity: 0 }, 1);
}

/** Taut Rope Launcher zipline & rotating Big Ben brass clockwork gear iris reveal. */
export function RopeLauncher({ progressRef, surfaceRef }) {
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
      const cx = width * (compact ? 0.5 : 0.66);
      const cy = height * (compact ? 0.38 : 0.46);
      const maxR = Math.hypot(Math.max(cx, width - cx), Math.max(cy, height - cy)) * 1.06;
      const openT = clamp((p - 0.22) / 0.72, 0, 1);
      const holeR = easeInOutCubic(openT) * maxR;

      if (p > 0.22 && holeR > 2) {
        const inner = Math.max(0, holeR - 9);
        const outer = holeR + 11;
        setMask(`radial-gradient(circle at ${cx.toFixed(1)}px ${cy.toFixed(1)}px, transparent ${inner.toFixed(1)}px, #000 ${outer.toFixed(1)}px)`);
      } else {
        setMask('');
      }

      for (let i = 0; i < sparkCount; i++) {
        const b = i * SPARK_STRIDE;
        sparks[b + 4] += dt * 1.15;
        if (sparks[b + 4] >= 1) seedSpark(sparks, b);
      }

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      const lineT = clamp(p / 0.24, 0, 1);
      const lx = cx * lineT;
      const ly = height * 0.82 + (cy - height * 0.82) * lineT;
      ctx.strokeStyle = `rgba(226, 164, 76, ${(0.86 * envelope).toFixed(2)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, height * 0.82);
      ctx.lineTo(lx, ly);
      ctx.stroke();

      const gearR = Math.max(38, holeR);
      const teeth = 16;
      const rot = p * 2.2;
      ctx.strokeStyle = `rgba(226, 164, 76, ${(0.92 * envelope).toFixed(2)})`;
      ctx.lineWidth = compact ? 2.2 : 3;
      ctx.beginPath();
      ctx.arc(cx, cy, gearR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = `rgba(69, 184, 132, ${(0.55 * envelope).toFixed(2)})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy, gearR + 14, 0, Math.PI * 2);
      ctx.stroke();

      for (let k = 0; k < teeth; k++) {
        const a = rot + (k * Math.PI * 2) / teeth;
        ctx.strokeStyle = `rgba(255, 224, 158, ${(0.76 * envelope).toFixed(2)})`;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * gearR, cy + Math.sin(a) * gearR);
        ctx.lineTo(cx + Math.cos(a) * (gearR + 12), cy + Math.sin(a) * (gearR + 12));
        ctx.stroke();
      }

      for (let i = 0; i < sparkCount; i++) {
        const b = i * SPARK_STRIDE;
        const angle = sparks[b];
        const life = sparks[b + 4];
        const alpha = Math.sin(life * Math.PI) * envelope;
        const r = gearR + sparks[b + 1] + life * 38;
        const sx = cx + Math.cos(angle) * r;
        const sy = cy + Math.sin(angle) * r;
        ctx.fillStyle = i % 3 === 0
          ? `rgba(69, 184, 132, ${(alpha * 0.84).toFixed(2)})`
          : `rgba(226, 164, 76, ${(alpha * 0.88).toFixed(2)})`;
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

  return <canvas ref={canvasRef} className="rope-launcher-canvas" aria-hidden="true" />;
}
