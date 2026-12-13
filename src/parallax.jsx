'use client';

import { motion, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { getImageProps } from 'next/image';

const spring = { stiffness: 115, damping: 24, mass: 0.65 };
const planeSizes = {
  environment: '(max-width: 660px) 760px, 110vw',
  middle: '(max-width: 660px) 660px, 65vw',
  subject: '(max-width: 660px) 600px, (max-width: 1000px) 800px, 85vw',
  'cast-portrait': '(max-width: 660px) 700px, 62vw',
};

export function useParallaxPointer() {
  const pointerX = useSpring(0, spring);
  const pointerY = useSpring(0, spring);
  const reducedMotion = useReducedMotion();

  function move(event) {
    if (reducedMotion || event.pointerType !== 'mouse') return;
    pointerX.set((event.clientX / window.innerWidth) * 2 - 1);
    pointerY.set((event.clientY / window.innerHeight) * 2 - 1);
  }

  function reset() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return {
    pointerX,
    pointerY,
    pointerEvents: { onPointerMove: move, onPointerLeave: reset, onPointerCancel: reset },
  };
}

export function getSceneImageProps(src, role, image) {
  const sizes = planeSizes[role];
  if (image) {
    return { ...image, sizes: image.srcSet ? sizes.replace(/660px\) \d+px/, '660px) 600px') : undefined };
  }
  return getImageProps({ src, alt: '', fill: true, sizes, unoptimized: !sizes }).props;
}

export function ScenePlane({ layer, pointerX, pointerY, priority, eager = priority, image, children }) {
  const x = useTransform(pointerX, [-1, 1], [-layer.depth, layer.depth]);
  const y = useTransform(pointerY, [-1, 1], [-layer.depth * 0.55, layer.depth * 0.55]);
  const { src, srcSet, sizes } = getSceneImageProps(layer.src, layer.role, image);

  return (
    <motion.div className={`scene-plane plane-${layer.role}`} data-plane={layer.role} style={{ x, y }}>
      <img sizes={sizes} srcSet={srcSet} src={src} alt="" draggable={false} decoding="async" loading={eager ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : eager && image ? 'low' : undefined} />
      {children}
    </motion.div>
  );
}
