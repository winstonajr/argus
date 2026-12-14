---
name: Argus Cyber-Arcade
description: High-energy Cyber-Arcade / Neon Telemetry design system for dense NOC monitoring, 80-system wall TVs, and public status pages.
colors:
  cyber-indigo: "#090814"
  arcade-surface: "#131126"
  arcade-surface-elevated: "#1B1836"
  arcade-border: "#2A2550"
  arcade-border-strong: "#3F3878"
  chalk-white: "#F8FAFC"
  indigo-muted: "#A5B4FC"
  indigo-subtle: "#818CF8"
  electric-cyan: "#00F5FF"
  neon-mint: "#00FF9D"
  neon-mint-tint: "#082920"
  arcade-gold: "#FFC700"
  arcade-gold-tint: "#1E180B"
  hot-crimson: "#FF2A6D"
  hot-crimson-tint: "#210B1A"
  light-ground: "#F4F5FA"
  light-surface: "#FFFFFF"
  light-border: "#D4D8EB"
  light-ink: "#0F0E1F"
typography:
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 900
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0.02em"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "0em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0em"
  label:
    fontFamily: "ui-monospace, 'SF Mono', Menlo, Consolas, monospace"
    fontSize: "0.6875rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0.08em"
rounded:
  none: "0px"
  xs: "2px"
  sm: "4px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
components:
  card-nominal:
    backgroundColor: "{colors.arcade-surface}"
    textColor: "{colors.chalk-white}"
    rounded: "{rounded.xs}"
    padding: "12px"
  card-down:
    backgroundColor: "{colors.hot-crimson-tint}"
    textColor: "{colors.chalk-white}"
    rounded: "{rounded.xs}"
    padding: "12px"
  card-degraded:
    backgroundColor: "{colors.arcade-gold-tint}"
    textColor: "{colors.chalk-white}"
    rounded: "{rounded.xs}"
    padding: "12px"
  tv-tile-up:
    backgroundColor: "{colors.neon-mint}"
    textColor: "{colors.cyber-indigo}"
    rounded: "{rounded.none}"
    padding: "10px 12px"
  tv-tile-down:
    backgroundColor: "{colors.hot-crimson}"
    textColor: "{colors.chalk-white}"
    rounded: "{rounded.none}"
    padding: "10px 12px"
  btn-action:
    backgroundColor: "{colors.arcade-surface-elevated}"
    textColor: "{colors.electric-cyan}"
    rounded: "{rounded.xs}"
    padding: "6px 12px"
---

# Design System: Argus Cyber-Arcade

## Overview

**Creative North Star: "Electric Telemetry Arcade"**

Argus Cyber-Arcade replaces muted enterprise gray with a high-energy, vibrant operational canvas: deep cyber-indigo (`#090814`) paired with electric cyan (`#00F5FF`) for navigation and interactive focus, neon mint (`#00FF9D`) for operational health, arcade gold (`#FFC700`) for degradation, and hot crimson (`#FF2A6D`) for outages. The interface is built for high system density—packing 12–20+ telemetry-rich tiles on desktop and scaling cleanly to ~80 systems in wall-mounted TV mode (`?view=tv`).

Instead of nested cards-within-cards or soft SaaS drop-shadows, depth comes from crisp 2px borders, 4px semantic top-accent bars, segmented LED heartbeat strips, and tabular monospace telemetry. In TV mode, healthy tiles stay concise (name + neon mint), while `DOWN` and `DEGRADED` tiles float to the top with a 1-line root cause, and any tile executing a check flashes its own surface.

**Key Characteristics:**
- Vibrant cyber-indigo ground with electric cyan interactive accents and high-saturation semantic states.
- Dense 4-to-5 column desktop grid packed with DNS/Edge, Host/IP, LED heartbeat bars, sparklines, and SSL days.
- 80-system TV grid (`?view=tv`) with severity-first ordering, 1-line root cause on failures, and full-card flash on active checks.
- Seasonal themes retain distinct holiday identity while keeping semantic status colors untouchable.

## Colors

The palette separates interactive chrome (`#00F5FF` Electric Cyan) from operational state (`#00FF9D`, `#FFC700`, `#FF2A6D`) so neither competes with the other.

### Primary
- **Electric Cyan** (`#00F5FF`): Primary interactive focus, active filter tabs, header accent rule, and TV active-check flash border.
- **Neon Mint** (`#00FF9D`): `UP` / operational status, healthy LED ticks, and nominal latency values.

### Secondary
- **Arcade Gold** (`#FFC700`): `DEGRADED` status, elevated latency, and expiring TLS certificate warnings.

### Tertiary
- **Hot Crimson** (`#FF2A6D`): `DOWN` status, failed DNS/HTTP/TCP checks, and solid TV outage blocks.

