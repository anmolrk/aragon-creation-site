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

## Put it online with Cloudflare (free, auto-updates from GitHub)

1. Push this folder to a GitHub repository (`node_modules` and `dist` are ignored).
2. Cloudflare dashboard → **Workers & Pages → Create application → Import a repository** → pick the repo.
3. Settings:
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy` (uses `wrangler.jsonc`, which serves the `dist` folder)
4. Deploy. Every `git push` to `main` rebuilds and updates the live site automatically.

If you use the **Pages** option instead (link at the bottom of the Create screen → Connect to Git):
build command `npm run build`, build output directory `dist`. `wrangler.jsonc` is ignored there.

## Brochure & portfolio

- The download button serves `public/Aragon-Creation-Pricing-Guide.pdf`. Replace that file (same name) to update the brochure.
- Portfolio link, brochure path, email and WhatsApp number are in `CONTACT` in `src/data.js`.

## Build for hosting elsewhere


```bash
npm run build      # creates the dist/ folder
```

Upload the **contents** of `dist/` to your host:

- **Hostinger:** hPanel → File Manager → `public_html` (or a subfolder such as `public_html/pricing`) → upload everything inside `dist/`.
- **Netlify:** drag the `dist/` folder onto app.netlify.com/drop.
- **Vercel:** import the project; build command `npm run build`, output folder `dist`.

The build uses relative paths (`base: './'` in `vite.config.js`), so it works from the domain root or from any subfolder.
