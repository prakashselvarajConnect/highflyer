import { FaQuoteLeft, FaStar } from "react-icons/fa";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials, type Testimonial } from "@/lib/data";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" role="img" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <FaStar key={i} aria-hidden className={i < rating ? "text-amber-400" : "text-white/15"} />
      ))}
    </div>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(-2)
    .toUpperCase();
}

function TestimonialCard({ t, highlight }: { t: Testimonial; highlight: boolean }) {
  return (
    <figure
      className={`relative flex h-full flex-col rounded-card p-8 transition-transform duration-500 hover:-translate-y-1.5 sm:p-10 ${
        highlight
          ? "neon-edge bg-ink-900 text-white"
          : "bg-ink-800 ring-1 ring-white/10 hover:neon-edge"
      }`}
    >
      <FaQuoteLeft
        aria-hidden
        className={`absolute right-8 top-8 text-4xl ${highlight ? "text-neon-500/30" : "text-white/5"}`}
      />
      <Stars rating={t.rating} />
      <blockquote
        className={`mt-6 flex-1 text-base leading-relaxed sm:text-[17px] ${highlight ? "text-ink-300" : "text-ink-300"}`}
      >
        “{t.review}”
      </blockquote>
      <figcaption className={`mt-8 flex items-center gap-4 border-t pt-6 ${highlight ? "border-white/10" : "border-white/10"}`}>
        <span
          className={`grid size-12 place-items-center rounded-full font-display text-sm font-bold ${
            highlight ? "bg-neon-500 text-ink-950" : "bg-ink-900 text-white"
          }`}
        >
          {initials(t.name)}
        </span>
        <span>
          <span className={`block font-display font-bold ${highlight ? "text-white" : "text-white"}`}>{t.name}</span>
          <span className={`block text-sm ${highlight ? "text-ink-400" : "text-ink-400"}`}>{t.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Customer Testimonials"
          title="What our clients say about working with us"
        />
        <p className="mx-auto mt-4 w-fit rounded-full bg-ink-800 px-4 py-1.5 text-center text-xs font-semibold text-ink-400">
          Sample testimonials shown for layout. Real customer reviews coming soon.
        </p>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 120} className={i === 2 ? "md:col-span-2 lg:col-span-1" : ""}>
              <TestimonialCard t={t} highlight={i === 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
