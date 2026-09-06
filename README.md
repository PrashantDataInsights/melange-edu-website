# MELANGE EDU Website

Premium academic mentoring, research guidance, editing, data-analysis, and publication-support website for MELANGE EDU.

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Next.js, usually `http://localhost:3000`.

## Validate

```bash
npm run lint
npm run build
```

## Deploy

Deploy to any standard Next.js host such as Vercel, Netlify, or a Node server:

1. Set `src/config/site.ts` values, especially `siteUrl`, before launch.
2. Install dependencies with `npm install`.
3. Run `npm run build`.
4. Use the host's Next.js deployment flow.

## Content Editing

Business details live in `src/config/site.ts`.

Reusable content lives in:

- `src/data/services.ts`
- `src/data/subjects.ts`
- `src/data/faqs.ts`
- `src/data/resources.ts`

## Folder Structure

```text
app/
  academic-integrity/
  about-us/
  contact/
  faqs/
  privacy-policy/
  resources/
  services/
  subjects/
  terms/
  layout.tsx
  page.tsx
  robots.ts
  sitemap.ts
src/
  components/
    forms/
    layout/
    sections/
    subjects/
    ui/
  config/
  data/
  lib/
public/
  logo.jpeg
  hero-research.png
```
