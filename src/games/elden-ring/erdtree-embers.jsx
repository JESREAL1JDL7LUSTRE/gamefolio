'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

const STRIDE = 8; // x, y, z, size, vy, phase, swaySpeed, spriteIndex

function createErdtreeSprites() {
  const size = 32;
  const mid = size / 2;

  function makeSprite(drawFn) {
    const offscreen = document.createElement('canvas');
    offscreen.width = size;
    offscreen.height = size;
    const octx = offscreen.getContext('2d');
    drawFn(octx);
    return offscreen;
  }

  // 0: Sharp incandescent golden Grace ember
  const ember = makeSprite((octx) => {
    const grad = octx.createRadialGradient(mid, mid, 0, mid, mid, 12);
    grad.addColorStop(0, 'rgba(255, 250, 224, 1)');
    grad.addColorStop(0.28, 'rgba(255, 206, 86, 0.88)');
    grad.addColorStop(0.7, 'rgba(218, 134, 24, 0.24)');
    grad.addColorStop(1, 'rgba(218, 134, 24, 0)');
    octx.fillStyle = grad;
    octx.beginPath();
    octx.arc(mid, mid, 12, 0, Math.PI * 2);
    octx.fill();
  });

  // 1: Drifting golden Erdtree leaf / ash petal
  const leaf = makeSprite((octx) => {
    octx.save();
    octx.translate(mid, mid);
    octx.rotate(-0.45);
    const grad = octx.createLinearGradient(-9, 0, 9, 0);
    grad.addColorStop(0, 'rgba(212, 138, 32, 0.2)');
    grad.addColorStop(0.5, 'rgba(255, 224, 134, 0.95)');
    grad.addColorStop(1, 'rgba(235, 168, 52, 0.25)');
    octx.fillStyle = grad;
    octx.beginPath();
    octx.moveTo(-10, 0);
    octx.quadraticCurveTo(0, -5, 10, 0);
    octx.quadraticCurveTo(0, 5, -10, 0);
    octx.fill();
    octx.restore();
  });

  // 2: Warm foreground amber bokeh orb
  const bokeh = makeSprite((octx) => {
    const grad = octx.createRadialGradient(mid, mid, 0, mid, mid, 15);
    grad.addColorStop(0, 'rgba(255, 242, 198, 0.72)');
    grad.addColorStop(0.45, 'rgba(245, 186, 68, 0.36)');
    grad.addColorStop(1, 'rgba(212, 132, 26, 0)');
    octx.fillStyle = grad;
    octx.beginPath();
    octx.arc(mid, mid, 15, 0, Math.PI * 2);
    octx.fill();
  });

  return [ember, leaf, bokeh];
}

function seedParticle(data, base, width, height, layer, scatterY) {
  const isFront = layer === 'front';
  const z = isFront ? 0.72 + Math.random() * 0.28 : 0.16 + Math.random() * 0.56;
  const size = isFront ? 4.2 + (z - 0.72) * 18 : 1.4 + z * 3.4;

  data[base] = Math.random() * (width + 60) - 30;
  data[base + 1] = scatterY ? Math.random() * height : height + 20 + Math.random() * 60;
  data[base + 2] = z;
  data[base + 3] = size;
  // Floating slowly upward & drifting gently like golden Erdtree leaves and Grace embers
  data[base + 4] = isFront ? -(24 + z * 28) : -(11 + z * 22);
  data[base + 5] = Math.random() * Math.PI * 2;
  data[base + 6] = 0.7 + Math.random() * 1.1;
  data[base + 7] = isFront
    ? (Math.random() < 0.45 ? 1 : (Math.random() < 0.6 ? 2 : 0))
    : (Math.random() < 0.32 ? 1 : 0);
}

/** 2.5D drifting golden Erdtree embers, leaves, and ambient bokeh. */
export function ErdtreeEmbers({ layer = 'back', pointerX }) {
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const sprites = createErdtreeSprites();
    let width = 0;
    let height = 0;
    let data;

    function syncSize([{ contentRect }]) {
      width = Math.round(contentRect.width);
      height = Math.round(contentRect.height);
      if (width && height) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const pixelWidth = Math.round(width * dpr);
        const pixelHeight = Math.round(height * dpr);
        if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
        if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        if (!data) {
          const compact = width < 700;
          const count = layer === 'front' ? (compact ? 18 : 34) : (compact ? 48 : 92);
          data = new Float32Array(count * STRIDE);
          for (let base = 0; base < data.length; base += STRIDE) {
            seedParticle(data, base, width, height, layer, true);
          }
        }
      }
      syncRun();
    }

    let rafId = 0;
    let lastTime = performance.now();
    let inView = true;

    function tick(now) {
      rafId = 0;
      if (!inView || document.hidden) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      const t = now * 0.001;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';
      const pointerWind = pointerX ? pointerX.get() * 24 : 0;

      for (let b = 0; b < data.length; b += STRIDE) {
        const z = data[b + 2];
        const size = data[b + 3];
        const vy = data[b + 4];
        const phase = data[b + 5];
        const swaySpeed = data[b + 6];
        const spriteIdx = data[b + 7] | 0;

        const sway = Math.sin(t * swaySpeed + phase) * (14 * z);
        const x = data[b] + (sway + (10 + pointerWind) * z) * dt;
        const y = data[b + 1] + vy * dt;

        if (y < -40) {
          seedParticle(data, b, width, height, layer, false);
          continue;
        }
        data[b] = x > width + 40 ? -30 : (x < -40 ? width + 30 : x);
        data[b + 1] = y;

        const twinkle = 0.65 + 0.35 * Math.sin(t * 2.3 + phase);
        ctx.globalAlpha = (layer === 'front' ? 0.72 : 0.35 + z * 0.5) * twinkle;
        const drawSize = size * 2.2;
        ctx.drawImage(sprites[spriteIdx], data[b] - drawSize * 0.5, y - drawSize * 0.5, drawSize, drawSize);
      }

      rafId = window.requestAnimationFrame(tick);
    }

    function syncRun() {
      if (width && height && inView && !document.hidden) {
        if (!rafId) {
          lastTime = performance.now();
          rafId = window.requestAnimationFrame(tick);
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

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', syncRun);
    };
  }, [layer, pointerX, reduceMotion]);

  return <canvas ref={canvasRef} className={`erdtree-canvas erdtree-canvas-${layer}`} aria-hidden="true" />;
}
