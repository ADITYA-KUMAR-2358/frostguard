# FrostGuard frontend

This setup provides a navigation preview for the [farmer journeys](docs/README.md). Each link opens a placeholder so routes can be checked before the screens are built. The preview does not collect credentials, request location or contact a backend.

## Local development

Use Node.js 22.12 or later in the 22 series. From the repository root in the VS Code terminal, run

```sh
cd frontend
npm ci
npm run dev
```

Open the local URL printed by Vite. Stop the server with Ctrl+C.

## Production check

```sh
npm run build
npm run preview
```

Vite writes the static build to `dist/`. Configure the hosting service to serve `index.html` for application routes so a direct visit to `/alerts/sample` works after deployment.

## Project layout

- `src/main.jsx` mounts React and the browser router.
- `src/routes.js` lists the public and farmer navigation destinations.
- `src/App.jsx` connects those routes, alert details and the missing-page fallback.
- `src/pages/RoutePreview.jsx` provides the temporary route checker.
- `src/styles.css` loads Tailwind CSS and local font packages.
