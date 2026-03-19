# Solar Savings Calculator

A production-style Next.js App Router website for a premium, trust-focused solar savings calculator. The site is designed as a serious MVP for homeowners who want a grounded estimate before talking to an installer.

## Stack

- Next.js 16 App Router
- TypeScript
- Tailwind CSS 4
- React 19
- Server Components by default
- Client Components only for calculator interactivity

## Included Routes

- `/`
- `/solar-savings-calculator`
- `/about`
- `/disclaimer`
- `/blog`
- `/blog/[slug]`

## Features

- Conversion-focused homepage and calculator landing page
- Shared calculator engine in [`lib/calculator/engine.ts`](/Users/johnmccants/app/solarsavingsnext/lib/calculator/engine.ts)
- Reusable UI components for layout, inputs, results, FAQ, and blog cards
- Local blog content with 3 seeded posts
- Metadata helper with canonical URLs, Open Graph, and Twitter metadata
- `robots.txt` and `sitemap.xml` metadata routes
- Dynamic OG image route for social sharing
- Vercel-ready structure and deploy-friendly defaults

## Project Structure

```text
app/
components/
content/
lib/
  calculator/
types/
public/
```

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm start
```

## Environment

Set the public site URL in production so canonical URLs and metadata point to your deployed domain:

```bash
NEXT_PUBLIC_SITE_URL=https://www.your-domain.com
```

If this variable is not set, the app falls back to `https://www.solarsavingscalculator.com`.

## Notes For Future Enhancements

- Utility API integration
- Geolocation and location-based rate lookup
- Saved estimates
- PDF report generation
- Installer matching
- Optional lead capture
- Analytics event tracking
- Location-specific SEO landing pages

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```
# solarsavingsnext
