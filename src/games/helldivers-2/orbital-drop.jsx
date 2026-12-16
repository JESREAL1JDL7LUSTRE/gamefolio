'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

const STRATAGEM_CODE = ['up', 'right', 'down', 'down', 'down']; // Eagle 500kg Bomb
const SHRAPNEL_STRIDE = 6; // angle, radialOffset, speed, size, life, maxLife

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function easeOutCubic(x) {
  return 1 - Math.pow(1 - x, 3);
}

function easeInOutCubic(x) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function seedShrapnel(data, base) {
  data[base] = Math.random() * Math.PI * 2;
  data[base + 1] = (Math.random() - 0.5) * 28;
  data[base + 2] = 65 + Math.random() * 145;
  data[base + 3] = 1.4 + Math.random() * 2.2;
  data[base + 5] = 0.45 + Math.random() * 0.7;
  data[base + 4] = Math.random() * data[base + 5];
}

function drawArrowGlyph(ctx, x, y, dir, size, lit) {
  const angle = dir === 'up' ? 0 : dir === 'right' ? Math.PI * 0.5 : Math.PI;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  const s = size;
  ctx.beginPath();
  ctx.moveTo(0, -s);
  ctx.lineTo(s * 0.86, s * 0.05);
  ctx.lineTo(s * 0.34, s * 0.05);
  ctx.lineTo(s * 0.34, s * 0.9);
  ctx.lineTo(-s * 0.34, s * 0.9);
  ctx.lineTo(-s * 0.34, s * 0.05);
  ctx.lineTo(-s * 0.86, s * 0.05);
  ctx.closePath();
  ctx.fillStyle = lit ? '#ffe700' : 'rgba(218, 224, 232, 0.32)';
  ctx.fill();
  if (lit) {
    ctx.strokeStyle = 'rgba(255, 252, 220, 0.9)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Scroll-driven Helldivers 2 Orbital Drop / Eagle 500kg Stratagem Impact:
 * Phase 1 (0.01..0.32): Inputs the 500kg Stratagem sequence (↑ → ↓ ↓ ↓) and raises a red-orange orbital beacon.
 * Phase 2 (0.24..0.44): Drops a blazing reentry streak into the target zone and detonates a solar-amber flash.
 * Phase 3 (0.40..0.99): Expands a synchronized thermite shockwave ring & CSS radial-gradient mask to reveal the World section.
 */
export function OrbitalDrop({ progressRef, surfaceRef }) {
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

    const sparkCount = compact ? 44 : 72;
    const sparks = new Float32Array(sparkCount * SHRAPNEL_STRIDE);
    for (let i = 0; i < sparkCount; i++) {
      seedShrapnel(sparks, i * SHRAPNEL_STRIDE);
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

    function getDropGeometry(p) {
      const cx = width * (compact ? 0.5 : 0.63);
      const cy = height * (compact ? 0.44 : 0.56);
      const maxR = Math.hypot(Math.max(cx, width - cx), Math.max(cy, height - cy)) * 1.08;
      const openT = clamp((p - 0.40) / 0.56, 0, 1);
      const radius = easeInOutCubic(openT) * maxR;
      return { cx, cy, maxR, openT, radius };
    }

    function applyShockwaveMask(p, g) {
      if (!surface) return;
      let nextMask = '';
      if (p >= 0.992) {
        nextMask = 'linear-gradient(#000 0%, transparent 0%)';
      } else if (p > 0.40 && g.radius > 2) {
        const feather = compact ? 10 : 14;
        const inner = Math.max(0, g.radius - feather);
        const outer = g.radius + feather;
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
        geom = getDropGeometry(p);
        applyShockwaveMask(p, geom);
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
      const { cx, cy, radius } = geom;
      const envelope = Math.min(1, p / 0.05) * Math.min(1, (1 - p) / 0.14);

      ctx.save();

      // Phase 1: Vertical orbital Stratagem laser beacon + ground reticle
      if (p < 0.52) {
        const beaconFade = p < 0.40 ? 1 : 1 - clamp((p - 0.40) / 0.12, 0, 1);
        const beamH = cy * clamp(p / 0.14, 0.15, 1);
        const beamTop = cy - beamH;

        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = envelope * beaconFade;

        const beamW = compact ? 18 : 26;
        const bGrad = ctx.createLinearGradient(cx - beamW, 0, cx + beamW, 0);
        bGrad.addColorStop(0, 'rgba(255, 68, 28, 0)');
        bGrad.addColorStop(0.35, 'rgba(255, 92, 34, 0.42)');
        bGrad.addColorStop(0.5, 'rgba(255, 224, 165, 0.95)');
        bGrad.addColorStop(0.65, 'rgba(255, 92, 34, 0.42)');
        bGrad.addColorStop(1, 'rgba(255, 68, 28, 0)');
        ctx.fillStyle = bGrad;
        ctx.fillRect(cx - beamW, beamTop, beamW * 2, beamH);

        // Tactical target ring on the ground plane
        const ringRx = (compact ? 42 : 64) * (0.65 + 0.35 * easeOutCubic(clamp(p / 0.25, 0, 1)));
        const ringRy = ringRx * 0.36;
        ctx.strokeStyle = 'rgba(255, 98, 42, 0.88)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(cx, cy, ringRx, ringRy, 0, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 231, 0, 0.82)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(cx, cy, ringRx * 1.32, ringRy * 1.32, 0, p * 4, p * 4 + Math.PI * 0.7);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(cx, cy, ringRx * 1.32, ringRy * 1.32, 0, p * 4 + Math.PI, p * 4 + Math.PI * 1.7);
        ctx.stroke();
        ctx.restore();
      }

      // Stratagem Input HUD Pill (↑ → ↓ ↓ ↓)
      if (p < 0.46) {
        const hudFade = clamp(p / 0.05, 0, 1) * (1 - clamp((p - 0.36) / 0.10, 0, 1));
        if (hudFade > 0.02) {
          const arrowGap = compact ? 24 : 30;
          const arrowSize = compact ? 7 : 8.5;
          const pillW = arrowGap * STRATAGEM_CODE.length + 28;
          const pillH = compact ? 38 : 44;
          const hudX = cx;
          const hudY = clamp(cy - (compact ? 78 : 108), 54, height - 100);

          ctx.save();
          ctx.globalAlpha = hudFade;
          ctx.fillStyle = 'rgba(10, 12, 16, 0.82)';
          ctx.strokeStyle = p >= 0.22 ? 'rgba(255, 231, 0, 0.92)' : 'rgba(255, 92, 34, 0.65)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.roundRect(hudX - pillW * 0.5, hudY - pillH * 0.5, pillW, pillH, 4);
          ctx.fill();
          ctx.stroke();

          const startX = hudX - ((STRATAGEM_CODE.length - 1) * arrowGap) * 0.5;
          STRATAGEM_CODE.forEach((dir, idx) => {
            const lit = p >= 0.03 + idx * 0.042;
            drawArrowGlyph(ctx, startX + idx * arrowGap, hudY, dir, arrowSize, lit);
          });

          if (p >= 0.20) {
            ctx.font = `700 ${compact ? 10 : 11}px ui-monospace, Consolas, monospace`;
            ctx.textAlign = 'center';
            ctx.fillStyle = '#ffe700';
            ctx.fillText('EAGLE 500KG // INBOUND', hudX, hudY - pillH * 0.5 - 8);
          }
          ctx.restore();
        }
      }

      // Phase 2: Reentry pod / bomb streak plunging to (cx, cy)
      if (p >= 0.23 && p <= 0.46) {
        const dropT = clamp((p - 0.24) / 0.17, 0, 1);
        const startX = cx + width * 0.14;
        const startY = -50;
        const headX = startX + (cx - startX) * dropT;
        const headY = startY + (cy - startY) * dropT;
        const tailFrac = Math.max(0, dropT - 0.38);
        const tailX = startX + (cx - startX) * tailFrac;
        const tailY = startY + (cy - startY) * tailFrac;
        const streakAlpha = (1 - clamp((p - 0.40) / 0.06, 0, 1)) * envelope;

        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = streakAlpha;

        const sGrad = ctx.createLinearGradient(tailX, tailY, headX, headY);
        sGrad.addColorStop(0, 'rgba(255, 91, 31, 0)');
        sGrad.addColorStop(0.55, 'rgba(255, 174, 46, 0.78)');
        sGrad.addColorStop(1, 'rgba(255, 250, 224, 1)');
        ctx.strokeStyle = sGrad;
        ctx.lineWidth = compact ? 5 : 7;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(headX, headY);
        ctx.stroke();

        const tipR = compact ? 22 : 34;
        const tGrad = ctx.createRadialGradient(headX, headY, 0, headX, headY, tipR);
        tGrad.addColorStop(0, 'rgba(255, 255, 240, 1)');
        tGrad.addColorStop(0.4, 'rgba(255, 210, 80, 0.8)');
        tGrad.addColorStop(1, 'rgba(255, 91, 31, 0)');
        ctx.fillStyle = tGrad;
        ctx.beginPath();
        ctx.arc(headX, headY, tipR, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Phase 2b: Detonation fireball flare around p = 0.41
      const flashDist = Math.abs(p - 0.41) / 0.13;
      const flashEnv = clamp(1 - flashDist * flashDist, 0, 1);
      if (flashEnv > 0.01) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = flashEnv * envelope;
        const flareR = (compact ? 140 : 235) * (0.65 + flashEnv * 0.55);
        const fGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, flareR);
        fGrad.addColorStop(0, 'rgba(255, 254, 240, 0.98)');
        fGrad.addColorStop(0.24, 'rgba(255, 231, 70, 0.78)');
        fGrad.addColorStop(0.56, 'rgba(255, 91, 31, 0.36)');
        fGrad.addColorStop(1, 'rgba(10, 12, 14, 0)');
        ctx.fillStyle = fGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, flareR, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Phase 3: Expanding thermite shockwave ring synchronized to CSS radial-gradient mask
      if (p > 0.40 && radius > 4) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = envelope;

        const bandWidth = compact ? 52 : 84;
        const innerR = Math.max(0, radius - 8);
        const outerR = radius + bandWidth;
        const ringGrad = ctx.createRadialGradient(cx, cy, innerR, cx, cy, outerR);
        ringGrad.addColorStop(0, 'rgba(255, 250, 210, 0.92)');
        ringGrad.addColorStop(0.2, 'rgba(255, 215, 48, 0.65)');
        ringGrad.addColorStop(0.58, 'rgba(255, 86, 26, 0.24)');
        ringGrad.addColorStop(1, 'rgba(10, 12, 14, 0)');
        ctx.fillStyle = ringGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
        if (innerR > 0) {
          ctx.moveTo(cx + innerR, cy);
          ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
        }
        ctx.fill('evenodd');

        // Crisp leading blast edge
        ctx.strokeStyle = 'rgba(255, 248, 200, 0.95)';
        ctx.lineWidth = compact ? 2.2 : 3;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();

        // Tactical shockwave ticks & shrapnel sparks riding the wave
        for (let i = 0; i < sparkCount; i++) {
          const b = i * SHRAPNEL_STRIDE;
          sparks[b + 1] += sparks[b + 2] * dt;
          sparks[b + 4] += dt;
          if (sparks[b + 4] >= sparks[b + 5]) {
            seedShrapnel(sparks, b);
          }

          const r = Math.max(6, radius + sparks[b + 1]);
          const sx = cx + Math.cos(sparks[b]) * r;
          const sy = cy + Math.sin(sparks[b]) * r;
          const lifeFrac = sparks[b + 4] / sparks[b + 5];
          const alpha = Math.sin(lifeFrac * Math.PI);

          ctx.fillStyle = i % 3 === 0
            ? `rgba(255, 242, 170, ${(alpha * 0.92).toFixed(2)})`
            : `rgba(255, 112, 36, ${(alpha * 0.85).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, sparks[b + 3], 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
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

  return <canvas ref={canvasRef} className="orbital-drop-canvas" aria-hidden="true" />;
}
