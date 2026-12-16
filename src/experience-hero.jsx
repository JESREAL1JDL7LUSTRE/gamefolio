'use client';

import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, SquarePlay } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { getImageProps } from 'next/image';
import { AnimusDesync, setupAnimusDesync } from './games/assassins-creed/animus-desync';
import { BlackwallBreach } from './games/cyberpunk-2077/blackwall-breach';
import { BroadsideWave, setupBroadsideWave } from './games/assassins-creed-iv-black-flag/broadside-wave';
import { BrotherhoodSignal, setupBrotherhoodSignal } from './games/assassins-creed-brotherhood/brotherhood-signal';
import { setupCordycepsBloom } from './games/the-last-of-us-part-i/cordyceps-bloom';
import detailHeroImages from './detail-hero-images.json';
import { EagleDive, setupEagleDive } from './games/assassins-creed-ii/eagle-dive';
import { FireRing } from './games/black-myth-wukong/fire-ring';
import { FocusPulse } from './games/horizon-zero-dawn/focus-pulse';
import { GunbarrelIris } from './games/007-first-light/gunbarrel-iris';
import { HookbladeSweep, setupHookbladeSweep } from './games/assassins-creed-revelations/hookblade-sweep';
import { JudgmentCut } from './games/devil-may-cry-5/judgment-cut';
import { NinjaDuel, setupNinjaDuel } from './games/ninja-gaiden-4/ninja-duel';
import { EssenceBurst, setupEssenceBurst } from './games/ninja-gaiden-2-black/essence-burst';
import { OrbitalDrop } from './games/helldivers-2/orbital-drop';
import { getSceneImageProps, ScenePlane, useParallaxPointer } from './parallax';
import { PhantomBlade, setupPhantomBlade } from './games/assassins-creed-unity/phantom-blade';
import { RealitySplit } from './games/split-fiction/reality-split';
import { RopeLauncher, setupRopeLauncher } from './games/assassins-creed-syndicate/rope-launcher';
import { ShatteringGrace } from './games/elden-ring/shattering-grace';
import { TomahawkCleave, setupTomahawkCleave } from './games/assassins-creed-iii/tomahawk-cleave';

gsap.registerPlugin(useGSAP, ScrollTrigger);

function detailHeroImage(src) {
  return detailHeroImages[src] ?? { src };
}

const emberPositions = [3, 8, 14, 19, 27, 29, 34, 38, 44, 51, 54, 61, 67, 70, 76, 83, 86, 91, 94, 97];
const leafPositions = [
  [11, 68], [15, 26], [25, 42], [26, 80], [36, 60], [43, 24], [51, 50],
  [56, 73], [64, 29], [68, 67], [74, 43], [82, 17], [87, 57], [91, 37],
];
const riftShardPositions = [
  [9, -0.3, 0.8], [15, -1.9, 1.1], [22, -0.8, 0.7], [28, -2.5, 1.2],
  [34, -1.2, 0.9], [40, -0.5, 1.0], [46, -2.1, 1.3], [50, -0.1, 1.4],
  [55, -1.6, 1.1], [61, -2.8, 0.8], [67, -0.9, 1.2], [73, -1.4, 0.9],
  [79, -2.3, 1.0], [85, -0.6, 0.75], [91, -1.8, 1.1],
];

function Embers() {
  return <span className="sword-embers">
    {emberPositions.map((position, index) => (
      <span className="sword-ember" key={position} style={{
        '--ember-x': `${position}%`,
        '--ember-delay': `${-index * 0.43}s`,
      }} />
    ))}
  </span>;
}

