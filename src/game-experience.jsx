'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Gamepad2, SquarePlay, Star } from 'lucide-react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { getImageProps } from 'next/image';
import Link from 'next/link';
import { GameAtmosphere } from './atmosphere-particles';
import { CharacterGallery } from './character-gallery';
import { ExperienceHero } from './experience-hero';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const diaryDate = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' });

function Wordmark() {
  return <Link className="wordmark" href="/" aria-label="Gamefolio home"><Gamepad2 size={21} /><span>GAMEFOLIO<span>.</span></span></Link>;
}

function WorldGallery({ gallery }) {
  const frame = useRef(null);
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [manual, setManual] = useState(false);
  const inView = useInView(frame, { amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const autoPlay = !manual && !reduceMotion && gallery.length > 1 && inView && !hovered;
  const slide = gallery[index];
  const { props: slideImage } = getImageProps({
    src: slide.src,
    alt: slide.alt,
    fill: true,
    sizes: '(max-width: 660px) 560px, (max-width: 1468px) 91vw, 1336px',
    loading: index === 0 ? 'lazy' : 'eager',
  });

  useEffect(() => {
    if (!autoPlay) return;

    let timer;
    function syncTimer() {
      window.clearInterval(timer);
      if (document.hidden) return;
      timer = window.setInterval(() => setIndex((current) => (current + 1) % gallery.length), 6500);
    }

    syncTimer();
    document.addEventListener('visibilitychange', syncTimer);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', syncTimer);
    };
  }, [autoPlay, gallery.length]);

  function step(direction) {
    setManual(true);
    setIndex((current) => (current + direction + gallery.length) % gallery.length);
  }

  return (
    <div className="world-gallery" role="region" aria-roledescription="carousel" aria-label="Scenes from the game"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setManual(true)}>
      <div ref={frame} className="gallery-frame">
        <AnimatePresence initial={false}>
          <motion.figure key={slide.src} initial={{ opacity: reduceMotion ? 1 : 0 }} animate={{ opacity: 1 }}
            exit={{ opacity: reduceMotion ? 1 : 0 }} transition={{ duration: reduceMotion ? 0 : 0.38 }}>
            <img {...slideImage} />
            <figcaption><strong>{slide.title}</strong><span>{slide.description}</span></figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="gallery-controls">
        <span className="gallery-count" aria-live={autoPlay ? 'off' : 'polite'}>{String(index + 1).padStart(2, '0')} <span>/</span> {String(gallery.length).padStart(2, '0')}</span>
        <div>
          <button className="icon-button" type="button" aria-label="Previous scene" onClick={() => step(-1)}><ArrowLeft size={20} /></button>
          <button className="icon-button" type="button" aria-label="Next scene" onClick={() => step(1)}><ArrowRight size={20} /></button>
        </div>
      </div>
    </div>
  );
}

