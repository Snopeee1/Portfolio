# Design notes (v4)

- **Mood:** dark, direct, crafted.
- **Idea:** a dark room lit by the work. The base light is cobalt; in the work showcase it changes to each brand's own colour (`light` in `src/data/screens.ts`).
- **Colour tokens** (`src/app/cinema.css`): background `#06080f`, surface `#0f1424`, text `#eef1f8`, muted `#a2abc3`, cobalt `#2d5ff2` / `#4f7bff`, ice `#a9c0ff`. The site is dark only.
- **Type:** Anton (display), Instrument Serif Italic (one accent phrase per heading), Manrope (everything you read), IBM Plex Mono (code and small data only). No other fonts.
- **Signature details:** the ID pass entrance, the cursors that build the page, and real websites playing inside frames as you scroll.
- **Rules:** real screens instead of mock-ups whenever a site is public; one label per cover; reading text is 15px or larger; motion always has a still version for reduced motion.
- **Updating a screen:** replace `public/screens/<slug>.webp` (1240px wide) and `<slug>-phone.webp` (440px wide), then update the heights in `src/data/screens.ts`.
- **Demos** (`recovery-demo.tsx`, `section-editor.tsx`): working, small, and always on made-up data. The cursors step aside while someone uses one.
- **Pause button** (`motion-toggle.tsx`): stops the cursors and loops; remembered in localStorage as `jg-motion`.
- **Project pages** (`src/app/work/[slug]`): lit in the project's own colour (`lightOf` in `src/data/cases.ts`). Close-ups and "how it works" steps live in the same file.
- **Page transitions:** the cover in All work and the cover on the project page share the name `cover-<slug>`, so one grows into the other.
- **Link previews:** `public/og/<slug>.jpg`, 1200 x 630.
- **Music player** (`music-player.tsx`, songs in `src/data/playlist.ts`): a cobalt record player that drives Spotify's official embed. It starts with the click that enters the site and loops; “Enter without music” loads nothing from Spotify. Spotify's terms say the embed can't be covered, hidden or restyled, so it stays visible while music plays, and `/privacy` explains the cookies. It is called "My playlist", not a soundtrack, so it doesn't look like the artist endorses the site.
