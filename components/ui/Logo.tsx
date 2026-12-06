import Link from "next/link";
import { site } from "@/lib/site";

type LogoProps = {
  /** "light" for dark backgrounds, "dark" for light backgrounds */
  tone?: "light" | "dark";
};

/** Text-based logo placeholder: an illuminated "sign box" mark plus wordmark. */
export default function Logo({ tone = "light" }: LogoProps) {
  const isLight = tone === "light";

  return (
    <Link href="/#home" className="group flex items-center gap-3" aria-label={`${site.name} home`}>
      <span className="relative grid size-10 place-items-center rounded-xl bg-neon-500 font-display text-lg font-extrabold text-ink-950 shadow-[0_0_12px_rgb(85_197_208/0.3)] transition-shadow duration-300 group-hover:shadow-[0_0_18px_rgb(85_197_208/0.45)]">
        {site.shortName.charAt(0)}
        <span className="absolute -right-1 -top-1 size-2.5 rounded-full border-2 border-ink-900 bg-white" />
      </span>
      <span className="leading-none">
        <span
          className={`block font-display text-lg font-bold tracking-tight ${isLight ? "text-white" : "text-white"}`}
        >
          {site.shortName}
          <span className="text-neon-500">.</span>
        </span>
        <span
          className={`mt-1 block text-[10px] font-semibold uppercase tracking-[0.28em] ${isLight ? "text-ink-300" : "text-ink-400"}`}
        >
          {site.tagline}
        </span>
      </span>
    </Link>
  );
}
