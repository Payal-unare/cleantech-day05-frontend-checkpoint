# Day 05 — Front-end Checkpoint

## Learning outcome
Deliver a clean, responsive mini-application and explain its design decisions.

## Features
- Responsive CleanTech dashboard and mobile navigation
- Dashboard cards, charts, recent activity and task management
- Existing Day 2–4 learning pages retained
- Login/register screens and session-aware application flow
- Reusable UI components and typed React components

## Design decisions
- React + TypeScript + Vite for a fast client-side application
- Components split by responsibility (`components`, `pages`, `data`, `services`, `types`, `utils`)
- Tailwind utility styling and a restrained forest-green/neutral palette
- Reusable UI controls and typed data models
- Mobile-first layout with a collapsible navigation drawer

## Run
```bash
npm install
npm run dev
npm run build
npm test -- --run
```

## Git hygiene
`.env` and generated folders are excluded. Keep secrets in local environment variables and provide `.env.example` with placeholders only.
