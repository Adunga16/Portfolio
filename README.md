# Dominic Onuminya :  Portfolio

A locally hosted copy of the published portfolio at https://dominic-onuminya.figma.site/uiux, preserving its existing React application, styling, content, routes and interactions.

## Run locally

```sh
python3 scripts/serve.py
```

Open http://localhost:3000/uiux. On macOS, you can also run `./start.command`. Use `--port 3001` to select another port.

## Files

- `dist/index.html`: page shell and metadata.
- `dist/assets/app.js`: published React application bundle.
- `dist/assets/styles.css`: published styles, with local image and font references.
- `dist/assets/fonts.css`: local font definitions.
- `dist/`: downloaded portfolio images and artwork.
- `scripts/serve.py`: local server with SPA fallback for direct links and refreshes.

Routes include `/uiux`, `/graphic`, `/about`, project pages and graphic collection pages. External project, scheduling, email and social links retain their original destinations.

This is the published build, not the original Figma TypeScript source. Figma does not expose that source through the public page. There is no Node dependency installation or compilation step. Keep the server running while viewing the site; press Ctrl+C to stop it.

## AfriScale collection

Edit the design explanation and gallery entries in `content/afriscale.json`, then run `python3 scripts/update-content.py` and refresh the browser. The 13 supplied artworks are served from `dist/assets/afriscale/` as optimized JPEGs, preserving their full compositions. Original files remain unchanged.

Carousel slide manifests are in `content/carousels.json`. MeatNG has 5 slides and Mercy Agbeti Wrapped has 15 slides. Their social cards open dedicated pages. Project navigation stores the previous scroll position, and project pages include links to the next two projects.

## Vercel deployment

Import `Adunga16/Portfolio` with the repository root as the Root Directory and `main` as the production branch. The committed `vercel.json` serves the existing `dist` directory without installation or compilation and routes extensionless application URLs to `index.html`. This supports direct links and refreshes on project pages.

## Separate portfolio addresses

UI/UX uses `https://dominic-onuminya-portfolio.vercel.app/`. Graphic design uses `https://onuminya-dominic.vercel.app/`. Both Vercel projects should connect to `Adunga16/Portfolio`, production branch `main`, with the repository root as Root Directory. The shared Vercel configuration serves `dist`.

`dist/assets/portfolio-routing.js` selects the portfolio by hostname and removes the discipline prefix from navigation links. Project pages use paths such as `/meatng` on the UI/UX site and `/collections/afriscale-branding` on the graphic site. Legacy `/uiux/...` and `/graphic/...` addresses redirect to their respective portfolio hosts. Local previews retain the prefixed paths so both can be tested on one server.

Run `node scripts/check-routing.cjs` to check host routing and legacy link handling.

## Portfolio motion

Edit `content/portfolio-motion.js` for the shared hero, scrolling text, contact card and entrance effects, then run `python3 scripts/apply-motion.py` to update the published bundle. Motion styling lives in `dist/assets/portfolio-motion.css`. The graphic work filter is in the bundle's `E` component. Optimized hero previews live in `dist/assets/motion`; full gallery artwork is unchanged. Bump the asset query version in `dist/index.html` after edits to avoid stale browser caches.

Run `node scripts/check-motion.cjs` to check preview assets and project destinations. The work reels include a pause control, pause on hover and keyboard focus, and stop for reduced-motion preferences. The contact card supports dragging, arrow keys and Escape. Entrance effects run only on landing pages.
