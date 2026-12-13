const directions = ['down', 'up'];
const fighters = ['ryu', 'yakumo'];
const sparks = Array.from({ length: 16 }, (_, index) => index);

export function setupNinjaDuel(gsap, hero) {
  const select = gsap.utils.selector(hero);
  const [duel] = select('.ninja-duel');
  const [surface] = select('.hero-surface');
  const ryu = select('.ninja-duel-ryu');
  const yakumo = select('.ninja-duel-yakumo');
  const streaks = select('.ninja-duel-spark');
  const impact = select('.ninja-duel-impact');
  const ring = select('.ninja-duel-ring');
  const flash = select('.ninja-duel-flash');

  const clash = gsap.timeline({ paused: true, defaults: { ease: 'none' } })
    .fromTo(ryu, { xPercent: -30, yPercent: 13, rotation: -9 }, {
      xPercent: 0, yPercent: 0, rotation: 0, duration: 0.3, ease: 'power2.in',
    }, 0.12)
    .fromTo(yakumo, { xPercent: 30, yPercent: -13, rotation: 9 }, {
      xPercent: 0, yPercent: 0, rotation: 0, duration: 0.3, ease: 'power2.in',
    }, 0.12)
    .addLabel('impact', 0.48)
    .to(flash, { opacity: 0.84, duration: 0.035 }, 'impact-=0.035')
    .to(flash, { opacity: 0, duration: 0.16, ease: 'power2.out' }, 'impact')
    .fromTo(ring, { scale: 0.12 }, { scale: 1.35, duration: 0.18, ease: 'power2.out' }, 'impact')
    .to(ring, { opacity: 0.76, duration: 0.025 }, 'impact')
    .to(ring, { opacity: 0, duration: 0.16 }, 'impact+=0.025')
    .to(impact, { scale: 1.3, duration: 0.06, ease: 'power2.out' }, 'impact')
    .to(impact, { scale: 1, duration: 0.125 }, 'impact+=0.06')
    .fromTo(streaks, { x: 0, y: 0, scaleX: 0.4 }, {
      x: (index) => Math.cos(index * 2.4) * (48 + index % 8 * 22),
      y: (index) => Math.sin(index * 2.4) * (29 + index % 7 * 18),
      scaleX: 1.8,
      duration: 0.18,
      ease: 'power2.out',
    }, 'impact')
    .to(streaks, { opacity: 1, duration: 0.03 }, 'impact')
    .to(streaks, { opacity: 0, duration: 0.155 }, 'impact+=0.03')
    .to(ryu, { xPercent: -26, yPercent: -12, rotation: 8, duration: 0.31, ease: 'power2.in' }, 0.69)
    .to(yakumo, { xPercent: 26, yPercent: 12, rotation: -8, duration: 0.31, ease: 'power2.in' }, 0.69);

  gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: hero,
      start: 'top top',
      end: () => `+=${Math.round(hero.offsetHeight * 0.9)}`,
      pin: true,
      pinSpacing: false,
      anticipatePin: 1,
      scrub: true,
      onUpdate({ direction, progress }) {
        const travel = direction < 0 ? 'up' : 'down';
        if (duel.dataset.travel !== travel) duel.dataset.travel = travel;
        // Both passes play the approach, contact and recoil in reading order.
        clash.progress(direction < 0 ? 1 - progress : progress);
      },
    },
  })
    .to(select('.hero-copy'), { yPercent: -7, autoAlpha: 0, duration: 0.24 }, 0.02)
    .to(select('.scene-scroll'), { scale: 1.08, duration: 0.45 }, 0)
    .to(select('.scene-subject'), { scale: 1.06, autoAlpha: 0, duration: 0.27 }, 0.09)
    .set(surface, { pointerEvents: 'none' }, 0.26)
    .to(duel, { autoAlpha: 1, duration: 0.16 }, 0.12)
    .to(surface, { yPercent: -102, duration: 0.34, ease: 'power2.inOut' }, 0.64)
    .to(duel, { autoAlpha: 0, duration: 0.3, ease: 'power2.in' }, 0.7);
}

export function NinjaDuel({ artwork }) {
  return (
    <div className="ninja-duel" data-travel="down" aria-hidden="true">
      <img className="ninja-duel-backdrop" src={artwork.backdrop} alt="" decoding="async" fetchPriority="low" />
      {directions.map((direction) => (
        <div key={direction} className={`ninja-duel-frame ninja-duel-${direction}`}>
          {fighters.map((fighter) => (
            <img key={fighter} className={`ninja-duel-fighter ninja-duel-${fighter}`} src={artwork[direction][fighter]}
              alt="" draggable={false} decoding="async" fetchPriority="low" />
          ))}
          <div className="ninja-duel-contact">
            <span className="ninja-duel-flash" />
            <span className="ninja-duel-ring" />
            <span className="ninja-duel-impact">
              {sparks.map((index) => (
                <i key={index} className="ninja-duel-spark" style={{
                  '--spark-angle': `${index * 2.4}rad`,
                  '--spark-length': `${11 + index % 6 * 7}px`,
                }} />
              ))}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
