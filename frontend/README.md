# FrostGuard frontend

Choose **Try demo farm** on the homepage to open a sample farmer dashboard. Use **Create free account** to try the location, planting and account flow. See the [farmer journeys](docs/README.md) for the broader plan.

## Preview limits

- The three-night forecast, frost warnings and tasks are illustrative. There is no live forecast or automatic delivery yet.
- Use fictional details. Practice accounts are local to this browser. Anyone using this browser can reopen a practice farm with its email. Passwords are discarded and there is no server authentication.
- Confirmed location, name, email, crops and checklist progress persist in local storage. Log out ends the session. Clear site data to remove saved farms.
- GPS is optional. Kheri, Karnal and a few nearby places work offline once the page is open. Other search terms go to Open-Meteo for place lookup. Weather remains sample data.
- Speech playback depends on browser and device voices. The homepage FAQ and Alerts provide text versions.

## Local development

Use Node.js 22.12 or later in the 22 series. From the repository root in the VS Code terminal, run

```sh
cd frontend
npm ci
npm run dev
```

Open the local URL printed by Vite. Stop the server with Ctrl+C.

Visit `/design` in development to compare themes, sample risk levels and type in English, Hindi, Marathi and Punjabi.

## Production check

```sh
npm run build
npm run preview
```

Vite writes the static build to `dist/`. Configure the hosting service to serve `index.html` for application routes so a direct visit to `/alerts/sample` works after deployment.

## Project layout

- `src/main.jsx` mounts React and the browser router.
- `src/App.jsx` connects public routes, signed-in navigation and the missing-page fallback.
- `src/pages/` contains the homepage, access forms, dashboard and component preview.
- `src/context.jsx` manages device preferences, local practice sessions and toasts.
- `src/farm.js` contains crop windows, place lookup and forecast samples.
- `src/locales/` contains the interface translations.
- `src/styles.css` loads Tailwind CSS, local fonts and the layouts in `src/app.css`.