function World({ game }) {
  return (
    <section id="world" className="world-section page-width" aria-labelledby="world-title" tabIndex={-1}>
      <div className="world-heading">
        <div>
          <p className="eyebrow section-eyebrow"><ArrowDownRight size={16} /> The world</p>
          <h2 id="world-title">{game.overview.title}</h2>
        </div>
        <p>{game.overview.description}</p>
      </div>
      <WorldGallery gallery={game.gallery} />
      {game.locations?.length > 0 && (
        <section className="world-locations" aria-labelledby="locations-title">
          <h3 id="locations-title">Across the campaign</h3>
          <div className="world-location-grid">
            {game.locations.map(({ title, description, src, alt, source, sourceLabel }) => {
              const { props: image } = getImageProps({
                src, alt, width: 960, height: 540,
                sizes: '(max-width: 760px) 91vw, (max-width: 1468px) 30vw, 435px',
              });

              return (
                <figure key={src}>
                  <img {...image} />
                  <figcaption>
                    <h4>{title}</h4>
                    <p>{description}</p>
                    <a href={source} aria-label={`${title} image source, ${sourceLabel}`}>{sourceLabel} <ArrowUpRight size={12} /></a>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>
      )}
      <dl className="game-facts">
        <div><dt>Developer</dt><dd>{game.studio}</dd></div>
        <div><dt>Genre</dt><dd>{game.genre}</dd></div>
        <div><dt>Released</dt><dd>{game.release}</dd></div>
        <div><dt>Platforms</dt><dd>{game.platforms}</dd></div>
      </dl>
      {game.journal && <p className="art-credit"><a href={game.journal.artwork}>{game.journal.credit}</a></p>}
    </section>
  );
}

function PersonalSections({ playLog = [], gameplay, rating, review }) {
  const hasRating = Number.isInteger(rating) && rating >= 1 && rating <= 5;
  const hasReview = Boolean(review?.trim());
  const entries = playLog.toSorted((first, second) => second.date.localeCompare(first.date));
  return (
    <div className="log-sections">
      <div className={hasRating || hasReview ? "page-width log-grid has-review" : "page-width log-grid"}>
        <section id="diary" aria-labelledby="diary-title">
          <h2 id="diary-title">Play diary</h2>
          {gameplay && (
            <a className="text-button" href={gameplay} target="_blank" rel="noreferrer">
              <SquarePlay size={16} aria-hidden="true" /> Watch my gameplay on YouTube <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
          {entries.length ? (
            <ol className="diary-entries">
              {entries.map(({ date, note }) => (
                <li key={date}><time dateTime={date}>{diaryDate.format(new Date(`${date}T12:00:00Z`))}</time><p>{note}</p></li>
              ))}
            </ol>
          ) : <p className="section-detail">Play notes will appear here once published.</p>}
        </section>
        {(hasRating || hasReview) && (
          <section id="reviews" aria-labelledby="reviews-title">
            <h2 id="reviews-title">My review</h2>
            {hasRating && <p className="owner-rating"><Star size={16} aria-hidden="true" /> My rating {rating}/5</p>}
            {hasReview && <p className="owner-review">{review}</p>}
          </section>
        )}
      </div>
    </div>
  );
}

function ScrollReset({ id }) {
  useLayoutEffect(() => {
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [id]);
  return null;
}

export function GameExperience({ game, diary, className }) {
  const hasCast = Boolean(game.cast?.length);
  const hero = useRef(null);
  const journal = useRef(null);
  const [heroInView, setHeroInView] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const observer = new IntersectionObserver(([entry]) => setHeroInView(entry.isIntersecting));
    observer.observe(hero.current);
    return () => observer.disconnect();
  }, [reduceMotion]);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({
        defaults: { duration: 0.7, ease: 'power2.out' },
        scrollTrigger: { trigger: '#world', start: 'top 82%', once: true },
      })
        .from('.world-heading > *', { y: 20, opacity: 0.65, stagger: 0.12 })
        .from('.gallery-frame', { y: 24, opacity: 0.7 }, 0.13);
    }, journal.current);
    return () => media.revert();
  }, { scope: journal, dependencies: [game.id], revertOnUpdate: true });

  return (
    <div className={className ? `gamefolio ${className}` : 'gamefolio'} data-game={game.id} style={game.theme}>
      <ScrollReset id={game.id} />
      <a className="skip-link" href="#world">Skip to content</a>
      <main id="main" style={{ backgroundColor: game.journal?.theme['--canvas'] }}>
        <ExperienceHero game={game} heroRef={hero} offscreen={!heroInView} />
        <div ref={journal} className="game-journal" style={game.journal?.theme}>
          {game.journal && <>
            <img className="journal-backdrop" src={game.journal.backdrop} alt="" loading="lazy" />
            <img className="journal-backdrop journal-backdrop-end" src={game.journal.backdrop} alt="" loading="lazy" />
          </>}
          <World game={game} />
          {hasCast && (
            <CharacterGallery cast={game.cast} title={game.castTitle} backdrop={game.journal?.backdrop ?? game.scene.layers[0].src} />
          )}
          <PersonalSections {...diary} />
        </div>
      </main>
      <footer className="site-footer">
        <div className="page-width footer-inner">
          <Wordmark />
          <p>
            Game artwork © {game.studio}. <a href={game.artwork}>Artwork source</a>
            {game.titleArtwork && <> · <a href={game.titleArtwork.source}>Title artwork</a></>}
            {' · '}<Link href="/games">All games</Link>
          </p>
          <a href={game.official}>Official game site <ArrowUpRight size={15} /></a>
        </div>
      </footer>
      <GameAtmosphere atmosphere={game.scene.atmosphere} />
    </div>
  );
}
