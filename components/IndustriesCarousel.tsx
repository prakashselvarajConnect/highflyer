"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import SignFace, { faceBg } from "@/components/ui/SignFace";
import { industries } from "@/lib/data";

const AUTOPLAY_MS = 3200;

/*
 * Position of a card by its distance from the active one (0 = front).
 * 7 cards show: the front one plus 3 on each side; anything further is hidden.
 */
const X = [0, 56, 98, 130, 150]; // % of card width
const Z = [0, -150, -280, -390, -460]; // px
const ROT = [0, 30, 42, 50, 55]; // deg
const BLUR = [0, 2, 4, 6, 8]; // px
const OPACITY = [1, 0.8, 0.55, 0.32, 0];
const SCALE = [1, 0.93, 0.86, 0.8, 0.76];
const MAX = X.length - 1;

function cardStyle(d: number): CSSProperties {
  const a = Math.min(Math.abs(d), MAX);
  const s = Math.sign(d);
  return {
    transform: `translateX(${s * X[a]}%) translateZ(${Z[a]}px) rotateY(${-s * ROT[a]}deg) scale(${SCALE[a]})`,
    filter: a ? `blur(${BLUR[a]}px) brightness(${1 - a * 0.15})` : "none",
    opacity: OPACITY[a],
    zIndex: 10 - a,
  };
}

export default function IndustriesCarousel() {
  const n = industries.length;
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragX = useRef<number | null>(null);
  // Direction of the last move, and each card's previous offset (to spot wrap-around jumps)
  const [dir, setDir] = useState(1);
  const prevOffsets = useRef<number[]>([]);

  const go = (i: number) => {
    const next = ((i % n) + n) % n;
    let delta = (next - active + n) % n;
    if (delta > n / 2) delta -= n;
    if (delta) setDir(Math.sign(delta));
    setActive(next);
  };

  /** Signed distance of card i from the front; the card exactly opposite exits on the side we're moving away from. */
  const offsetOf = (i: number) => {
    let d = (i - active + n) % n;
    if (d > n / 2 || (d === n / 2 && dir > 0)) d -= n;
    return d;
  };
  const offsets = industries.map((_, i) => offsetOf(i));
  useEffect(() => {
    prevOffsets.current = offsets;
  });
  const paused = hovered || focused || !inView || reduced;

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Advance one card at a time; restarts after every manual move.
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => {
      setDir(1);
      setActive((a) => (a + 1) % n);
    }, AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [active, paused, n]);

  const onPointerDown = (e: PointerEvent) => {
    dragX.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (dragX.current === null) return;
    const dx = e.clientX - dragX.current;
    dragX.current = null;
    if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
  };

  const arrow =
    "grid size-12 place-items-center rounded-full border border-white/15 text-xl text-white transition-colors hover:border-neon-400 hover:text-neon-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-400";

  return (
    <section id="industries" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading align="left" eyebrow="Built for every business" title="Signage Solutions for Every Industry" />
          <Reveal delay={120} className="flex items-center gap-3">
            <button type="button" onClick={() => go(active - 1)} aria-label="Previous industry" className={arrow}>
              <FiChevronLeft aria-hidden />
            </button>
            <button type="button" onClick={() => go(active + 1)} aria-label="Next industry" className={arrow}>
              <FiChevronRight aria-hidden />
            </button>
          </Reveal>
        </div>
      </div>

      {/* 3D stage */}
      <div
        ref={stageRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Industries we serve"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(active + 1);
          else if (e.key === "ArrowLeft") go(active - 1);
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (dragX.current = null)}
        className="mt-14 touch-pan-y outline-none sm:mt-16"
        style={{ perspective: "1400px" }}
      >
        <div
          className="relative mx-auto aspect-5/4 w-[min(72vw,24rem)]"
          style={{ transformStyle: "preserve-3d" }}
          aria-live={paused ? "polite" : "off"}
        >
          {industries.map((ind, i) => {
            const d = offsets[i];
            const prev = prevOffsets.current[i];
            // A card wrapping from one end of the stack to the other jumps there unseen instead of flying across
            const jump = prev !== undefined && Math.abs(d - prev) > 2;
            const isActive = d === 0;
            return (
              <article
                key={ind.title}
                aria-hidden={!isActive}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${n}: ${ind.title}`}
                onClick={() => !isActive && go(i)}
                className={`@container absolute inset-0 overflow-hidden rounded-card border ${jump ? "" : "transition-[transform,filter,opacity]"} duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${faceBg[ind.look]} ${
                  isActive
                    ? "border-neon-500/50 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8),0_0_24px_-8px_rgb(85_197_208/0.35)]"
                    : "cursor-pointer border-white/10 shadow-[0_20px_40px_-20px_rgb(0_0_0/0.8)]"
                }`}
                style={cardStyle(d)}
              >
                {ind.look === "red-box" && (
                  <div
                    aria-hidden
                    className="absolute inset-0 opacity-30"
                    style={{
                      backgroundImage:
                        "linear-gradient(90deg, transparent 32%, rgb(255 255 255 / 0.12) 32%, rgb(255 255 255 / 0.12) 33%, transparent 33%, transparent 65%, rgb(255 255 255 / 0.12) 65%, rgb(255 255 255 / 0.12) 66%, transparent 66%)",
                    }}
                  />
                )}
                <div className="absolute inset-x-0 top-0 grid h-[68%] place-items-center px-4">
                  <SignFace sign={ind.sign} look={ind.look} />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 via-black/70 to-transparent px-6 pb-6 pt-14">
                  <h3 className="text-xl font-bold text-white sm:text-2xl">{ind.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/75 sm:text-[15px]">{ind.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Progress dots */}
      <div className="mt-12 flex justify-center gap-2.5">
        {industries.map((ind, i) => (
          <button
            key={ind.title}
            type="button"
            onClick={() => go(i)}
            aria-label={`Show ${ind.title}`}
            aria-current={i === active}
            className={`h-2 rounded-full transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-400 ${
              i === active ? "w-8 bg-neon-400" : "w-2 bg-white/20 hover:bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