const heroScrollSetups = {
  'essence-burst': (heroEl) => setupEssenceBurst(gsap, heroEl),
  'animus-desync': (heroEl, ctx) => setupAnimusDesync(gsap, heroEl, ctx),
  'eagle-dive': (heroEl, ctx) => setupEagleDive(gsap, heroEl, ctx),
  'brotherhood-signal': (heroEl, ctx) => setupBrotherhoodSignal(gsap, heroEl, ctx),
  'hookblade-sweep': (heroEl, ctx) => setupHookbladeSweep(gsap, heroEl, ctx),
  'tomahawk-cleave': (heroEl, ctx) => setupTomahawkCleave(gsap, heroEl, ctx),
  'broadside-wave': (heroEl, ctx) => setupBroadsideWave(gsap, heroEl, ctx),
  'phantom-blade': (heroEl, ctx) => setupPhantomBlade(gsap, heroEl, ctx),
  'rope-launcher': (heroEl, ctx) => setupRopeLauncher(gsap, heroEl, ctx),
  'ninja-duel': (heroEl) => setupNinjaDuel(gsap, heroEl),
  'cordyceps-bloom': (heroEl, { compact }) => setupCordycepsBloom(gsap, heroEl, compact),
  'warp-breach': (heroEl, { compact }) => {
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: heroEl,
        start: 'top top',
        end: () => `+=${heroEl.offsetHeight}`,
        pin: true,
        pinSpacing: false,
        scrub: 0.2,
      },
    })
      .to('.scene-scroll', { yPercent: -8, scale: 1.15, duration: 0.85 }, 0)
      .to('.plane-middle img', { scale: 1.48, xPercent: -9, rotationY: -7, duration: 0.64 }, 0)
      .to('.scene-atmosphere', { opacity: 0.8, duration: 0.2 }, 0.04)
      .to('.warp-portal-vision, .warp-portal-rim', { opacity: 1, duration: 0.16 }, 0.08)
      .to(heroEl, { '--warp-open': 0.19, duration: 0.34, ease: 'power2.out' }, 0.09)
      .to('.scene-subject', { xPercent: compact ? 24 : 19, yPercent: 12, scale: 1.08, duration: 0.6 }, 0.1)
      .to('.hero-description', { autoAlpha: 0, y: -18, duration: 0.22 }, 0.32)
      .to('.scene-atmosphere', { opacity: 0.1, duration: 0.47 }, 0.27)
      .to(heroEl, { '--warp-open': 1, duration: 0.57, ease: 'power2.in' }, 0.43)
      .to('.warp-portal-rim', { opacity: 0, duration: 0.2 }, 0.75)
      .to('.warp-portal-vision', { opacity: 0, duration: 0.3 }, 0.7)
      .set('.hero-surface', { pointerEvents: 'none' }, 0.74)
      // Chrome can still paint the bottom edge of a fully masked hero after unpinning.
      .set('.hero-surface', { opacity: 0 }, 1);
  },
  'evidence-scan': (heroEl) => {
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: heroEl,
        start: 'top top',
        end: () => `+=${heroEl.offsetHeight}`,
        pin: true,
        pinSpacing: false,
        scrub: 0.2,
      },
    })
      .to('.scene-scroll', { scale: 1.08, yPercent: -4, duration: 1 }, 0)
      .to('.scene-subject', { scale: 1.04, yPercent: -2, duration: 1 }, 0)
      .to('.detroit-scan-field', { opacity: 1, duration: 0.22 }, 0.02)
      .to(heroEl, { '--scan-edge': '-3%', duration: 0.78, ease: 'power1.inOut' }, 0.22)
      .to('.detroit-scan-edge', { opacity: 1, duration: 0.12 }, 0.18)
      .to('.detroit-scan-edge', { opacity: 0, duration: 0.12 }, 0.88)
      .set('.hero-surface', { pointerEvents: 'none' }, 0.94);
  },
  'quen-shield': (heroEl, { compact }) => {
    const surface = heroEl.querySelector('.hero-surface');
    const fragments = gsap.utils.toArray('.quen-fragment');
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: heroEl,
        start: 'top top',
        end: () => `+=${heroEl.offsetHeight}`,
        pin: true,
        pinSpacing: false,
        scrub: 0.2,
      },
    })
      .to('.scene-scroll', { yPercent: -5, scale: 1.05, duration: 0.73 }, 0)
      .to('.scene-subject', { yPercent: -2, xPercent: compact ? 0 : 2, scale: 1.04, duration: 0.34 }, 0)
      .fromTo('.quen-shield', { scale: 0.64 }, { scale: 1, opacity: 1, duration: 0.17, ease: 'power2.out' }, 0)
      .to('.quen-core', { opacity: 0.9, duration: 0.16 }, 0.03)
      .to('.quen-cracks', { opacity: 1, duration: 0.13 }, 0.17)
      .to('.quen-core, .quen-shell, .quen-cracks', { opacity: 0, duration: 0.11 }, 0.34)
      .fromTo(fragments, { opacity: 0 }, { opacity: 1, duration: 0.06 }, 0.33)
      .to(fragments, {
        x: (_, shard) => shard.dataset.x,
        y: (_, shard) => shard.dataset.y,
        rotation: (index) => index % 2 ? 22 : -24,
        opacity: 0,
        duration: 0.32,
        ease: 'power2.out',
      }, 0.39)
      .fromTo('.quen-wave', { scale: 0.82, opacity: 0 }, { scale: 1.18, opacity: 0.93, duration: 0.1 }, 0.31)
      .to('.quen-wave', { scale: 1.8, opacity: 0, duration: 0.27 }, 0.41)
      .to('.hero-copy', { yPercent: -6, autoAlpha: 0, duration: 0.3 }, 0.39)
      .set(surface, { pointerEvents: 'none' }, 0.58)
      .to(surface, { yPercent: -101, duration: 0.42, ease: 'power2.inOut' }, 0.58);
  },
  'sword-cut': (heroEl, { compact }) => {
    const drop = compact ? 19 : -4;
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: heroEl,
        start: 'top top',
        end: () => `+=${heroEl.offsetHeight}`,
        pin: true,
        pinSpacing: false,
        scrub: 0.28,
      },
    })
      .to('.scene-scroll', { yPercent: -8, duration: 1 }, 0)
      .to('.scene-subject', { xPercent: 3, yPercent: 3, rotation: -8, duration: 0.27, ease: 'sine.inOut' }, 0)
      .fromTo('.blade-charge', { scaleX: 0.12, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.3 }, 0)
      .fromTo('.blade-pulse', { xPercent: 0, opacity: 0 }, { xPercent: -170, opacity: 1, duration: 0.32 }, 0.02)
      .to('.scene-subject', { xPercent: -15, yPercent: drop, rotation: 16, scale: 1.06, duration: 0.2, ease: 'power2.inOut' }, 0.27)
      .to('.scene-subject', { xPercent: -20, yPercent: drop - 2, rotation: 20, duration: 0.23, ease: 'power2.out' }, 0.47)
      .fromTo('.blade-wake', { scaleX: 0.32, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.13 }, 0.3)
      .to('.blade-wake', { opacity: 0, duration: 0.13 }, 0.4)
      .to('.blade-pulse', { opacity: 0, duration: 0.1 }, 0.34)
      .to('.blade-intro, .blade-charge', { autoAlpha: 0, duration: 0.16 }, 0.41)
      .set('.hero-slash', { '--slash-motion': 'running' }, 0.34)
      .to('.hero-slash', { autoAlpha: 1, duration: 0.07 }, 0.34)
      .to('.hero-surface, .hero-slash-trail', { '--cut-lift': '38%', duration: 0.12, ease: 'power1.in' }, 0.38)
      .to('.hero-surface, .hero-slash-trail', { '--cut-lift': '129%', duration: 0.5 }, 0.5)
      .to('.hero-slash', { autoAlpha: 0, duration: 0.29 }, 0.63)
      .set('.hero-slash', { '--slash-motion': 'paused' }, 0.92);
  },
  'guiding-wind': (heroEl) => {
    gsap.timeline({
      defaults: { duration: 1, ease: 'none' },
      scrollTrigger: {
        trigger: heroEl,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.24,
      },
    })
      .to('.scene-scroll', { yPercent: 13 }, 0)
      .to('.scene-subject', { xPercent: 3, yPercent: 6 }, 0)
      .to('.hero-fade', { opacity: 1 }, 0)
      .to(heroEl, { '--wind-progress': 1, duration: 0.78 }, 0);
  },
  'fimbulwinter-rift': (heroEl) => {
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: heroEl,
        start: 'top top',
        end: () => `+=${heroEl.offsetHeight}`,
        pin: true,
        pinSpacing: false,
        scrub: 0.28,
      },
    })
      .to('.scene-scroll', { yPercent: -7, scale: 1.05, duration: 1 }, 0)
      .to('.scene-subject', { xPercent: 4, yPercent: -3, scale: 1.07, duration: 0.65, ease: 'sine.inOut' }, 0)
      .to('.hero-copy', { yPercent: -10, opacity: 0.12, duration: 0.65, ease: 'power1.in' }, 0.15)
      .to('.frost-rime', { opacity: 1, duration: 0.34, ease: 'power2.out' }, 0)
      .to('.frost-rime', { opacity: 0.286, duration: 0.45, ease: 'power1.in' }, 0.52)
      .to(heroEl, { '--rift-apex': '148%', duration: 0.94, ease: 'power1.inOut' }, 0.06)
      .to(heroEl, { '--rift-half': '50%', duration: 0.64, ease: 'power1.out' }, 0.06)
      .to(heroEl, { '--rift-wing': '116%', duration: 0.82, ease: 'power1.in' }, 0.18)
      .fromTo('.hero-rift', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1 }, 0.05)
      .to('.hero-rift', { autoAlpha: 0, duration: 0.22 }, 0.78);
  },
  'relic-breach': (heroEl, { breachScroll }) => {
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: heroEl,
        start: 'top top',
        end: () => `+=${heroEl.offsetHeight}`,
        pin: true,
        pinSpacing: false,
        scrub: 0.28,
      },
      onUpdate() {
        if (breachScroll) breachScroll.current = this.progress();
      },
    })
      .to('.scene-scroll', { yPercent: -6, scale: 1.04, duration: 1 }, 0)
      .to('.scene-subject', { xPercent: 3, yPercent: -2, scale: 1.05, duration: 0.65, ease: 'sine.inOut' }, 0)
      .to('.hero-copy', { yPercent: -10, opacity: 0.14, duration: 0.6, ease: 'power1.in' }, 0.14)
      .to('.relic-scanlines', { opacity: 0.55, duration: 0.2, ease: 'power2.out' }, 0)
      .to('.relic-scanlines', { opacity: 0, duration: 0.22, ease: 'power1.in' }, 0.78);
  },
  'shattering-grace': (heroEl, { graceScroll }) => {
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: heroEl,
        start: 'top top',
        end: () => `+=${heroEl.offsetHeight}`,
        pin: true,
        pinSpacing: false,
        scrub: 0.28,
      },
      onUpdate() {
        if (graceScroll) graceScroll.current = this.progress();
      },
    })
      .to('.scene-scroll', { yPercent: -6, scale: 1.05, duration: 1 }, 0)
      .to('.scene-subject', { xPercent: 3, yPercent: -2, scale: 1.06, duration: 0.65, ease: 'sine.inOut' }, 0)
      .to('.hero-copy', { yPercent: -10, opacity: 0.12, duration: 0.6, ease: 'power1.in' }, 0.14)
      .to('.grace-halo', { opacity: 0.78, duration: 0.22, ease: 'power2.out' }, 0)
      .to('.grace-halo', { opacity: 0, duration: 0.24, ease: 'power1.in' }, 0.76);
  },
  'judgment-cut': (heroEl, { judgmentScroll }) => {
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: heroEl,
        start: 'top top',
        end: () => `+=${heroEl.offsetHeight}`,
        pin: true,
        pinSpacing: false,
        scrub: 0.28,
      },
      onUpdate() {
        if (judgmentScroll) judgmentScroll.current = this.progress();
      },
    })
      .to('.scene-scroll', { yPercent: -6, scale: 1.06, duration: 1 }, 0)
      .to('.scene-subject', { xPercent: 4, yPercent: -2, scale: 1.07, duration: 0.65, ease: 'sine.inOut' }, 0)
      .to('.hero-copy', { yPercent: -10, opacity: 0.12, duration: 0.6, ease: 'power1.in' }, 0.14)
      .to('.judgment-veil', { opacity: 0.72, duration: 0.24, ease: 'power2.out' }, 0)
      .to('.judgment-veil', { opacity: 0, duration: 0.24, ease: 'power1.in' }, 0.76)
      .set('.hero-surface', { opacity: 0, pointerEvents: 'none' }, 1);
  },
  'focus-pulse': (heroEl, { focusScroll }) => {
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: heroEl,
        start: 'top top',
        end: () => `+=${heroEl.offsetHeight}`,
        pin: true,
        pinSpacing: false,
        scrub: 0.28,
      },
      onUpdate() {
        if (focusScroll) focusScroll.current = this.progress();
      },
    })
      .to('.scene-scroll', { yPercent: -6, scale: 1.05, duration: 1 }, 0)
      .to('.scene-subject', { xPercent: 3, yPercent: -2, scale: 1.06, duration: 0.65, ease: 'sine.inOut' }, 0)
      .to('.hero-copy', { yPercent: -10, opacity: 0.12, duration: 0.6, ease: 'power1.in' }, 0.14)
      .to('.focus-veil', { opacity: 0.72, duration: 0.22, ease: 'power2.out' }, 0)
      .to('.focus-veil', { opacity: 0, duration: 0.24, ease: 'power1.in' }, 0.76);
  },
  'web-swing': (heroEl, { compact }) => {
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: heroEl,
        start: 'top top',
        end: () => `+=${heroEl.offsetHeight}`,
        pin: true,
        pinSpacing: false,
        scrub: 0.22,
      },
    })
      .to('.web-swing-thread', { '--thread-progress': 1, opacity: 1, duration: 0.16, ease: 'power2.out' }, 0.03)
      .to('.scene-subject', { xPercent: -2, yPercent: 2, rotation: -5, duration: 0.2 }, 0)
      .to('.scene-subject', {
        xPercent: compact ? 35 : 31, yPercent: -69, rotation: 20, scale: 1.13,
        duration: 0.58, ease: 'power2.in',
      }, 0.2)
      .to('.scene-scroll', { xPercent: -4, yPercent: 12, scale: 1.12, duration: 0.8, ease: 'power2.in' }, 0.14)
      .to('.hero-copy', { yPercent: -9, autoAlpha: 0, duration: 0.44, ease: 'power1.in' }, 0.16)
      .to(heroEl, { '--swing-edge': '117%', duration: 0.77, ease: 'power2.inOut' }, 0.23)
      .to(heroEl, { '--swing-seam': 1, duration: 0.14 }, 0.29);
  },
  firelight: (heroEl) => {
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: heroEl,
        start: 'top top',
        end: () => `+=${heroEl.offsetHeight}`,
        pin: true,
        pinSpacing: false,
        scrub: 0.24,
      },
    })
      .to(heroEl, { '--torch-light': 1, duration: 0.22, ease: 'power2.out' }, 0.02)
      .to('.plane-middle', { yPercent: 26, opacity: 0, duration: 0.45, ease: 'power2.in' }, 0.09)
      .to('.scene-scroll', { scale: 1.08, yPercent: 3, duration: 0.96 }, 0)
      .to('.scene-subject', { xPercent: 3, yPercent: -3, scale: 1.055, duration: 0.68, ease: 'sine.inOut' }, 0.04)
      .to('.hero-copy', { yPercent: -5, autoAlpha: 0, duration: 0.43, ease: 'power2.in' }, 0.15)
      .to(heroEl, { '--torch-radius': '110vmax', duration: 0.76, ease: 'power1.inOut' }, 0.24)
      .to(heroEl, { '--torch-light': 0, duration: 0.29 }, 0.68)
      .set('.hero-surface', { opacity: 0, pointerEvents: 'none' }, 1);
  },
  'bat-signal': (heroEl, { compact }) => {
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: heroEl,
        start: 'top top',
        end: () => `+=${heroEl.offsetHeight}`,
        pin: true,
        pinSpacing: false,
        scrub: 0.22,
      },
    })
      .to(heroEl, { '--signal-light': 1, duration: 0.16, ease: 'power2.out' }, 0)
      .to(heroEl, { '--signal-x': compact ? '30%' : '21%', duration: 0.65, ease: 'power1.inOut' }, 0)
      .to('.scene-scroll', { scale: 1.08, yPercent: -5, duration: 1 }, 0)
      .to('.scene-subject', { xPercent: 5, yPercent: -7, autoAlpha: 0, duration: 0.24 }, 0.13)
      .to('.hero-copy', { yPercent: -7, autoAlpha: 0, duration: 0.35, ease: 'power1.in' }, 0.14)
      .to('.gotham-glide', { autoAlpha: 1, duration: 0.18, ease: 'power1.out' }, 0.22)
      .fromTo('.gotham-glide',
        { xPercent: 18, yPercent: -31, scale: 0.75, rotation: -10 },
        { xPercent: -16, yPercent: 38, scale: 1.36, rotation: 9, duration: 0.59, ease: 'power2.in' }, 0.22)
      .to(heroEl, { '--signal-reveal': '128%', duration: 0.63, ease: 'power1.inOut' }, 0.37)
      .to(heroEl, { '--signal-light': 0, duration: 0.24 }, 0.76);
  },
  'perilous-strike': (heroEl, { compact }) => {
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: heroEl,
        start: 'top top',
        end: () => `+=${heroEl.offsetHeight}`,
        pin: true,
        pinSpacing: false,
        scrub: 0.24,
      },
    })
      .to(heroEl, { '--sign-power': 1, duration: 0.14, ease: 'power3.out' }, 0)
      .to('.scene-scroll', { scale: 1.07, yPercent: -3, duration: 1 }, 0)
      .to('.scene-subject', { xPercent: 2, yPercent: 1, scale: 1.03, duration: 0.2, ease: 'sine.inOut' }, 0)
      .to('.hero-copy', { yPercent: -7, autoAlpha: 0, duration: 0.3, ease: 'power1.in' }, 0.12)
      .to('.scene-subject', {
        xPercent: compact ? -22 : -38, yPercent: -4, rotation: -5, scale: 1.12, duration: 0.2, ease: 'power3.in',
      }, 0.22)
      .to(heroEl, { '--cut-flash': 1, duration: 0.07, ease: 'power2.out' }, 0.3)
      .to(heroEl, { '--cut-reveal': '128%', duration: 0.5, ease: 'power2.inOut' }, 0.32)
      .to('.scene-subject', { autoAlpha: 0, xPercent: compact ? -34 : -58, duration: 0.2 }, 0.46)
      .to(heroEl, { '--sign-power': 0, duration: 0.12, ease: 'power2.in' }, 0.36)
      .to(heroEl, { '--cut-flash': 0, duration: 0.2 }, 0.62);
  },
  'tyrant-encounter': (heroEl) => {
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: heroEl,
        start: 'top top',
        end: () => `+=${heroEl.offsetHeight}`,
        pin: true,
        pinSpacing: false,
        scrub: 0.22,
      },
    })
      .fromTo('.rpd-flashlight', { rotation: -19 }, { rotation: 18, duration: 0.26 }, 0)
      .to('.rpd-flashlight', { opacity: 0.95, duration: 0.1, ease: 'power2.out' }, 0)
      .to('.rpd-flashlight', { opacity: 0, duration: 0.13 }, 0.13)
      .to('.scene-scroll', { scale: 1.12, duration: 0.38 }, 0)
      .to('.scene-subject', { xPercent: 14, yPercent: 9, autoAlpha: 0, duration: 0.22 }, 0.13)
      .to('.hero-copy', { yPercent: -5, autoAlpha: 0, duration: 0.16 }, 0.12)
      .fromTo('.rpd-encounter', { clipPath: 'inset(0 48% 0 48%)' }, {
        clipPath: 'inset(0 0% 0 0%)', autoAlpha: 1, duration: 0.24, ease: 'power2.out',
      }, 0.13)
      .fromTo('.rpd-tyrant', { scale: 0.85, yPercent: 4 }, {
        scale: 1.05, yPercent: 0, duration: 0.28, ease: 'power2.out',
      }, 0.15)
      .to('.rpd-tyrant', { scale: 1.13, duration: 0.1, ease: 'power2.out' }, 0.43)
      .to('.rpd-tyrant', { scale: 1.52, duration: 0.23, ease: 'power2.in' }, 0.53)
      .fromTo('.rpd-shutter', { yPercent: -105 }, {
        yPercent: 0, autoAlpha: 1, duration: 0.18, ease: 'power3.in',
      }, 0.63)
      .to('.hero-surface', { yPercent: -104, duration: 0.22, ease: 'power2.inOut' }, 0.78);
  },
  'sifu-focus': (heroEl) => {
    gsap.timeline({
      scrollTrigger: {
        trigger: heroEl,
        start: 'top top',
        end: () => `+=${heroEl.offsetHeight}`,
        pin: true,
        pinSpacing: false,
        scrub: 0.19,
      },
    })
      .fromTo('.scene-scroll', { filter: 'saturate(1) brightness(1)' }, {
        filter: 'saturate(0.38) brightness(0.61)', scale: 1.08, duration: 0.45, ease: 'none',
      }, 0)
      .fromTo('.sifu-focus-mark', { scale: 2.2 }, { scale: 0.72, autoAlpha: 1, duration: 0.5, ease: 'power2.out' }, 0.04)
      .to('.scene-subject', { xPercent: 2.7, yPercent: 1.4, scale: 0.97, duration: 0.48 }, 0.03)
      .to('.hero-copy', { yPercent: -7, autoAlpha: 0, duration: 0.34 }, 0.11)
      .to('.scene-subject', { xPercent: -8, yPercent: -2, scale: 1.15, duration: 0.16, ease: 'expo.in' }, 0.49)
      .to('.sifu-focus-mark', { scale: 1.8, autoAlpha: 0, duration: 0.16, ease: 'power2.out' }, 0.57)
      .fromTo('.sifu-impact', { opacity: 0 }, { opacity: 0.86, duration: 0.08, ease: 'power2.in' }, 0.58)
      .to('.sifu-impact', { opacity: 0, duration: 0.19 }, 0.66)
      .fromTo('.sifu-talisman', { y: 12 }, { y: 0, autoAlpha: 1, duration: 0.19 }, 0.26)
      .to('.sifu-coin-spent', { scale: 1.15, duration: 0.14, ease: 'power2.in' }, 0.46)
      .set('.sifu-coin-spent', { autoAlpha: 0 }, 0.60)
      .set('.sifu-coin-shard', { autoAlpha: 1, scale: 1.15 }, 0.60)
      .to('.sifu-coin-left', { xPercent: -75, yPercent: 58, rotation: -28, duration: 0.22, ease: 'power2.out' }, 0.60)
      .to('.sifu-coin-top', { xPercent: 18, yPercent: -88, rotation: 32, duration: 0.22, ease: 'power2.out' }, 0.60)
      .to('.sifu-coin-right', { xPercent: 86, yPercent: 41, rotation: 45, duration: 0.22, ease: 'power2.out' }, 0.60)
      .to('.sifu-coin-shard', { autoAlpha: 0, duration: 0.13 }, 0.67)
      .to('.sifu-talisman', { autoAlpha: 0, y: -8, duration: 0.21 }, 0.71)
      .set('.hero-surface', { pointerEvents: 'none' }, 0.62)
      .to('.hero-surface', { yPercent: -104, duration: 0.38, ease: 'power2.inOut' }, 0.62);
  },
  'gunbarrel-iris': (heroEl, { gunbarrelScroll }) => {
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: heroEl,
        start: 'top top',
        end: () => `+=${heroEl.offsetHeight}`,
        pin: true,
        pinSpacing: false,
        scrub: 0.24,
      },
      onUpdate() {
        if (gunbarrelScroll) gunbarrelScroll.current = this.progress();
      },
    })
      .to('.scene-scroll', { yPercent: -5, scale: 1.06, duration: 1 }, 0)
      .to('.scene-subject', { xPercent: 2.5, yPercent: -2, scale: 1.05, duration: 0.62, ease: 'sine.inOut' }, 0)
      .to('.hero-copy', { yPercent: -10, autoAlpha: 0, duration: 0.42, ease: 'power1.in' }, 0.1)
      .to('.gunbarrel-veil', { opacity: 0.72, duration: 0.24, ease: 'power2.out' }, 0.04)
      .to('.gunbarrel-veil', { opacity: 0, duration: 0.26, ease: 'power1.in' }, 0.68)
      .set('.hero-surface', { pointerEvents: 'none' }, 0.82)
      .set('.hero-surface', { opacity: 0 }, 1);
  },
  'reality-split': (heroEl, { splitScroll }) => {
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: heroEl,
        start: 'top top',
        end: () => `+=${heroEl.offsetHeight}`,
        pin: true,
        pinSpacing: false,
        scrub: 0.24,
      },
      onUpdate() {
        if (splitScroll) splitScroll.current = this.progress();
      },
    })
      .to('.scene-scroll', { yPercent: -5, scale: 1.06, duration: 1 }, 0)
      .to('.scene-subject', { yPercent: -3, scale: 1.05, duration: 0.6, ease: 'sine.inOut' }, 0)
      .to('.hero-copy', { yPercent: -10, autoAlpha: 0, duration: 0.34, ease: 'power1.in' }, 0.08)
      .to('.split-rift-veil', { opacity: 0.78, duration: 0.2, ease: 'power2.out' }, 0.02)
      .to('.split-rift-veil', { opacity: 0, duration: 0.24, ease: 'power1.in' }, 0.68)
      .set('.hero-surface', { pointerEvents: 'none' }, 0.82)
      .set('.hero-surface', { opacity: 0 }, 1);
  },
  'orbital-drop': (heroEl, { orbitalScroll, compact }) => {
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: heroEl,
        start: 'top top',
        end: () => `+=${heroEl.offsetHeight}`,
        pin: true,
        pinSpacing: false,
        scrub: 0.24,
      },
      onUpdate() {
        if (orbitalScroll) orbitalScroll.current = this.progress();
      },
    })
      .to('.scene-scroll', { yPercent: -5, scale: 1.07, duration: 1 }, 0)
      .to('.plane-middle', { yPercent: -10, scale: 1.09, duration: 0.85 }, 0)
      .to('.scene-subject', { xPercent: compact ? 3 : 2, yPercent: 4, scale: 1.07, duration: 0.52, ease: 'sine.inOut' }, 0)
      .to('.hero-copy', { yPercent: -10, autoAlpha: 0, duration: 0.32, ease: 'power1.in' }, 0.08)
      .to('.orbital-drop-veil', { opacity: 0.78, duration: 0.2, ease: 'power2.out' }, 0.04)
      .to('.orbital-drop-veil', { opacity: 0, duration: 0.26, ease: 'power1.in' }, 0.68)
      .set('.hero-surface', { pointerEvents: 'none' }, 0.78)
      .set('.hero-surface', { opacity: 0 }, 1);
  },
  'ring-of-fire': (heroEl) => {
    const surface = heroEl.querySelector('.hero-surface');
    const ring = heroEl.querySelector('.fire-ring');
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: heroEl,
        start: 'top top',
        end: () => `+=${heroEl.offsetHeight}`,
        pin: true,
        pinSpacing: false,
        scrub: 0.26,
      },
    })
      .to(ring, { autoAlpha: 1, duration: 0.12 }, 0.02)
      .to([surface, ring], { '--fire-radius': '155vmax', duration: 0.9, ease: 'power1.in' }, 0.06)
      .to('.scene-scroll', { scale: 1.06, duration: 1 }, 0)
      .to('.scene-subject', { yPercent: 8, scale: 1.08, duration: 0.72 }, 0)
      .to('.hero-copy', { yPercent: -6, autoAlpha: 0, duration: 0.28 }, 0.35)
      .set(surface, { pointerEvents: 'none' }, 0.35)
      .to(ring, { autoAlpha: 0, duration: 0.22 }, 0.78)
      .set(surface, { opacity: 0 }, 1);
  },
};

