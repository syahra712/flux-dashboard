# Flux — Business Suite Dashboard

A modern SaaS dashboard built with **Next.js 16**, **shadcn/ui v4**, and **Tailwind CSS v4**.

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![shadcn/ui](https://img.shields.io/badge/shadcn/ui-v4-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind](https://img.shields.io/badge/Tailwind-v4-06B6D4)

## Features

- **Dashboard** — KPI stat cards, revenue bar chart (Recharts), recent activity feed, upcoming tasks, quick actions
- **Clients** — Searchable data table with status filtering, contact details, dropdown actions, and an "Add Client" dialog form
- **Documents** — Document management table with status badges (Signed / Pending / Draft / Rejected), type tags, and file metadata
- **Analytics** — Tabbed views (Overview / Clients / Documents) with bar charts, line charts, area charts with gradient fills, and a top-clients leaderboard
- **Settings** — Profile editor with avatar, notification toggles, billing plan card, language/timezone selects
- **Dark mode** — Full light/dark theme toggle with smooth transitions and theme-aware chart colors
- **Responsive** — Collapsible sidebar, mobile-friendly layouts, responsive tables

## Tech Stack

- Next.js 16 (App Router, RSC)
- shadcn/ui v4 (base-ui primitives)
- Tailwind CSS v4
- Recharts
- Lucide Icons
- TypeScript 5

## Getting Started

```bash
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
