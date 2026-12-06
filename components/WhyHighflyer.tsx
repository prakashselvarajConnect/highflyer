"use client";

import { useEffect, useRef, useState } from "react";
import type { IconType } from "react-icons";
import { FiHeadphones, FiPenTool, FiTool } from "react-icons/fi";
import { TbBuildingFactory2, TbDiamond, TbShieldCheck } from "react-icons/tb";
import SignFace, { faceBg } from "@/components/ui/SignFace";
import { reasons } from "@/lib/data";

const icons: IconType[] = [TbBuildingFactory2, FiPenTool, TbDiamond, TbShieldCheck, FiTool, FiHeadphones];
const AUTOPLAY_MS = 3800;
const pad = (n: number) => String(n).padStart(2, "0");

/** Small mounting bolt in a panel corner. */
const Bolt = ({ className }: { className: string }) => (
  <span
    aria-hidden
    className={`absolute z-20 size-3 rounded-full bg-linear-to-br from-zinc-300 to-zinc-600 shadow-[inset_0_-1px_1px_rgb(0_0_0/0.5),0_1px_2px_rgb(0_0_0/0.6)] ${className}`}
  />
);

export default function WhyHighflyer() {
  const n = reasons.length;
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
  const current = reasons[active];

  return (
    <section
      ref={ref}
      id="why-us"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <div aria-hidden className="absolute -left-40 top-1/4 size-112 rounded-full bg-neon-500/6 blur-[140px]" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Live sign panel: its lettering changes with every reason */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <div
              className="@container relative aspect-4/3 overflow-hidden rounded-[1.5rem] rounded-tl-[5rem] border border-white/10 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)] sm:aspect-[5/4] lg:aspect-4/5"
              style={{ perspective: "900px" }}
              aria-hidden
            >
              {/* Background of each sign style, cross-fading */}
              {reasons.map((r, i) => (
                <div
                  key={r.title}
                  className={`absolute inset-0 transition-opacity duration-700 ${faceBg[r.look]} ${
                    i === active ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
              {/* Wall-wash light spilling from the sign */}
              <div className="absolute inset-0 bg-[radial-gradient(60%_40%_at_50%_45%,rgb(255_255_255/0.07),transparent_70%)]" />

              <Bolt className="left-5 top-5" />
              <Bolt className="right-5 top-5" />
              <Bolt className="bottom-5 left-5" />
              <Bolt className="bottom-5 right-5" />

              {/* Lettering flips over like a rotating sign */}
              {reasons.map((r, i) => {
                const d = i - active;
                return (
                  <div
                    key={r.title}
                    className="absolute inset-x-0 top-0 grid h-[78%] place-items-center px-6 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      transform: d === 0 ? "rotateX(0deg)" : `rotateX(${d < 0 ? 90 : -90}deg)`,
                      opacity: d === 0 ? 1 : 0,
                      backfaceVisibility: "hidden",
                    }}
                  >
                    <SignFace sign={r.sign} look={r.look} scale={r.scale} />
                  </div>
                );
              })}

              {/* Caption strip */}
              <div className="absolute inset-x-5 bottom-10 z-10 flex items-center justify-between gap-4 sm:inset-x-8">
                <p key={active} className="animate-fade-up">
                  <span className="block font-display text-xs font-bold uppercase tracking-[0.25em] text-neon-400">
                    Reason {pad(active + 1)}
                  </span>
                  <span className="mt-1 block font-display text-lg font-bold text-white sm:text-xl">
                    {current.title}
                  </span>
                </p>
                <span className="flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white/80 backdrop-blur">
                  <span className="size-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
                  Lit
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Reasons */}
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-neon-400">
            <span className="neon-line w-8" />
            The Highflyer difference
          </p>
          <h2 className="mt-4 text-3xl font-bold leading-tight neon-tube sm:text-4xl lg:text-5xl">
            Why Choose Highflyer Signs?
          </h2>

          <ol className="mt-10">
            {reasons.map((r, i) => {
              const Icon = icons[i];
              const on = i === active;
              return (
                <li key={r.title} className="relative">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    aria-pressed={on}
                    className="group flex w-full items-start gap-5 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-400 sm:gap-6 sm:py-6"
                  >
                    <span
                      className={`w-8 shrink-0 pt-3 font-display text-sm font-extrabold transition-colors duration-500 ${
                        on ? "text-neon-400" : "text-ink-600"
                      }`}
                    >
                      {pad(i + 1)}
                    </span>
                    <span
                      className={`grid size-12 shrink-0 place-items-center rounded-full border text-xl transition-all duration-500 ${
                        on
                          ? "border-neon-400 bg-neon-500/10 text-neon-300 shadow-[0_0_16px_-2px_rgb(85_197_208/0.5)]"
                          : "border-white/10 text-ink-400 group-hover:border-white/30"
                      }`}
                    >
                      <Icon aria-hidden />
                    </span>
                    <span
                      className={`flex-1 transition-all duration-500 ${on ? "translate-x-1" : "opacity-60 group-hover:opacity-90"}`}
                    >
                      <span className="block text-lg font-bold text-white sm:text-xl">{r.title}</span>
                      <span className="mt-1 block text-[15px] leading-relaxed text-ink-300">{r.text}</span>
                    </span>
                  </button>

                  {/* Divider; under the active row it fills with neon as the timer runs */}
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
          </ol>
        </div>
      </div>
    </section>
  );
}
