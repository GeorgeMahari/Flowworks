# Flowworks

An interactive demo that shows a business owner what workflow automation does. The visitor sends a message and watches one workflow read it, save it, draft the reply, alert the team and book the follow-up.

**Live:** https://georgemahari.github.io/Flowworks/

Everything runs in the browser. There is no backend, no API key and no real AI: the classification uses keyword rules and is labelled as simulated.

![Hero on desktop](docs/hero.png)

| Simulator | Phone |
|---|---|
| ![A finished run](docs/simulator.png) | ![Simulator on a phone](docs/phone.png) |

## Features
- **Live simulator:** six steps that react to the visitor's own words, with skip, rerun and a run log. Unclear messages go to a person for review.
- **Before and after scenes** for four everyday time-wasters.
- **Six use cases** drawn from data by one diagram component.
- **Savings calculator** with visible assumptions and a 12-month chart.
- Keyboard and screen reader support, reduced motion, layouts from 360 to 1920 pixels.
- Prerendered HTML, self-hosted fonts, social image, sitemap and structured data.

## Run it
Needs Node 22.

```
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run build` | Builds and prerenders into `dist/` |
| `npm run preview` | Serves the build |
| `npm run typecheck`, `npm run lint`, `npm test` | Static checks and unit tests |
| `npm run qa:flow` | Uses the built site like a visitor, then runs axe (needs Chrome) |
| `npm run qa:shots` | Screenshots at 360, 768, 1280 and 1920 into `qa/` |
| `npm run qa:lighthouse` | Lighthouse, mobile preset |
| `npm run render:og` | Redraws `public/og.jpg` from the built page |

## Rebrand it
1. Edit `src/content.ts`: name, colours, all texts, scenarios, prices, assumptions and contact link. Set `contact.href` to your own profile.
2. Replace `public/favicon.svg`.
3. Run `npm run build`, then `npm run render:og`, then build again.

The colours in `content.ts` become CSS variables, so no stylesheet needs editing. Check contrast after changing them: `npm run qa:flow` reports problems.

## Deploy
Pushing to `main` runs the checks and publishes to GitHub Pages with the right base path. Enable it once under Settings, Pages, Source: GitHub Actions.

## Stack
React, TypeScript (strict), Vite, Tailwind CSS, Motion. See [PLAN.md](PLAN.md), [DESIGN.md](DESIGN.md) and [QA.md](QA.md).
