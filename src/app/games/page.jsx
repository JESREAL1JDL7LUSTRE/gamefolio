import { GamesRoster } from '../../games-roster';
import { games } from '../../games';

export const metadata = {
  title: 'Games Roster',
  description: 'Interactive Gamefolio roster featuring curated 2.5D worlds and breakout characters.',
};

export default function GamesPage() {
  return <GamesRoster games={games} />;
}
