# EC2 Soluções em Tecnologia — Landing Page

A fast, single-page marketing site for **EC2 Soluções em Tecnologia**, the official
representative of **Fiorilli Software** for public-sector (municipal government)
management systems in São Paulo, Brazil.

## About this project

This is a **side project** built for the company with one goal: **ship a fast, polished
landing page quickly**. The whole thing — layout, design system, copy structure, and
component code — was built with **Claude** (Anthropic's Claude Code), keeping the scope
tight and the output production-ready.

No heavy framework, no CSS library, no CMS — just a static Vite + React build that loads
instantly and is trivial to deploy anywhere.

## Highlights

- **Ship-fast focus** — from idea to deployable site in a single sitting, built with Claude.
- **Own visual identity** — "Blueprint of good governance": deep graphite + gold/amber
  gradient, editorial typography, technical grid, system cards.
- **Zero CSS framework** — hand-crafted design system in `src/styles.css`.
- **Lightweight & fast** — static output, no runtime dependencies beyond React.
- **Accessible motion** — reveal-on-scroll and animated counters that respect
  `prefers-reduced-motion`.
- **WhatsApp-first contact** — the contact form hands off a pre-filled message to WhatsApp,
  no backend required.

## Stack

- **Vite 5** + **React 18**
- Plain CSS design system (`src/styles.css`)
- Typography: Fraunces (display) · Instrument Sans (body) · IBM Plex Mono (labels)
- Animations via CSS + IntersectionObserver (`src/hooks/useReveal.js`)

## Running locally

```bash
npm install
npm run dev      # dev server at http://localhost:5173
npm run build    # production build in dist/
npm run preview  # preview the production build
```

## Structure

```
public/                 EC2 and Fiorilli logos
src/
  components/           Nav, Hero, Marquee, Sobre, Diferenciais, Sistemas, Contato, Footer, Icons
  data/content.js       institutional copy + Fiorilli modules + contact info
  hooks/useReveal.js    reveal-on-scroll and animated counter
  styles.css            full design system
```

## Sections

Home · About · Differentiators · Systems (10 Fiorilli modules) · Contact

Edit contact number, email, and region in `src/data/content.js` (`CONTACT`).

## Deploy

Fully static — publish the `dist/` folder to Vercel, Netlify, or any static host.

---

Built with [Claude Code](https://claude.com/claude-code).
