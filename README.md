# Atif Pervez — Portfolio Website

A modern, animated one-page portfolio built from your CV and Behance work.

## Folder structure

```
portfolio/
├── index.html        ← all page content
├── css/
│   └── style.css     ← all styling, layout, animations
├── js/
│   └── main.js        ← cursor, scroll reveals, interactions
└── assets/            ← empty — drop your own images here (see below)
```

## How to view it
Just double-click `index.html` — it opens in any browser, no build step, no installs.

To run it on a local server instead (recommended if you add images later):
```
cd portfolio
python3 -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

## What's inside

- **Hero** — large circular profile photo, animated headline, floating UI-status chips, scroll cue.
- **Work** — 6 project cards pulled from your real Behance titles and links (Clinic App, Algoverse, Maxrep Fitness, Urban Clippers, Edify Meditation, and your O16 Labs remittance/banking work), each with a project image. Each card links straight to the live Behance case study.
- **System** — an interactive "design tokens" section (hover the color swatches, type scale, spacing, and button states) — built to literally demonstrate your "Design Systems Development" skill rather than just list it.
- **About** — your real work history (Zenkoders, O16 Labs, Divine Virtuality, Softronic Systems) as a timeline, plus certifications and animated stat counters.
- **Contact** — direct mailto and tel links using your real details.

## About the images
Your real Behance project covers live on Adobe's CDN, which this build environment couldn't reach directly — so the profile photo and all 6 project images currently use **placeholder images** (via picsum.photos, a free public placeholder service) so the layout, cropping, and hover effects are fully built and ready to go.

**To swap in your real photos:**
1. Save your real profile photo and each project's Behance cover image into the `assets/` folder (e.g. `assets/profile.jpg`, `assets/clinic.jpg`).
2. In `index.html`, find each `<img src="https://picsum.photos/...">` tag and replace just the `src` value with your local path, e.g.:
   ```html
   <img src="assets/clinic.jpg" alt="Clinic Appointment app preview" loading="lazy">
   ```
   There are 7 of these in total — 1 profile photo near the top of the file, and 6 project images further down in the Work section.
3. Save and refresh — no other changes needed, the sizing/cropping/hover zoom already works with any image you drop in.

## Editing content
- **Text/links**: edit directly in `index.html` — it's all plain, readable markup.
- **Colors**: edit the `:root` variables at the top of `css/style.css` (`--signal`, `--paper`, `--stone`, etc.) to re-theme the whole site at once.
- **Fonts**: loaded from Google Fonts in the `<head>` of `index.html` (Fraunces, Inter, JetBrains Mono).

## Hosting it for free
Any of these work great with zero config since it's plain HTML/CSS/JS:
- **GitHub Pages** — push this folder to a repo, enable Pages in settings.
- **Netlify / Vercel** — drag-and-drop the `portfolio` folder onto their dashboard.

## Notes
- Fully responsive (mobile menu kicks in under 860px).
- Respects `prefers-reduced-motion` for accessibility.
- No frameworks, no build tools, no dependencies beyond Google Fonts.
