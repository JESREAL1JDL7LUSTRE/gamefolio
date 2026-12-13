'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

const FILAMENT_STRIDE = 7; // xNorm, hUp, hDown, speed, phase, width, brightness
const SPARK_STRIDE = 8; // xNorm, yOff, vx, vy, size, life, maxLife, hot
const VOLUME_STRIDE = 5; // xNorm, widthNorm, heightPx, driftSpeed, phase

function hash(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function getContinuousWaveY(xNorm, height, p, t, compact) {
  const baseY = height * (1 - p * 1.16);
  const swell = Math.sin(Math.min(1, p * 1.05) * Math.PI);
  const amp = height * (compact ? 0.04 : 0.05) * swell;
  const wave =
    0.48 * Math.sin(xNorm * 4.7 + t * 1.15 + p * 3.2) +
    0.27 * Math.cos(xNorm * 9.3 - t * 1.65 + p * 1.8) +
    0.16 * Math.sin(xNorm * 17.5 + t * 2.4 - p * 5.0) +
    0.09 * Math.cos(xNorm * 29.0 - t * 3.1);
  return baseY + amp * wave;
}

function getPixelWaveY(colIdx, colCount, height, p, t, compact, cell) {
  const xNorm = (colIdx + 0.5) / colCount;
  const rawY = getContinuousWaveY(xNorm, height, p, t, compact);
  const tremorTick = Math.floor(t * 9);
  const tremor = (hash(colIdx * 4.3 + tremorTick * 0.67) - 0.5) * 2.2 * cell;
  const swell = Math.sin(Math.min(1, p * 1.05) * Math.PI);
  return Math.round((rawY + tremor * swell) / cell) * cell;
}

function seedSpark(sparks, base, hotBias) {
  sparks[base] = Math.random();
  sparks[base + 1] = (Math.random() - 0.5) * 34;
  sparks[base + 2] = (Math.random() - 0.35) * 0.055;
  sparks[base + 3] = (Math.random() - 0.62) * 58;
  sparks[base + 4] = 2 + Math.random() * 1.6;
  sparks[base + 6] = 0.7 + Math.random() * 1.5;
  sparks[base + 5] = Math.random() * sparks[base + 6];
  sparks[base + 7] = Math.random() < hotBias ? 1 : 0;
}

function createGlowSprite(width, stops) {
  const sprite = document.createElement('canvas');
  sprite.width = width;
  sprite.height = 256;
  const ctx = sprite.getContext('2d');
  const gradient = width === 1
    ? ctx.createLinearGradient(0, 0, 0, sprite.height)
    : ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  for (const [offset, color] of stops) gradient.addColorStop(offset, color);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, sprite.width, sprite.height);
  return sprite;
}

function createDitherRows(cell, upSpan, downSpan) {
  const firstRow = -Math.floor(upSpan / cell);
  const lastRow = Math.floor(downSpan / cell);
  return Array.from({ length: lastRow - firstRow + 1 }, (_, i) => {
    const row = firstRow + i;
    const dy = row * cell;
    const distance = dy < 0 ? -dy / upSpan : dy / downSpan;
    const fade = Math.max(0.18, 1 - distance * 0.85);
    return {
      row,
      threshold: distance * 1.12,
      crimson: `rgba(64, 0, 12, ${(0.55 * fade).toFixed(2)})`,
      obsidian: `rgba(5, 0, 3, ${(0.84 * fade).toFixed(2)})`,
    };
  });
}

/**
 * Dynamic, pixelized Cyberpunk 2077 Blackwall breach VFX:
 * pixel-dithered dissolving abyssal edge, pixelized billowing 3D particle waves,
 * towering vertical crimson data filaments, pixel-core white-crimson horizon beam,
 * and drifting square sparks synced to .hero-surface staircase clip-path.
 */
