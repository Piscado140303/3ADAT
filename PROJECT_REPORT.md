# 3adat — Personal Habit Tracker PWA

## Project overview

3adat is a private, offline-first personal habit tracker built as a Progressive Web App (PWA). It is designed primarily for iPhone use, while remaining responsive on tablets and desktop browsers.

The project intentionally has no backend, account system, cloud database, or tracking. Habit data stays in the user's browser through IndexedDB. Users can export and import their own backup files when moving to another device.

## Main features

- Daily habit dashboard with completion percentage and category grouping
- Four habit types: yes/no, quantity, duration, and avoid
- Daily and selected-weekday schedules
- One-tap completion, undo, quantity/duration adjustments, and avoid status
- Priority levels, descriptions, categories, and active/inactive habits
- Monthly calendar with daily completion indicators and selected-day details
- Daily mood and note reflection
- Completion statistics, consistency percentages, current streak, and best streak
- Manage habits and categories safely
- Light, dark, and system themes
- English and Arabic interfaces with RTL layout support
- JSON data export and validated import
- Reset flow with confirmation
- Installable PWA with offline application-shell caching

## Technology

| Area | Technology |
| --- | --- |
| UI | React 18 + Vite |
| Language | JavaScript |
| Local storage | Dexie.js + IndexedDB |
| Icons | Lucide React |
| PWA | vite-plugin-pwa / Workbox |
| Hosting | Netlify-compatible static build |

## Architecture

```text
src/
  App.jsx       Application screens, interactions, and UI
  db.js          Dexie schema, local-date utility, backup/restore helpers
  main.jsx       React bootstrap and service-worker registration
  styles.css     Mobile-first responsive design system
public/
  pwa-192.svg    Application icon
  pwa-512.svg    Application icon
vite.config.js   Vite, PWA manifest, precache, and offline navigation config
netlify.toml     Netlify build settings and PWA cache/MIME headers
```

## Local data model

IndexedDB contains five tables:

- `habits` — habit configuration and schedule
- `categories` — user and default categories
- `completions` — daily habit values and statuses
- `dailyNotes` — optional mood and text reflection per date
- `settings` — language and theme preferences

No data is transmitted to a server. Data stored in one browser or device does not automatically sync to another.

## PWA and offline behavior

The production build generates `sw.js` and `manifest.webmanifest`. The service worker is registered at the website root and precaches the application shell, JavaScript, CSS, icons, and manifest after the first successful online visit.

When offline, navigation requests are served from the cached `index.html`, allowing the installed Home Screen application to launch and continue reading/writing IndexedDB. Google Fonts use a small runtime cache; the interface also remains readable with local font fallbacks.

Netlify configuration sets appropriate headers for the service worker and manifest, preventing stale worker caching and serving the manifest with the correct content type.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
```

The generated static site is placed in `dist/`.

## Deploy to Netlify

1. Push this project to a GitHub repository.
2. In Netlify, select **Add new site** → **Import an existing project**.
3. Select the GitHub repository.
4. Use build command: `npm run build`.
5. Use publish directory: `dist`.
6. Deploy and open the HTTPS site once while online.
7. On iPhone Safari, choose **Share** → **Add to Home Screen**.

The included `netlify.toml` is automatically used by Netlify.

## Quality and verification

- Production build verified with `npm run build`
- Service worker generation verified in `dist/sw.js`
- Manifest generation verified in `dist/manifest.webmanifest`
- Application shell assets are included in the Workbox precache
- Responsive layout includes iPhone safe-area spacing
- Reduced-motion preference is respected

## Limitations

- Data is local to each browser/device; there is no synchronization.
- Export/import is required to transfer data between devices.
- Duration tracking currently uses manual progress adjustments rather than a live stopwatch.
- A first successful online load is required before offline use can begin.

## License

Add your preferred license before publishing publicly (for example, MIT for open-source distribution or a proprietary license for private ownership).
