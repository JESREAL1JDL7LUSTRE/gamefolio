# Gamefolio

Gamefolio is my personal diary of the games I've played. It's where I collect my gameplay recordings and share the play notes, ratings, and reviews I choose to publish.

The game roster includes titles like *Ghost of Tsushima*, *God of War Ragnarök*, and *Elden Ring*. Each game has its own page with a layered hero, a character gallery, and a play diary. When I've linked a recording or playlist, you can watch my gameplay on YouTube.

The site is built with Next.js, React, Motion, and GSAP. The published entries are stored in the [play diary data](src/play-diary.json).

## Run locally

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) and choose a game from the roster.

## Build for production

Gamefolio uses `https://jsrl-gamefolio-red.vercel.app` as the default origin for canonical URLs and the sitemap. If you deploy to another domain, set `SITE_URL` to its origin, such as `https://example.com`, before running `npm run build`.