export function BlackwallBreach({ progressRef, surfaceRef }) {
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const surface = surfaceRef?.current;
    if (reduceMotion) {
      if (surface) surface.style.clipPath = '';
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.clientWidth || window.innerWidth;
    let height = canvas.clientHeight || window.innerHeight;
    let compact = width < 700;
    let cell = compact ? 8 : 10;
    let clipCols = compact ? 32 : 48;
    let clipState = 'none';
    let hasDrawn = false;

    const filamentCount = compact ? 95 : 175;
    const filaments = new Float32Array(filamentCount * FILAMENT_STRIDE);
    for (let i = 0; i < filamentCount; i++) {
      const b = i * FILAMENT_STRIDE;
      filaments[b] = Math.random();
      filaments[b + 1] = (compact ? 85 : 120) + Math.random() * (compact ? 175 : 240);
      filaments[b + 2] = (compact ? 65 : 90) + Math.random() * (compact ? 120 : 170);
      filaments[b + 3] = (Math.random() < 0.5 ? -1 : 1) * (0.45 + Math.random() * 1.35);
      filaments[b + 4] = Math.random() * Math.PI * 2;
      filaments[b + 5] = 0.65 + Math.random() * 1.15;
      filaments[b + 6] = 0.22 + Math.random() * 0.72;
    }

    const sparkCount = compact ? 45 : 95;
    const sparks = new Float32Array(sparkCount * SPARK_STRIDE);
    for (let i = 0; i < sparkCount; i++) {
      seedSpark(sparks, i * SPARK_STRIDE, 0.36);
    }

    const volumeCount = compact ? 8 : 14;
    const volumes = new Float32Array(volumeCount * VOLUME_STRIDE);
    for (let i = 0; i < volumeCount; i++) {
      const b = i * VOLUME_STRIDE;
      volumes[b] = (i + Math.random() * 0.7) / volumeCount;
      volumes[b + 1] = (compact ? 0.06 : 0.045) + Math.random() * 0.08;
      volumes[b + 2] = (compact ? 58 : 84) + Math.random() * 110;
      volumes[b + 3] = (Math.random() - 0.5) * 0.025;
      volumes[b + 4] = Math.random() * Math.PI * 2;
    }

    const volumeGlow = createGlowSprite(1, [
      [0, 'rgba(180, 0, 28, 0)'],
      [0.45, 'rgba(225, 12, 46, 0.14)'],
      [0.62, 'rgba(255, 64, 102, 0.22)'],
      [1, 'rgba(140, 0, 22, 0)'],
    ]);
    const filamentGlow = createGlowSprite(1, [
      [0, 'rgba(180, 0, 26, 0)'],
      [0.32, 'rgba(235, 10, 42, 0.55)'],
      [0.58, 'rgb(255, 76, 108)'],
      [0.74, 'rgba(220, 12, 42, 0.45)'],
      [1, 'rgba(140, 0, 20, 0)'],
    ]);
    const flareGlow = createGlowSprite(256, [
      [0, 'rgba(255, 242, 246, 0.72)'],
      [0.28, 'rgba(255, 42, 82, 0.42)'],
      [1, 'rgba(200, 0, 30, 0)'],
    ]);

    let waveCols;
    let clipEdges;
    let ditherRows;
    let ribbonFrontier;
    let ribbonColors;

    function syncSize() {
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      compact = width < 700;
      cell = compact ? 8 : 10;
      clipCols = compact ? 32 : 48;
      waveCols = new Float32Array(clipCols);
      clipEdges = Array.from({ length: clipCols + 1 }, (_, i) => `${((i / clipCols) * 100).toFixed(2)}%`);
      ditherRows = createDitherRows(cell, compact ? 104 : 138, compact ? 76 : 102);
      ribbonFrontier = new Float64Array(Math.ceil(width / (compact ? 10 : 8)));
      const ribbons = compact ? 11 : 15;
      ribbonColors = Array.from({ length: ribbons }, (_, r) => {
        const depthFade = Math.sin((1 - (r / (ribbons - 1)) * 0.72) * Math.PI * 0.5);
        return [
          `rgba(255, 224, 234, ${(0.58 * depthFade).toFixed(2)})`,
          `rgba(255, 82, 122, ${(0.48 * depthFade).toFixed(2)})`,
          `rgba(220, 10, 42, ${(0.34 * depthFade).toFixed(2)})`,
        ];
      });
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      clipState = 'dirty';
      hasDrawn = false;
    }

    syncSize();

    let rafId = 0;
    let inView = true;
    let lastTime = performance.now();

    function applyClipPath(p, t) {
      if (p <= 0.003) {
        if (surface && clipState !== 'empty') {
          surface.style.clipPath = '';
          clipState = 'empty';
        }
        return;
      }
      if (p >= 0.994) {
        if (surface && clipState !== 'hidden') {
          surface.style.clipPath = 'inset(0 0 100% 0)';
          clipState = 'hidden';
        }
        return;
      }

      let changed = clipState !== 'active';
      for (let i = 0; i < clipCols; i++) {
        const next = getPixelWaveY(i, clipCols, height, p, t, compact, cell);
        if (waveCols[i] !== next) changed = true;
        waveCols[i] = next;
      }
      if (!surface || !changed) return;

      const pts = ['0% 0%', '100% 0%'];
      for (let i = clipCols - 1; i >= 0; i--) {
        const yPct = ((waveCols[i] / height) * 100).toFixed(2);
        pts.push(`${clipEdges[i + 1]} ${yPct}%`, `${clipEdges[i]} ${yPct}%`);
      }
      surface.style.clipPath = `polygon(${pts.join(',')})`;
      clipState = 'active';
    }

    function getColumnFrontierY(xNorm) {
      const colIdx = Math.min(clipCols - 1, Math.max(0, Math.floor(xNorm * clipCols)));
      return waveCols[colIdx];
    }

    function render(now) {
      rafId = 0;
      if (!inView || document.hidden) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const t = now * 0.001;
      const p = progressRef ? progressRef.current : 0;

      applyClipPath(p, t);

      if (p <= 0.003 || p >= 0.994) {
        if (hasDrawn) {
          ctx.clearRect(0, 0, width, height);
          hasDrawn = false;
        }
        rafId = window.requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const envelope = Math.min(1, p / 0.065) * Math.min(1, (1 - p) / 0.14);
      const ditherTick = Math.floor(t * 7);

      ctx.save();
      ctx.globalAlpha = envelope;

      // Pass A: Pixel-dithered dissolving obsidian & deep-crimson backdrop (zero curved stroke)
      const gridCols = Math.ceil(width / cell);
      for (let c = 0; c < gridCols; c++) {
        const cx = c * cell;
        const xNorm = (cx + cell * 0.5) / width;
        const frontierRow = getColumnFrontierY(xNorm) / cell;

        for (const row of ditherRows) {
          const r = frontierRow + row.row;
          const ry = r * cell;
          if (ry < 0 || ry >= height) continue;

          const n = hash(c * 3.71 + r * 17.3 + ditherTick * 0.41);
          if (n <= row.threshold) continue;

          ctx.fillStyle = n > 0.72 ? row.crimson : row.obsidian;
          ctx.fillRect(cx, ry, cell, cell);
        }
      }

      // Additive luminescence for cyberspace energy
      ctx.globalCompositeOperation = 'lighter';

      // Pass B: Pixel-aligned translucent crimson cyberspace glow volumes
      ctx.fillStyle = 'rgba(255, 120, 150, 0.16)';
      for (let i = 0; i < volumeCount; i++) {
        const b = i * VOLUME_STRIDE;
        let xNorm = volumes[b] + volumes[b + 3] * dt;
        if (xNorm < -0.1) xNorm += 1.2;
        else if (xNorm > 1.1) xNorm -= 1.2;
        volumes[b] = xNorm;

        const vw = Math.round((volumes[b + 1] * width) / cell) * cell;
        const vh = volumes[b + 2];
        const cx = Math.round((xNorm * width) / cell) * cell;
        const cy = getColumnFrontierY(xNorm);
        const pulse = 0.55 + 0.45 * Math.sin(t * 2.1 + volumes[b + 4]);

        ctx.globalAlpha = envelope * pulse;
        ctx.drawImage(volumeGlow, cx - vw * 0.5, cy - vh, vw, vh * 1.65);
        for (let sx = cx - vw * 0.42; sx < cx + vw * 0.42; sx += 8) {
          ctx.fillRect(sx, cy - vh * 0.58, 1, vh * 0.92);
        }
      }

      // Pass C: Pixelized 3D billowing particle membrane (pure pixel grid, zero smooth curves)
      ctx.globalAlpha = envelope;
      const ribbons = ribbonColors.length;
      const nodeStep = compact ? 10 : 8;
      const snap = 4;
      for (let i = 0; i < ribbonFrontier.length; i++) {
        ribbonFrontier[i] = getContinuousWaveY((i * nodeStep) / width, height, p, t, compact);
      }
      for (let r = 0; r < ribbons; r++) {
        const rNorm = r / (ribbons - 1);
        const ribbonLift = (rNorm - 0.16) * (compact ? 112 : 162);
        const [bright, pink, crimson] = ribbonColors[r];

        for (let i = 0; i < ribbonFrontier.length; i++) {
          const x = i * nodeStep;
          const xNorm = x / width;
          const bulge =
            Math.sin(xNorm * 6.5 + t * 1.35 + r * 0.44) *
            Math.cos(xNorm * 13.0 - t * 0.95 - r * 0.28);
          const rawPy = ribbonFrontier[i] - ribbonLift * (0.45 + 0.55 * Math.sin(xNorm * Math.PI)) + bulge * (compact ? 22 : 34);
          const px = Math.round(x / snap) * snap;
          const py = Math.round(rawPy / snap) * snap;

          const peak = Math.max(0, Math.min(1, 0.48 + bulge * 0.72));
          if (hash(px * 0.13 + py * 0.29 + r * 3.1) > 0.78 && peak < 0.52) continue;

          const dotSize = peak > 0.82 ? 3 : 2;
          ctx.fillStyle = peak > 0.84 ? bright : peak > 0.55 ? pink : crimson;
          ctx.fillRect(px, py, dotSize, dotSize);
        }
      }

      // Pass D: Razor-thin towering vertical crimson data-stream filaments
      ctx.fillStyle = 'rgba(255, 208, 220, 0.9)';
      for (let i = 0; i < filamentCount; i++) {
        const b = i * FILAMENT_STRIDE;
        const xNorm = filaments[b];
        const hUp = filaments[b + 1];
        const hDown = filaments[b + 2];
        const speed = filaments[b + 3];
        const phase = filaments[b + 4];
        const fw = filaments[b + 5];
        const bright = filaments[b + 6];

        const fx = xNorm * width;
        const fy = getColumnFrontierY(xNorm);
        const flicker = 0.68 + 0.32 * Math.sin(t * 5.2 + phase);
        const alpha = bright * flicker * 0.6;

        ctx.globalAlpha = envelope * alpha;
        ctx.drawImage(filamentGlow, fx, fy - hUp, fw, hUp + hDown);

        const beadNorm = ((t * speed + phase) % 1 + 1) % 1;
        const by = Math.round((fy - hUp + beadNorm * (hUp + hDown)) / 2) * 2;
        ctx.fillRect(fx - 0.25, by - 7, fw + 0.5, 14);
      }

      // Pass E: Dynamic pixelized white-to-crimson horizon seam + soft volumetric halo
      ctx.globalAlpha = envelope;
      const seamStep = compact ? 6 : 8;
      for (let x = 0; x < width; x += seamStep) {
        const xNorm = (x + seamStep * 0.5) / width;
        const fy = getColumnFrontierY(xNorm);
        const shimmer = hash(x * 0.37 + Math.floor(t * 12) * 1.9);

        // Soft volumetric crimson aura without hard borders
        ctx.fillStyle = 'rgba(210, 0, 34, 0.13)';
        ctx.fillRect(x, fy - 42, seamStep, 84);
        ctx.fillStyle = 'rgba(255, 24, 64, 0.28)';
        ctx.fillRect(x, fy - 18, seamStep, 36);
        ctx.fillStyle = 'rgba(255, 118, 152, 0.58)';
        ctx.fillRect(x, fy - 6, seamStep, 12);

        // Crisp pixelized blazing white-pink core + scattered shimmering sub-pixels
        ctx.fillStyle = shimmer > 0.14 ? 'rgba(255, 246, 249, 0.96)' : 'rgba(255, 175, 195, 0.92)';
        ctx.fillRect(x, fy - 2, seamStep, 4);

        if (shimmer > 0.55) {
          const offset = shimmer > 0.78 ? -6 : 4;
          ctx.fillStyle = 'rgba(255, 210, 224, 0.85)';
          ctx.fillRect(x, fy + offset, seamStep - 1, 2);
        }
      }

      // Drifting elliptical horizon flare surges
      const surgeCount = compact ? 3 : 4;
      for (let s = 0; s < surgeCount; s++) {
        const sxNorm = ((0.18 + s * 0.24 + Math.sin(t * 0.55 + s * 2.1) * 0.12) % 1 + 1) % 1;
        const sx = sxNorm * width;
        const sy = getColumnFrontierY(sxNorm);
        const rx = (compact ? 110 : 190) * (0.85 + 0.25 * Math.sin(t * 1.9 + s));
        const ry = compact ? 28 : 42;

        ctx.drawImage(flareGlow, sx - rx, sy - ry, rx * 2, ry * 2);
      }

      // Pass F: Free-floating detached square pixel sparks peeling out into the dark
      for (let i = 0; i < sparkCount; i++) {
        const b = i * SPARK_STRIDE;
        sparks[b] += sparks[b + 2] * dt;
        sparks[b + 1] += sparks[b + 3] * dt;
        sparks[b + 5] += dt;

        if (sparks[b + 5] >= sparks[b + 6] || sparks[b] < -0.05 || sparks[b] > 1.05) {
          seedSpark(sparks, b, 0.36);
        }

        const xNorm = sparks[b];
        const fy = getColumnFrontierY(xNorm);
        const sx = Math.round((xNorm * width) / 2) * 2;
        const sy = Math.round((fy + sparks[b + 1]) / 2) * 2;
        const lifeFrac = sparks[b + 5] / sparks[b + 6];
        const sparkAlpha = Math.sin(lifeFrac * Math.PI);
        const size = sparks[b + 4];
        const isHot = sparks[b + 7] > 0.5;

        ctx.fillStyle = isHot
          ? `rgba(255, 230, 238, ${sparkAlpha * 0.92})`
          : `rgba(255, 48, 86, ${sparkAlpha * 0.85})`;
        ctx.fillRect(sx - size * 0.5, sy - size * 0.5, size, size);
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
      if (surface) surface.style.clipPath = '';
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', syncRun);
    };
  }, [progressRef, surfaceRef, reduceMotion]);

  return <canvas ref={canvasRef} className="blackwall-canvas" aria-hidden="true" />;
}
