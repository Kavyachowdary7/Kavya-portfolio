# Kavya Sri Eluri — QA Portfolio

Premium cinematic portfolio built with **Next.js 15**, **Three.js**, **GSAP**, and **CSS Modules**.

## Tech Stack
- Next.js 15 (App Router) + TypeScript
- Three.js — custom particle system with mouse parallax
- GSAP-style scroll animations (IntersectionObserver)
- CSS Modules — dark cinematic theme
- Fully Responsive (mobile-first)

## Project Structure
```
app/
  globals.css          ← Global styles, CSS variables
  layout.tsx           ← Root layout with fonts
  page.tsx             ← Main page (assembles all sections)
src/components/
  Cursor.tsx           ← Custom cursor with lag effect
  ThreeCanvas.tsx      ← Three.js floating particles (fixed, behind all content)
  Nav.tsx              ← Sticky nav with scroll detection
  Hero.tsx             ← Fullscreen video hero with controls
  About.tsx            ← Bio, education, stats
  Skills.tsx           ← Animated skill cards with progress bars
  Projects.tsx         ← Accordion project cards (expandable)
  Certifications.tsx   ← Cert cards + achievement banner
  ResumeSection.tsx    ← Glassmorphism resume download card
  Contact.tsx          ← Contact cards with copy/link actions
  Footer.tsx           ← Footer with back-to-top
public/assets/
  hero.mp4             ← Your talking-head video
  kavya_resume.pdf     ← Downloadable resume
```

## Quick Start
```bash
# Install dependencies
npm install

# Run dev server
npm run dev
# → http://localhost:3000

# Production build
npm run build
npm start
```

## Deploy to Vercel (Recommended)
```bash
# 1. Push to GitHub
git init && git add . && git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/kavya-portfolio.git
git push -u origin main

# 2. Import on Vercel
# Go to https://vercel.com → New Project → Import your GitHub repo
# Framework: Next.js (auto-detected)
# Click Deploy — done in ~90 seconds!
```

## Deploy to Netlify
```bash
npm run build
# Upload the .next folder or connect GitHub repo on netlify.com
# Build command: npm run build
# Publish directory: .next
```

## Customization Tips
- **Colors**: Edit CSS variables in `app/globals.css`
- **Content**: All data is inline in each component — easy to update
- **Video**: Replace `public/assets/hero.mp4` with a new video
- **Resume**: Replace `public/assets/kavya_resume.pdf`
- **Particles**: Tune count/colors in `ThreeCanvas.tsx`
