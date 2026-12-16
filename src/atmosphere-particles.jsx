'use client';

import { BosphorusEmbers } from './games/assassins-creed-revelations/bosphorus-embers';
import { CaribbeanSpray } from './games/assassins-creed-iv-black-flag/caribbean-spray';
import { ErdtreeEmbers } from './games/elden-ring/erdtree-embers';
import { FimbulwinterSnow } from './games/god-of-war-ragnarok/fimbulwinter-snow';
import { FirstLightMotes } from './games/007-first-light/first-light-motes';
import { FocusSpores } from './games/horizon-zero-dawn/focus-spores';
import { FrontierSnow } from './games/assassins-creed-iii/frontier-snow';
import { GuidingWind } from './games/ghost-of-tsushima/guiding-wind';
import { LevantFeathers } from './games/assassins-creed/levant-feathers';
import { LondonSoot } from './games/assassins-creed-syndicate/london-soot';
import { NightCityRain } from './games/cyberpunk-2077/night-city-rain';
import { OrbitalEmbers } from './games/helldivers-2/orbital-embers';
import { ParisEmbers } from './games/assassins-creed-unity/paris-embers';
import { QliphothAsh } from './games/devil-may-cry-5/qliphoth-ash';
import { RomeAsh } from './games/assassins-creed-brotherhood/rome-ash';
import { SplitSparks } from './games/split-fiction/split-sparks';
import { VeniceSparks } from './games/assassins-creed-ii/venice-sparks';

const streetDriftPositions = [9, 18, 24, 35, 43, 52, 58, 67, 77, 82, 91, 97];

function ManhattanDrift({ layer = 'back' }) {
  const front = layer === 'front';

  return (
    <div className={`manhattan-drift manhattan-drift-${layer}`} aria-hidden="true">
      {streetDriftPositions.map((position, index) => (
        <span key={position} style={{
          '--drift-x': `${position}%`,
          '--drift-delay': `${-((index * 7 + (front ? 4 : 0)) % 23)}s`,
          '--drift-duration': `${(front ? 13 : 18) + (index * 3) % 9}s`,
        }} />
      ))}
    </div>
  );
}

const ashPositions = [4, 11, 20, 28, 35, 43, 47, 52, 56, 61, 68, 73, 78, 84, 91, 98];
const cordycepsPositions = [...ashPositions, ...ashPositions.map((position) => position - 2)];

function PlagueAsh({ layer = 'back', positions = ashPositions }) {
  const front = layer === 'front';
  return (
    <div className={`plague-ash plague-ash-${layer}`} aria-hidden="true">
      {positions.map((position, index) => (
        <span key={position} style={{
          '--ash-x': `${position}%`,
          '--ash-delay': `${-((index * 9 + (front ? 5 : 0)) % 27)}s`,
          '--ash-time': `${(front ? 12 : 17) + (index * 7) % 13}s`,
        }} />
      ))}
    </div>
  );
}

const gothamRainPositions = [1, 5, 11, 17, 21, 26, 32, 37, 42, 47, 51, 56, 60, 65, 71, 76, 81, 87, 91, 97, 103, 111, 119];

function GothamRain({ layer = 'back' }) {
  return (
    <div className={`gotham-rain gotham-rain-${layer}`} aria-hidden="true">
      {gothamRainPositions.map((position, index) => (
        <span key={position} style={{
          '--rain-x': `${position}%`,
          '--rain-delay': `${-((index * 157) % 1400)}ms`,
          '--rain-time': `${(layer === 'front' ? 575 : 790) + (index * 97) % 720}ms`,
        }} />
      ))}
    </div>
  );
}

const mapleLeafPositions = [3, 9, 15, 22, 28, 34, 41, 47, 53, 59, 66, 72, 78, 84, 90, 96];

