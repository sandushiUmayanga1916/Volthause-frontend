# VoltHaus Frontend

React + Vite + Tailwind CSS frontend for the VoltHaus vehicle inventory system.

## Setup

```bash
# Install dependencies
npm install

# Start development server (proxies /api to localhost:3001)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Open [http://localhost:5173](http://localhost:5173)

> **Note:** The backend must be running on port 3001 for API calls to work.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage — hero, category split, featured vehicles, USPs |
| `/inventory` | Full inventory with search, filters, pagination |
| `/inventory?type=MOTORCYCLE` | Pre-filtered to motorcycles |
| `/inventory?type=CAMPERVAN` | Pre-filtered to campervans |
| `/vehicles/:id` | Vehicle detail with gallery, specs, inquiry form |
| `/about` | About VoltHaus |

## Tech Stack

| Tool | Purpose | Why |
|------|---------|-----|
| **React 18** | UI framework | Component model, hooks, ecosystem |
| **Vite** | Build tool | Instant HMR, fast builds, ESM native |
| **Tailwind CSS v3** | Styling | Utility-first, no dead CSS, rapid iteration |
| **Framer Motion** | Animations | Production-grade spring physics, easy API |
| **TanStack Query** | Data fetching | Caching, background refetch, loading states |
| **Zustand** | Filter state | Minimal, no boilerplate, persists across nav |
| **React Router v6** | Routing | File-based feel, nested routes |
| **Axios** | HTTP client | Interceptors, timeout, clean error handling |
| **Lucide React** | Icons | Consistent, tree-shakeable SVG icons |
| **clsx** | Class merging | Clean conditional class logic |

## Design System

- **Colors:** `night-*` (dark grays) + `volt-*` (green accent)
- **Typography:** Bebas Neue (display) + DM Serif Display (headings) + DM Sans (body) + JetBrains Mono (data)
- **Dark-first:** All components designed for dark theme
- **Responsive:** Mobile-first, tested at 375px → 1440px+

## Project Structure

```
public/
├── favicon.png
assets/               # logo
src/
├── components/
│   ├── layout/       # Navbar, Footer
│   └── inventory/    # VehicleCard, FilterSidebar, InquiryForm
├── pages/            # Home, Inventory, VehicleDetail, About
├── store/            # Zustand filter store
├── utils/            # api.js, format.js
├── App.jsx
├── main.jsx
└── index.css
```
