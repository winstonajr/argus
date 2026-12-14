# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary (Operate):** Operations, SRE, and infrastructure engineering teams monitoring ~80+ internal systems, servers, and cloud endpoints on desktop workstations and shared wall-mounted NOC/TV monitors.
- **Secondary (Read):** Internal stakeholders and external clients checking service health and recent incidents on the public read-only `/status` page.

## Product Purpose

Argus monitors availability and health across two layers (public DNS/HTTP edge and direct host/IP connectivity via ICMP/TCP/internal HTTP) and correlates failures to diagnose root cause (DNS failure, TLS issue, Cloudflare edge `502`/`520–526`, application outage, or host/network outage) in real time via SSE.

## Positioning

A self-hosted, single-binary Go + embedded SQLite (WAL) availability monitor with dual-layer root-cause correlation, wall-ready 80-system TV heatmap mode, and zero external runtime dependencies.

## Operating Context

- **Desktop NOC (`/`):** Engineers scan dense multi-column system tiles packed with dual-layer status (DNS/Edge + Host/IP), 30-tick LED heartbeats, latency sparklines, SSL countdowns, and filter/search controls, then drill into `/systems/{id}/history` (1h, 24h, 7d, 30d, MTBF/MTTR/P95, failed check logs, CSV/JSON export).
- **Wall / TV Monitor (`?view=tv`):** Designed for ~80 systems at 1080p/4K viewed from 3–5+ meters away; healthy `UP` tiles show only system name + vivid green, `DOWN`/`DEGRADED` tiles float to the top in solid vivid color with 1-line root cause, and any tile actively executing a check flashes.
- **Public Status (`/status`):** Read-only, unauthenticated view showing service status, uptime, and recent incidents with optional public notes.

## Capabilities and Constraints

- **Stack:** Go 1.26+ server-rendered `html/template`, vanilla CSS (`tokens.css`, `app.css`, `seasonal.css`), vanilla JS (`init.js`, `app.js`), SSE (`/events`), embedded static assets (`embed.FS`), strict CSP (`default-src 'self'; style-src 'self'; script-src 'self'`).
- **Mandatory UI features to preserve:** Dashboard (`/`), TV mode (`?view=tv` scaled for ~80 systems), System History (`/systems/{id}/history`), Public Status (`/status`), bilingual support (`pt-BR` / `en`), 8 distinct seasonal themes (`halloween`, `christmas`, `easter`, `carnival`, `junina`, `brazil`, `spring`, `newyear` with unique visual personality per holiday), real-time SSE updates, on-demand check & maintenance controls.
- **Simplification latitude:** Excess header controls and redundant base themes can be consolidated into a clean Light/Dark + Cyber-Arcade NOC experience while preserving seasonal themes.

## Brand Commitments

- **Name:** Argus
- **Assets:** Existing logo/favicon (`internal/web/static/favicon.png`, `icon-512.png`) and SVG icon sprite (`internal/web/static/icons.svg`).

## Evidence on Hand

- Live Go application runnable locally with SQLite (`data/argus.db`) and `config.example.yaml`.
- All four core views (`/`, `/?view=tv`, `/systems/{id}/history`, `/status`) are implemented and renderable.

## Product Principles

1. **High-Density Telemetry First:** Maximize systems visible per viewport without losing dual-layer root-cause clarity.
2. **80-System Distance-Ready TV Mode:** `?view=tv` must scale cleanly to ~80 tiles at 1080p/4K, prioritizing outages at top with 1-line root cause and flashing active checks.
3. **Distinct Seasonal Personality:** Seasonal themes must give each holiday a recognizable character without ever overriding semantic `UP`/`DEGRADED`/`DOWN` colors.
4. **Mobile & Desktop Parity:** Every view (`/`, `/status`, `/systems/{id}/history`) must work cleanly down to 360px–390px without horizontal overflow or clipped badges.