### Neutral
- **Cyber Indigo** (`#090814`): Primary viewport background in dark/NOC mode.
- **Arcade Surface** (`#131126`): Card and header surface at rest.
- **Arcade Surface Elevated** (`#1B1836`): Hover states and interactive button surfaces.
- **Arcade Border** (`#2A2550`): Structural 1px–2px borders separating grid cells and telemetry rows.
- **Chalk White** (`#F8FAFC`): Primary high-contrast foreground text.
- **Indigo Muted** (`#A5B4FC`): Hostnames, timestamps, and secondary labels.
- **Light Ground** (`#F4F5FA`) / **Light Ink** (`#0F0E1F`): Daylight theme counterpart for bright rooms and `/status`.

### Named Rules
**The Semantic Isolation Rule.** Seasonal themes (`christmas`, `halloween`, `carnival`, `junina`, `easter`, `brazil`, `spring`, `newyear`) may customize chrome, badges, and ambient accents, but never override `#00FF9D` (`UP`), `#FFC700` (`DEGRADED`), or `#FF2A6D` (`DOWN`).
**The Honest Metric Rule.** Numeric metrics (such as `0.00%` uptime or `0` incidents during an active outage) never inherit a green `--up` color class.

## Typography

**Display & UI Font:** System UI Sans (`-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`)
**Label & Telemetry Font:** System Monospace (`ui-monospace, 'SF Mono', Menlo, Consolas, monospace`) with `font-variant-numeric: tabular-nums`.

**Character:** Punchy, uppercase-forward system headers paired with razor-sharp tabular monospace metrics so latencies, percentages, and error codes align in columns.

### Hierarchy
- **Display** (`900`, `1.75rem`, `1.1`): Page titles on `/history` and `/status`.
- **Headline** (`800`, `1.125rem`, `1.2`): TV mode system names and section headings.
- **Title** (`800`, `0.9375rem`, `1.25`): Dashboard system tile titles.
- **Body** (`400`, `0.8125rem`, `1.45`): Incident descriptions and diagnostic messages.
- **Label** (`800`, `0.6875rem`, `1.2`, `0.08em` tracking, uppercase): Layer labels (`DNS / WEB`, `HOST / IP`), status stamps, and table headers.

## Layout

Desktop `/` uses a compact topbar (`50px`) + dense 4-to-5 column CSS Grid (`12px` padding, `10px` gap) so 12–20+ systems fit above the fold. TV mode (`?view=tv`) removes header chrome and scales via CSS Grid (`repeat(auto-fill, minmax(175px, 1fr))` or `10×8` at 1080p) to fit ~80 systems without scrolling. All pages enforce `overflow-x: hidden` and clean wrapping down to `360px`.

## Elevation & Depth

No soft SaaS drop-shadows or blurred card glows. Depth is built through crisp `2px` borders (`#2A2550`), `4px` semantic top-accent stripes, and surface tonal shifts (`#090814` → `#131126` → `#1B1836`).

## Shapes

Sharp arcade-cabinet geometry: `2px` radius on dashboard tiles and buttons; `0px` on TV mosaic tiles and data tables.

## Components

### System Tile (Dashboard)
- **Shape:** `2px` radius, `2px solid` border (`#2A2550` at rest, `#FF2A6D` when `DOWN`, `#FFC700` when `DEGRADED`) with `4px` top status bar.
- **Structure:** Top row (status stamp + 1h uptime), bold uppercase system name + mono host subtitle, segmented 30-tick LED heartbeat bar, flat 2-column hairline split for `DNS / WEB` and `HOST / IP` (no inner nested cards), and compact footer (last check + SSL).

### TV Tile (`?view=tv`, 80-system scale)
- **Shape:** `0px` radius, solid high-contrast semantic fill (`#00FF9D` UP, `#FF2A6D` DOWN, `#FFC700` DEGRADED).
- **Content:** `UP` tiles display only the system name; `DOWN` and `DEGRADED` tiles sort to the top and display the system name + 1-line root cause (`FALHA DNS`, `HTTP 522`, `TIMEOUT`).
- **Active Request State:** When checking (`.is-checking`), the tile flashes (`@keyframes neon-flash 0.65s infinite` with `#00F5FF` inset ring) so active polling is visible from across the room.

### Navigation & Controls
- Crisp `1px–2px` bordered controls (`2px` radius) with `#00F5FF` Electric Cyan focus rings (`2px solid #00F5FF`).

## Do's and Don'ts

### Do:
- **Do** keep dashboard tiles flat with a single `1px` hairline divider between DNS and Host/IP values.
- **Do** sort `DOWN`/`DEGRADED` tiles first in `?view=tv`, show 1-line root cause on failures only, and flash the tile itself during active checks.
- **Do** preserve distinct personality across all 8 seasonal themes while protecting semantic state colors.

### Don't:
- **Don't** nest bordered cards inside cards (`target-card` boxes inside `.card`).
- **Don't** use `→` arrows on links like `Histórico →` or `border-left: 3px` on rounded boxes.
- **Don't** color `0.00%` uptime or failing metrics green.
