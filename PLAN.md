# FLOWWORKS: plan

## Goal
A business owner who does not know what automation can do should understand it within ten seconds, try it within a minute, and leave with a number (hours and money) and a way to get in touch.

- **Audience:** Upwork clients. Small-business owners and operations managers, mostly non-technical.
- **The one thing they must do:** run the live workflow simulator.
- **Failure would be:** a pretty page where the simulator feels fake, confusing or slow.
- **Out of scope:** real backend, real AI calls, accounts, CMS, 3D (the brief does not ask for it here), invented testimonials or client numbers.

## Page

| # | Section | Purpose | Next action |
|---|---|---|---|
| 0 | Header | Wayfinding | "Run the demo" |
| 1 | Hero | Say what this is: repetitive work, done by a workflow | Run the demo |
| 2 | Sound familiar? | Recognition: four everyday time-wasters, before → after | See how it works |
| 3 | Live simulator | Proof | Submit the form, then replay or try another message |
| 4 | Use cases | "This applies to my business too" | Pick a tab |
| 5 | ROI calculator | Put a number on it | Copy the estimate |
| 6 | Process | Remove uncertainty about hiring | See what you receive |
| 7 | FAQ + CTA | Remove objections, get in touch | Contact |

### 1. Hero
Headline (draft): **"Your team shouldn't be doing this by hand."** Behind it, a canvas node graph: about 14 nodes on desktop and 7 on a phone, right-angle wires, packets travelling along them. A node ticks when a packet arrives. Text is plain HTML and paints first; the canvas starts afterwards.

### 2. Sound familiar?
Four rows, each a small scene that turns from manual to automated when it enters the screen, with a Before/After switch the visitor controls.

| Time-waster | Before | After |
|---|---|---|
| Copying data between apps | A cursor retypes cells from one table to another, with one typo | Rows fill themselves, typo gone |
| Manual reminders | Sticky notes pile up, one is overdue | Reminders leave on schedule |
| Sorting emails | A mixed inbox | Messages slide into labelled groups |
| Weekly reports | Six open files, Friday 17:40 | One report, delivered Monday 08:00 |

### 3. Live simulator (the key feature)
Form: name, company, message. Three "try an example" chips fill it, so nobody has to invent text. Permanent label: **Demo. Runs in your browser, nothing is sent.**

| Step | What the visitor sees | System time | Manual estimate |
|---|---|---|---|
| Form received | The fields travel into the first node | 0.1 s | 0 min |
| AI classifies intent | Key words are highlighted, then a label: "Hot lead: pricing question" + confidence | 0.9 s | 2 min |
| Saved to CRM | A row appears in a table of realistic existing rows | 0.4 s | 3 min |
| Email drafted | A personal reply types itself out | 1.8 s | 4 min |
| Team notified | A message arrives in the chat panel | 0.3 s | 1 min |
| Follow-up scheduled | A block drops into a week calendar, on the next free working day | 0.7 s | 2 min |
| **Total** | Summary | **4.2 s** | **12 min** |

- **Timing:** 4.2 seconds is too fast to read six results. The run plays over about 12 seconds, labelled "Slowed down so you can follow". The log shows system times, which add up to the total. Both totals are calculated from the config, never typed in by hand. Controls: Skip to result, Replay.
- **Classification:** keyword rules covering pricing, support, booking, partnership and unclear. The interface says "Simulated AI". Label, email, chat message and follow-up all change with the message.
- **Unclear messages** take a different route: "Low confidence, sent to a person for review". This answers the biggest client fear better than an FAQ entry can.
- **Desktop:** node canvas on top, result panel below, log on the side. **Phone:** the canvas becomes a vertical timeline and each result opens under its own node; the log collapses.
- Results stay on screen, and clicking a finished node shows its output again.

