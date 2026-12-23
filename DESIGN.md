# FLOWWORKS: design system

## Idea
**The page is a wiring diagram, and blue is the current.** Everything at rest is ink on cool paper. Blue appears only where work is flowing or where the visitor can start it: packets, the active node, the primary button, the current selection. When a run finishes, the current stops and the ink result stays. If something is blue and neither moves nor can be pressed or selected, it is a mistake.

## Colour
Set in `src/content.ts` (`brand.colors`), exposed as CSS variables. In Tailwind classes `current` is called `signal` (`text-signal`), because `text-current` already means `currentColor`. Contrast measured against the ground it sits on.

| Token | Value | Use | Contrast |
|---|---|---|---|
| `paper` | #F3F5F2 | Page ground, a cool drafting off-white, not cream | |
| `sheet` | #FFFFFF | Nodes, inputs, result panels | |
| `recess` | #E7EBE8 | Log panel, chart ground, inactive tracks | |
| `ink` | #11161C | Text, wires, node outlines | 16.6 on paper |
| `graphite` | #4F5A64 | Secondary text | 6.4 on paper, 5.9 on recess |
| `rule` | #7E8A93 | Control borders and idle wires, never text | 3.2 on paper |
| `current` | #1238FF | The accent | 6.3 on paper, 6.9 under white text |
| `current-wash` | #E3E8FF | Highlighted words, selected cells | 5.7 with `current` text |
| `fault` | #B3261E | Errors and the "before" typo only | 6.0 on paper |

Success is not green: a finished node gets an ink tick. One accent means one accent.

## Type
- **Archivo** (variable, width axis): headings at width 112 and weight 650, slightly extended like lettering on equipment. Body at width 100, weight 400 to 500.
- **Martian Mono** (variable): only for what a machine would print: log lines, timestamps, table IDs, calculator figures. Never for headings, buttons or section labels.
- Self-hosted, Latin subset, `font-display: swap`, metric-matched fallback to avoid shift.
- Scale: 13, 15, 17 (body), 21, 28, 40, 64. Hero is fluid from 38 to 76. Headings use line height 1.05, body 1.55, measure up to 62ch. Tabular numerals wherever numbers change.

## Space, line and shape
- 8px grid with a 4px half-step: 4, 8, 16, 24, 32, 48, 72, 120. Sections breathe at 72 on phones and 120 on desktop.
- 1.5px lines. Wires run at right angles with 10px rounded bends, and always start and end on a port.
- **Ports:** 8px circles on node edges. They are the signature detail, also used on tabs, process steps and the logo.
- Radius 6px on nodes and controls. Fully round only for ports and packets.
- No shadows at rest. Only the active node lifts, with one short shadow.
- No full-page grid texture, no gradient text, no glow, no small label above every heading.

## Layout
- 12 columns, 1200px max; the simulator widens to 1360px.
- Left-aligned. The hero graph lives on the right and below the copy, never behind the text.
- The four pain scenes alternate in size and side, so they do not read as a card grid.
- One thin wire links the simulator, use cases, calculator and process, entering each at a port.

## Motion
Electrical: fast departure, precise arrival, no wobble.

- Tokens: 100ms press, 160ms hover, 240ms panels, 400ms reveals. In `cubic-bezier(.22,1,.36,1)`, out `cubic-bezier(.55,0,1,.45)` at about 70% of the time.
- **Node sequence, the same everywhere:** packet reaches the port → port fills → outline turns blue → icon performs its own small action → result prints → outline returns to ink with a tick.
- Each node type has its own icon action: the envelope opens, the classifier scans, a table row slots in, the pen writes, the chat bubble pops, the calendar day flips.
- Reveals are wipes in the direction of the wire, once only.
- One thing moves at a time. The hero graph pauses while the simulator is on screen.
- Reduced motion: no travel or typing. States change with a short fade, and the hero graph is a still.

## Interaction
- One filled blue button per view. Secondary actions are ink outlines.
- Targets at least 44px. Focus is a 2px `current` outline with a 2px offset; on blue it is ink with a paper gap.
- Submit becomes the progress indicator, then "Run again".
- Empty panels say what will arrive: "The CRM row will appear here." Toasts confirm copy actions only.
- State is never shown by colour alone: running, done and needs-review each have an icon and a word.

## Voice
Plain English for someone who has never automated anything. Say what happens, not what it is called: "A reply is written for you to approve", not "AI-powered email orchestration". Numbers are labelled as estimates or demo data. No exclamation marks.
