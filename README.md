# Scienta — Static Site

Plain HTML/CSS version of the Scienta website, deployed to GitHub Pages.

## Local preview

```bash
npx serve .
```

Then open http://localhost:3000 (or the port shown).

## Structure

- `index.html` — Home page
- `personvern/` — Privacy policy
- `aktsomhetsvurdering/` — Due diligence statement
- `css/styles.css` — All styles
- `js/main.js` — Carousel, accordion, scroll reveal
- `js/s-logo.js` — Animated logo
- `assets/` — Images, SVGs, PDFs

## GitHub Pages

Push to `main` and enable **Settings → Pages → Deploy from branch → main / root**.

Live URL: https://eirikseu.github.io/scienta-static/

## Related repos

- [scienta](https://github.com/eirikseu/scienta) — React/Vite version (Netlify)
