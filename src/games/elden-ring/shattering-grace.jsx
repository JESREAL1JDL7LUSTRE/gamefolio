'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

const SPARK_STRIDE = 7; // xNorm, yOff, vx, vy, size, life, maxLife
// A double-height mask keeps the feather 18% of the hero height as it moves.
const featherMask = 'linear-gradient(#000 41%, transparent 50%) center top / 100% 200% no-repeat';

function setFeatherMask(surface, mask) {
  if (!surface) return;
  surface.style.mask = mask;
  surface.style.webkitMask = mask;
}

function seedVortexSpark(data, base) {
  data[base] = 0.12 + Math.random() * 0.76;
  data[base + 1] = (Math.random() - 0.5) * 48;
  data[base + 2] = (Math.random() - 0.5) * 0.08;
  data[base + 3] = -(55 + Math.random() * 135);
  data[base + 4] = 1.6 + Math.random() * 2.4;
  data[base + 6] = 0.75 + Math.random() * 1.45;
  data[base + 5] = Math.random() * data[base + 6];
}

/**
 * Scroll-driven Elden Ring Shattering Grace transition:
 * smoothly feathered dissolve on .hero-surface paired with official golden
 * Elden Ring artwork centered in the viewport, glowing Grace light streams,
 * and surging Erdtree gold ash embers.
 */
