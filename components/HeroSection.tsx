"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { btnOutlineLight, btnPrimary } from "@/components/ui/buttons";
import { signTypes } from "@/lib/data";

/** How long each keyword stays on screen (ms). */
const SLIDE_DURATION = 5500;

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia(reducedMotionQuery);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

export default function HeroSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const tabsRef = useRef<HTMLDivElement>(null);

  // Users who prefer reduced motion get manual tabs only, no autoplay.
  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false,
  );

  const next = () => setActive((i) => (i + 1) % signTypes.length);
  const slide = signTypes[active];

  // On narrow screens the tab row scrolls sideways: keep the active tab visible.
  useEffect(() => {
    const row = tabsRef.current;
    const tab = row?.children[active] as HTMLElement | undefined;
    if (!row || !tab || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: tab.offsetLeft - 20, behavior: "smooth" });
  }, [active]);

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label="Our signage specialities"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink-950"
    >
      {/* Background photos: all stacked, the active one fades in with a slow zoom */}
      {signTypes.map((s, i) => (
        <div
          key={s.keyword}
          aria-hidden={i !== active}
          className={`absolute inset-0 -z-20 transition-opacity duration-[1200ms] ease-out ${
            i === active ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={s.image}
            alt={s.alt}
            fill
            preload={i === 0}
            sizes="100vw"
            className={`object-cover ${i === active ? "animate-ken-burns" : "scale-110"}`}
          />
        </div>
      ))}

      {/* Readability overlays: strong on the left where text sits, lighter on the right */}
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink-950 via-ink-950/85 to-ink-950/70 md:to-ink-950/30" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink-950 via-transparent to-ink-950/60" />
      <div className="bg-grid absolute inset-0 -z-10 opacity-60 mask-[linear-gradient(to_right,black,transparent_70%)]" />
      <div className="absolute -left-40 top-1/3 -z-10 size-[32rem] rounded-full bg-neon-500/15 blur-[120px]" />

      <div className="mx-auto w-full max-w-7xl px-5 pb-28 pt-32 sm:px-8 lg:pb-32 lg:pt-40">
        <div className="max-w-4xl">
          <p className="inline-flex animate-fade-up items-center gap-3 rounded-full border border-white/15 bg-white/5 py-1.5 pl-1.5 pr-4 text-xs font-semibold text-ink-300 backdrop-blur-md sm:text-sm">
            <span className="rounded-full bg-neon-500 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-ink-950">
              Since 2010
            </span>
            Design · Manufacture · Install
          </p>

          <h1 className="mt-7 animate-fade-up font-extrabold text-white [animation-delay:120ms]">
            <span className="block text-2xl leading-tight text-ink-300 sm:text-3xl lg:text-4xl">
              Premium manufacturers of
            </span>
            {/* Rotating keyword: fixed height so the layout doesn't jump between slides */}
            <span className="mt-2 flex min-h-[2.3em] items-center text-[2rem] leading-[1.1] sm:text-5xl lg:min-h-[1.2em] lg:text-[3.6rem]">
              <span key={slide.keyword} className="animate-fade-up text-neon-400 text-glow lg:whitespace-nowrap">
                {slide.keyword}
              </span>
            </span>
            <span className="mt-1 block text-2xl leading-tight sm:text-3xl lg:text-4xl">
              that make your brand <span className="animate-flicker text-amber-400 [text-shadow:0_0_10px_rgb(255_181_71/0.75),0_0_30px_rgb(255_181_71/0.45)]">shine</span>.
            </span>
          </h1>

          <p
            key={`desc-${active}`}
            className="mt-6 min-h-[5.5rem] max-w-xl animate-fade-up text-base leading-relaxed text-ink-300 [animation-delay:80ms] sm:min-h-[3.5rem] sm:text-lg"
          >
            {slide.description}
          </p>

          <div className="mt-8 flex animate-fade-up flex-col gap-4 [animation-delay:360ms] sm:flex-row">
            <a href="/services" className={btnPrimary}>
              Explore Our Services <FiArrowRight aria-hidden />
            </a>
            <a href="#quote" className={btnOutlineLight}>
              Get a Free Quote <FiArrowUpRight aria-hidden />
            </a>
          </div>
        </div>

        {/*
          Keyword tabs with progress bars: hovering a tab shows its slide, and the
          end of each bar's animation advances the slider when nobody is hovering.
        */}
        <div
          ref={tabsRef}
          className="-mx-5 mt-12 flex snap-x gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:mt-16 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0"
          aria-label="Choose a signage type"
        >
          {signTypes.map((s, i) => {
            const isActive = i === active;
            return (
              <button
                key={s.keyword}
                type="button"
                // Hover switches the slide; focus (keyboard) and tap (touch screens) do too.
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-current={isActive}
                className={`group relative w-56 shrink-0 snap-start overflow-hidden rounded-2xl border px-4 py-3.5 text-left backdrop-blur-md transition-colors duration-300 lg:w-auto ${
                  isActive
                    ? "border-neon-500/60 bg-white/10"
                    : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.07]"
                }`}
              >
                <span
                  className={`block font-display text-xs font-bold ${isActive ? "text-neon-400" : "text-ink-400"}`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`mt-1 block text-sm font-semibold leading-snug ${isActive ? "text-white" : "text-ink-300 group-hover:text-white"}`}
                >
                  {s.keyword}
                </span>

                {/* Progress track */}
                <span className="absolute inset-x-0 bottom-0 h-[3px] bg-white/10">
                  {isActive && (
                    <span
                      key={`bar-${active}`}
                      className="absolute inset-0 origin-left bg-neon-500"
                      style={
                        reduceMotion
                          ? undefined
                          : {
                              animation: `progress ${SLIDE_DURATION}ms linear forwards`,
                              animationPlayState: paused ? "paused" : "running",
                            }
                      }
                      onAnimationEnd={reduceMotion ? undefined : next}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
