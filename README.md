# Flux — Business Suite Dashboard

A modern SaaS dashboard built with **Next.js 16**, **shadcn/ui v4**, and **Tailwind CSS v4**. Designed as a notary business platform with client management, document workflows, and analytics.

[![Live Demo](https://img.shields.io/badge/Live-Demo-06B6D4?style=for-the-badge)](https://senury-frontend-showcase.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![shadcn/ui](https://img.shields.io/badge/shadcn/ui-v4-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind](https://img.shields.io/badge/Tailwind-v4-06B6D4)

## Links

- **Live Demo:** [senury-frontend-showcase.vercel.app](https://senury-frontend-showcase.vercel.app)
- **Repository:** [github.com/syahra712/flux-dashboard](https://github.com/syahra712/flux-dashboard)

## Features

- **Dashboard** — KPI stat cards, revenue bar chart (Recharts), recent activity feed, upcoming tasks, quick actions
- **Clients** — Searchable data table with status filtering, contact details, dropdown actions, and an "Add Client" dialog form
- **Documents** — Document management table with status badges (Signed / Pending / Draft / Rejected), type tags, and file metadata
- **Analytics** — Tabbed views (Overview / Clients / Documents) with bar charts, line charts, area charts with gradient fills, and a top-clients leaderboard
- **Settings** — Profile editor with avatar, notification toggles, billing plan card, language/timezone selects
- **Dark mode** — Full light/dark theme toggle with smooth transitions and theme-aware chart colors
- **Responsive** — Collapsible sidebar, mobile-friendly layouts, responsive tables

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | App Router, React Server Components |
| shadcn/ui v4 | UI primitives (base-ui) |
| Tailwind CSS v4 | Utility-first styling |
| Recharts | Charts and data visualization |
| Lucide Icons | Icon system |
| TypeScript 5 | Type safety |

## Getting Started

```bash
git clone https://github.com/syahra712/flux-dashboard.git
cd flux-dashboard
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Dashboard
│   ├── clients/page.tsx      # Client management
│   ├── documents/page.tsx    # Document management
│   ├── analytics/page.tsx    # Analytics & charts
│   └── settings/page.tsx     # Settings & profile
├── components/
│   ├── ui/                   # shadcn/ui components
│   ├── app-sidebar.tsx       # Navigation sidebar
│   ├── header.tsx            # Top header with breadcrumbs
│   ├── revenue-chart.tsx     # Dashboard bar chart
│   ├── theme-provider.tsx    # Dark/light theme context
│   └── theme-toggle.tsx      # Theme switch button
└── hooks/
    ├── use-chart-colors.ts   # Theme-reactive chart colors
    └── use-mobile.ts         # Mobile breakpoint detection
```

## License

MIT
