<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Gamefolio

- Gamefolio is the owner's personal play diary. Center each entry on games the owner has played and the notes they choose to publish. Store the owner's ratings, reviews, play notes, and YouTube gameplay links in `src/play-diary.json`. Publishing is owner-only.
- Give each curated game page a layered hero with a transparent character cutout and separate scenery. Use React, Motion, and CSS transforms for 2.5D depth. Use GSAP for scroll-driven animation. Keep a composed view on mobile and a still view for reduced motion.
- Choose art direction for each game. For Phantom Blade Zero, draw on Chinese ink-wash painting and wuxia imagery. Give later games more than three short world details where the material supports it. Choose distinct places, characters, or mechanics and let each game determine its sections.
- Open each curated game page directly on the full-width hero. The hero contains the game title, game context, and an official YouTube trailer link when available.
- Give each game a full-width parallax cast section for the protagonist, principal antagonist, and two supporting characters. Keep character selection controls in place when the artwork and text change. Use illustrated art or cinematic frames. Omit character model renders.
- Use Soul, Zuo Shang, Mó Yuan, and Mu Tianmiao for Phantom Blade Zero.
- Finish the Phantom Blade Zero preview before building any entry from `other games.txt`.
- For new entries and game-specific redesigns, use the [Gamefolio Game Page skill](.agents/skills/gamefolio-game-page/SKILL.md) and its starter.

## Browser and tool use

- Use one Google Chrome session for verification by default. Reuse its tab for desktop and mobile checks by resizing the viewport.
- Close the browser sessions and tabs you opened when verification finishes, including on failure. Leave the user's own Chrome windows and tabs alone.
- Keep tool calls to a minimum by batching related reads and checks. Use a small temporary Python, PowerShell, or Node.js script when it can run several checks in one call. If the script opens a browser, close that session in a `finally` block.
