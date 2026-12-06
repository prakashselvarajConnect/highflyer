"use client";

import { useEffect, useRef, useState } from "react";
import { FiArrowRight, FiMapPin, FiNavigation } from "react-icons/fi";
import { btnPrimary } from "@/components/ui/buttons";
import { areaPositions, hqArea, serviceRegions } from "@/lib/data";
import { site } from "@/lib/site";

const AUTOPLAY_MS = 4000;
// The map's SVG uses the same 6:7 shape as the panel, so % positions convert 1:1.
const W = 600;
const H = 700;
const toSvg = ([x, y]: [number, number]) => [(x / 100) * W, (y / 100) * H] as const;
const [hqX, hqY] = toSvg(areaPositions[hqArea]);

/** Curved route from HQ to a point, bowing upwards. */
const route = (x: number, y: number) => {
  const mx = (hqX + x) / 2;
  const my = (hqY + y) / 2 - Math.min(90, Math.hypot(x - hqX, y - hqY) * 0.25);
  return `M${hqX},${hqY} Q${mx},${my} ${x},${y}`;
};

const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.name}, ${hqArea}, Bangalore`,
)}`;

export default function ServiceAreas() {
  const n = serviceRegions.length;
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const paused = hovering || !inView;
  const lit = new Set<string>(serviceRegions[active].areas);
  const targets = serviceRegions[active].areas.filter((a) => a !== hqArea && areaPositions[a]);

  return (
    <section
      ref={ref}
      id="service-areas"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Coverage map */}
        <div className="lg:col-span-6">
          <div className="relative aspect-6/7 overflow-hidden rounded-[1.75rem] border border-white/10 bg-ink-900">
            {/* City glow + radar sweep */}
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgb(85_197_208/0.16),transparent_60%)]" />
            <div
              aria-hidden
              className="absolute left-1/2 top-1/2 aspect-square w-[110%] -translate-x-1/2 -translate-y-1/2 animate-[spin_9s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,rgb(85_197_208/0.22),transparent_18%,transparent)]"
            />

            <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" aria-hidden>
              {/* Distance rings */}
              {[90, 170, 250, 330].map((r) => (
                <circle
                  key={r}
                  cx={W / 2}
                  cy={H / 2}
                  r={r}
                  fill="none"
                  stroke="rgb(85 197 208 / 0.18)"
                  strokeDasharray="4 6"
                />
              ))}
              {/* Main roads (schematic) */}
              <path
                d="M110 150 C 250 230, 280 330, 330 410 S 470 560, 540 650"
                fill="none"
                stroke="rgb(255 255 255 / 0.07)"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path d="M30 420 L 580 300" stroke="rgb(255 255 255 / 0.07)" strokeWidth="12" strokeLinecap="round" />

              {/* Signal waves from HQ */}
              {[0, 1, 2].map((k) => (
                <circle key={k} cx={hqX} cy={hqY} r="10" fill="none" stroke="#ffb547" strokeWidth="1.5" opacity="0">
                  {!reduced && (
                    <>
                      <animate attributeName="r" from="10" to="120" dur="3.6s" begin={`${k * 1.2}s`} repeatCount="indefinite" />
                      <animate attributeName="opacity" from="0.6" to="0" dur="3.6s" begin={`${k * 1.2}s`} repeatCount="indefinite" />
                    </>
                  )}
                </circle>
              ))}

              {/* Routes to the active region's areas; key restarts the draw animation */}
              <g key={active}>
                {targets.map((a, i) => {
                  const [x, y] = toSvg(areaPositions[a]);
                  const d = route(x, y);
                  return (
                    <g key={a}>
                      <path
                        d={d}
                        pathLength={1}
                        fill="none"
                        stroke="#72d6df"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeDasharray="1"
                        style={{
                          strokeDashoffset: 1,
                          animation: `draw 0.9s ${i * 0.15}s cubic-bezier(0.22,1,0.36,1) forwards`,
                          filter: "drop-shadow(0 0 4px rgb(85 197 208 / 0.8))",
                        }}
                      />
                      {!reduced && (
                        <circle r="3.5" fill="#e8fbfc" style={{ filter: "drop-shadow(0 0 4px #72d6df)" }}>
                          <animateMotion dur="2.2s" begin={`${0.9 + i * 0.15}s`} repeatCount="indefinite" path={d} />
                        </circle>
                      )}
                    </g>
                  );
                })}
              </g>
            </svg>

            {/* Area pins and labels */}
            {Object.entries(areaPositions).map(([name, [x, y]]) => {
              const isHq = name === hqArea;
              const on = lit.has(name);
              return (
                <span
                  key={name}
                  className={`absolute flex -translate-y-1/2 items-center gap-1.5 whitespace-nowrap transition-all duration-500 ${
                    isHq ? "z-20" : "z-10"
                  }`}
                  style={{ left: `${x}%`, top: `${y}%`, marginLeft: isHq ? -9 : -5 }}
                >
                  {isHq ? (
                    <span className="relative grid size-[18px] place-items-center">
                      <span className="absolute inset-0 animate-ping rounded-full bg-amber-400/60" />
                      <span className="relative size-[18px] rounded-full bg-amber-400 shadow-[0_0_14px_#ffb547]" />
                    </span>
                  ) : (
                    <span
                      className={`rounded-full transition-all duration-500 ${
                        on
                          ? "size-3 bg-neon-300 shadow-[0_0_0_4px_rgb(85_197_208/0.2),0_0_12px_#72d6df]"
                          : "size-2.5 bg-neon-500/70"
                      }`}
                    />
                  )}
                  <span
                    className={`transition-colors duration-500 ${
                      isHq
                        ? "font-display text-xs font-bold text-white sm:text-sm"
                        : on
                          ? "text-[10px] font-semibold text-white sm:text-xs"
                          : "text-[10px] text-ink-300/80 sm:text-xs"
                    }`}
                  >
                    {isHq ? `${name} — ${site.shortName} HQ` : name}
                  </span>
                </span>
              );
            })}

            <a
              href={directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute right-4 top-4 z-30 inline-flex items-center gap-2 rounded-full bg-neon-500 px-4 py-2.5 text-sm font-bold text-ink-950 transition-colors hover:bg-neon-300 sm:right-6 sm:top-6 sm:px-5"
            >
              <FiNavigation aria-hidden /> Get Directions
            </a>
            <p className="absolute bottom-4 left-5 z-30 text-[11px] text-ink-400 sm:bottom-6 sm:left-6 sm:text-xs">
              Coverage: all of Bengaluru · projects across Karnataka
            </p>
          </div>
        </div>

        {/* Regions */}
        <div className="lg:col-span-6">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-neon-400">
            <span className="neon-line w-8" />
            Bangalore service areas
          </p>
          <h2 className="mt-4 text-3xl font-bold leading-tight neon-tube sm:text-4xl lg:text-5xl">
            Delivering Signage Across Bangalore
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink-300 sm:text-lg">
            Custom signage manufacturing and installation for businesses across Bengaluru.
          </p>

          <ul className="mt-8">
            {serviceRegions.map((r, i) => {
              const on = i === active;
              return (
                <li key={r.name} className="relative">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    aria-pressed={on}
                    className="group flex w-full items-start gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-400"
                  >
                    <FiMapPin
                      aria-hidden
                      className={`mt-1 shrink-0 text-lg transition-all duration-500 ${
                        on ? "scale-125 text-neon-300 drop-shadow-[0_0_6px_rgb(85_197_208/0.8)]" : "text-neon-500/60"
                      }`}
                    />
                    <span className={`transition-opacity duration-500 ${on ? "" : "opacity-65 group-hover:opacity-90"}`}>
                      <span className="block text-lg font-bold text-white">{r.name}</span>
                      <span className="mt-1 block text-[15px] text-ink-300">{r.areas.join(", ")}</span>
                    </span>
                  </button>
                  <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-white/10" />
                  {on && (
                    <span
                      key={`p${active}`}
                      aria-hidden
                      onAnimationEnd={() => setActive((a) => (a + 1) % n)}
                      className="neon-line absolute inset-x-0 bottom-0 origin-left"
                      style={
                        reduced
                          ? undefined
                          : {
                              animation: `progress ${AUTOPLAY_MS}ms linear forwards`,
                              animationPlayState: paused ? "paused" : "running",
                            }
                      }
                    />
                  )}
                </li>
              );
            })}
          </ul>

          <a href="#quote" className={`${btnPrimary} mt-10`}>
            Request a Free Site Visit <FiArrowRight aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
