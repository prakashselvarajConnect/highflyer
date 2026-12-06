# Client logos for "Trusted by growing brands"

Put each logo here with exactly these file names:

| Brand       | File            |
| ----------- | --------------- |
| Assetz      | `assetz.png`    |
| Sora & Saki | `sora-saki.png` |
| Arrow       | `arrow.png`     |
| Buffetly    | `buffetly.png`  |

- Use a **transparent background** (PNG or SVG). A logo on a white background will show as a white box.
- To use `.svg` instead, change the file name in `lib/data.ts` (`brands`).
- By default each logo is painted in its brand `color` from `lib/data.ts`. For a multi-colour logo that should keep its own colours, add `logoMode: "original"`.
- Until a file is added, the brand name is shown as text instead.
- Restart `npm run dev` (or rebuild) after adding a file so the site picks it up.
