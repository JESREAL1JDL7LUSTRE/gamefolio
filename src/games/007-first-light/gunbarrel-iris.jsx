'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

const SPARK_STRIDE = 6; // angle, radOff, speed, size, life, maxLife
const RIFLING_LANDS = 8;

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function easeInOutCubic(x) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function easeOutCubic(x) {
  return 1 - Math.pow(1 - x, 3);
}

function seedIrisSpark(data, base) {
  data[base] = Math.random() * Math.PI * 2;
  data[base + 1] = (Math.random() - 0.5) * 26;
  data[base + 2] = 44 + Math.random() * 115;
  data[base + 3] = 1.1 + Math.random() * 1.9;
  data[base + 5] = 0.55 + Math.random() * 0.85;
  data[base + 4] = Math.random() * data[base + 5];
}

/**
 * Scroll-driven 007 Gunbarrel Iris Transition:
 * Locks a brushed-gold rifled optical aperture onto Bond's focal center,
 * ignites a champagne-gold First Light muzzle flash and anamorphic flare,
 * and opens the gunbarrel iris cleanly into the World section along the same progress.
 */
export function GunbarrelIris({ progressRef, surfaceRef }) {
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

    const sparkCount = compact ? 48 : 76;
    const sparks = new Float32Array(sparkCount * SPARK_STRIDE);
    for (let i = 0; i < sparkCount; i++) {
      seedIrisSpark(sparks, i * SPARK_STRIDE);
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

    function getGunbarrelGeometry(p) {
      const originPctX = compact ? 50 : 72;
      const originPctY = compact ? 32 : 38;
      const cx = width * (originPctX / 100);
      const cy = height * (originPctY / 100);
      const minDim = Math.min(width, height);
      const maxR = Math.hypot(Math.max(cx, width - cx), Math.max(cy, height - cy)) + 90;

      const lockT = easeOutCubic(clamp(p / 0.30, 0, 1));
      const baseBarrelR = minDim * (compact ? 0.31 : 0.27);
      const tOpen = clamp((p - 0.30) / 0.68, 0, 1);
      const holeR = easeInOutCubic(tOpen) * maxR;
      const barrelR = p < 0.30
        ? baseBarrelR * (1.28 - 0.28 * lockT)
        : Math.max(baseBarrelR, holeR);

      return { cx, cy, originPctX, originPctY, holeR, barrelR, tOpen, lockT };
    }

    function applyIrisMask(p, g) {
      if (!surface) return;
      let nextMask = '';
      if (p >= 0.994) {
        nextMask = 'linear-gradient(#000 0%, transparent 0%)';
      } else if (p > 0.003 && g.holeR > 1) {
        const inner = Math.max(0, g.holeR - (compact ? 6 : 8));
        const outer = g.holeR + (compact ? 10 : 12);
        nextMask = `radial-gradient(circle at ${g.cx.toFixed(1)}px ${g.cy.toFixed(1)}px, transparent ${inner.toFixed(1)}px, #000 ${outer.toFixed(1)}px)`;
      }
      if (nextMask === mask) return;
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

      if (p !== lastProgress || !geom) {
        lastProgress = p;
        geom = getGunbarrelGeometry(p);
        applyIrisMask(p, geom);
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
      const envelope = Math.min(1, p / 0.06) * Math.min(1, (1 - p) / 0.14);
      const rot = p * 1.45;
      const bandWidth = compact ? 88 : 138;
      const rInner = Math.max(12, geom.holeR > 12 ? geom.holeR : geom.barrelR * 0.42);
      const rRing = geom.holeR > 12 ? geom.holeR : geom.barrelR;

      ctx.save();
      ctx.globalAlpha = envelope;
      ctx.globalCompositeOperation = 'lighter';

      // Pass A: Rifled gunbarrel optical ring & 8 curved spiral grooves
      const outerHaloR = rRing + bandWidth;
      const ringGrad = ctx.createRadialGradient(
        geom.cx,
        geom.cy,
        Math.max(0, rRing - 10),
        geom.cx,
        geom.cy,
        outerHaloR,
      );
      ringGrad.addColorStop(0, 'rgba(255, 241, 206, 0.72)');
      ringGrad.addColorStop(0.14, 'rgba(217, 174, 98, 0.44)');
      ringGrad.addColorStop(0.55, 'rgba(148, 108, 44, 0.16)');
      ringGrad.addColorStop(1, 'rgba(11, 10, 9, 0)');

      ctx.fillStyle = ringGrad;
      ctx.beginPath();
      ctx.arc(geom.cx, geom.cy, outerHaloR, 0, Math.PI * 2);
      ctx.moveTo(geom.cx + Math.max(0, rRing - 8), geom.cy);
      ctx.arc(geom.cx, geom.cy, Math.max(0, rRing - 8), 0, Math.PI * 2);
      ctx.fill('evenodd');

      // Curved spiral rifling grooves radiating outward from the aperture edge
      ctx.lineWidth = compact ? 1.3 : 1.7;
      for (let i = 0; i < RIFLING_LANDS; i++) {
        const a0 = rot + (i * Math.PI * 2) / RIFLING_LANDS;
        const aMid = a0 + 0.24;
        const a1 = a0 + 0.56;
        const startR = Math.max(rRing, rInner);
        const midR = startR + bandWidth * 0.48;
        const endR = startR + bandWidth * 0.96;

        const g = ctx.createLinearGradient(
          geom.cx + Math.cos(a0) * startR,
          geom.cy + Math.sin(a0) * startR,
          geom.cx + Math.cos(a1) * endR,
          geom.cy + Math.sin(a1) * endR,
        );
        g.addColorStop(0, 'rgba(255, 241, 206, 0.78)');
        g.addColorStop(0.45, 'rgba(217, 174, 98, 0.42)');
        g.addColorStop(1, 'rgba(217, 174, 98, 0)');
        ctx.strokeStyle = g;
        ctx.beginPath();
        ctx.moveTo(geom.cx + Math.cos(a0) * startR, geom.cy + Math.sin(a0) * startR);
        ctx.quadraticCurveTo(
          geom.cx + Math.cos(aMid) * midR,
          geom.cy + Math.sin(aMid) * midR,
          geom.cx + Math.cos(a1) * endR,
          geom.cy + Math.sin(a1) * endR,
        );
        ctx.stroke();
      }

      // Crisp specular gunbarrel rim & secondary precision bezel
      ctx.lineWidth = compact ? 2 : 2.5;
      ctx.strokeStyle = 'rgba(255, 242, 208, 0.9)';
      ctx.beginPath();
      ctx.arc(geom.cx, geom.cy, rRing, 0, Math.PI * 2);
      ctx.stroke();

      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(217, 174, 98, 0.52)';
      ctx.beginPath();
      ctx.arc(geom.cx, geom.cy, rRing + (compact ? 11 : 16), 0, Math.PI * 2);
      ctx.stroke();

      // Pass B: Precision rangefinder degree ticks & target crosshair
      const tickCount = 24;
      for (let i = 0; i < tickCount; i++) {
        const a = -rot * 0.6 + (i * Math.PI * 2) / tickCount;
        const isCardinal = i % 6 === 0;
        const t0 = rRing + 2;
        const t1 = rRing + (isCardinal ? (compact ? 14 : 20) : (compact ? 6 : 9));
        ctx.lineWidth = isCardinal ? 1.5 : 1;
        ctx.strokeStyle = isCardinal ? 'rgba(255, 240, 200, 0.8)' : 'rgba(217, 174, 98, 0.45)';
        ctx.beginPath();
        ctx.moveTo(geom.cx + Math.cos(a) * t0, geom.cy + Math.sin(a) * t0);
        ctx.lineTo(geom.cx + Math.cos(a) * t1, geom.cy + Math.sin(a) * t1);
        ctx.stroke();
      }

      // Faint lock-in crosshair prior to breach
      if (p < 0.34) {
        const crossAlpha = (1 - clamp((p - 0.24) / 0.10, 0, 1)) * 0.45;
        const crossR = rRing * 0.26;
        ctx.lineWidth = 1;
        ctx.strokeStyle = `rgba(217, 174, 98, ${crossAlpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.moveTo(geom.cx - crossR, geom.cy);
        ctx.lineTo(geom.cx - 10, geom.cy);
        ctx.moveTo(geom.cx + 10, geom.cy);
        ctx.lineTo(geom.cx + crossR, geom.cy);
        ctx.moveTo(geom.cx, geom.cy - crossR);
        ctx.lineTo(geom.cx, geom.cy - 10);
        ctx.moveTo(geom.cx, geom.cy + 10);
        ctx.lineTo(geom.cx, geom.cy + crossR);
        ctx.stroke();
      }

      // Pass C: First Light muzzle flash & horizontal anamorphic lens flare (peaks near p = 0.30)
      const flashDist = Math.abs(p - 0.30) / 0.16;
      const flashEnv = clamp(1 - flashDist * flashDist, 0, 1);
      if (flashEnv > 0.01) {
        const coreR = (compact ? 75 : 120) * (0.7 + flashEnv * 0.65);
        const fGrad = ctx.createRadialGradient(geom.cx, geom.cy, 0, geom.cx, geom.cy, coreR);
        fGrad.addColorStop(0, `rgba(255, 250, 232, ${(0.88 * flashEnv).toFixed(2)})`);
        fGrad.addColorStop(0.26, `rgba(244, 210, 134, ${(0.56 * flashEnv).toFixed(2)})`);
        fGrad.addColorStop(0.62, `rgba(217, 174, 98, ${(0.2 * flashEnv).toFixed(2)})`);
        fGrad.addColorStop(1, 'rgba(11, 10, 9, 0)');
        ctx.fillStyle = fGrad;
        ctx.beginPath();
        ctx.arc(geom.cx, geom.cy, coreR, 0, Math.PI * 2);
        ctx.fill();

        const streakHalf = width * (0.42 + flashEnv * 0.25);
        const streakH = compact ? 16 : 24;
        const sGrad = ctx.createLinearGradient(geom.cx - streakHalf, geom.cy, geom.cx + streakHalf, geom.cy);
        sGrad.addColorStop(0, 'rgba(217, 174, 98, 0)');
        sGrad.addColorStop(0.38, `rgba(217, 174, 98, ${(0.32 * flashEnv).toFixed(2)})`);
        sGrad.addColorStop(0.5, `rgba(255, 248, 224, ${(0.85 * flashEnv).toFixed(2)})`);
        sGrad.addColorStop(0.62, `rgba(217, 174, 98, ${(0.32 * flashEnv).toFixed(2)})`);
        sGrad.addColorStop(1, 'rgba(217, 174, 98, 0)');
        ctx.fillStyle = sGrad;
        ctx.beginPath();
        ctx.ellipse(geom.cx, geom.cy, streakHalf, streakH * flashEnv, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Pass D: Trailing champagne-gold light motes along the expanding rim
      const sparkOriginR = Math.max(24, rRing);
      for (let i = 0; i < sparkCount; i++) {
        const b = i * SPARK_STRIDE;
        sparks[b + 1] += sparks[b + 2] * dt;
        sparks[b + 4] += dt;
        if (sparks[b + 4] >= sparks[b + 5]) {
          seedIrisSpark(sparks, b);
        }

        const r = Math.max(4, sparkOriginR + sparks[b + 1]);
        const sx = geom.cx + Math.cos(sparks[b]) * r;
        const sy = geom.cy + Math.sin(sparks[b]) * r;
        const lifeFrac = sparks[b + 4] / sparks[b + 5];
        const alpha = Math.sin(lifeFrac * Math.PI);

        ctx.fillStyle = i % 3 === 0
          ? `rgba(255, 246, 218, ${(alpha * 0.9).toFixed(2)})`
          : `rgba(217, 174, 98, ${(alpha * 0.82).toFixed(2)})`;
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

  return <canvas ref={canvasRef} className="gunbarrel-iris-canvas" aria-hidden="true" />;
}
