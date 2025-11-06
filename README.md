# TikTok Analytics Dashboard (Frontend‑Only)

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)

A clean, fast, frontend‑only web app (React + TypeScript + Vite) that showcases a modern TikTok analytics experience with polished UI, routing, and reusable components. No backend, auth, or payments — perfect for portfolios, UI demos, and static deployments.

## Overview
- Purpose: Demonstrate a professional analytics dashboard UX focused on TikTok‑style content.
- Architecture: React 18, TypeScript, Vite 7, modular components with Radix primitives, path alias `@`.
- Status: Fully public routes; all pages are accessible without sign‑in.

## What The Website Includes
- Home (Index): Hero with animated visuals, KPI stat cards, feature highlights, and CTA buttons.
- Videos: Interactive gallery of sample videos with search bar, sorting/filter affordances, and a details modal (analytics preview).
- About: Mission, values, and a “team” section to showcase a product narrative.
- Contact: Contact form (name/email/subject/message), contact methods, and social links; ready to wire to an email service.
- 404: Friendly not‑found page for invalid routes.
- Navigation & Footer: Responsive navigation with active link states and a clean footer.

## Key Features
- Modern UI components built on Radix with utility classes.
- 3D Card hover effect (`Card3D`) used across stats, features, and cards.
- Responsive layout with animated elements (hero, badges, floating visuals).
- Toast hook available for user feedback (`use-toast`).
- Clean routing with `react-router-dom` and path alias `@` for imports.

## Getting Started
### Requirements
- Node >= 18
- npm >= 9

### Installation
1) Clone the repository
```
git clone https://github.com/mohabdelkarim/tiktokanalytics.git
cd tiktok-analytics-dashboard
```
2) Install dependencies
```
npm install
```
3) Start development
```
npm run dev
```
Open `http://127.0.0.1:8080/` (if that port is in use, Vite will choose 8081/8082; check your terminal output).

### Production Build
```
npm run build
npm run preview
```

## Tech Stack
- React 18 + TypeScript
- Vite 7 (explicit server host `127.0.0.1` and port `8080`)
- Radix UI primitives and lightweight utility classes
- Alias `@` mapped to `src` for clean imports

## Project Structure
```
├── public/                 # Static assets
├── src/
│   ├── components/         # Core UI: Navigation, Footer, Modals, UI kit
│   ├── pages/              # Index, Videos, About, Contact, NotFound
│   ├── hooks/              # Custom hooks (e.g., toast, mobile)
│   ├── lib/                # Helpers/utilities
│   ├── main.tsx            # App entry
│   └── App.tsx             # Route definitions
├── vite.config.ts          # Vite config + alias
├── tsconfig.json           # TS paths (alias `@/*`)
└── README.md
```

## Routing & Pages
- `src/App.tsx`: Public routes only — `Index`, `Videos`, `About`, `Contact`, `NotFound`.
- `src/components/Navigation.tsx`: Simplified navigation (no auth/pricing).
- `src/pages/Videos.tsx`: Fully accessible video exploration with modal details.

## Scripts
- `npm run dev`: Start dev server
- `npm run build`: Create production build
- `npm run preview`: Preview the production build
- `npm run lint`: Lint the codebase

## Path Aliases
- `vite.config.ts`
```
resolve: { alias: { '@': path.resolve(__dirname, './src') } }
```
- `tsconfig.json`
```
"paths": { "@/*": ["./src/*"] }
```
Use imports like `import { Button } from '@/components/ui/button'`.

## Styling
- The app uses utility classes; a global CSS file is not required.
- If you want Tailwind base styles, add `src/index.css`:
```
@tailwind base;
@tailwind components;
@tailwind utilities;
```
and import it in `src/main.tsx`.

## Deployment
- Works well on Vercel/Netlify/static hosting.
- Build with `npm run build` and deploy the `dist/` folder.

## Limitations & Notes
- No backend, authentication, or payments — purely frontend.
- Demo content and mock data are used to showcase UI/UX flows.
- Firebase/Stripe/Supabase code has been removed.

## License
- `UNLICENSED` (portfolio/demo).
- For commercial use, contact the author.

## Author
- Name: Mohamed Abdelkarim
- GitHub: `https://github.com/mohabdelkarim`
- Email: `mohaabdelkarim2@gmail.com`