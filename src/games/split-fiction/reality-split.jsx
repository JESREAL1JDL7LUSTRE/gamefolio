'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

const ANGLE_DEG = 98;
const ANGLE_RAD = (ANGLE_DEG * Math.PI) / 180;
const UX = Math.sin(ANGLE_RAD);
const UY = -Math.cos(ANGLE_RAD);
const SPARK_STRIDE = 6; // t (0..1 along line), normalOffset, speed, size, life, side (0=left scifi, 1=right fantasy)

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function easeInOutCubic(x) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function seedRiftSpark(data, base, side) {
  data[base] = 0.04 + Math.random() * 0.92;
  data[base + 1] = (Math.random() - 0.5) * 14;
  data[base + 2] = 36 + Math.random() * 95;
  data[base + 3] = 1.4 + Math.random() * 2.2;
  data[base + 4] = Math.random();
  data[base + 5] = side;
}

/**
 * Scroll-driven Split Fiction Reality Fracture:
 * Charges a diagonal cyan-vs-emerald rift seam across the hero, then splits
 * the Sci-Fi (Mio) and Fantasy (Zoe) panes apart along the exact same CSS mask
 * stops to reveal the World section beneath.
 */
export function RealitySplit({ progressRef, surfaceRef }) {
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

    const sparkCount = compact ? 44 : 76;
    const sparks = new Float32Array(sparkCount * SPARK_STRIDE);
    for (let i = 0; i < sparkCount; i++) {
      seedRiftSpark(sparks, i * SPARK_STRIDE, i % 2);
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

    function getStopLine(stopPct) {
      const s = stopPct / 100;
      const lineLen = Math.abs(width * UX) + Math.abs(height * UY);
      const dist = (s - 0.5) * lineLen;
      const xTop = width * 0.5 + (dist + height * 0.5 * UY) / UX;
      const xBot = width * 0.5 + (dist - height * 0.5 * UY) / UX;
      return { xTop, xBot };
    }

    function getSplitGeometry(p) {
      const openT = clamp((p - 0.18) / 0.70, 0, 1);
      const halfGap = easeInOutCubic(openT) * 58;
      const leftPct = Math.max(-4, 50 - halfGap);
      const rightPct = Math.min(104, 50 + halfGap);
      return {
        openT,
        halfGap,
        leftPct,
        rightPct,
        leftLine: getStopLine(leftPct),
        rightLine: getStopLine(rightPct),
      };
    }

    function applySplitMask(p, g) {
      if (!surface) return;
      let nextMask = '';
      if (p >= 0.992) {
        nextMask = 'linear-gradient(#000 0%, transparent 0%)';
      } else if (p > 0.18 && g.halfGap > 0.15) {
        const l0 = g.leftPct.toFixed(2);
        const l1 = (g.leftPct + 0.55).toFixed(2);
        const r0 = (g.rightPct - 0.55).toFixed(2);
        const r1 = g.rightPct.toFixed(2);
        nextMask = `linear-gradient(${ANGLE_DEG}deg, #000 0%, #000 ${l0}%, transparent ${l1}%, transparent ${r0}%, #000 ${r1}%, #000 100%)`;
      }
      if (nextMask === mask) return;
      surface.style.maskImage = nextMask;
      surface.style.webkitMaskImage = nextMask;
      mask = nextMask;
    }

    function drawEdgeSeam(line, isRight, glowWidth, alpha) {
      const dx = line.xBot - line.xTop;
      const dy = height;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      const dir = isRight ? 1 : -1;

      const midX = (line.xTop + line.xBot) * 0.5;
      const midY = height * 0.5;
      const grad = ctx.createLinearGradient(
        midX,
        midY,
        midX + nx * dir * glowWidth,
        midY + ny * dir * glowWidth,
      );

      if (isRight) {
        grad.addColorStop(0, `rgba(255, 240, 190, ${(0.9 * alpha).toFixed(2)})`);
        grad.addColorStop(0.22, `rgba(56, 232, 158, ${(0.58 * alpha).toFixed(2)})`);
        grad.addColorStop(0.62, `rgba(255, 190, 85, ${(0.22 * alpha).toFixed(2)})`);
        grad.addColorStop(1, 'rgba(56, 232, 158, 0)');
      } else {
        grad.addColorStop(0, `rgba(235, 252, 255, ${(0.92 * alpha).toFixed(2)})`);
        grad.addColorStop(0.22, `rgba(50, 230, 255, ${(0.62 * alpha).toFixed(2)})`);
        grad.addColorStop(0.62, `rgba(248, 73, 185, ${(0.25 * alpha).toFixed(2)})`);
        grad.addColorStop(1, 'rgba(248, 73, 185, 0)');
      }

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(line.xTop, 0);
      ctx.lineTo(line.xBot, height);
      ctx.lineTo(line.xBot + nx * dir * glowWidth, height + ny * dir * glowWidth);
      ctx.lineTo(line.xTop + nx * dir * glowWidth, ny * dir * glowWidth);
      ctx.closePath();
      ctx.fill();

      ctx.lineWidth = compact ? 2 : 2.6;
      ctx.strokeStyle = isRight
        ? `rgba(195, 255, 224, ${(0.95 * alpha).toFixed(2)})`
        : `rgba(218, 251, 255, ${(0.95 * alpha).toFixed(2)})`;
      ctx.beginPath();
      ctx.moveTo(line.xTop, 0);
      ctx.lineTo(line.xBot, height);
      ctx.stroke();
    }

    function render(now) {
      rafId = 0;
      if (!inView || document.hidden) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const p = progressRef ? progressRef.current : 0;

      if (p !== lastProgress || !geom) {
        lastProgress = p;
        geom = getSplitGeometry(p);
        applySplitMask(p, geom);
      }

      if (p <= 0.003 || p >= 0.992) {
        if (hasDrawn) {
          ctx.clearRect(0, 0, width, height);
          hasDrawn = false;
        }
        rafId = window.requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const envelope = Math.min(1, p / 0.06) * Math.min(1, (1 - p) / 0.14);
      const glowW = compact ? 52 : 84;

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // Draw left Sci-Fi & right Fantasy seams
      drawEdgeSeam(geom.leftLine, false, glowW, envelope);
      if (geom.openT > 0.01) {
        drawEdgeSeam(geom.rightLine, true, glowW, envelope);
      }

      // Ignition flare right as the seam tears open near p = 0.19
      const flashDist = Math.abs(p - 0.19) / 0.12;
      const flashEnv = clamp(1 - flashDist * flashDist, 0, 1);
      if (flashEnv > 0.01) {
        const cx = width * 0.5;
        const cy = height * 0.5;
        const flareR = (compact ? 110 : 185) * (0.6 + flashEnv * 0.5);
        const fGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, flareR);
        fGrad.addColorStop(0, `rgba(255, 255, 255, ${(0.9 * flashEnv).toFixed(2)})`);
        fGrad.addColorStop(0.28, `rgba(50, 230, 255, ${(0.55 * flashEnv).toFixed(2)})`);
        fGrad.addColorStop(0.62, `rgba(248, 73, 185, ${(0.22 * flashEnv).toFixed(2)})`);
        fGrad.addColorStop(1, 'rgba(9, 9, 18, 0)');
        ctx.fillStyle = fGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, flareR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Cyber sparks & arcane motes peeling along the retreating edges
      for (let i = 0; i < sparkCount; i++) {
        const b = i * SPARK_STRIDE;
        sparks[b + 4] += dt * 1.15;
        if (sparks[b + 4] >= 1) {
          seedRiftSpark(sparks, b, i % 2);
        }

        const isRight = sparks[b + 5] === 1;
        const line = isRight ? geom.rightLine : geom.leftLine;
        const t = sparks[b];
        const life = sparks[b + 4];
        const alpha = Math.sin(life * Math.PI) * envelope;
        const drift = life * sparks[b + 2] * (isRight ? 1 : -1);
        const sx = line.xTop + (line.xBot - line.xTop) * t + drift + sparks[b + 1];
        const sy = height * t + (isRight ? -life * 18 : life * 12);

        if (isRight) {
          ctx.fillStyle = i % 4 === 1
            ? `rgba(255, 210, 110, ${(alpha * 0.9).toFixed(2)})`
            : `rgba(56, 232, 158, ${(alpha * 0.85).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, sparks[b + 3], 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = i % 4 === 0
            ? `rgba(50, 230, 255, ${(alpha * 0.92).toFixed(2)})`
            : `rgba(248, 73, 185, ${(alpha * 0.85).toFixed(2)})`;
          const s = sparks[b + 3] * 1.4;
          ctx.fillRect(sx - s, sy - s * 0.35, s * 2.2, s * 0.7);
        }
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

  return <canvas ref={canvasRef} className="split-rift-canvas" aria-hidden="true" />;
}
