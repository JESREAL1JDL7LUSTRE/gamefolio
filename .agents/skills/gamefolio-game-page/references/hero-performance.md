# Hero performance

## Image delivery

1. Register the original hero layer paths in `scene.layers` and any alternate hero poses in `scene.subjectCycle.subjects`. Keep these source paths available to Home and the Games roster. Run `node scripts/prepare-detail-heroes.mjs` from the repository root after registering an entry or changing its hero art. Include the generated `public/<slug>/hero/` files and `src/detail-hero-images.json` with the entry. The generator keeps alpha and aspect ratio, uses smaller WebP encodes where they save bytes, and leaves light originals available directly.
2. Reuse the detail hero's `ScenePlane` image path in `src/experience-hero.jsx` and `src/parallax.jsx`. Keep scenery and the starting cutout eager and high priority. Keep the middle layer eager at low priority so it can start alongside them. Let each layer paint as soon as it is ready. Reserve decode-before-swap for an incoming pose so the visible character stays in place while its replacement loads.
3. Lazy-load the first cast portrait, journal backgrounds, and first World gallery image. Fetch later portraits and slides as they are selected. Keep detail hero renditions scoped to `/games/[slug]`.

## Scroll work

- Use transforms for moving scenery and cutouts. Animate opacity directly on the effect element for glows and veils. Scope animated masks, clips, and their CSS variables to the elements that use them. Derive the reveal and its visible edge from the same GSAP progress.
- Keep pointer movement free of synchronous layout reads. Pause decorative loops when they are out of view or their tab is hidden. For full-screen transient canvas effects, follow the 1.5 device-pixel-ratio cap in `src/focus-pulse.jsx` or `src/blackwall-breach.jsx`. Keep a still composition and working controls with reduced motion.

## Verify on the detail route

1. Use a production build on port 3100 unless the user specifies another port. Open the route directly and through its roster link. On a narrow viewport with the browser cache disabled, check successful image responses, overlapping request starts, selected `srcset` candidates, and downloaded sizes. Confirm the character and scenery keep priority over the middle layer. Check that the responsive cutout looks intact on narrow and wide viewports.
2. For performance changes, capture the same scroll and pointer sequence before and after at the same viewport and device-pixel ratio. Scroll through the opening action and cast, then reverse direction. Check frame intervals, long tasks, and layout or paint work in the trace rather than relying on the page load score. Repeat noisy measurements and identify the routes and conditions tested.
3. Recheck Phantom Blade Zero after shared scroll changes. For shared canvas changes, also recheck an affected canvas route such as Cyberpunk 2077 or Horizon Zero Dawn. Confirm the transition reverses, cast controls stay usable, and reduced motion keeps the page still.
