# DP Car World Website

Premium, conversion-focused single-page React website for DP Car World using:
- React (JavaScript)
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## Features
- Sticky glass navbar with active section highlight
- Hero poster section (no text overlay on poster)
- Conversion-focused CTAs and trust stats
- Services cards, About, testimonials, FAQ accordion
- Vehicle showcase with category filters
- Contact form with inline validation, loading state, success/error toasts
- WhatsApp floating button + mobile sticky CTA bar
- Video showcase with autoplay + muted + infinite loop + unmute toggle
- Centralized content config in `src/data/siteContent.js`

## Project Structure

```text
src/
  components/
    sections/
      AboutSection.jsx
      ServicesSection.jsx
      TestimonialsSection.jsx
    Navbar.jsx
    Hero.jsx
    ServiceCard.jsx
    CTA.jsx
    FAQAccordion.jsx
    ContactForm.jsx
    Footer.jsx
    Toast.jsx
  data/
    siteContent.js
  hooks/
    useActiveSection.js
  utils/
    validateForm.js
  App.jsx
  main.jsx
  index.css
```

## Run Locally
1. Open terminal in project folder:
```bash
cd C:\Users\viplav\.codex\dp-car-world-site
```
2. Install dependencies:
```bash
npm install
```
3. Start dev server:
```bash
npm run dev
```
4. Build production:
```bash
npm run build
```
5. Preview production build:
```bash
npm run preview
```

## Deploy to Vercel
1. Push project to GitHub.
2. In Vercel dashboard, import repository.
3. Framework preset: `Vite`.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy.

## Deploy to Netlify
1. Push project to GitHub.
2. In Netlify, Add new site from Git.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy.

## Notes
- `node_modules` is intentionally excluded.
- `.gitignore` includes Visual Studio + Node patterns.
- Replace assets/content in `public/assets` and `src/data/siteContent.js` as needed.
