# Phantom Blade Zero

## Shared structure

- Read the shipped record in `src/games/phantom-blade-zero/game.js` and the renderer in `src/game-experience.jsx`. The route at `src/app/games/[slug]/page.jsx` uses the same game ID for the URL that indexes the owner?s entry in `src/play-diary.json`.
- Keep a gallery with at least one scene. The renderer reads its first slide immediately. Use `{ title, description, src, alt }` for each slide, with an image that supports its copy.
- Keep the `environment` layer first for the cast backdrop fallback. The `middle` layer and `journal` are optional. Include both `backdrop` and `theme` when defining `journal`. The starter uses placeholder copy, asset paths, and source fields. Fill them before registering the entry.
- Keep official trailer and owner gameplay URLs optional. Fill the official site, artwork, journal credit, and character source fields when publishing. In the JSON file, add owner notes as `{ date, note }` records using an ISO calendar date.

## Art direction

- Place Soul's transparent cutout over the temple scenery, with separate middle scenery and atmospheric mist. `src/parallax.jsx` uses spring-smoothed pointer coordinates with per-layer depths. `src/app/scene.css` controls the overlap, masks, mobile crop, and legibility.
- Use Chinese ink wash and wuxia to carry the setting into the World and cast sections. The journal uses Mi Youren's *Cloudy Mountains*. Fade and extend the artwork through the journal so the page has depth below the first section. [Artwork record](https://www.clevelandart.org/art/1933.220)
- Keep the six World scenes distinct. The current carousel advances every 6.5 seconds when visible. Hover pauses it, and keyboard focus or using the arrows leaves it in manual mode for that visit. Reduced motion keeps it manual.
- Keep Soul, Zuo Shang, Mó Yuan, and Mu Tianmiao in that order. Use the full-width cast in `src/character-gallery.jsx` and portrait framing in `src/app/journal.css`. Preserve Zuo Shang's supplied portrait and its full head. Keep the cast controls stable while GSAP advances the selection and Motion brings in each portrait.

## The sword transition

- Use the Sanguine arc and Infernal Rouge blade waves as references for the crimson glow, smoke, and sparks during the sword cut. [Sanguine reference](https://wuxiapunk.com/codex/sanguine/) · [Infernal Rouge reference](https://phantombladewiki.com/zero/weapons/infernal-rouge)
- Use `scene.atmosphere: 'sanguine'` for crimson embers across the whole page.
- In `src/experience-hero.jsx`, use a GSAP timeline to charge the blade, move Soul's cutout through a wind-up and lunge, and reveal the World beneath the cut. In `src/app/sword-cut.css`, keep the slash edge and hero clip on the shared `--cut-offset` so the trail stays on the opening.
- Reserve `scene.effect: 'sword-cut'` for the Soul composition. The blade glow is positioned against that cutout's sword. Leave the effect field out for the shared hero motion or give another game its own scoped effect. Compare the default and reduced-motion versions of any new scene.

## References for later entries

Study how Anime Parallax moves from foreground artwork into a different scene and how Lapz ties subject motion to scroll. Translate the movement to the new game's images, story, and pace. [Anime Parallax](https://dribbble.com/shots/23952720-Anime-Parallax) · [Lapz](https://dribbble.com/shots/25445307-Lapz-Website-Scrolling-Hero-Animation)
