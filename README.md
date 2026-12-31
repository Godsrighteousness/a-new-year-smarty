# A New Year, Smarty

A personal Christian sanctuary, devotional, worship, letter, and reflection website built with React, TypeScript, Vite, Motion, and Oxlint.

> **Privacy note:** This site uses static client-side hosting with **no authentication gate**. Anyone who has the shareable public link can view all prepopulated content bundled into the site (letters, devotionals, media files in `public/media/`). Personal edits, diary entries, tasks, and notes typed inside the browser stay private inside that visitor’s local `localStorage` until exported as a JSON backup.

## Rooms Included

- **Welcome (`#/`)** — Night sky, animated golden star (`Colossians 2:6–7`), live countdown to January 1, 2027 (Asia/Kolkata), and a deterministic daily encouragement note (one shown at a time, rotating daily with no displayed count).
- **Letters (`#/letters`)** — 12 complete, editable appreciation letters on warm ivory paper with optional photo attachment.
- **Whenever Your Heart Feels Heavy (`#/heavy-heart`)** — 15 dedicated Scripture refuges with context, reflection, prayer, gentle next step, and a personal note.
- **Open When (`#/open-when`)** — Sealed emotional & biblical envelopes with Scripture context, reflections, prayers, and gentle steps.
- **Prayer Jar (`#/prayer-jar`)** — 60 categorized original prayers with random draw, favorites, and save-to-journal.
- **Planner (`#/planner`)** — Daily essentials (Bible reading, sermon, prayer, 2 editable career tasks), rotating evening encouragement (`>= 70%` celebration / `< 70%` gentle no-shame reminder), calendar, flexible tasks, weekly goals, and 7-day habit tracker.
- **Rooted in Christ (`#/rooted`)** — 9 Gospel foundations + 30 Days With God reading tracker.
- **Declaration Book (`#/declarations`)** — 8 Scripture-based chapters grounded in grace and identity.
- **Sermon Library (`#/sermons`)** — Editable Apostle Ankit Sajwan records supporting full YouTube sermons, Shorts, timestamped clips, weekly recaps, verified quotes, hidden teaching statements, and notes.
- **Worship Room (`#/worship`)** — One centralized, non-overlapping audio engine with Worship Songs, 3 dedicated Prayer Audio Recording slots, and an optional gentle ambient sanctuary tone (`Dmaj9`).
- **Journals (`#/journals`)** — Personal Diary, Gratitude Journal, and Prayer Journal with privacy veil and JSON export.
- **Quiet Room (`#/quiet-room`)** — 12 full devotional experiences, optional reflection timer, breathing guide, and 3-tap closing sunflower blessing.

## Adding Media Files

Drop your real media files into the pre-created folders inside `public/media/`:

```
public/media/music/     → Worship MP3/M4A/WAV songs      (./media/music/song.mp3)
public/media/prayers/   → Three prayer recordings        (./media/prayers/prayer-1.mp3)
public/media/sermons/   → Optional sermon audio clips    (./media/sermons/clip.mp3)
public/media/photos/    → Personal letter photographs    (./media/photos/photo.jpg)
public/media/videos/    → Future local video keepsakes   (./media/videos/video.mp4)
```

> Any file placed inside `public/` becomes publicly accessible once deployed.

## Development & Build

```bash
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

## Public Hosting (GitHub Pages / Static Hosts)

- The site uses **hash routing** (`#/...`), so refreshing any page works natively on GitHub Pages, Netlify, Cloudflare Pages, or any static host without server rewrite rules.
- `vite.config.ts` sets `base: './'` so static assets and `./media/*` paths resolve cleanly on subpath hosts.
- To deploy to GitHub Pages, push the built `dist/` folder to your `gh-pages` branch (or configure a GitHub Actions workflow using `actions/upload-pages-artifact` + `actions/deploy-pages`). A `.nojekyll` file is included in `public/`.
