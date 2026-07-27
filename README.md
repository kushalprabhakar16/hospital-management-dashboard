# Pulse — Hospital Management Dashboard

A modern, dark-mode, glassmorphism hospital management dashboard built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Recharts**.

## Features

- **Sidebar navigation** — Dashboard, Doctors, Patients, Appointments, Billing, Reports
- **Statistics cards** — Total Patients, Available Doctors, Today's Appointments, Emergency Cases
- **Charts** — Patient Admissions Trend (area chart), Department-wise Patients (donut chart)
- **Appointments table** — Patient Name, Doctor, Date, Status, with search + row actions
- **Recent Notifications panel** — categorized, color-coded alerts
- **Add Patient** — floating `+` button opens a glass modal form to add new patient records instantly (updates the Patients table live, no reload)
- **Dark glassmorphism UI** — blurred glass cards, glow accents, subtle motion, fully responsive (mobile drawer sidebar)

## Tech stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS (custom design tokens: colors, shadows, animations)
- Recharts (charts)
- lucide-react (icons)

## Getting started locally

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open the app
http://localhost:3000
```

Build for production:

```bash
npm run build
npm start
```

## Project structure

```
hospital-dashboard/
├── app/
│   ├── globals.css        # Tailwind base + glassmorphism utilities
│   ├── layout.tsx         # Root layout, fonts, dark background
│   └── page.tsx           # Main dashboard page (state + layout composition)
├── components/
│   ├── Sidebar.tsx         # Nav sidebar (desktop) + mobile drawer
│   ├── StatsCards.tsx      # 4 stat cards
│   ├── Charts.tsx          # Admissions trend + department donut chart
│   ├── AppointmentsTable.tsx
│   ├── NotificationsPanel.tsx
│   ├── AddPatientModal.tsx # "+" button & add-patient form/modal
│   └── PatientsView.tsx    # Patients tab table
├── lib/
│   └── data.ts             # Shared mock data & TypeScript types
├── tailwind.config.js
├── postcss.config.js
├── next.config.js
├── tsconfig.json
└── package.json
```

## Pushing this to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Hospital Management Dashboard"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

Then deploy instantly on [Vercel](https://vercel.com/new) by importing the repo (Next.js is auto-detected, zero config needed).

## Customizing

- **Mock data**: edit `lib/data.ts` to change appointments, notifications, patients, and chart data, or wire it up to a real API/database.
- **Colors/theme**: edit the `vital` and `base` color tokens in `tailwind.config.js`.
- **Add real backend**: replace the in-memory `useState` in `app/page.tsx` with API calls (e.g. `fetch` to your backend, or a database client) inside `useEffect` / server actions.
