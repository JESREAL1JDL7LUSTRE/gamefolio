const rim = Array.from({ length: 96 }, (_, index) => {
  const angle = index * Math.PI / 48;
  const lobe = 1 + 0.13 * Math.sin(angle * 5) + 0.09 * Math.cos(angle * 9 + 1) + 0.034 * Math.sin(angle * 21);
  return { x: Math.cos(angle) * lobe, y: Math.sin(angle) * lobe * 0.82, angle };
});

const coordinates = (x, y) => `${x.toFixed(1)} ${y.toFixed(1)}`;

export function setupCordycepsBloom(gsap, hero, compact) {
  const surface = hero.querySelector('.hero-surface');
  const canvas = hero.querySelector('.cordyceps-bloom');
  const context = canvas.getContext('2d');
  if (!context) return;

  const bloom = { growth: 0 };
  let width;
  let height;

  function paint() {
    const growth = bloom.growth;
    context.clearRect(0, 0, width, height);
    if (growth === 0) {
      surface.style.removeProperty('clip-path');
      return;
    }

    const travel = Math.min(1, growth * 3.2);
    const x = width * (0.67 - 0.13 * travel);
    const y = height * ((compact ? 0.46 : 0.55) + 0.17 * travel);
    const radius = Math.max(width, height) * growth * 1.27;
    const points = rim.map((point) => ({ x: x + point.x * radius, y: y + point.y * radius }));
    const curves = points.map((point, index) => {
      const previous = points.at(index - 1);
      const next = points[(index + 1) % points.length];
      const following = points[(index + 2) % points.length];
      const outgoing = coordinates(point.x + (next.x - previous.x) / 6, point.y + (next.y - previous.y) / 6);
      const incoming = coordinates(next.x - (following.x - point.x) / 6, next.y - (following.y - point.y) / 6);
      return `C${outgoing} ${incoming} ${coordinates(next.x, next.y)}`;
    });
    const edge = `M${coordinates(points[0].x, points[0].y)}${curves.join('')}Z`;
    // Use the same edge for the cutout and the illuminated strands.
    surface.style.clipPath = `path(evenodd, "M0 0H${width}V${height}H0Z${edge}")`;
    if (growth >= 0.94) return;

    const outline = new Path2D(edge);
    context.shadowBlur = 15;
    context.shadowColor = '#c7a466a8';
    context.lineWidth = 7;
    context.strokeStyle = '#aa8c5157';
    context.stroke(outline);
    context.shadowBlur = 0;
    context.lineWidth = 1.5;
    context.strokeStyle = '#e6d4a76e';
    context.stroke(outline);

    context.lineCap = 'round';
    for (let i = 0; i < rim.length; i += 3) {
      const point = rim[i];
      const { x: rootX, y: rootY } = points[i];
      const direction = point.angle + 0.55 * Math.sin(i * 5.4);
      const reach = (31 + 75 * (0.5 + 0.5 * Math.sin(i * 1.9))) * Math.min(1, radius / 150);
      const dx = Math.cos(direction) * reach;
      const dy = Math.sin(direction) * reach;
      const bend = i % 2 ? 0.44 : -0.44;
      const forkX = rootX + dx * 0.46 - dy * bend * 0.38;
      const forkY = rootY + dy * 0.46 + dx * bend * 0.38;

      context.beginPath();
      context.moveTo(rootX, rootY);
      context.bezierCurveTo(forkX, forkY, rootX + dx * 0.71 - dy * bend, rootY + dy * 0.71 + dx * bend, rootX + dx, rootY + dy);
      context.lineWidth = 1.2 + (i % 5) / 4;
      context.strokeStyle = '#dfc68b9c';
      context.stroke();

      context.beginPath();
      context.moveTo(forkX, forkY);
      context.quadraticCurveTo(rootX + dx * 0.6, rootY + dy * 0.6, rootX + dx * 0.76 + dy * bend, rootY + dy * 0.76 - dx * bend);
      context.moveTo(rootX + dx * 0.78 - dy * bend * 0.4, rootY + dy * 0.78 + dx * bend * 0.4);
      context.lineTo(rootX + dx * 1.14 - dy * bend * 0.85, rootY + dy * 1.14 + dx * bend * 0.85);
      context.lineWidth = 0.8;
      context.strokeStyle = '#d7bf877d';
      context.stroke();

      context.beginPath();
      context.ellipse(rootX + dx, rootY + dy, 3.6, 1.8, direction, 0, Math.PI * 2);
      context.fillStyle = '#d7bf879f';
      context.fill();
    }
  }

  function resize() {
    width = hero.clientWidth;
    height = hero.clientHeight;
    const dpr = Math.min(window.devicePixelRatio, 1.5);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    paint();
  }

  resize();
  gsap.timeline({
    defaults: { ease: 'none' },
    onUpdate: paint,
    scrollTrigger: {
      trigger: hero,
      start: 'top top',
      end: () => `+=${hero.offsetHeight}`,
      pin: true,
      pinSpacing: false,
      scrub: 0.2,
      onRefresh: resize,
    },
  })
    .to('.scene-scroll', { scale: 1.06, duration: 1 }, 0)
    .to('.scene-subject', { scale: 1.08, yPercent: -4, duration: 1 }, 0)
    .to('.hero-copy', { yPercent: -8, autoAlpha: 0, duration: 0.36 }, 0.22)
    .to(canvas, { opacity: 1, duration: 0.22 }, 0.18)
    .to(bloom, { growth: 1, duration: 0.76, ease: 'power2.inOut' }, 0.24)
    .to(canvas, { opacity: 0, duration: 0.22 }, 0.76)
    .set(surface, { pointerEvents: 'none' }, 0.75);

  return () => surface.style.removeProperty('clip-path');
}
