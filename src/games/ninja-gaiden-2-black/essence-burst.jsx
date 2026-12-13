export function setupEssenceBurst(gsap, hero) {
  const pick = gsap.utils.selector(hero);
  const [surface] = pick('.hero-surface');
  const essence = pick('.essence-charge');
  const wave = pick('.essence-wave');
  const slash = pick('.essence-slash');

  gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: hero,
      start: 'top top',
      end: () => `+=${Math.round(hero.offsetHeight * 0.87)}`,
      pin: true,
      pinSpacing: false,
      anticipatePin: 1,
      scrub: true,
    },
  })
    .to(pick('.scene-scroll'), { scale: 1.06, duration: 0.48 }, 0)
    .to(pick('.scene-subject'), { xPercent: 2, yPercent: -2, duration: 0.29, ease: 'power1.out' }, 0)
    .fromTo(essence, { opacity: 0.12, scale: 1.25 }, {
      opacity: 1, scale: 0.15, duration: 0.32, ease: 'power2.in',
    }, 0.03)
    .to(essence, { opacity: 0, duration: 0.07 }, 0.35)
    .addLabel('release', 0.36)
    .to(pick('.scene-subject'), { xPercent: -5, scale: 1.04, duration: 0.13, ease: 'power3.out' }, 'release')
    .fromTo(slash, { scaleX: 0.05, opacity: 1 }, {
      scaleX: 1, opacity: 0, duration: 0.29, ease: 'power2.out', immediateRender: false,
    }, 'release')
    .fromTo(wave, { scale: 0.15, opacity: 0.95 }, {
      scale: 2.8, opacity: 0, duration: 0.33, ease: 'power2.out', immediateRender: false,
    }, 'release')
    .to(pick('.hero-copy'), { yPercent: -8, autoAlpha: 0, duration: 0.26 }, 0.38)
    .set(surface, { pointerEvents: 'none' }, 0.57)
    .to(surface, { yPercent: -102, duration: 0.43, ease: 'power2.inOut' }, 0.57);
}

export function EssenceBurst() {
  return (
    <div className="essence-burst" aria-hidden="true">
      <span className="essence-charge" />
      <span className="essence-wave" />
      <span className="essence-slash" />
    </div>
  );
}
