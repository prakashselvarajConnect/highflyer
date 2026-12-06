import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { brands, type Brand } from "@/lib/data";

const lettering: Record<Brand["style"], string> = {
  sans: "font-display text-xl font-extrabold tracking-tight",
  serif: "font-serif text-xl font-semibold",
  italic: "font-serif text-xl font-bold italic",
  wide: "font-display text-sm font-bold uppercase tracking-[0.22em]",
};

/** True when the logo file has actually been added to /public. */
function logoExists(logo?: string): logo is string {
  return !!logo && fs.existsSync(path.join(process.cwd(), "public", logo));
}

/** One client: its logo if the file exists, otherwise a coloured wordmark with a monogram. */
function BrandMark({ brand, hasLogo }: { brand: Brand; hasLogo: boolean }) {
  const fade = "opacity-85 transition-opacity duration-300 hover:opacity-100";

  if (hasLogo && brand.logo) {
    if (brand.logoMode === "original") {
      return (
        <Image src={brand.logo} alt="" width={160} height={56} className={`h-14 w-40 object-contain ${fade}`} />
      );
    }
    // Tint mode: the logo's shape is used as a mask and filled with the brand colour.
    return (
      <span
        className={`block h-14 w-40 ${fade}`}
        style={{
          backgroundColor: brand.color,
          maskImage: `url(${brand.logo})`,
          maskSize: "contain",
          maskRepeat: "no-repeat",
          maskPosition: "center",
        }}
      />
    );
  }

  return (
    <span className={`flex items-center gap-3 whitespace-nowrap ${fade}`} style={{ color: brand.color }}>
      <span
        className="grid size-9 shrink-0 place-items-center rounded-full border font-display text-sm font-extrabold"
        style={{ borderColor: `${brand.color}66`, backgroundColor: `${brand.color}1a` }}
      >
        {brand.name.charAt(0)}
      </span>
      <span className={lettering[brand.style]}>{brand.name}</span>
    </span>
  );
}

/** "Trusted by growing brands": client logos gliding left → right in their own colours. Pauses on hover. */
export default function BrandsMarquee() {
  const items = brands.map((brand) => ({ brand, hasLogo: logoExists(brand.logo) }));

  // Each half repeats the list so the strip is wider than any screen;
  // the track then slides by exactly one half (-50%) for a seamless loop.
  const half = [...items, ...items, ...items];
  const track = [...half, ...half];

  return (
    <section id="brands" aria-labelledby="brands-heading" className="pb-16 pt-20 sm:pb-20 sm:pt-24">
      <h2
        id="brands-heading"
        className="text-center font-display text-xs font-bold uppercase tracking-[0.3em] text-neon-400"
      >
        Trusted by growing brands
      </h2>
      <ul className="sr-only">
        {brands.map((b) => (
          <li key={b.name}>{b.name}</li>
        ))}
      </ul>

      <div
        aria-hidden
        className="group mt-10 overflow-hidden mask-[linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
      >
        <div className="flex w-max animate-marquee-right items-center group-hover:[animation-play-state:paused]">
          {track.map(({ brand, hasLogo }, i) => (
            <div key={`${brand.name}-${i}`} className="px-8 sm:px-12">
              <BrandMark brand={brand} hasLogo={hasLogo} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
