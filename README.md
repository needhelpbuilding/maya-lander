This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Brand kit (theme variables)

The Maya Hospital brand kit — colours, fonts, type scale, radii, spacing and
motion — comes from the Figma "Maya Hospital" design and is available
everywhere in the codebase:

| Where | What |
| --- | --- |
| `src/styles/maya-theme.css` | `--maya-*` CSS custom properties on `:root` (the source of truth). Use these in all styles, e.g. `color: var(--maya-color-primary)`. |
| `src/theme/fonts.ts` | Self-hosted brand fonts via `next/font`: Montserrat (headings/UI), Montserrat Alternates (body copy), Cinzel (wordmark), Anek Devanagari (Hindi). Applied on `<html>` in `src/app/layout.tsx`. |
| `src/theme/tokens.ts` | Typed TS mirror of the tokens for places CSS variables can't reach (OG images, canvas, charts). Keep in sync with the CSS. |
| `src/app/globals.css` | Page defaults only: box sizing, body text, form fonts. |

Key tokens: `--maya-font-sans`, `--maya-font-body`, `--maya-font-brand`,
`--maya-color-primary` (#123f7a), `--maya-color-heading` (#12314e),
`--maya-color-accent` (#0070d7), `--maya-color-text` (#50677d),
`--maya-radius-sm` (10px buttons), `--maya-content-max` (1312px).

The home page lander lives in `src/components/lander/` (one component + CSS
Module per section; copy and asset paths in `content.ts`, images in
`public/lander/`).

## Pages, booking and the blog

- Department, doctor and booking pages share `src/components/site/`. Their facts come
  from `src/data/hospitalData.ts`; search titles and headings from `src/data/departmentCopy.ts`.
- Booking is one enquiry form for the whole site (`src/components/booking/`). Open it with
  `useBooking()`, `<BookButton>` or any link ending in `#book`. It sends an enquiry;
  reception confirms the doctor and time. No online payment.
- The booking calendar asks `/api/booking-calendar` for free and full times, from
  `booking_calendar` in the hospital database. If that fails it offers the visiting hours in
  `src/components/booking/data.ts` (keep them the same as `doctor_schedules`).
- Vercel calls `/api/keep-awake` about every 4 hours (`vercel.json`), so Supabase does not pause
  the shared database for lack of use;
- `PageViews` counts opened pages through `/api/page-view` for the founder's Analytics page;
  the blog sends its pages there too. No cookie, no IP address, nothing about the person.
  Only the live site is counted, and robots are left out.
- The health blog is a separate app (`maya-blog`) at https://blog.mayahospital.care, set as
  `BLOG_ORIGIN` in `src/config/site.ts`. `/blog` links redirect there. When an article is
  added or renamed there, update `src/data/blog.ts`. Link to it with a plain `<a>`.
- Environment variables are explained in `.env.example`. Checks: `npm test`, `npm run lint`,
  `npm run build`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