export function ShatteringGrace({ progressRef, surfaceRef }) {
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const surface = surfaceRef?.current;
    if (reduceMotion) {
      setFeatherMask(surface, '');
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let emblemReady = false;
    const emblemImg = new window.Image();
    emblemImg.onload = () => {
      emblemReady = true;
    };
    emblemImg.src = '/elden-ring/elden-ring-emblem.webp';

    let width = canvas.clientWidth || window.innerWidth;
    let height = canvas.clientHeight || window.innerHeight;
    let compact = width < 700;
    let maskPosition;
    let hasDrawn = false;

    const sparkCount = compact ? 68 : 130;
    const sparks = new Float32Array(sparkCount * SPARK_STRIDE);
    for (let i = 0; i < sparkCount; i++) {
      seedVortexSpark(sparks, i * SPARK_STRIDE);
    }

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

    function applyFeatherMask(p) {
      if (!surface) return;
      if (p <= 0.003) {
        if (maskPosition !== undefined) {
          setFeatherMask(surface, '');
          maskPosition = undefined;
        }
        return;
      }
      const position = Math.round((p >= 0.994 ? 112 : p * 112) * 10) / 10;
      if (position === maskPosition) return;
      if (maskPosition === undefined) setFeatherMask(surface, featherMask);
      const offset = `center ${position}%`;
      surface.style.maskPosition = offset;
      surface.style.webkitMaskPosition = offset;
      maskPosition = position;
    }

    function render(now) {
      rafId = 0;
      if (!inView || document.hidden) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const t = now * 0.001;
      const p = progressRef ? progressRef.current : 0;

      applyFeatherMask(p);

      if (p <= 0.003 || p >= 0.994) {
        if (hasDrawn) {
          ctx.clearRect(0, 0, width, height);
          hasDrawn = false;
        }
        rafId = window.requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const envelope = Math.min(1, p / 0.08) * Math.min(1, (1 - p) / 0.18);
      const horizonY = height * (1 - p * 1.12);
      const cx = width * 0.5;
      const cy = horizonY - height * 0.03;

      ctx.save();
      ctx.globalAlpha = envelope;
      ctx.globalCompositeOperation = 'lighter';

      // Pass A: Soft golden atmospheric horizon bloom
      const bandTop = horizonY - (compact ? 110 : 145);
      const bandBot = horizonY + (compact ? 95 : 130);
      const hGrad = ctx.createLinearGradient(0, bandTop, 0, bandBot);
      hGrad.addColorStop(0, 'rgba(218, 148, 36, 0)');
      hGrad.addColorStop(0.45, 'rgba(232, 166, 48, 0.22)');
      hGrad.addColorStop(0.56, 'rgba(255, 224, 130, 0.34)');
      hGrad.addColorStop(0.7, 'rgba(212, 132, 24, 0.18)');
      hGrad.addColorStop(1, 'rgba(180, 102, 14, 0)');
      ctx.fillStyle = hGrad;
      ctx.fillRect(0, bandTop, width, bandBot - bandTop);

      // Centered radial glow behind emblem
      const baseSize = Math.min(width, height) * (compact ? 0.62 : 0.50);
      const burstR = baseSize * 0.62;
      const bGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, burstR);
      bGrad.addColorStop(0, 'rgba(255, 244, 206, 0.36)');
      bGrad.addColorStop(0.38, 'rgba(236, 174, 52, 0.18)');
      bGrad.addColorStop(1, 'rgba(180, 108, 18, 0)');
      ctx.fillStyle = bGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, burstR, 0, Math.PI * 2);
      ctx.fill();

      // Pass B: Official golden Elden Ring artwork centered dynamically
      if (emblemReady) {
        const shimmer = 0.86 + 0.14 * Math.sin(t * 3.0);
        const scale = 0.92 + p * 0.22;
        const drawSize = baseSize * scale;
        const fracture = Math.max(0, (p - 0.22) / 0.72);

        ctx.save();
        ctx.globalAlpha = envelope * shimmer;
        ctx.drawImage(emblemImg, cx - drawSize * 0.5, cy - drawSize * 0.5, drawSize, drawSize);

        // Expanding radial luminous echo as Shattering accelerates
        if (fracture > 0.01) {
          const echoSize = drawSize * (1 + fracture * 0.28);
          ctx.globalAlpha = envelope * 0.36 * (1 - fracture * 0.7);
          ctx.drawImage(emblemImg, cx - echoSize * 0.5, cy - echoSize * 0.5, echoSize, echoSize);
        }
        ctx.restore();
      }

      // Pass C: Sinuous Golden Guidance of Grace streams sweeping across horizon
      for (let s = 0; s < 4; s++) {
        const yOff = (s - 1.5) * (compact ? 14 : 20);
        const phase = s * 1.45;
        ctx.lineWidth = s % 2 === 0 ? 5 : 2.2;
        ctx.strokeStyle = s % 2 === 0 ? 'rgba(245, 190, 74, 0.24)' : 'rgba(255, 240, 192, 0.48)';
        ctx.beginPath();
        const steps = 28;
        for (let i = 0; i <= steps; i++) {
          const xn = i / steps;
          const sx = xn * width;
          const sy =
            horizonY +
            yOff +
            Math.sin(xn * 6.2 + t * 1.45 + phase) * 14 +
            Math.cos(xn * 11.4 - t * 0.95 + phase) * 7;
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
      }

      // Pass D: Surging Erdtree golden ash & ember vortex
      for (let i = 0; i < sparkCount; i++) {
        const b = i * SPARK_STRIDE;
        sparks[b] += sparks[b + 2] * dt;
        sparks[b + 1] += sparks[b + 3] * dt;
        sparks[b + 5] += dt;

        if (sparks[b + 5] >= sparks[b + 6] || sparks[b] < 0 || sparks[b] > 1) {
          seedVortexSpark(sparks, b);
        }

        const sx = sparks[b] * width;
        const sy = horizonY + sparks[b + 1];
        const lifeFrac = sparks[b + 5] / sparks[b + 6];
        const alpha = Math.sin(lifeFrac * Math.PI);
        const sz = sparks[b + 4];

        ctx.fillStyle = i % 3 === 0
          ? `rgba(255, 246, 214, ${(alpha * 0.92).toFixed(2)})`
          : `rgba(244, 188, 66, ${(alpha * 0.82).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, sz, 0, Math.PI * 2);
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
      setFeatherMask(surface, '');
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', syncRun);
    };
  }, [progressRef, surfaceRef, reduceMotion]);

  return <canvas ref={canvasRef} className="grace-canvas" aria-hidden="true" />;
}
