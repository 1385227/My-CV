# James Carter — Full Stack Developer Portfolio

A dark-mode, single-page portfolio built with React 18 and Vite: sticky navigation, a
full-bleed twilight hero, an about block with contact card, a services grid, filterable
projects with case-study modals, a skyline call-to-action, and a terminal-styled contact
form.

## Run it

```bash
npm install
npm run dev    # http://localhost:5173
npm run build  # production bundle in dist/
```

## Where things live

- `src/data.js` — every piece of copy, the services, projects, posts and social links.
  Change content here, not in the components.
- `src/components/` — one component per section, plus `Icons.jsx` (inline SVG set) and the
  three modals (`ProjectModal`, `BlogModal`, `ContactModal`).
- `src/styles.css` — the whole design system: colour tokens, layout, sections, modals and
  the responsive breakpoints (1080 / 960 / 640).
- `public/images/` — generated hero landscape, portrait, project thumbnails and the
  skyline banner.
- `public/james-carter-cv.pdf` — the file served by the "Download CV" button.

## Notes

- The contact form validates in the browser and then hands the message to the visitor's
  mail app through a pre-filled `mailto:` link. There is no backend, so nothing is stored
  server-side; point the submit handler at an endpoint if you want server delivery.
- `docker-compose.base44.yml` runs the Vite dev server on host port 3000 with the repo
  bind-mounted, so edits hot-reload. Dependency installs happen at container start into a
  named volume.
- `vite.config.js` extends `server.allowedHosts` with the sandbox host wildcard **only**
  when `BASE44_PREVIEW_MODE === "1"` (reading `BASE44_SANDBOX_HOST_DOMAIN`). With the flag
  unset, Vite keeps its default allowlist and normal local development is unchanged.