function AshinaMaple({ layer = 'back' }) {
  const front = layer === 'front';
  return (
    <div className={`ashina-maple ashina-maple-${layer}`} aria-hidden="true">
      {mapleLeafPositions.map((position, index) => (
        <span key={position} style={{
          '--maple-x': `${position}%`,
          '--maple-delay': `${-((index * 11 + (front ? 6 : 0)) % 29)}s`,
          '--maple-time': `${(front ? 13 : 19) + (index * 5) % 11}s`,
          '--maple-size': `${(front ? 13 : 8) + (index * 3) % 9}px`,
          '--maple-sway': `${(index % 2 ? 1 : -1) * (6 + (index * 7) % 14)}vw`,
        }} />
      ))}
    </div>
  );
}
const detroitSignalPositions = [5, 13, 19, 27, 39, 48, 58, 62, 71, 76, 84, 91, 96];

function DetroitSignals() {
  return (
    <div className="detroit-signals">
      {detroitSignalPositions.map((position, index) => (
        <span key={position} style={{
          '--signal-x': `${position}%`,
          '--signal-time': `${11 + (index * 3) % 10}s`,
          '--signal-delay': `${-((index * 7) % 22)}s`,
        }} />
      ))}
    </div>
  );
}

const particleEffects = new Map([
  ['ashina-maple', AshinaMaple],
  ['bosphorus-embers', BosphorusEmbers],
  ['caribbean-spray', CaribbeanSpray],
  ['cordyceps', (props) => <PlagueAsh {...props} positions={cordycepsPositions} />],
  ['detroit-signals', DetroitSignals],
  ['erdtree', ErdtreeEmbers],
  ['essence', PlagueAsh],
  ['fimbulwinter', FimbulwinterSnow],
  ['first-light', FirstLightMotes],
  ['focus', FocusSpores],
  ['frontier-snow', FrontierSnow],
  ['gotham-rain', GothamRain],
  ['guiding-wind', GuidingWind],
  ['levant-feathers', LevantFeathers],
  ['london-soot', LondonSoot],
  ['manhattan', ManhattanDrift],
  ['miasma-rain', GothamRain],
  ['night-city', NightCityRain],
  ['orbital-embers', OrbitalEmbers],
  ['paris-embers', ParisEmbers],
  ['plague-ash', PlagueAsh],
  ['qliphoth', QliphothAsh],
  ['raccoon-rain', GothamRain],
  ['rome-ash', RomeAsh],
  ['sifu-dust', PlagueAsh],
  ['split-sparks', SplitSparks],
  ['venice-sparks', VeniceSparks],
  ['warp-embers', SanguineEmbers],
  ['witcher-ash', PlagueAsh],
  ['wukong-embers', SanguineEmbers],
]);

const emberPositions = [3, 8, 13, 18, 25, 30, 38, 41, 46, 51, 54, 60, 63, 72, 75, 80, 85, 89, 94, 97];

export function AtmosphereParticles({ atmosphere, layer, pointerX }) {
  const Particles = particleEffects.get(atmosphere);
  if (!Particles) return null;

  return <Particles layer={layer} pointerX={pointerX} />;
}

export function SanguineEmbers({ layer = 'front' }) {
  return (
    <div className={`sanguine-layer sanguine-layer-${layer}`} aria-hidden="true">
      {emberPositions.map((position, index) => (
        <span className="sanguine-ember" key={position} style={{
          '--ember-x': `${position}%`,
          '--ember-delay': `${-(index * 7) % 23}s`,
          '--ember-duration': `${(layer === 'back' ? 18 : 14) + (index * 5) % 11}s`,
        }} />
      ))}
    </div>
  );
}

export function GameAtmosphere({ atmosphere }) {
  const sanguine = atmosphere === 'sanguine';
  if (!sanguine && !particleEffects.has(atmosphere)) return null;

  return (
    <div className="game-atmosphere" data-atmosphere={atmosphere} aria-hidden="true">
      {sanguine ? <SanguineEmbers /> : <AtmosphereParticles atmosphere={atmosphere} layer="front" />}
    </div>
  );
}
