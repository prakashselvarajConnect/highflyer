# Signage Company – Homepage (Frontend only)

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · React Icons

## Run locally

```bash
npm install        # first time only
npm run dev        # http://localhost:3000
```

Production check:

```bash
npm run build
npm start
```

## Where to edit content

| What | File |
| --- | --- |
| Company name, phone, email, address, social links, nav links | `lib/site.ts` |
| Stats, services, projects, features, process, testimonials, FAQ, image URLs | `lib/data.ts` |
| Colours, fonts, animations | `app/globals.css` (`@theme` block) |

Images currently come from Unsplash (allowed in `next.config.ts`). To use your own
photos, put them in `public/images/` and change the URLs in `lib/data.ts` to
`/images/your-file.jpg`.

Testimonials are clearly marked **samples**; replace them with real reviews before launch.
