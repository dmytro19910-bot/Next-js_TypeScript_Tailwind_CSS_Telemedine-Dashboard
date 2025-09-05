## Link: http://myswasthya.netlify.app/
---
# Telemedicine Frontend

A Next.js (TypeScript) frontend for a telemedicine project. This repo uses Next.js, Tailwind CSS, and some popular UI libraries to build a responsive, accessible interface for appointments, records, profiles and pharmacies.

## Quick start

Prerequisites:
- Node.js (recommended >= 18)
- npm (recommended >= 8) or Yarn

Install dependencies:

```bash
npm install
# or
# yarn
```

Start the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run the production server (after build):

```bash
npm start
```

Lint the project:

```bash
npm run lint
```

## Scripts (from package.json)
- `dev` — starts Next.js in development mode with Turbopack: `next dev --turbopack`
- `build` — builds the app for production: `next build --turbopack`
- `start` — starts the production server: `next start`
- `lint` — runs ESLint

## Tech stack
This project uses the following core technologies (with versions taken from `package.json`):

- Next.js 15.5.2 — App Router, server + client rendering and routing
- React 19.1.0 & React DOM 19.1.0 — UI library
- TypeScript ^5 — static types for the codebase
- Tailwind CSS ^4 — utility-first CSS framework
- ESLint ^9 — linting

Key libraries and utilities:
- `@headlessui/react` ^2 — unstyled accessible UI primitives
- `@heroicons/react` ^2 and `lucide-react` ^0.542.0 — icon sets
- `react-hook-form` ^7 + `@hookform/resolvers` — form state management
- `zod` ^4 — runtime schema validation and typings
- `next-pwa` ^5 + `workbox-webpack-plugin` ^7 — PWA/offline support
- `class-variance-authority`, `clsx` — utility helpers for class names and CVA patterns

## Multilingual Support

The application supports three languages with real-time switching:

- **English** - Default language for urban users and administrators
- **हिन्दी (Hindi)** - For broader Indian user base  
- **ਪੰਜਾਬੀ (Punjabi)** - Primary language for rural Punjab users

### Language Features

- **Dynamic Language Switching** - Users can switch languages instantly using the dropdown in the top navigation
- **Persistent Preference** - Selected language is saved in localStorage and restored on app restart
- **Comprehensive Translation** - All UI text, navigation, and content is translated
- **Fallback Support** - If a translation is missing, the app falls back to the translation key or English

### Implementation

- **Context-based Translation** - Uses React Context API for state management
- **Translation Files** - JSON files in `/public/messages/` for each language
- **Custom Hook** - `useLanguage()` hook provides translation function `t()`
- **Accessible Language Switcher** - Dropdown component with native language names

### Usage Example

```tsx
import { useLanguage } from '@/contexts/LanguageContext'

function MyComponent() {
  const { t, locale, setLocale } = useLanguage()
  
  return (
    <div>
      <h1>{t('dashboard.welcome')}</h1>
      <p>{t('dashboard.subtitle')}</p>
    </div>
  )
}
```

### Translation Keys Structure

```json
{
  "navigation": {
    "dashboard": "Dashboard",
    "appointments": "Appointments"
  },
  "dashboard": {
    "welcome": "Welcome to Nabha Telemedicine",
    "subtitle": "Access healthcare from your village"
  }
}
```

If you update dependencies, update the versions above to keep the README accurate.

## Project structure

Top-level files and folders you'll care about. This is a snapshot of the project's main tree:

```
telemedicine-frontend/
├─ package.json
├─ next.config.js
├─ next.config.ts
├─ next-env.d.ts
├─ tsconfig.json
├─ tailwind.config.ts
├─ postcss.config.mjs
├─ eslint.config.mjs
├─ public/
│  ├─ file.svg
│  ├─ globe.svg
│  ├─ manifest.json
│  ├─ next.svg
│  ├─ vercel.svg
│  ├─ window.svg
│  └─ messages/
│     ├─ en.json
│     ├─ hi.json
│     └─ pa.json
└─ src/
   ├─ app/
   │  ├─ favicon.ico
   │  ├─ globals.css
   │  ├─ layout.tsx
   │  ├─ page.tsx
   │  ├─ appointments/
   │  │  └─ page.tsx
   │  ├─ pharmacies/
   │  │  └─ page.tsx
   │  ├─ profile/
   │  │  └─ page.tsx
   │  └─ records/
   │     └─ page.tsx
   ├─ components/
   │  ├─ Layout.tsx
   │  ├─ LanguageSwitcher.tsx
   │  └─ ui/
   │     ├─ Badge.tsx
   │     ├─ Button.tsx
   │     ├─ Card.tsx
   │     └─ Input.tsx
   ├─ contexts/
   │  └─ LanguageContext.tsx
   ├─ lib/
   │  └─ utils.ts
   └─ types/
      └─ index.ts
```

Notes:
- The app uses the Next.js App Router under `src/app/`. Each folder with a `page.tsx` is a route.
- `src/components/ui/` contains small, reusable UI components used across routes.
- `src/contexts/` contains React context providers for global state (language switching).
- `public/messages/` contains translation files for English, Hindi, and Punjabi.
- Static assets are in `public/` and are served at the root of the site.

Files worth checking for configuration remain:

- `next.config.js` / `next.config.ts` — Next.js configuration
- `tailwind.config.ts` — Tailwind configuration
- `postcss.config.mjs` — PostCSS config
- `eslint.config.mjs` — ESLint configuration

## Notes & tips

- This project uses Turbopack flags with Next.js in the `dev` and `build` scripts. If you run into issues, try removing `--turbopack` from the script to use the default webpack behavior.
- The repository already includes `next-pwa` and `workbox-webpack-plugin` for PWA support; double-check `next.config.*` if you change the build process.
- If you plan to deploy to Vercel, the default `npm run build` and `npm start` commands work well. Vercel will handle the correct Node version automatically if you set an `engines` field in `package.json` or add a `.nvmrc` file.

## Troubleshooting

- If you see TypeScript errors, run `npm run build` locally to get the full list and file locations.
- If styles aren't applied, ensure `src/app/globals.css` is imported in `src/app/layout.tsx` (this repo includes `globals.css`).
- If ESLint complains on CI but not locally, ensure your Node and npm versions match the CI environment.

## Contributing

If you'd like to contribute, please:

1. Create an issue describing the change or feature.
2. Open a pull request with a clear description and small, focused commits.

---


