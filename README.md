# RustPanel — Rust Server Admin Panel

Modern web admin panel for Rust game servers. A SaaS platform that connects to your servers through an Oxide/Carbon plugin.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Dark Theme](https://img.shields.io/badge/theme-dark-1a1d23)

## Features

### Landing Page
- Marketing website with dark glass-morphism design
- Interactive demo block with tabbed panel preview
- Social proof carousel, reviews grid, global statistics
- Pricing page with Base ($20), Plus ($40), and Enterprise plans

### Admin Dashboard
- **Players** — Full player list with search, filters, country flags, server badges
- **Player Profile** — Steam info, combat log, team history, nickname history, session history
- **Chat** — Real-time monitoring of global/team/private messages with send capability
- **Reports** — F7/UI/API report aggregation with ban/kick/inspect/dismiss actions
- **Inspections** — Player check system with RCC integration
- **Drawings** — Sign content moderation with delete/favorite actions
- **Alerts** — VPN, cross-ban, suspicious account, restricted profile alerts
- **Sleeping Bags** — Transfer tracking between players (anti-smurf)
- **Mutes** — Chat mute management with duration tracking
- **Bans** — Global/server bans with IP ban support
- **Statistics** — Online charts, player geography, metrics
- **Staff Performance** — Moderator action tracking and efficiency metrics
- **Servers** — Connected server management with FPS/players/uptime
- **Audit Log** — Complete administrative action history
- **Integrations** — RCC, Discord, API, Telegram, Webhooks
- **Settings** — General, Staff management, Billing

### Oxide/Carbon Plugin (RustApp.cs)
- Server pairing via `ra.pair {code}`
- Player connect/disconnect tracking
- Chat logging (global/team/private)
- Combat log collection
- Sign/drawing collection
- Sleeping bag transfer tracking
- In-game report UI (`/report`, `/reports`)
- Inspection system (`/contact`)
- Ban/kick/mute execution from panel
- Plugin API for third-party integration
- Custom hooks: `RustApp_CanIgnoreBan`, `RustApp_CustomTags`, `RustApp_CustomFields`

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Icons:** Lucide React
- **Fonts:** Inter + JetBrains Mono
- **Plugin:** C# (Oxide/Carbon compatible)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Plugin Installation

1. Download `plugins/RustApp.cs`
2. For Oxide: place in `oxide/plugins/`
3. For Carbon: place in `carbon/plugins/`
4. Run in server console: `ra.pair {code_from_panel}`
5. Done — server is connected

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── page.tsx                    # Landing page
│   │   ├── pricing/page.tsx            # Pricing page
│   │   └── dashboard/
│   │       ├── layout.tsx              # Dashboard layout + sidebar
│   │       ├── players/                # Players list + profile
│   │       ├── chat/                   # Chat monitoring
│   │       ├── reports/                # Reports management
│   │       ├── inspections/            # Player inspections
│   │       ├── signs/                  # Sign moderation
│   │       ├── alerts/                 # Alert system
│   │       ├── sleeping-bags/          # Sleeping bag tracking
│   │       ├── mutes/                  # Mute management
│   │       ├── bans/                   # Ban management
│   │       ├── statistics/             # Server statistics
│   │       ├── staff-performance/      # Staff metrics
│   │       ├── servers/                # Server management
│   │       ├── audit-log/              # Audit log
│   │       ├── integrations/           # Integrations
│   │       └── settings/               # Settings (General, Staff, Billing)
│   ├── components/
│   │   ├── landing/                    # Landing page components
│   │   └── dashboard/                  # Dashboard components
│   └── lib/
│       └── data.ts                     # Mock data
├── plugins/
│   └── RustApp.cs                      # Oxide/Carbon plugin
└── package.json
```

## License

All rights reserved.
