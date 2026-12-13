---
name: gamefolio-game-page
description: Design, build, and revise Gamefolio entries in the Next.js repository. Use for new game slugs, Home and Games roster cards, hero image loading and parallax, scroll performance, page-wide particles, World gallery, cast, or Play Diary.
---

# Gamefolio game pages

Read the repository's [AGENTS.md](../../../AGENTS.md) and the relevant installed Next.js guide under `node_modules/next/dist/docs/`. Use the existing `GameExperience` renderer, the [game data starter](assets/game-entry.template.js), and the [Phantom Blade Zero reference](references/phantom-blade-zero.md).

## Decide what the page needs

1. Identify the game and the owner's playthrough, notes, and gameplay links. Use `other games.txt` as the list of candidates. Keep the page centered on what the owner played and chose to share.
2. Inspect the supplied screenshots and `sample-pics`. Search the web for existing game artwork. Start with developer or publisher media kits, official storefronts, and trailer or gameplay stills. Pick images with strong silhouettes, lighting, and composition for their placement. Do not use AI-generated images. Record the source for each asset and verify video links.
3. Pick a palette, typography, and atmosphere from the game's setting and visual identity. Use the official wordmark when a suitable source is available. Preserve its lettering, spacing, emblem, and subtitle placement. Use a live title in a fitting typeface if the wordmark is unavailable or unreadable at the required size. Carry the type direction into section headings and pair it with legible body and control fonts.
4. Choose one visible action for the hero's first downward scroll. Draw it from a specific mechanic, object, or element in that game's world. Soul's blade cuts through the Phantom Blade Zero hero in red. Another game might use a gust of leaves to clear the screen or send a ripple across water to reveal the next section.
5. Inventory a backdrop, a separate foreground cutout, an alternate roster pose, gallery images, and cast portraits. If a defining asset is missing, explain the gap and propose a specific source or treatment before making a major substitution. Ask about choices that materially change the direction. Carry on with routine, reversible decisions.

## Build from the shared renderer

1. Copy the [game data starter](assets/game-entry.template.js) into `src/games/<slug>/`, rename the exports, and fill the slug, metadata, and copy. Put assets in `public/<slug>/`. Register the entry in `games` and its `gameRoster` export in `rosterMeta`, keyed by the game's ID, in `src/games.js`. The shared catalog drives `/games/<slug>`, `/games`, and `/`.
2. Open the page directly on the full-width hero. Keep it headerless and limit its content to the title, game context, and official YouTube trailer when available. Use `titleArtwork` for a sourced wordmark with its intrinsic width, height, and source URL, or `titleLines` for live text. Keep one accessible `h1` with the game title. Place the owner's separate gameplay link in the Play Diary.
3. Layer environment, optional middle scenery, and a transparent character cutout. Move the foreground farther than the background with Motion and CSS transforms. Use GSAP ScrollTrigger to tie the opening action to the reader's scroll. Keep related edges on the same progress value. Follow [hero performance](references/hero-performance.md) to prepare new artwork and keep the opening action responsive.
4. Carry the visual direction past the hero. Let the World gallery cover distinct places, themes, or mechanics with short captions and more than three scenes when supported. Preserve the gallery's arrows, autoplay behavior, and layout. Use scenic backdrops where they support the reading experience. Inspect section ends for unintentional empty bands.
5. Give the protagonist, principal antagonist, and two supporting characters cinematic stills or illustrated portraits. Keep the cast full-width. Preserve the position of the selection controls as copy and images change. Keep scroll selection reversible and manual selection available.
6. Adapt colors in `theme` and `journal.theme`. Set the World and cast headings per game. Scope CSS overrides with `[data-game="<slug>"]`. Keep the shared renderer and choose a distinct composition for the new game. Use an optional `originalTitle` with its BCP 47 `originalTitleLang` when appropriate.
7. Add an entry keyed by game ID in `src/play-diary.json` for the owner's content. Use `rating` (1?5 or null), `review` (text), `playLog` (dated notes), and `gameplay` (YouTube URL).
8. Reuse the same `titleArtwork` in the Home favorites carousel when the game appears there. Fit it to the carousel without cropping or stretching it. Keep the game's title as the accessible heading name and use `titleLines` or the game title as the text fallback.

## Build the roster card

1. Use the shared `RosterCard` on Home and Games. It takes the environment and idle protagonist from `scene.layers` and swaps to `actionSrc` on mouse hover or keyboard focus. Set the protagonist, accent colors, and each applicable genre in `categories` in the roster record. Put the primary genre first for the card label. Home shelves and Games filters use all listed genres. Edit `homeFavoriteIds` in `src/games.js` when the owner changes their top five.
2. Export a distinct transparent `action.webp` cutout from sourced promotional art, an illustration, a cinematic or gameplay frame, or a supplied reference. Show the character doing something recognizable, such as swinging a weapon, taking aim, dodging, or diving. Look for a different silhouette and a readable gesture at card size. Record the source above `actionSrc`.
3. Tune the idle and action positions with their scale, horizontal pixel offset, and vertical percentage fields in the roster record. Let the action cutout break beyond the card edge while keeping the face, when visible, and the action in view. Preserve readable game and protagonist names in both poses. Keep the shared still pose on touch and with reduced motion.

## Add game-specific particles

1. Give each game one continuous particle effect drawn from its world. Set `scene.atmosphere` and use `GameAtmosphere` in `src/atmosphere-particles.jsx`. The same viewport layer runs from the hero through the footer. Use `scene.effect` and `src/experience-hero.jsx` for the first-scroll action.
2. Use the shipped implementations as references. Phantom Blade Zero has crimson embers. Ghost of Tsushima has wind-driven leaves, Ragnarök has snow, Cyberpunk has rain, and Elden Ring has golden embers. Set the layer's visibility so headings and gallery images stay legible.
3. Keep the layer decorative and let pointer events pass through to links and controls. Keep its markup stable during hydration. Hide it with CSS and skip its drawing loop for reduced motion. Follow `src/erdtree-embers.jsx` for viewport and tab visibility, pixel density, and animation cleanup.

## Verify before delivery

- Run `npm test` and `npm run build`. Open the new slug and check that all displayed assets load and the trailer, gameplay, and art links point where intended.
- Inspect a desktop and a narrow viewport. Compare the displayed title with the game's visual references. Check wordmark and subtitle readability, character cropping, hover and cursor depth, the World gallery, and fixed cast control positions.
- On Home and Games, check that the card opens the right slug, shows the alternate pose on hover and keyboard focus, and has a readable nameplate in both poses. Check every applicable Home shelf and Games filter. When changing a favorite or updating title artwork, verify that each Home slide shows the same wordmark as its game page at desktop and narrow widths. Check the slide links, keyboard navigation, and reduced-motion behavior.
- Reload at the top and check the particles before scrolling. Follow them through the World, cast, and diary to the footer. Confirm that the gallery controls and diary links stay usable and reduced motion keeps the page still.
- Start at the top and scroll down slowly. Verify that the opening action starts while the hero is still visible, leads into the next section, and reverses on scroll up. Enable reduced motion and verify a still, readable hero and usable manual gallery and cast controls.
- For new or changed hero art or motion, run the network and scroll checks in [hero performance](references/hero-performance.md) on the affected detail routes.
- Reopen Phantom Blade Zero after shared changes. Check its sword cut, the four portraits, and the Play Diary. See the [Phantom Blade Zero reference](references/phantom-blade-zero.md).