export function ExperienceHero({ game, heroRef: hero, offscreen }) {
  const surfaceRef = useRef(null);
  const breachScroll = useRef(0);
  const graceScroll = useRef(0);
  const judgmentScroll = useRef(0);
  const focusScroll = useRef(0);
  const gunbarrelScroll = useRef(0);
  const splitScroll = useRef(0);
  const orbitalScroll = useRef(0);
  const animusScroll = useRef(0);
  const eagleScroll = useRef(0);
  const brotherhoodScroll = useRef(0);
  const hookbladeScroll = useRef(0);
  const tomahawkScroll = useRef(0);
  const broadsideScroll = useRef(0);
  const phantomScroll = useRef(0);
  const ropeScroll = useRef(0);
  const { pointerX, pointerY, pointerEvents } = useParallaxPointer();
  const { layers, atmosphere, effect, subjectCycle, glideSrc, tyrantSrc } = game.scene;
  const { titleArtwork } = game;
  const titleImage = titleArtwork && getImageProps({
    src: titleArtwork.src,
    alt: game.title,
    width: titleArtwork.width,
    height: titleArtwork.height,
    sizes: '(max-width: 660px) 91vw, 700px',
    loading: 'eager',
    fetchPriority: 'high',
  }).props;
  const reduceMotion = useReducedMotion();
  const cycleSubjects = subjectCycle?.subjects;
  const [subjectIndex, setSubjectIndex] = useState(0);
  const activeSubject = cycleSubjects?.[reduceMotion ? 0 : subjectIndex];
  const subjectLayers = layers.filter(({ role }) => role === 'subject');
  const swordCut = effect === 'sword-cut';
  const guidingWind = effect === 'guiding-wind';
  const fimbulwinterRift = effect === 'fimbulwinter-rift';
  const relicBreach = effect === 'relic-breach';
  const shatteringGrace = effect === 'shattering-grace';
  const judgmentCut = effect === 'judgment-cut';
  const focusPulse = effect === 'focus-pulse';
  const webSwing = effect === 'web-swing';
  const perilousStrike = effect === 'perilous-strike';

  useEffect(() => {
    if (reduceMotion || !cycleSubjects || cycleSubjects.length < 2) return;

    let nextIndex = subjectIndex;
    let candidate;
    let decoded;
    let timer;

    function scheduleSwap() {
      window.clearTimeout(timer);
      timer = undefined;
      if (document.hidden) return;

      if (!candidate) {
        nextIndex = (nextIndex + 1) % cycleSubjects.length;
        if (nextIndex === subjectIndex) nextIndex = (nextIndex + 1) % cycleSubjects.length;
        candidate = new Image();
        candidate.fetchPriority = 'low';
        const nextSrc = cycleSubjects[nextIndex].src;
        const { sizes, srcSet, src } = getSceneImageProps(nextSrc, 'subject', detailHeroImage(nextSrc));
        if (srcSet) {
          candidate.sizes = sizes;
          candidate.srcset = srcSet;
        }
        candidate.src = src;
        decoded = candidate.decode().then(() => true, () => false);
      }

      const swap = window.setTimeout(async () => {
        const ready = await decoded;
        if (timer !== swap || document.hidden) return;
        if (ready) setSubjectIndex(nextIndex);
        else {
          candidate = undefined;
          scheduleSwap();
        }
      }, subjectCycle.intervalMs ?? 3000);
      timer = swap;
    }

    scheduleSwap();
    document.addEventListener('visibilitychange', scheduleSwap);
    return () => {
      window.clearTimeout(timer);
      timer = undefined;
      document.removeEventListener('visibilitychange', scheduleSwap);
    };
  }, [cycleSubjects, subjectCycle, reduceMotion, subjectIndex]);

  useGSAP(() => {
    breachScroll.current = 0;
    graceScroll.current = 0;
    judgmentScroll.current = 0;
    focusScroll.current = 0;
    gunbarrelScroll.current = 0;
    splitScroll.current = 0;
    orbitalScroll.current = 0;
    animusScroll.current = 0;
    eagleScroll.current = 0;
    brotherhoodScroll.current = 0;
    hookbladeScroll.current = 0;
    tomahawkScroll.current = 0;
    broadsideScroll.current = 0;
    phantomScroll.current = 0;
    ropeScroll.current = 0;
    const media = gsap.matchMedia();
    media.add({
      fullMotion: '(prefers-reduced-motion: no-preference)',
      compact: '(max-width: 660px)',
    }, ({ conditions }) => {
      if (!conditions.fullMotion) return;
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('[data-enter]', { y: 18, opacity: 0.72, duration: 0.8, stagger: 0.08 })
        .from('.scene-subject', { y: 12, duration: 1.2 }, 0);

      const setup = heroScrollSetups[effect];
      if (setup) return setup(hero.current, { ...conditions, breachScroll, graceScroll, judgmentScroll, focusScroll, gunbarrelScroll, splitScroll, orbitalScroll, animusScroll, eagleScroll, brotherhoodScroll, hookbladeScroll, tomahawkScroll, broadsideScroll, phantomScroll, ropeScroll });

      gsap.timeline({
        defaults: { duration: 1, ease: 'none' },
        scrollTrigger: { trigger: hero.current, start: 'top top', end: 'bottom top', scrub: 0.55 },
      })
        .to('.scene-scroll', { yPercent: 13 }, 0)
        .to('.scene-subject', { yPercent: 6 }, 0)
        .to('.hero-fade', { opacity: 1 }, 0);
    });
    return () => {
      breachScroll.current = 0;
      graceScroll.current = 0;
      judgmentScroll.current = 0;
      focusScroll.current = 0;
      gunbarrelScroll.current = 0;
      splitScroll.current = 0;
      orbitalScroll.current = 0;
      animusScroll.current = 0;
      eagleScroll.current = 0;
      brotherhoodScroll.current = 0;
    hookbladeScroll.current = 0;
      tomahawkScroll.current = 0;
      broadsideScroll.current = 0;
      phantomScroll.current = 0;
      ropeScroll.current = 0;
      media.revert();
    };
  }, { scope: hero, dependencies: [effect], revertOnUpdate: true });

  return (
    <section id="experience" ref={hero} className="experience-hero" data-sword-cut={swordCut || undefined}
      data-offscreen={offscreen || undefined}
      data-hero-effect={effect || undefined} data-hero-character={activeSubject?.id || undefined}
      aria-labelledby="game-title" {...pointerEvents}>
      {effect === 'warp-breach' && <div className="warp-portal-vision" aria-hidden="true" />}
      <div className="hero-surface" ref={surfaceRef}>
        <div className="scene-scroll" aria-hidden="true">
          {layers.filter(({ role }) => role !== 'subject').map((layer) => (
            <ScenePlane key={layer.role} layer={layer} image={detailHeroImage(layer.src)} pointerX={pointerX} pointerY={pointerY} priority={layer.role === 'environment'} eager />
          ))}
          {atmosphere && <div className={`scene-atmosphere atmosphere-${atmosphere}`} />}
        </div>
        {game.originalTitle && <div className="hero-script" lang={game.originalTitleLang} aria-hidden="true">{game.originalTitle}</div>}
        <div className="scene-subject" aria-hidden="true">
          {activeSubject ? (
            <AnimatePresence initial={false}>
              <motion.div
                key={activeSubject.id}
                className="scene-subject-cycle"
                initial={{ opacity: reduceMotion ? 1 : 0, x: reduceMotion ? 0 : 22 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: reduceMotion ? 0 : -16 }}
                transition={{ duration: reduceMotion ? 0 : 0.42, ease: 'easeOut' }}
              >
                {subjectLayers.map((layer) => (
                  <ScenePlane key={layer.role} layer={layer} image={detailHeroImage(activeSubject.src)} pointerX={pointerX} pointerY={pointerY} priority={activeSubject === cycleSubjects[0]} eager />
                ))}
              </motion.div>
            </AnimatePresence>
          ) : (
            subjectLayers.map((layer) => (
              <ScenePlane key={layer.role} layer={layer} image={detailHeroImage(layer.src)} pointerX={pointerX} pointerY={pointerY} priority>
                {swordCut && <div className="blade-energy">
                  <span className="blade-intro" />
                  <span className="blade-charge" />
                  <span className="blade-pulse" />
                  <span className="blade-wake" />
                </div>}
                {webSwing && <span className="web-swing-thread" />}
              </ScenePlane>
            ))
          )}
        </div>
        {fimbulwinterRift && <div className="frost-rime" aria-hidden="true" />}
        {relicBreach && <div className="relic-scanlines" aria-hidden="true" />}
        {shatteringGrace && <div className="grace-halo" aria-hidden="true" />}
        {judgmentCut && <div className="judgment-veil" aria-hidden="true" />}
        {focusPulse && <div className="focus-veil" aria-hidden="true" />}
        {effect === 'gunbarrel-iris' && <div className="gunbarrel-veil" aria-hidden="true" />}
        {effect === 'reality-split' && <div className="split-rift-veil" aria-hidden="true" />}
        {effect === 'orbital-drop' && <div className="orbital-drop-veil" aria-hidden="true" />}
        {effect === 'animus-desync' && <div className="animus-desync-veil" aria-hidden="true" />}
        {effect === 'eagle-dive' && <div className="eagle-dive-veil" aria-hidden="true" />}
        {effect === 'brotherhood-signal' && <div className="brotherhood-signal-veil" aria-hidden="true" />}
        {effect === 'hookblade-sweep' && <div className="hookblade-sweep-veil" aria-hidden="true" />}
        {effect === 'tomahawk-cleave' && <div className="tomahawk-cleave-veil" aria-hidden="true" />}
        {effect === 'broadside-wave' && <div className="broadside-wave-veil" aria-hidden="true" />}
        {effect === 'phantom-blade' && <div className="phantom-blade-veil" aria-hidden="true" />}
        {effect === 'rope-launcher' && <div className="rope-launcher-veil" aria-hidden="true" />}
        {perilousStrike && <div className="perilous-sign" aria-hidden="true"><span lang="ja">{'\u5371'}</span></div>}
        {effect === 'sifu-focus' && <div className="sifu-focus-mark" aria-hidden="true" />}
        {glideSrc && <div className="gotham-glide" aria-hidden="true"><img src={glideSrc} alt="" /></div>}
        <div className="hero-fade" aria-hidden="true" />
        {effect === 'evidence-scan' && <div className="detroit-scan-field" aria-hidden="true" />}
        {effect === 'quen-shield' && <div className="quen-shield" aria-hidden="true">
          <span className="quen-core" />
          <span className="quen-shell" />
          <span className="quen-cracks" />
          <span className="quen-wave" />
          <span className="quen-fragment quen-fragment-top" data-x="-14vw" data-y="-22vh" />
          <span className="quen-fragment quen-fragment-right" data-x="18vw" data-y="-8vh" />
          <span className="quen-fragment quen-fragment-low" data-x="15vw" data-y="18vh" />
          <span className="quen-fragment quen-fragment-left" data-x="-19vw" data-y="12vh" />
        </div>}
        {tyrantSrc && <div className="rpd-flashlight" aria-hidden="true" />}
        {guidingWind && <div className="hero-wind" aria-hidden="true">
          {leafPositions.map(([x, y]) => (
            <span key={x} style={{ '--leaf-x': `${x}%`, '--leaf-y': `${y}%` }} />
          ))}
        </div>}
        <div className="hero-copy page-width">
          <h1 id="game-title" className={titleArtwork ? 'hero-title-artwork' : undefined} aria-label={game.title} data-enter>
            {titleImage ? (
              <img {...titleImage} />
            ) : game.titleLines.map((line) => <span key={line}>{line}</span>)}
          </h1>
          <div className="hero-description" data-enter>
            <p className="hero-tagline">{game.tagline}</p>
            <p className="hero-meta">{game.studio}<span />{game.genre}<span />{game.platforms}</p>
            {game.trailer && (
              <a className="hero-trailer" href={game.trailer} target="_blank" rel="noreferrer">
                <SquarePlay size={20} aria-hidden="true" /> Watch trailer on YouTube <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
        {effect === 'sifu-focus' && <>
          <div className="sifu-impact" aria-hidden="true" />
          <div className="sifu-talisman" aria-hidden="true">
            {[1, 2, 3, 4].map((coin) => <span key={coin} className="sifu-coin" />)}
            <span className="sifu-coin-slot">
              <span className="sifu-coin sifu-coin-spent" />
              <span className="sifu-coin sifu-coin-shard sifu-coin-left" />
              <span className="sifu-coin sifu-coin-shard sifu-coin-top" />
              <span className="sifu-coin sifu-coin-shard sifu-coin-right" />
            </span>
          </div>
        </>}
        {tyrantSrc && <>
          <div className="rpd-encounter" aria-hidden="true">
            <img className="rpd-tyrant" src={tyrantSrc} alt="" decoding="async" fetchPriority="low" />
          </div>
          <div className="rpd-shutter" aria-hidden="true" />
        </>}
      </div>
      {effect === 'warp-breach' && <div className="warp-portal-rim" aria-hidden="true" />}
      {effect === 'cordyceps-bloom' && <canvas className="cordyceps-bloom" aria-hidden="true" />}
      {effect === 'ninja-duel' && <NinjaDuel artwork={game.scene.duel} />}
      {effect === 'essence-burst' && <EssenceBurst />}
      {effect === 'evidence-scan' && <div className="detroit-scan-edge" aria-hidden="true" />}
      {effect === 'ring-of-fire' && <FireRing />}
      {swordCut && <div className="hero-slash" aria-hidden="true">
        <span className="hero-slash-trail"><span className="slash-smoke" /><Embers /></span>
      </div>}
      {fimbulwinterRift && <div className="hero-rift" aria-hidden="true">
        <span className="hero-rift-aura" />
        <span className="hero-rift-core" />
        <span className="rift-shards">
          {riftShardPositions.map(([x, delay, scale]) => (
            <span className="rift-shard" key={x} style={{
              '--shard-x': `${x}%`,
              '--shard-delay': `${delay}s`,
              '--shard-scale': scale,
            }} />
          ))}
        </span>
      </div>}
      {relicBreach && <BlackwallBreach progressRef={breachScroll} surfaceRef={surfaceRef} />}
      {shatteringGrace && <ShatteringGrace progressRef={graceScroll} surfaceRef={surfaceRef} />}
      {judgmentCut && <JudgmentCut progressRef={judgmentScroll} surfaceRef={surfaceRef} />}
      {focusPulse && <FocusPulse progressRef={focusScroll} surfaceRef={surfaceRef} />}
      {effect === 'gunbarrel-iris' && <GunbarrelIris progressRef={gunbarrelScroll} surfaceRef={surfaceRef} />}
      {effect === 'reality-split' && <RealitySplit progressRef={splitScroll} surfaceRef={surfaceRef} />}
      {effect === 'orbital-drop' && <OrbitalDrop progressRef={orbitalScroll} surfaceRef={surfaceRef} />}
      {effect === 'animus-desync' && <AnimusDesync progressRef={animusScroll} surfaceRef={surfaceRef} />}
      {effect === 'eagle-dive' && <EagleDive progressRef={eagleScroll} surfaceRef={surfaceRef} />}
      {effect === 'brotherhood-signal' && <BrotherhoodSignal progressRef={brotherhoodScroll} surfaceRef={surfaceRef} />}
      {effect === 'hookblade-sweep' && <HookbladeSweep progressRef={hookbladeScroll} surfaceRef={surfaceRef} />}
      {effect === 'tomahawk-cleave' && <TomahawkCleave progressRef={tomahawkScroll} surfaceRef={surfaceRef} />}
      {effect === 'broadside-wave' && <BroadsideWave progressRef={broadsideScroll} surfaceRef={surfaceRef} />}
      {effect === 'phantom-blade' && <PhantomBlade progressRef={phantomScroll} surfaceRef={surfaceRef} />}
      {effect === 'rope-launcher' && <RopeLauncher progressRef={ropeScroll} surfaceRef={surfaceRef} />}
    </section>
  );
}
