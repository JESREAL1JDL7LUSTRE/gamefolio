'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

const WEAK_POINTS = [
  [0.18, 0.24], [0.32, 0.68], [0.44, 0.36], [0.54, 0.78], [0.76, 0.22],
  [0.84, 0.56], [0.24, 0.52], [0.68, 0.76], [0.38, 0.16], [0.89, 0.38],
];

const RING_ARCS = [
  [[0.15, 1.45], [2.1, 3.45], [4.05, 5.5]],
  [[0.55, 2.05], [2.65, 4.15], [4.7, 6.05]],
  [[0.0, 1.15], [1.95, 3.05], [3.95, 5.2]],
];

const SPARK_STRIDE = 6; // angle, radOff, speed, size, life, maxLife

function seedPulseSpark(data, base) {
  data[base] = Math.random() * Math.PI * 2;
  data[base + 1] = (Math.random() - 0.5) * 32;
  data[base + 2] = 55 + Math.random() * 135;
  data[base + 3] = 1.3 + Math.random() * 2.1;
  data[base + 5] = 0.55 + Math.random() * 0.9;
  data[base + 4] = Math.random() * data[base + 5];
}

function easeInOutQuad(x) {
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

function drawPolygon(ctx, cx, cy, r, sides, rotation) {
  ctx.beginPath();
  for (let i = 0; i < sides; i++) {
    const a = rotation + (i * Math.PI * 2) / sides;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

/**
 * Scroll-driven Horizon Focus AR Scan Wave:
 * Ignites from Aloy's Focus earpiece with Cauldron override telemetry arcs,
 * sweeps a radial wireframe scan ring and amber weak-point brackets across the hero,
 * and peels `.hero-surface` radially along the exact same wavefront radius.
 */
export function FocusPulse({ progressRef, surfaceRef }) {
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

    const sparkCount = compact ? 72 : 110;
    const sparks = new Float32Array(sparkCount * SPARK_STRIDE);
    for (let i = 0; i < sparkCount; i++) {
      seedPulseSpark(sparks, i * SPARK_STRIDE);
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

    function getPulseGeometry(p) {
      const originPctX = compact ? 51 : 78;
      const originPctY = compact ? 18 : 20;
      const cx = width * (originPctX / 100);
      const cy = height * (originPctY / 100);
      const maxR = Math.hypot(Math.max(cx, width - cx), Math.max(cy, height - cy)) + 100;
      const tWave = Math.max(0, Math.min(1, (p - 0.14) / 0.82));
      const holeR = easeInOutQuad(tWave) * maxR;
      return { cx, cy, originPctX, originPctY, holeR, tWave };
    }

    function applyFocusMask(p, geom) {
      if (!surface) return;
      let nextMask = '';
      if (p >= 0.994) {
        nextMask = 'linear-gradient(#000 0%, transparent 0%)';
      } else if (p > 0.003 && geom.holeR > 1) {
        const inner = Math.max(0, geom.holeR - (compact ? 24 : 36));
        const outer = geom.holeR + (compact ? 16 : 24);
        nextMask = `radial-gradient(circle at ${geom.originPctX}% ${geom.originPctY}%, transparent ${inner.toFixed(1)}px, #000 ${outer.toFixed(1)}px)`;
      }
      if (nextMask === mask) return;
      surface.style.maskImage = nextMask;
      surface.style.webkitMaskImage = nextMask;
      mask = nextMask;
    }

    function drawTriangleMeshBand(geom, bandAlpha) {
      const cell = compact ? 34 : 42;
      const rowH = cell * 0.8660254;
      const bandHalf = compact ? 38 : 54;
      const rMin = Math.max(0, geom.holeR - bandHalf);
      const rMax = geom.holeR + bandHalf;

      const rowStart = Math.max(0, Math.floor((geom.cy - rMax) / rowH));
      const rowEnd = Math.min(Math.ceil(height / rowH), Math.ceil((geom.cy + rMax) / rowH));
      const colStart = Math.max(0, Math.floor((geom.cx - rMax) / cell) - 1);
      const colEnd = Math.min(Math.ceil(width / cell) + 1, Math.ceil((geom.cx + rMax) / cell) + 1);

      ctx.save();
      ctx.lineWidth = 1;
      for (let row = rowStart; row < rowEnd; row++) {
        const y0 = row * rowH;
        const y1 = y0 + rowH;
        const shift0 = (row & 1) ? cell * 0.5 : 0;
        const shift1 = ((row + 1) & 1) ? cell * 0.5 : 0;

        for (let col = colStart; col < colEnd; col++) {
          const x0 = col * cell + shift0;
          const x1 = x0 + cell;
          const xMid = col * cell + shift1 + cell * 0.5;
          const dist = Math.hypot((x0 + x1) * 0.5 - geom.cx, (y0 + y1) * 0.5 - geom.cy);
          if (dist < rMin || dist > rMax) continue;

          const falloff = 1 - Math.abs(dist - geom.holeR) / bandHalf;
          ctx.strokeStyle = `rgba(52, 224, 247, ${(0.34 * falloff * bandAlpha).toFixed(2)})`;
          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.lineTo(x1, y0);
          ctx.lineTo(xMid, y1);
          ctx.closePath();
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    function drawWeakPoint(wx, wy, strength) {
      const r = compact ? 13 : 17;
      const b = compact ? 6 : 8;
      ctx.save();
      ctx.translate(wx, wy);

      // Amber Focus highlight diamond
      ctx.strokeStyle = `rgba(255, 200, 69, ${(0.88 * strength).toFixed(2)})`;
      ctx.fillStyle = `rgba(255, 200, 69, ${(0.18 * strength).toFixed(2)})`;
      ctx.lineWidth = 1.6;
      drawPolygon(ctx, 0, 0, r * 0.65, 3, -Math.PI / 2);
      ctx.fill();
      ctx.stroke();

      // Corner telemetry brackets
      ctx.strokeStyle = `rgba(255, 226, 138, ${(0.82 * strength).toFixed(2)})`;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-r, -r + b); ctx.lineTo(-r, -r); ctx.lineTo(-r + b, -r);
      ctx.moveTo(r - b, -r); ctx.lineTo(r, -r); ctx.lineTo(r, -r + b);
      ctx.moveTo(r, r - b); ctx.lineTo(r, r); ctx.lineTo(r - b, r);
      ctx.moveTo(-r + b, r); ctx.lineTo(-r, r); ctx.lineTo(-r, r - b);
      // Angled telemetry callout tick
      ctx.moveTo(r + 2, -r + 2);
      ctx.lineTo(r + 16, -r - 12);
      ctx.lineTo(r + 36, -r - 12);
      ctx.stroke();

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
        geom = getPulseGeometry(p);
        applyFocusMask(p, geom);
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

      ctx.save();
      ctx.globalAlpha = envelope;
      ctx.globalCompositeOperation = 'lighter';

      // Pass A: Focus earpiece ignition bloom, counter-rotating arcs & Cauldron triangle glyph
      const chargeEnv = Math.min(1, p / 0.08) * (1 - Math.max(0, Math.min(1, (p - 0.34) / 0.28)));
      if (chargeEnv > 0.01) {
        const coreR = (compact ? 42 : 58) * (0.75 + p * 0.9);
        const cGrad = ctx.createRadialGradient(geom.cx, geom.cy, 0, geom.cx, geom.cy, coreR * 1.9);
        cGrad.addColorStop(0, `rgba(224, 252, 255, ${(0.82 * chargeEnv).toFixed(2)})`);
        cGrad.addColorStop(0.28, `rgba(52, 224, 247, ${(0.52 * chargeEnv).toFixed(2)})`);
        cGrad.addColorStop(0.65, `rgba(116, 86, 255, ${(0.22 * chargeEnv).toFixed(2)})`);
        cGrad.addColorStop(1, 'rgba(7, 17, 20, 0)');
        ctx.fillStyle = cGrad;
        ctx.beginPath();
        ctx.arc(geom.cx, geom.cy, coreR * 1.9, 0, Math.PI * 2);
        ctx.fill();

        for (let ring = 0; ring < 3; ring++) {
          const arcR = coreR * (0.58 + ring * 0.28);
          const rot = t * (ring % 2 === 0 ? 1.4 : -1.05) + p * (ring + 1) * 3.1;
          ctx.save();
          ctx.translate(geom.cx, geom.cy);
          ctx.rotate(rot);
          ctx.lineWidth = ring === 1 ? 2.4 : 1.4;
          ctx.strokeStyle = ring === 1
            ? `rgba(220, 252, 255, ${(0.9 * chargeEnv).toFixed(2)})`
            : `rgba(52, 224, 247, ${(0.65 * chargeEnv).toFixed(2)})`;
          for (const [a0, a1] of RING_ARCS[ring]) {
            ctx.beginPath();
            ctx.arc(0, 0, arcR, a0, a1);
            ctx.stroke();
          }
          ctx.restore();
        }

        // Cauldron override dual triangle glyph
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = `rgba(52, 224, 247, ${(0.78 * chargeEnv).toFixed(2)})`;
        drawPolygon(ctx, geom.cx, geom.cy, coreR * 0.48, 3, -Math.PI / 2 + p * 1.8);
        ctx.stroke();
        ctx.strokeStyle = `rgba(255, 200, 69, ${(0.64 * chargeEnv).toFixed(2)})`;
        drawPolygon(ctx, geom.cx, geom.cy, coreR * 0.3, 3, Math.PI / 2 - p * 2.2);
        ctx.stroke();
      }

      // Pass B: Expanding radial AR wavefront & triangular wireframe scan lattice
      if (geom.holeR > 4) {
        const waveEnv = Math.min(1, geom.tWave / 0.1) * Math.min(1, (1 - geom.tWave) / 0.16);
        const haloW = compact ? 64 : 92;
        const innerR = Math.max(0, geom.holeR - haloW);
        const outerR = geom.holeR + haloW;
        const wGrad = ctx.createRadialGradient(geom.cx, geom.cy, innerR, geom.cx, geom.cy, outerR);
        wGrad.addColorStop(0, 'rgba(52, 224, 247, 0)');
        wGrad.addColorStop(0.36, `rgba(104, 86, 255, ${(0.22 * waveEnv).toFixed(2)})`);
        wGrad.addColorStop(0.5, `rgba(52, 224, 247, ${(0.56 * waveEnv).toFixed(2)})`);
        wGrad.addColorStop(0.58, `rgba(232, 253, 255, ${(0.75 * waveEnv).toFixed(2)})`);
        wGrad.addColorStop(0.75, `rgba(52, 224, 247, ${(0.18 * waveEnv).toFixed(2)})`);
        wGrad.addColorStop(1, 'rgba(7, 17, 20, 0)');
        ctx.fillStyle = wGrad;
        ctx.beginPath();
        ctx.arc(geom.cx, geom.cy, outerR, 0, Math.PI * 2);
        ctx.moveTo(geom.cx + innerR, geom.cy);
        ctx.arc(geom.cx, geom.cy, innerR, 0, Math.PI * 2);
        ctx.fill('evenodd');

        // Crisp leading wavefront edge ring
        ctx.lineWidth = compact ? 2 : 2.6;
        ctx.strokeStyle = `rgba(218, 252, 255, ${(0.88 * waveEnv).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(geom.cx, geom.cy, geom.holeR, 0, Math.PI * 2);
        ctx.stroke();

        drawTriangleMeshBand(geom, waveEnv);

        // Pass C: Amber weak-point scan brackets that ping as the Focus wave sweeps over them
        const pingRadius = compact ? 100 : 135;
        for (let i = 0; i < WEAK_POINTS.length; i++) {
          const wx = WEAK_POINTS[i][0] * width;
          const wy = WEAK_POINTS[i][1] * height;
          const d = Math.hypot(wx - geom.cx, wy - geom.cy);
          const proximity = 1 - Math.abs(d - geom.holeR) / pingRadius;
          if (proximity > 0.05) {
            drawWeakPoint(wx, wy, Math.min(1, proximity * 1.25) * waveEnv);
          }
        }
      }

      // Pass D: Trailing cyan & amber AR telemetry sparks along the scan ring
      const sparkOriginR = geom.holeR > 24 ? geom.holeR : (compact ? 38 : 54);
      for (let i = 0; i < sparkCount; i++) {
        const b = i * SPARK_STRIDE;
        sparks[b + 1] += sparks[b + 2] * dt;
        sparks[b + 4] += dt;
        if (sparks[b + 4] >= sparks[b + 5]) {
          seedPulseSpark(sparks, b);
        }

        const r = Math.max(4, sparkOriginR + sparks[b + 1]);
        const sx = geom.cx + Math.cos(sparks[b]) * r;
        const sy = geom.cy + Math.sin(sparks[b]) * r;
        const lifeFrac = sparks[b + 4] / sparks[b + 5];
        const alpha = Math.sin(lifeFrac * Math.PI);

        ctx.fillStyle = i % 4 === 0
          ? `rgba(255, 200, 69, ${(alpha * 0.88).toFixed(2)})`
          : i % 2 === 0
            ? `rgba(228, 252, 255, ${(alpha * 0.92).toFixed(2)})`
            : `rgba(52, 224, 247, ${(alpha * 0.85).toFixed(2)})`;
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

  return <canvas ref={canvasRef} className="focus-pulse-canvas" aria-hidden="true" />;
}