### 4. Use cases
Six tabs: Booking reminders, Lead routing, Invoice processing, Weekly reports, Customer support triage, Social content pipeline. Each has a trigger → steps → result diagram, one sentence on the outcome, and its tools shown with generic icons ("Calendar", "SMS", "Accounting"). Six diagrams come from data, drawn by one component.

### 5. ROI calculator
Inputs: tasks per week, minutes per task, hourly cost (slider plus number field). Output: hours per month, hours per year, money per year, and a 12-month cumulative chart.

Assumptions are visible on the page and editable in the config: 48 working weeks, 80% of the task automated. With the defaults (60 tasks, 6 minutes, $30/h): 230 h and $6,912 a year.

### 6. Process
Audit → Design → Build → Test → Handover along one wire that fills with scroll. Each step names the deliverable (for example Handover: written guide, recorded walkthrough, access list).

### 7. FAQ and contact
Security, what happens when it breaks, which tools, cost to run, who owns it, can a person approve steps. Native `<details>`. Then one contact block.

## Structure
```
src/
  content.ts            all text, brand, colours, prices, scenarios, contact
  lib/classify.ts       message → intent, confidence, matched words
  lib/compose.ts        intent + form → CRM row, email, chat, follow-up
  lib/roi.ts            calculator maths
  sim/useSimulation.ts  run state: idle → running(step) → done
  sim/                  Form, Canvas, Node, LogPanel, Summary, results/*
  sections/             Hero, Pain, Simulator, UseCases, Roi, Process, Faq, Contact
  components/           Wire, FlowDiagram, Button, Tabs, Toast, DemoBadge
scripts/                prerender, og-image, screenshots
```
- React, strict TypeScript, Vite, Tailwind v4, Motion (the current name of Framer Motion).
- The simulator uses one clock and one step index. Every panel is drawn from that state, so skip, replay and interruption cannot leave panels out of step.
- The page is prerendered to HTML at build time, for SEO and a fast first paint. Sections below the fold hydrate separately; the simulator and the chart are split out, with skeletons of the same size.
- `lib/` is tested with Vitest: every intent, the unclear route, empty and very long input, totals, weekend follow-ups. One Playwright test runs the whole simulator.

## Risks

| Risk | Answer |
|---|---|
| **The `#` in this folder's name breaks Vite's dev server.** Tested: the build passes, but dev cannot load the source files | Rename the folder before step 1, e.g. `Flowworks` |
| Hero canvas costs battery and Lighthouse points | Starts after first paint, stops off-screen and in hidden tabs, pixel ratio capped at 2 |
| The simulator feels scripted | Output depends on the visitor's words; highlighted words show why |
| Six panels on a 360px screen | Vertical timeline, one open result at a time |
| Visitor text is echoed back | Rendered as text only, length limits, never stored or sent |
| Screen readers flooded by typing effects | The finished text is announced once per step; the typing itself is hidden from them |
| Reduced motion | Results appear step by step without travel or typing; the hero graph is a still drawing |

## Build order (one or more commits each)
1. Scaffold, tokens, fonts, lint, tests, `content.ts`
2. `lib/` with tests
3. Simulator: state, canvas, results, log, summary, phone layout
4. Hero
5. Pain section
6. Use cases
7. ROI calculator
8. Process, FAQ, contact, footer
9. SEO files, Open Graph image, favicon, prerender
10. GitHub Pages workflow, README with screenshots
11. QA: typecheck, lint, tests, build, screenshots at 360, 768, 1280 and 1920, keyboard pass, Lighthouse mobile; results in `QA.md`

The simulator comes first because it carries the page and is the riskiest part.

Work happens on `George`. The Pages workflow runs on push to `main`, so the site goes live only when you ask for that merge.

## Open questions
1. Folder rename: is `Flowworks` fine?
2. GitHub repository: please create an empty one (suggested name `Flowworks`) and send the URL. It also sets the site's base path.
3. Contact button: which link, your Upwork profile URL, an email address, or both? Until then it is a marked placeholder in `content.ts`.
