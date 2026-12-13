'use client';

import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ScenePlane, useParallaxPointer } from './parallax';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function CharacterGallery({ cast, backdrop, title = 'Meet the cast' }) {
  const section = useRef(null);
  const scroll = useRef(null);
  const selected = useRef(0);
  const [index, setIndex] = useState(0);
  const character = cast[index];
  const reduceMotion = useReducedMotion();
  const enterX = index % 2 === 0 ? 36 : -36;
  const { pointerX, pointerY, pointerEvents } = useParallaxPointer();
  const backdropPlane = { role: 'cast-landscape', src: backdrop, depth: 9 };
  const subjectPlane = { role: 'cast-portrait', src: character.portrait, depth: 34 };

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const story = gsap.timeline({
        scrollTrigger: {
          trigger: section.current,
          start: () => section.current.offsetHeight > window.innerHeight ? 'bottom bottom' : 'top top',
          end: () => `+=${cast.length * gsap.utils.clamp(225, 400, window.innerHeight * 0.44)}`,
          pin: true,
          anticipatePin: 1,
          scrub: 0.28,
          onUpdate({ progress }) {
            const next = Math.min(cast.length - 1, Math.floor(progress * cast.length));
            if (selected.current === next) return;
            selected.current = next;
            setIndex(next);
          },
        },
      });
      scroll.current = story.scrollTrigger;

      story.fromTo('.cast-landscape', { yPercent: -4 }, { yPercent: 4, duration: cast.length, ease: 'none' }, 0);
      cast.forEach((_, position) => {
        const direction = position % 2 === 0 ? -1 : 1;
        story.to('.cast-art', {
          x: direction * 16,
          y: direction * 9,
          scale: direction < 0 ? 1.045 : 1,
          duration: 1,
          ease: 'sine.inOut',
        }, position);
      });

      return () => { scroll.current = null; };
    }, section.current);
    return () => media.revert();
  }, { scope: section, dependencies: [cast.length], revertOnUpdate: true });

  function choose(position) {
    const trigger = scroll.current;
    if (trigger && window.scrollY >= trigger.start - 1 && window.scrollY <= trigger.end + 1 && position !== index) {
      const progress = (position + 0.5) / cast.length;
      window.scrollTo({ top: trigger.start + (trigger.end - trigger.start) * progress, behavior: 'instant' });
    }
    selected.current = position;
    setIndex(position);
  }

  return (
    <section id="characters" ref={section} className="cast-section" aria-labelledby="cast-title" {...pointerEvents}>
      <div className="cast-landscape" aria-hidden="true">
        <ScenePlane layer={backdropPlane} pointerX={pointerX} pointerY={pointerY} />
      </div>
      <div className="cast-content page-width">
        <div className="cast-intro">
          <p className="eyebrow section-eyebrow"><ArrowDownRight size={16} /> Characters</p>
          <h2 id="cast-title">{title}</h2>
          <div className="cast-controls" role="group" aria-label="Choose a character">
            {cast.map(({ id, name }, position) => (
              <button key={id} type="button" aria-pressed={position === index} onClick={() => choose(position)}>{name}</button>
            ))}
          </div>
        </div>
        <div className="cast-art" aria-hidden="true">
          <AnimatePresence initial={false}>
            <motion.div className={`cast-portrait cast-${character.id}`} key={character.id}
              initial={{ opacity: reduceMotion ? 1 : 0, x: reduceMotion ? 0 : enterX }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: reduceMotion ? 1 : 0, scale: reduceMotion ? 1 : 0.97 }}
              transition={{ duration: reduceMotion ? 0 : 0.46, ease: 'easeOut' }}>
              <ScenePlane layer={subjectPlane} pointerX={pointerX} pointerY={pointerY} eager={index !== 0} />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="cast-copy" aria-live="polite">
          {cast.map(({ id, name, role, description, source, sourceLabel }, position) => (
            <motion.div key={id} className="cast-caption" data-active={position === index}
              initial={false} animate={{ opacity: position === index ? 1 : 0, y: position === index ? 0 : 10 }}
              transition={{ duration: reduceMotion ? 0 : 0.32 }}>
              <p className="cast-role">{role}</p>
              <h3>{name}</h3>
              <p className="cast-description">{description}</p>
              <a className="cast-source" href={source}>{sourceLabel ?? 'Character source'} <ArrowUpRight size={14} /></a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
