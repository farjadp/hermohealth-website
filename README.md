# HermoHealth website

Source of the HermoHealth marketing site, built with Next.js.

```sh
npm ci
npm run dev
```

Checks: `npm run lint`, `npm run typecheck`, `npm run build`, `npm test`.

`SITE_URL` sets the canonical address. The site stays hidden from search engines unless `SITE_PUBLIC=true`.

## Content and languages

All text lives in `src/content`: `en.ts` is the source, and `fi.ts`, `sv.ts` and `de.ts` must have the same shape, which the type check enforces. English pages have no prefix (`/team`), the others do (`/fi/team`). The contact address is `contactEmail` in `src/lib/site.ts`; the privacy and legal texts name it too.
