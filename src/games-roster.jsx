'use client';

import { useState } from 'react';
import { Gamepad2, Search } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Link from 'next/link';
import { getGameLayers, getRosterMeta, rosterCategories } from './games';
import { RosterCard } from './roster-card';

/**
 * Full-screen Marvel Rivals-inspired game selection roster:
 * dynamic world ambient backdrop, category filters, breakout animated
 * hero cutout cards, and live dossier readout bar.
 */
export function GamesRoster({ games }) {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [hoveredId, setHoveredId] = useState(null);
  const [lastFocusedId, setLastFocusedId] = useState(games[0]?.id ?? null);
  const reduceMotion = useReducedMotion();

  const query = search.trim().toLowerCase();
  const visibleGames = games.filter(({ id, title }) =>
    title.toLowerCase().includes(query) &&
    (category === 'All' || getRosterMeta(id).categories.includes(category))
  );

  const spotlightGame = visibleGames.find(({ id }) => id === hoveredId)
    ?? visibleGames.find(({ id }) => id === lastFocusedId)
    ?? visibleGames[0]
    ?? games[0];
  const spotlightMeta = getRosterMeta(spotlightGame.id);
  const { environment } = getGameLayers(spotlightGame);

  function activate(id) {
    setHoveredId(id);
    setLastFocusedId(id);
  }

  function deactivate(id) {
    setHoveredId((current) => (current === id ? null : current));
  }

  return (
    <div
      className="roster-shell"
      style={{ '--roster-accent': spotlightMeta.accent, '--roster-secondary': spotlightMeta.secondary }}
    >
      <div className="roster-ambient" aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.img
            key={spotlightGame.id}
            src={environment}
            alt=""
            className="roster-ambient-img"
            initial={{ opacity: reduceMotion ? 0.34 : 0 }}
            animate={{ opacity: 0.36 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.45 }}
          />
        </AnimatePresence>
        <div className="roster-ambient-wash" />
      </div>

      <header className="site-topbar page-width">
        <Link className="wordmark" href="/" aria-label="Gamefolio home">
          <Gamepad2 size={21} />
          <span>GAMEFOLIO<span>.</span></span>
        </Link>
        <nav className="site-nav" aria-label="Primary">
          <Link href="/">Home</Link>
          <Link href="/games" aria-current="page">Games</Link>
        </nav>
      </header>

      <main className="roster-main page-width">
        <h1 className="roster-title">Games roster</h1>
        <div className="roster-header">
          <div className="roster-search" role="search">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              aria-label="Search games by title"
              placeholder="Search games…"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setHoveredId(null);
              }}
            />
          </div>
          <div className="roster-filters" role="group" aria-label="Filter games by genre">
            {rosterCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                className="roster-filter-btn"
                aria-pressed={category === cat}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <p className="roster-empty" role="status">
          {visibleGames.length === 0 && 'No games match your search.'}
        </p>
        <div className="roster-grid" aria-label="Game roster">
          {visibleGames.map((game) => (
            <RosterCard
              key={game.id}
              game={game}
              active={hoveredId === game.id}
              onActivate={activate}
              onDeactivate={deactivate}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
