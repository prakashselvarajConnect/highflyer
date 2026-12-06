import { signTypes } from "@/lib/data";

/** Endlessly scrolling band of the company's key signage types. Pauses on hover. */
export default function KeywordMarquee() {
  const keywords = signTypes.map((s) => s.keyword);

  // The list is rendered twice so that translating by -50% loops seamlessly.
  const track = [...keywords, ...keywords];

  return (
    <section aria-label="Signage we specialise in" className="group relative overflow-hidden bg-ink-950 py-6 sm:py-8">
      <div aria-hidden className="neon-line absolute inset-x-0 top-0" />
      <div aria-hidden className="neon-line absolute inset-x-0 bottom-0" />
      <ul className="sr-only">
        {keywords.map((k) => (
          <li key={k}>{k}</li>
        ))}
      </ul>

      <div
        aria-hidden
        className="flex w-max animate-marquee items-center group-hover:[animation-play-state:paused]"
      >
        {track.map((keyword, i) => (
          <span key={`${keyword}-${i}`} className="flex items-center">
            <span className="whitespace-nowrap px-6 font-display text-xl font-extrabold uppercase tracking-tight neon-outline sm:px-10 sm:text-4xl">
              {keyword}
            </span>
            <span className="text-2xl text-neon-400 text-glow sm:text-3xl">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}
