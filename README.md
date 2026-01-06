# Dashboard Demo

A modern, responsive client reporting dashboard built with Next.js, React, and Tailwind CSS.

## Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Data Status Card**: Visual progress bars showing Before/After metrics for Name, Phone, and Organization
- **Data Score Card**: Circular progress chart displaying data scores
- **Time Period Selector**: Interactive buttons for 7, 30, and 90-day views
- **Key Metrics**: Four metric cards showing Records Updated, Correction, Enrichment, and Formatting
- **Recent Changes Table**: Interactive table with hover effects and detailed profile cards

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Chart library for data visualization

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
├── components/
│   ├── Dashboard.tsx           # Main dashboard component
│   ├── Header.tsx             # Top header bar
│   ├── Sidebar.tsx            # Left navigation sidebar
│   ├── DataStatusCard.tsx     # Data status with progress bars
│   ├── DataScoreCard.tsx      # Circular progress chart
│   ├── TimePeriodSelector.tsx # Time period buttons
│   ├── KeyMetrics.tsx         # Metric cards
│   └── RecentChanges.tsx      # Changes table
└── package.json
```

## Mock Data

The dashboard uses mock data to demonstrate the UI. All data is currently hardcoded in the components and can be easily replaced with API calls in production.

