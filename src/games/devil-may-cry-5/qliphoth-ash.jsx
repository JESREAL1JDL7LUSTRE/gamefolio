'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

const STRIDE = 8; // x, y, z, size, vy, phase, swaySpeed, spriteIndex

function createQliphothSprites() {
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

  // 0: Electric cobalt Devil Breaker spark
  const cobaltSpark = makeSprite((octx) => {
    const grad = octx.createRadialGradient(mid, mid, 0, mid, mid, 12);
    grad.addColorStop(0, 'rgba(235, 250, 255, 1)');
    grad.addColorStop(0.28, 'rgba(56, 191, 255, 0.92)');
    grad.addColorStop(0.68, 'rgba(30, 88, 216, 0.28)');
    grad.addColorStop(1, 'rgba(30, 88, 216, 0)');
    octx.fillStyle = grad;
    octx.beginPath();
    octx.arc(mid, mid, 12, 0, Math.PI * 2);
    octx.fill();
  });

  // 1: Crimson Qliphoth Red Orb ember
  const crimsonEmber = makeSprite((octx) => {
    const grad = octx.createRadialGradient(mid, mid, 0, mid, mid, 13);
    grad.addColorStop(0, 'rgba(255, 224, 232, 0.96)');
    grad.addColorStop(0.32, 'rgba(230, 36, 77, 0.85)');
    grad.addColorStop(0.74, 'rgba(138, 16, 42, 0.22)');
    grad.addColorStop(1, 'rgba(138, 16, 42, 0)');
    octx.fillStyle = grad;
    octx.beginPath();
    octx.arc(mid, mid, 13, 0, Math.PI * 2);
    octx.fill();
  });

  // 2: Tumbling steel-violet charred ash flake
  const ashFlake = makeSprite((octx) => {
    octx.save();
    octx.translate(mid, mid);
    octx.rotate(-0.52);
    const grad = octx.createLinearGradient(-8, 0, 8, 0);
    grad.addColorStop(0, 'rgba(130, 142, 178, 0.16)');
    grad.addColorStop(0.5, 'rgba(202, 214, 245, 0.82)');
    grad.addColorStop(1, 'rgba(116, 128, 164, 0.18)');
    octx.fillStyle = grad;
    octx.beginPath();
    octx.moveTo(-9, 0);
    octx.lineTo(0, -3.6);
    octx.lineTo(9, 0);
    octx.lineTo(0, 3.6);
    octx.closePath();
    octx.fill();
    octx.restore();
  });

  return [cobaltSpark, crimsonEmber, ashFlake];
}

function seedParticle(data, base, width, height, layer, scatterY) {
  const isFront = layer === 'front';
  const z = isFront ? 0.72 + Math.random() * 0.28 : 0.18 + Math.random() * 0.54;
  const size = isFront ? 4.0 + (z - 0.72) * 16 : 1.5 + z * 3.2;

  data[base] = Math.random() * (width + 80) - 40;
  data[base + 1] = scatterY ? Math.random() * height : height + 20 + Math.random() * 60;
  data[base + 2] = z;
  data[base + 3] = size;
  data[base + 4] = isFront ? -(28 + z * 32) : -(12 + z * 24);
  data[base + 5] = Math.random() * Math.PI * 2;
  data[base + 6] = 0.8 + Math.random() * 1.25;
  const r = Math.random();
  data[base + 7] = isFront
    ? (r < 0.42 ? 0 : (r < 0.74 ? 1 : 2))
    : (r < 0.46 ? 0 : (r < 0.72 ? 2 : 1));
}

/** 2.5D Devil Breaker cobalt sparks, Qliphoth crimson embers, and urban ash. */
export function QliphothAsh({ layer = 'back', pointerX }) {
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const sprites = createQliphothSprites();
    let width = canvas.clientWidth || window.innerWidth;
    let height = canvas.clientHeight || window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const compact = width < 700;
    const count = layer === 'front' ? (compact ? 18 : 34) : (compact ? 48 : 90);
    const data = new Float32Array(count * STRIDE);

    function syncSize() {
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    syncSize();
    for (let i = 0; i < count; i++) {
      seedParticle(data, i * STRIDE, width, height, layer, true);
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
      const pointerWind = pointerX ? pointerX.get() * 28 : 0;

      for (let i = 0; i < count; i++) {
        const b = i * STRIDE;
        const z = data[b + 2];
        const size = data[b + 3];
        const vy = data[b + 4];
        const phase = data[b + 5];
        const swaySpeed = data[b + 6];
        const spriteIdx = data[b + 7] | 0;

        const sway = Math.sin(t * swaySpeed + phase) * (16 * z);
        const x = data[b] + (sway + (-12 + pointerWind) * z) * dt;
        const y = data[b + 1] + vy * dt;

        if (y < -40) {
          seedParticle(data, b, width, height, layer, false);
          continue;
        }
        data[b] = x > width + 40 ? -30 : (x < -40 ? width + 30 : x);
        data[b + 1] = y;

        const flickerRate = spriteIdx === 0 ? 4.2 : 2.1;
        const twinkle = 0.62 + 0.38 * Math.sin(t * flickerRate + phase);
        ctx.globalAlpha = (layer === 'front' ? 0.72 : 0.34 + z * 0.5) * twinkle;
        const drawSize = size * 2.2;
        ctx.drawImage(sprites[spriteIdx], data[b] - drawSize * 0.5, y - drawSize * 0.5, drawSize, drawSize);
      }

      rafId = window.requestAnimationFrame(tick);
    }

    function syncRun() {
      if (inView && !document.hidden) {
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
    syncRun();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', syncRun);
    };
  }, [layer, pointerX, reduceMotion]);

  return <canvas ref={canvasRef} className={`qliphoth-canvas qliphoth-canvas-${layer}`} aria-hidden="true" />;
}
