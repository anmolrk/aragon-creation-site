# Aragon Creation – Pricing Website

A React + Vite version of the Aragon Creation pricing guide: website packages, monthly plans
(Website Management, SEO, Social Media), the Growth Bundle, a quote builder that sends the
client's choices to WhatsApp, and the glossary and terms.

## Change prices or text

Everything (prices, features, terms, contact details) is in **`src/data.js`**.
Edit it there and the whole site updates. Colours are at the top of `src/styles.css` (`:root`).

## Run locally

```bash
npm install
npm run dev        # opens http://localhost:5173
```

## Build for hosting

```bash
npm run build      # creates the dist/ folder
```

Upload the **contents** of `dist/` to your host:

- **Hostinger:** hPanel → File Manager → `public_html` (or a subfolder such as `public_html/pricing`) → upload everything inside `dist/`.
- **Netlify:** drag the `dist/` folder onto app.netlify.com/drop.
- **Vercel:** import the project; build command `npm run build`, output folder `dist`.

The build uses relative paths (`base: './'` in `vite.config.js`), so it works from the domain root or from any subfolder.
