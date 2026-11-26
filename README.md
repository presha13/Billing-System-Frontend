# Eventify — Billing System Frontend

A React single-page app for **GST-compliant billing built for event businesses** such as planners, photographers and agencies. Users create invoices and quotations, track payments and expenses, plan events on a calendar, and download branded PDF bills. All data is scoped by financial year.

**Live demo:** [eventify-billing-system.vercel.app](https://eventify-billing-system.vercel.app)

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-6-CA4245?logo=reactrouter&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Routes](#routes)
- [Keyboard Shortcuts](#keyboard-shortcuts)
- [Architecture Notes](#architecture-notes)
- [Deployment](#deployment)

---

## Features

| Area | What it does |
| --- | --- |
| **Authentication** | Sign up, log in, forgot/reset password. Sessions use HttpOnly cookies, and private pages sit behind `ProtectedRoute`. |
| **Dashboard** | Revenue and billing stats with interactive charts (Recharts). |
| **Billing** | Create and edit bills with line items, GST, free items and payment status. Includes voice input for faster item entry. |
| **Bills** | Search and manage bills, update payment status, merge several bills into one, and download single or bulk PDFs. |
| **Quotations** | Create, edit and track quotations, and convert a quotation into a bill (or a bill back into a quotation). |
| **Product Library** | Save frequently used products and services for quick reuse while billing. |
| **Events Calendar** | Schedule and view events by date or date range. |
| **Expenses** | Record and track business expenses. |
| **Financial Reports** | Preview and export bills, expenses, quotations and events for the active financial year. |
| **Company Profile** | Business details, logo, bank details, UPI ID and payment QR code that appear on every invoice. |
| **Financial Years** | Create, switch between and set a default financial year. Bills, quotations, events and expenses are filtered by the active year. |
| **Responsive UI** | Collapsible sidebar on desktop and a slide-out menu on mobile. |

## Tech Stack

- **Framework:** [React 18](https://react.dev/)
- **Build tool:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) + PostCSS / Autoprefixer
- **Routing:** [React Router DOM v6](https://reactrouter.com/)
- **Charts:** [Recharts](https://recharts.org/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Monitoring:** [Vercel Speed Insights](https://vercel.com/docs/speed-insights)
- **Hosting:** [Vercel](https://vercel.com/)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20.19+ or 22.12+ (required by Vite 7)
- npm
- A running instance of the **Eventify backend API**, which serves `http://localhost:5001/api` by default

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/presha13/Billing-System-Frontend.git
cd Billing-System-Frontend

# 2. Install dependencies
npm install

# 3. (Optional) Configure the API URL. See Environment Variables below.
echo "VITE_API_BASE_URL=http://localhost:5001/api" > .env.local

# 4. Start the dev server
npm run dev
```

The app runs at **http://localhost:3000**.

## Environment Variables

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `VITE_API_BASE_URL` | No | `/api` | Base URL of the backend API. If it is not set, requests go to `/api`, which the Vite dev server proxies to `http://localhost:5001`. Set it to your deployed backend URL in production. |

> Only variables prefixed with `VITE_` are exposed to the client. Never put secrets in them.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server on port 3000, with `/api` proxied to the backend |
| `npm run build` | Create an optimized production build in `dist/` |
| `npm run preview` | Serve the production build locally |

## Project Structure

```
Billing-System-Frontend/
├── public/                  # Static public assets (favicon)
├── src/
│   ├── assets/              # Logos and SVGs
│   ├── components/
│   │   ├── Auth/            # Login, Signup, ForgotPassword, ResetPassword
│   │   ├── Billing/         # Bill editor, line items, PDF layout
│   │   ├── Bills/           # Bills list, merge and bulk download
│   │   ├── CompanyProfile/  # Business, bank, UPI and QR settings
│   │   ├── Dashboard/       # Stats and revenue charts
│   │   ├── Events/          # Calendar, event form and list
│   │   ├── Expenses/        # Expense tracking
│   │   ├── Landing/         # Public marketing page
│   │   ├── Layout/          # Sidebar, ProtectedRoute, FinancialYearSelector
│   │   ├── Payment/         # Plans and payment page
│   │   ├── ProductLibrary/  # Saved products and services
│   │   ├── Quotations/      # Create and view quotations
│   │   ├── Reports/         # Financial reports
│   │   └── common/          # Button, Input, Select, Toast, Loader, VoiceInput, ...
│   ├── contexts/
│   │   ├── AuthContext.jsx          # Auth state and current user
│   │   └── FinancialYearContext.jsx # Active financial year
│   ├── services/
│   │   └── api.js           # Central API client used by every request
│   ├── App.jsx              # Routes, layout and global shortcuts
│   ├── main.jsx             # App entry point
│   └── index.css            # Tailwind directives and global styles
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js           # Dev server, API proxy, production build options
└── vercel.json              # SPA rewrites for Vercel
```

## Routes

**Public**

| Path | Page |
| --- | --- |
| `/` | Landing page |
| `/login`, `/signup` | Authentication |
| `/forgot-password`, `/reset-password/:token` | Password recovery |
| `/payment` | Plans and payment |

**Authenticated**

| Path | Page |
| --- | --- |
| `/dashboard` | Dashboard |
| `/billing` | Create or edit a bill |
| `/bills` | All bills |
| `/quotation/create` | Create a quotation |
| `/quotations` | All quotations |
| `/products` | Product library |
| `/events` | Events calendar |
| `/expenses` | Expenses |
| `/reports` | Financial reports |
| `/profile` | Company profile |

## Keyboard Shortcuts

These work anywhere in the app once you are logged in:

| Shortcut | Action |
| --- | --- |
| `Alt` + `D` | Dashboard |
| `Alt` + `B` | Create bill |
| `Alt` + `V` | View bills |
| `Alt` + `Q` | Create quotation |
| `Alt` + `P` | Product library |
| `Alt` + `E` | Expenses |

## Architecture Notes

- **Single API client.** Every network call goes through `ApiService` in `src/services/api.js`. It sends cookies (`credentials: 'include'`), parses JSON safely, and **retries automatically on 502/503/504**, so a backend on a free tier has time to wake up from a cold start.
- **Cookie-based auth.** No tokens are kept in `localStorage`. The backend sets an HttpOnly cookie, and logout clears it through `/auth/logout`.
- **Financial-year scoping.** `FinancialYearContext` holds the active year (saved in `localStorage`) and passes its ID to list and stats requests.
- **PDF downloads.** Bill and quotation PDFs are generated by the backend. Where the browser supports it, the File System Access API (`showSaveFilePicker`) lets users choose where to save them.
- **Production hardening.** `vite.config.js` removes all `console.*` and `debugger` statements from production builds.

## Deployment

The app is deployed on **Vercel**:

1. Import the repository into Vercel. It detects the Vite framework preset automatically.
2. Set `VITE_API_BASE_URL` to your deployed backend URL, for example `https://your-backend.example.com/api`.
3. Deploy. `vercel.json` rewrites every path to `index.html`, so client-side routes work on refresh.

> The backend must allow the frontend's origin in its CORS settings, with credentials enabled, so the auth cookie is sent.
