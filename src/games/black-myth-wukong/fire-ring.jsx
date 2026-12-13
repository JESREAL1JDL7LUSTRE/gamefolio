'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

const particles = Array.from({ length: 40 }, (_, index) => {
  const angle = (index * 9 + (index % 3) * 2) * Math.PI / 180;
  return { index, x: Math.cos(angle), y: Math.sin(angle) * 0.62, delay: index * 190 };
});

function createSprites() {
  const flame = document.createElement('canvas');
  flame.width = 80;
  flame.height = 86;
  const brush = flame.getContext('2d');
  if (!brush) return null;
  const shape = new Path2D('M58 10 C58 28 64 41 55 57 C50 67 44 72 34 72 C19 70 17 53 22 39 C28 23 45 24 58 10 Z');
  const heat = brush.createRadialGradient(35, 57, 0, 35, 57, 40);
  heat.addColorStop(0, '#fff4b4');
  heat.addColorStop(0.19, '#ffc05b');
  heat.addColorStop(0.38, '#ff671c');
  heat.addColorStop(0.72, '#b4210780');
  heat.addColorStop(1, '#ff671c24');
  brush.filter = 'blur(1px) drop-shadow(0 0 9px #ff5c1d)';
  brush.fillStyle = heat;
  brush.fill(shape);

  const spark = document.createElement('canvas');
  spark.width = spark.height = 24;
  const glow = spark.getContext('2d');
  if (!glow) return null;
  glow.shadowColor = '#f46d26';
  glow.shadowBlur = 8;
  glow.fillStyle = '#ffdc94';
  glow.fillRect(12, 6, 3, 6);
  return { flame, spark };
}

function flameSize(index, width) {
  if (index % 7 === 6) return Math.min(78, Math.max(31, width * 0.05));
  if (index % 3 === 2) return Math.min(44, Math.max(15, width * 0.026));
  return Math.min(64, Math.max(23, width * 0.04));
}

export function FireRing() {
  const canvasRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    const ring = canvas.parentElement;
    const context = canvas.getContext('2d');
    const sprites = createSprites();
    if (!context || !sprites) return;

    let width = 0;
    let height = 0;
    let centerX = 0;
    let centerY = 0;
    let vmax = 0;
    let frame = 0;
    let elapsed = 0;
    let previousTime = 0;
    let sizes = [];
    let paintedBounds;

    function render(now) {
      frame = 0;
      if (!width || !height || Number(ring.style.opacity) <= 0) {
        previousTime = 0;
        return;
      }
      if (previousTime) elapsed += Math.min(now - previousTime, 50);
      previousTime = now;

      const radius = Math.max(1, (parseFloat(ring.style.getPropertyValue('--fire-radius')) || 0) * vmax);
      context.setTransform(1, 0, 0, 1, 0, 0);
      if (paintedBounds) context.clearRect(...paintedBounds);
      let left = width;
      let top = height;
      let right = 0;
      let bottom = 0;
      for (const particle of particles) {
        const x = centerX + particle.x * radius;
        const y = centerY + particle.y * radius;
        if (x < -100 || x > width + 100 || y < -120 || y > height + 120) continue;
        left = Math.min(left, Math.max(0, x - 100));
        top = Math.min(top, Math.max(0, y - 120));
        right = Math.max(right, Math.min(width, x + 100));
        bottom = Math.max(bottom, Math.min(height, y + 120));

        const time = elapsed + particle.delay;
        const pulse = (1 - Math.cos(time / 780 * 2 * Math.PI)) / 2;
        const size = sizes[particle.index] / 64;
        context.setTransform(1, 0, 0, 1, x, y + size * 7);
        context.rotate((pulse * 40 - 18) * Math.PI / 180);
        context.scale(size * (0.85 + 0.3 * pulse), size * (0.65 + 0.35 * pulse));
        context.globalAlpha = 0.65 + pulse * 0.3;
        context.drawImage(sprites.flame, -40, -72);

        const progress = (time % 1400) / 1400;
        context.setTransform(1, 0, 0, 1, x + 22 * progress, y + 1 - 86 * progress);
        context.rotate(progress * 32 * Math.PI / 180);
        const sparkScale = 1 - progress * 0.6;
        context.scale(sparkScale, sparkScale);
        context.globalAlpha = Math.min(progress / 0.18, (1 - progress) / 0.82);
        context.drawImage(sprites.spark, -12, -12);
      }
      paintedBounds = right > left && bottom > top ? [left, top, right - left, bottom - top] : null;
      frame = requestAnimationFrame(render);
    }

    function schedule() {
      if (!frame && Number(ring.style.opacity) > 0) frame = requestAnimationFrame(render);
    }

    const resize = new ResizeObserver(([entry]) => {
      width = Math.round(entry.contentRect.width);
      height = Math.round(entry.contentRect.height);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        paintedBounds = null;
      }
      const style = getComputedStyle(ring);
      centerX = width * parseFloat(style.getPropertyValue('--fire-x')) / 100;
      centerY = height * parseFloat(style.getPropertyValue('--fire-y')) / 100;
      vmax = Math.max(window.innerWidth, window.innerHeight) / 100;
      sizes = particles.map(({ index }) => flameSize(index, window.innerWidth));
      schedule();
    });
    resize.observe(canvas);
    const watch = new MutationObserver(schedule);
    watch.observe(ring, { attributeFilter: ['style'] });
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      resize.disconnect();
    };
  }, [reducedMotion]);

  return <div className="fire-ring" aria-hidden="true"><canvas ref={canvasRef} /></div>;
}
