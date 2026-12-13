'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Gamepad2 } from 'lucide-react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import Link from 'next/link';
import { AtmosphereParticles, SanguineEmbers } from './atmosphere-particles';
import { getGameLayers, getRosterMeta } from './games';
import { ScenePlane, useParallaxPointer } from './parallax';
import { RosterCard } from './roster-card';

const rotationDelay = 7000;
const swipeThreshold = 44;
const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

const heroSlideVariants = {
  enter: ({ dir, reduceMotion }) => ({
    opacity: reduceMotion ? 1 : 0,
    x: reduceMotion ? 0 : dir * 28,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: ({ dir, reduceMotion }) => ({
    opacity: 0,
    x: reduceMotion ? 0 : dir * -20,
  }),
};

function capturePointer(element, pointerId) {
  try {
    element.setPointerCapture?.(pointerId);
  } catch {}
}

function getReducedMotion() {
  return window.matchMedia(reducedMotionQuery).matches;
}

function subscribeReducedMotion(onChange) {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

function FavoritesHero({ favorites }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [dragging, setDragging] = useState(false);
  const hero = useRef(null);
  const drag = useRef(null);
  const inView = useInView(hero, { amount: 0.5 });
  const reduceMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);
  const { pointerX, pointerY, pointerEvents } = useParallaxPointer();
  const count = favorites.length;
  const canRotate = count > 1;
  const rotating = canRotate && !reduceMotion && inView && !dragging;
  const spotlight = favorites[index] ?? favorites[0];
  const { accent, secondary } = getRosterMeta(spotlight.id);
  const { environment, subject } = getGameLayers(spotlight);
  const atmosphere = spotlight.scene?.atmosphere;
  const { titleArtwork } = spotlight;

  useEffect(() => {
    if (!rotating) return;

    let timer;
    function syncTimer() {
      window.clearTimeout(timer);
      if (document.hidden) return;
      timer = window.setTimeout(() => {
        setDirection(1);
        setIndex((current) => (current + 1) % count);
      }, rotationDelay);
    }

    syncTimer();
    document.addEventListener('visibilitychange', syncTimer);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', syncTimer);
    };
  }, [count, index, rotating]);

  function step(dir) {
    setDirection(dir);
    setIndex((current) => (current + dir + count) % count);
  }

  function handlePointerDown(event) {
    if (!canRotate) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (event.target.closest('a, button')) return;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, axis: null };
  }

  function handlePointerMove(event) {
    pointerEvents.onPointerMove(event);
    if (drag.current?.id !== event.pointerId) return;
    const dx = event.clientX - drag.current.x;
    const dy = event.clientY - drag.current.y;
    if (!drag.current.axis && (Math.abs(dx) >= 10 || Math.abs(dy) >= 10)) {
      if (Math.abs(dy) > Math.abs(dx)) {
        drag.current = null;
        return;
      }
      drag.current.axis = 'x';
      setDragging(true);
      capturePointer(event.currentTarget, event.pointerId);
    }
  }

  function finishDrag(event) {
    if (drag.current?.id !== event.pointerId) return;
    const dx = event.clientX - drag.current.x;
    const dy = event.clientY - drag.current.y;
    const isHorizontal = drag.current.axis === 'x' || Math.abs(dx) > Math.abs(dy);
    drag.current = null;
    setDragging(false);
    if (isHorizontal && Math.abs(dx) >= swipeThreshold) {
      step(dx < 0 ? 1 : -1);
    }
  }

  function handlePointerCancel(event) {
    pointerEvents.onPointerCancel(event);
    if (drag.current?.id === event.pointerId) {
      drag.current = null;
      setDragging(false);
    }
  }

  function handlePointerLeave(event) {
    pointerEvents.onPointerLeave(event);
    if (drag.current && !drag.current.axis) {
      drag.current = null;
    }
  }

  function handleKeyDown(event) {
    if (!canRotate) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      step(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      step(1);
    }
  }

  function renderParticles(layer) {
    if (!atmosphere) return null;
    return atmosphere === 'sanguine'
      ? <SanguineEmbers layer={layer} />
      : <AtmosphereParticles atmosphere={atmosphere} layer={layer} pointerX={pointerX} />;
  }

  return (
    <section
      ref={hero}
      className="landing-hero"
      aria-label="Favorite games"
      aria-roledescription="carousel"
      data-spot={spotlight.id}
      data-dragging={dragging || undefined}
      style={{ '--spot-accent': accent, '--spot-secondary': secondary }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={handlePointerCancel}
      onPointerLeave={handlePointerLeave}
      onKeyDown={handleKeyDown}
    >
      <div className="landing-hero-stage" aria-hidden="true">
        <AnimatePresence initial={false} custom={{ dir: direction, reduceMotion }}>
          <motion.div
            key={spotlight.id}
            className="landing-hero-layers"
            custom={{ dir: direction, reduceMotion }}
            variants={heroSlideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: reduceMotion ? 0 : 0.45, ease: 'easeOut' }}
          >
            <div className="landing-hero-bg">
              <ScenePlane layer={{ role: 'environment', src: environment, depth: 10 }} pointerX={pointerX} pointerY={pointerY} priority />
              <div className="landing-hero-atmosphere" />
            </div>
            <div className="landing-hero-particles landing-hero-particles-back">
              {renderParticles('back')}
            </div>
            {spotlight.originalTitle && (
              <div className="landing-hero-script" lang={spotlight.originalTitleLang}>
                {spotlight.originalTitle}
              </div>
            )}
            <div className="landing-hero-subject" data-spot={spotlight.id}>
              <ScenePlane layer={{ role: 'subject', src: subject, depth: 36 }} pointerX={pointerX} pointerY={pointerY} priority />
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="landing-hero-fade" />
        <div key={spotlight.id} className="landing-hero-particles landing-hero-particles-front">
          {renderParticles('front')}
        </div>
      </div>

      <div className="landing-hero-content page-width">
        <h1 className="landing-hero-heading">Favorite games</h1>
        <div className="landing-hero-copy">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={spotlight.id}
              className="landing-spotlight-heading"
              initial={{ opacity: reduceMotion ? 1 : 0, y: reduceMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: reduceMotion ? 1 : 0, y: reduceMotion ? 0 : -8 }}
              transition={{ duration: reduceMotion ? 0 : 0.26, ease: 'easeOut' }}
            >
              <h2 className="landing-spotlight-title" aria-label={spotlight.title} aria-live={rotating ? 'off' : 'polite'} aria-atomic="true">
                {titleArtwork ? (
                  <img src={titleArtwork.src} width={titleArtwork.width} height={titleArtwork.height} alt={spotlight.title} />
                ) : (spotlight.titleLines ?? [spotlight.title]).map((line) => <span key={line}>{line}</span>)}
              </h2>
              <p className="landing-spotlight-meta">
                {spotlight.studio}<span aria-hidden="true" />{spotlight.genre}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="landing-hero-actions">
          <Link className="landing-log-link" href={`/games/${spotlight.id}`} aria-label={`View my ${spotlight.title} log`}>
            View my game log <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
          {canRotate && (
            <div className="landing-hero-dots" role="group" aria-label="Choose a favorite game">
              {favorites.map((game, slideIndex) => (
                <button
                  key={game.id}
                  type="button"
                  aria-label={`Show ${game.title}`}
                  aria-current={slideIndex === index ? 'true' : undefined}
                  onClick={() => {
                    setDirection(Math.sign(slideIndex - index));
                    setIndex(slideIndex);
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function GenreShelf({ genre, games }) {
  const [activeCard, setActiveCard] = useState(null);
  const [arrows, setArrows] = useState({ left: false, right: false });
  const trackRef = useRef(null);
  const leftArrow = useRef(null);
  const rightArrow = useRef(null);
  const dragRef = useRef(null);
  const suppressClick = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    const firstCard = track.firstElementChild;
    const lastCard = track.lastElementChild;
    if (!firstCard) return;

    function updateArrows() {
      const viewport = track.getBoundingClientRect();
      const left = firstCard.getBoundingClientRect().left < viewport.left - 2;
      const right = lastCard.getBoundingClientRect().right > viewport.right + 2;
      const focused = document.activeElement;
      if (!left && focused === leftArrow.current) firstCard.querySelector('a')?.focus({ preventScroll: true });
      if (!right && focused === rightArrow.current) lastCard.querySelector('a')?.focus({ preventScroll: true });
      setArrows((current) => current.left === left && current.right === right ? current : { left, right });
    }

    const resize = new ResizeObserver(updateArrows);
    resize.observe(track);
    resize.observe(firstCard);
    track.addEventListener('scroll', updateArrows, { passive: true });
    updateArrows();
    return () => {
      resize.disconnect();
      track.removeEventListener('scroll', updateArrows);
    };
  }, [games]);

  function scrollShelf(direction) {
    const track = trackRef.current;
    const gap = Number.parseFloat(getComputedStyle(track).columnGap);
    const stepWidth = track.firstElementChild.offsetWidth + gap;
    track.scrollBy({ left: direction * stepWidth, behavior: getReducedMotion() ? 'instant' : 'smooth' });
  }

  function handleTrackPointerDown(event) {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    suppressClick.current = false;
    const track = trackRef.current;
    if (!track || track.scrollWidth <= track.clientWidth) return;
    dragRef.current = {
      id: event.pointerId,
      x: event.clientX,
      scrollLeft: track.scrollLeft,
      moved: false,
      captured: false,
    };
  }

  function handleTrackPointerMove(event) {
    const dragState = dragRef.current;
    const track = trackRef.current;
    if (!dragState || dragState.id !== event.pointerId || !track) return;
    const dx = event.clientX - dragState.x;
    if (!dragState.moved && Math.abs(dx) > 10) {
      dragState.moved = true;
      if (!dragState.captured) {
        capturePointer(track, event.pointerId);
        dragState.captured = true;
      }
    }
    if (dragState.moved) {
      track.scrollLeft = dragState.scrollLeft - dx;
    }
  }

  function finishTrackDrag(event) {
    const dragState = dragRef.current;
    if (!dragState || dragState.id !== event.pointerId) return;
    if (dragState.moved) {
      suppressClick.current = true;
      window.setTimeout(() => {
        suppressClick.current = false;
      }, 0);
    }
    dragRef.current = null;
  }

  function handleTrackClickCapture(event) {
    if (!suppressClick.current) return;
    suppressClick.current = false;
    event.preventDefault();
    event.stopPropagation();
  }

  return (
    <section className="landing-shelf" data-active={activeCard ? 'true' : undefined}>
      <h3>{genre}</h3>
      <div className="landing-shelf-window">
        {arrows.left && (
          <button ref={leftArrow} type="button" className="icon-button landing-shelf-arrow landing-shelf-arrow-left" aria-label={`Scroll ${genre} games left`} onClick={() => scrollShelf(-1)}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
        )}
        <ul
          ref={trackRef}
          className="landing-shelf-track"
          aria-label={genre}
          onPointerDown={handleTrackPointerDown}
          onPointerMove={handleTrackPointerMove}
          onPointerUp={finishTrackDrag}
          onPointerCancel={finishTrackDrag}
          onClickCapture={handleTrackClickCapture}
        >
          {games.map((game) => (
            <li key={game.id}>
              <RosterCard
                game={game}
                active={activeCard === game.id}
                onActivate={setActiveCard}
                onDeactivate={(id) => setActiveCard((current) => (current === id ? null : current))}
              />
            </li>
          ))}
        </ul>
        {arrows.right && (
          <button ref={rightArrow} type="button" className="icon-button landing-shelf-arrow landing-shelf-arrow-right" aria-label={`Scroll ${genre} games right`} onClick={() => scrollShelf(1)}>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        )}
      </div>
    </section>
  );
}

export function LandingPage({ favorites, shelves }) {
  return (
    <div className="landing-shell">
      <main>
        {favorites.length > 0 && <FavoritesHero favorites={favorites} />}
        <section className="landing-library page-width" aria-labelledby="library-title">
          {favorites.length > 0 ? <h2 id="library-title">Browse by genre</h2> : <h1 id="library-title">Here’s what I’ve played.</h1>}
          {shelves.map(({ genre, games }) => <GenreShelf key={genre} genre={genre} games={games} />)}
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-inner">
          <Link className="wordmark" href="/" aria-label="Gamefolio home">
            <Gamepad2 size={21} />
            <span>GAMEFOLIO<span>.</span></span>
          </Link>
          <Link href="/games">All games <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div>
      </footer>
    </div>
  );
}
