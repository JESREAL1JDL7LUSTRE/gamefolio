'use client';

import { useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { getImageProps } from 'next/image';
import Link from 'next/link';
import { getGameLayers, getRosterMeta } from './games';
import { useCycleIndex } from './use-cycle-index';

const MotionLink = motion.create(Link);
const restPointer = { x: 0, y: 0 };
const cardSpring = { type: 'spring', stiffness: 320, damping: 24, mass: 0.7 };
// Scenery covers the card's height, including the larger hover crop.
const scenerySizes = '(max-width: 660px) 620px, (max-width: 960px) 760px, 900px';

function cutoutSizes(scale) {
  return `(max-width: 660px) ${Math.ceil(210 * scale)}px, ${Math.ceil(270 * scale)}px`;
}

export function RosterCard({ game, active = false, onActivate, onDeactivate }) {
  const meta = getRosterMeta(game.id);
  const { categories, cycle } = meta;
  const { environment, subject } = getGameLayers(game);
  const reduceMotion = useReducedMotion();
  const hovering = useRef(false);
  const [loadedActions, setLoadedActions] = useState(() => new Set());
  const pointer = useMotionValue(restPointer);

  const cycleVariants = cycle?.variants;
  const variantIndex = useCycleIndex(cycleVariants?.length ?? 0, cycle?.intervalMs ?? 3000, !reduceMotion);
  const activeVariant = cycleVariants?.length ? (cycleVariants[variantIndex] ?? cycleVariants[0]) : null;

  const protagonist = activeVariant?.protagonist ?? meta.protagonist;
  const accent = activeVariant?.accent ?? meta.accent;
  const secondary = activeVariant?.secondary ?? meta.secondary;
  const idleScale = activeVariant?.idleScale ?? meta.idleScale;
  const idleX = activeVariant?.idleX ?? meta.idleX;
  const idleY = activeVariant?.idleY ?? meta.idleY;
  const actionScale = activeVariant?.actionScale ?? meta.actionScale;
  const actionX = activeVariant?.actionX ?? meta.actionX;
  const actionY = activeVariant?.actionY ?? meta.actionY;

  const variants = cycleVariants?.length
    ? cycleVariants
    : [{ id: 'default', idleSrc: subject, actionSrc: meta.actionSrc }];
  const currentVariant = activeVariant ?? variants[0];
  const currentActionSrc = currentVariant.actionSrc;
  const showAction = active && !reduceMotion && Boolean(currentActionSrc) && loadedActions.has(currentActionSrc);
  const rotateX = useSpring(useTransform(pointer, ({ y }) => showAction ? -y * 5 : 0), cardSpring);
  const rotateY = useSpring(useTransform(pointer, ({ x }) => showAction ? x * 7 : 0), cardSpring);

  function markActionLoaded(src) {
    setLoadedActions((prev) => {
      if (prev.has(src)) return prev;
      const next = new Set(prev);
      next.add(src);
      return next;
    });
  }

  function activate() {
    onActivate?.(game.id);
  }

  function enter(event) {
    if (event.pointerType !== 'mouse') return;
    hovering.current = true;
    activate();
  }

  function leave(event) {
    if (event.pointerType !== 'mouse') return;
    hovering.current = false;
    pointer.set(restPointer);
    if (!event.currentTarget.querySelector(':focus-visible')) {
      onDeactivate?.(game.id);
    }
  }

  function handlePointerMove(event) {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    if (!width || !height) return;
    pointer.set({
      x: ((event.clientX - left) / width) * 2 - 1,
      y: ((event.clientY - top) / height) * 2 - 1,
    });
  }

  return (
    <div
      className="roster-card"
      data-active={showAction || undefined}
      style={{ '--card-accent': accent, '--card-secondary': secondary }}
      onPointerEnter={enter}
      onPointerLeave={leave}
      onPointerMove={handlePointerMove}
    >
      <MotionLink
        href={`/games/${game.id}`}
        className="roster-card-link"
        aria-label={`${game.title}, ${protagonist}`}
        onFocus={(event) => {
          if (event.currentTarget.matches(':focus-visible')) activate();
        }}
        onBlur={() => {
          if (!hovering.current) onDeactivate?.(game.id);
        }}
        initial={false}
        animate={{ y: showAction ? -8 : 0 }}
        style={{ rotateX: reduceMotion ? 0 : rotateX, rotateY: reduceMotion ? 0 : rotateY }}
        transition={reduceMotion ? { duration: 0 } : cardSpring}
      >
        <span className="roster-card-accent" aria-hidden="true" />
        <span className="roster-card-frame" aria-hidden="true">
          <span className="roster-card-bg">
            <img {...getImageProps({ src: meta.environmentSrc ?? environment, alt: '', fill: true, sizes: scenerySizes }).props} />
          </span>
          <span className="roster-card-speedlines" />
          <span className="roster-card-vignette" />
        </span>

        <span className="roster-card-hero" aria-hidden="true">
          <span className="roster-card-aura" />
          <motion.span
            className="hero-cutout-stage"
            initial={false}
            animate={{
              scale: showAction ? actionScale : idleScale,
              x: showAction ? actionX : idleX,
              y: `${showAction ? actionY : idleY}%`,
            }}
            transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 360, damping: 22, mass: 0.66 }}
          >
            {variants.map((variant) => {
              const isCurrent = variant.id === currentVariant.id;
              const actionLoaded = loadedActions.has(variant.actionSrc);
              const idleImage = getImageProps({
                src: variant.idleSrc,
                alt: '',
                fill: true,
                sizes: cutoutSizes(variant.idleScale ?? meta.idleScale),
                style: { opacity: isCurrent && !showAction ? 1 : 0 },
              }).props;

              return (
                <span key={variant.id} className="hero-cutout-slot">
                  <img
                    {...idleImage}
                    className="hero-cutout-static"
                    data-pose="idle"
                  />
                  {variant.actionSrc && (
                    <img
                      {...getImageProps({
                        src: variant.actionSrc,
                        alt: '',
                        fill: true,
                        sizes: cutoutSizes(variant.actionScale ?? meta.actionScale),
                        loading: isCurrent && active && !reduceMotion ? 'eager' : 'lazy',
                        style: { opacity: isCurrent && showAction ? 1 : 0 },
                      }).props}
                      ref={actionLoaded ? undefined : (node) => {
                        if (node?.complete && node.naturalWidth) markActionLoaded(variant.actionSrc);
                      }}
                      className="hero-cutout-static"
                      data-pose="action"
                      onLoad={actionLoaded ? undefined : () => markActionLoaded(variant.actionSrc)}
                    />
                  )}
                </span>
              );
            })}
          </motion.span>
        </span>

        <span className="roster-card-nameplate-layer">
          <span className="roster-card-nameplate">
            <span className="roster-card-category">{categories[0]}</span>
            <strong className="roster-card-title">{game.title}</strong>
            <span className="roster-card-hero-name">{protagonist}</span>
          </span>
        </span>
      </MotionLink>
    </div>
  );
}
