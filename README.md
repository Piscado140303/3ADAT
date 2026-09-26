# 3adat

3adat is a private, offline-first personal habit tracker built as a Progressive Web App (PWA). It is designed for a fast daily routine on iPhone, while remaining responsive on tablets and desktop browsers.

## Features

- Daily habit dashboard with completion progress and category sections
- Four habit types: yes/no, quantity, duration, and avoid
- Daily or selected-weekday schedules
- One-tap completion, undo, manual progress adjustments, and avoid status tracking
- Priority levels, categories, optional descriptions, and active/inactive habits
- Monthly calendar with completion indicators and selected-day details
- Optional daily mood and note reflection
- Habit consistency, completion percentages, current streak, and best streak
- Category and habit management
- Data export, validated import, and reset controls
- Light, dark, and system themes

## Languages and layout

3adat supports English and Arabic only. English uses LTR layout; Arabic uses RTL document direction and mirrored layout behavior for navigation, forms, and calendar controls.

## Tech stack

- React 18
- Vite
- JavaScript
- Dexie.js and IndexedDB
- Lucide React
- vite-plugin-pwa / Workbox
- Netlify-compatible static hosting

## Local-first data

There is no backend, account system, analytics service, or cloud synchronization. Habits, completions, notes, categories, and preferences are stored in the browser with IndexedDB.

Each browser/device has separate data. Use the built-in JSON export/import feature when moving data to another device.

## PWA and offline use

After the first successful online visit, the service worker caches the application shell, scripts, styles, icons, and manifest. The installed application can then launch from the Home Screen and continue to read and write IndexedDB while offline.

## Development

Prerequisite: Node.js 18 or later.

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Production build

```bash
npm run build
```

The deployable static site is generated in `dist/`.

## Deploy to Netlify

1. Push this repository to GitHub.
2. In Netlify, choose **Add new site** → **Import an existing project**.
3. Select the repository.
4. Set the build command to `npm run build`.
5. Set the publish directory to `dist`.
6. Deploy. The included `netlify.toml` configures the PWA-related headers.

## Install on iPhone

1. Open the deployed HTTPS address in Safari.
2. Open the Share menu.
3. Select **Add to Home Screen**.
4. Open 3adat from the Home Screen once while online so its offline cache is ready.

## Privacy

Do not commit exported backup files or personal habit data. This repository ignores common export/backup names and local workspace folders by default.

## License

Add a license before public distribution. MIT is a common option for open-source projects.
