"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FiArrowRight, FiMapPin } from "react-icons/fi";
import SectionHeading from "@/components/ui/SectionHeading";
import { btnOutlineLight } from "@/components/ui/buttons";
import { projects } from "@/lib/data";

const AUTOPLAY_MS = 5000;
const pad = (n: number) => String(n).padStart(2, "0");

export default function ProjectsSection() {
  const n = projects.length;
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = rowRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const autoplay = !reduced;
  const paused = hovering || !inView;

  return (
    <section id="portfolio" className="relative overflow-hidden bg-ink-950 py-24 sm:py-32">
      <div className="bg-grid pointer-events-none absolute inset-0 mask-[radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="pointer-events-none absolute -right-40 top-20 size-[30rem] rounded-full bg-neon-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Our work"
            title="Recently Completed Signage Projects in Bangalore"
            description="Real installations for retail, corporate, hospitality and commercial clients."
          />
          <div className="flex items-center gap-6">
            <p className="font-display text-sm font-bold tracking-widest text-ink-400" aria-hidden>
              <span className="text-3xl text-white">{pad(active + 1)}</span> / {pad(n)}
            </p>
            <Link href="/projects" className={btnOutlineLight}>
              View All Projects <FiArrowRight aria-hidden />
            </Link>
          </div>
        </div>

        {/* Expanding panel gallery: vertical stack on mobile, strips side by side on large screens */}
        <div
          ref={rowRef}
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          className="mt-14 flex flex-col gap-2.5 lg:h-[36rem] lg:flex-row lg:gap-3"
        >
          {projects.map((p, i) => {
            const open = i === active;
            return (
              <article
                key={p.title}
                onMouseEnter={() => setActive(i)}
                className={`group relative min-w-0 overflow-hidden rounded-[1.25rem] border transition-[flex-grow,height,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:h-auto ${
                  open
                    ? "h-[26rem] border-neon-500/50 sm:h-[30rem] lg:grow-[7]"
                    : "h-16 border-white/10 hover:border-white/25 lg:grow"
                } lg:basis-0`}
              >
                {/* Whole panel is the control */}
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  aria-expanded={open}
                  aria-controls={`project-${i}`}
                  aria-label={`${pad(i + 1)}: ${p.title}, ${p.location}`}
                  className="absolute inset-0 z-20 cursor-pointer rounded-[1.25rem] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-neon-400"
                />

                <Image
                  src={p.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className={`object-cover transition-[transform,filter] duration-1000 ease-out ${
                    open ? "scale-100" : "scale-125 brightness-[0.35] grayscale"
                  }`}
                />
                <div
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    open
                      ? "bg-linear-to-t from-ink-950 via-ink-950/40 to-ink-950/10"
                      : "bg-ink-950/40"
                  }`}
                />

                {/* Autoplay progress: neon line along the top of the open panel */}
                {open && autoplay && (
                  <span
                    key={active}
                    aria-hidden
                    onAnimationEnd={() => setActive((a) => (a + 1) % n)}
                    className="neon-line absolute inset-x-0 top-0 z-10 origin-left"
                    style={{
                      animation: `progress ${AUTOPLAY_MS}ms linear forwards`,
                      animationPlayState: paused ? "paused" : "running",
                    }}
                  />
                )}

                {/* Closed label: horizontal row on mobile */}
                <div
                  aria-hidden
                  className={`absolute inset-0 flex items-center gap-4 px-5 transition-opacity duration-300 lg:hidden ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                >
                  <span className="font-display text-sm font-extrabold text-neon-400">{pad(i + 1)}</span>
                  <span className="truncate font-semibold text-white">{p.title}</span>
                  <span className="ml-auto shrink-0 text-xs text-ink-300">{p.location}</span>
                </div>

                {/* Closed label: vertical strip on large screens */}
                <div
                  aria-hidden
                  className={`absolute inset-0 hidden flex-col items-center justify-between py-6 transition-opacity duration-300 lg:flex ${
                    open ? "opacity-0" : "opacity-100 delay-300"
                  }`}
                >
                  <span className="font-display text-sm font-extrabold text-neon-400">{pad(i + 1)}</span>
                  <span className="rotate-180 whitespace-nowrap font-display text-base font-bold tracking-wide text-white [writing-mode:vertical-rl]">
                    {p.title}
                  </span>
                  <span className="size-1.5 rounded-full bg-white/40 transition-colors group-hover:bg-neon-400" />
                </div>

                {/* Open content */}
                <div
                  id={`project-${i}`}
                  className={`pointer-events-none absolute inset-0 flex flex-col justify-between p-6 sm:p-8 lg:p-10 ${
                    open ? "visible" : "invisible"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`neon-outline font-display text-7xl font-extrabold leading-none transition-all duration-700 sm:text-8xl ${
                      open ? "translate-y-0 opacity-100 delay-300" : "-translate-y-6 opacity-0"
                    }`}
                  >
                    {pad(i + 1)}
                  </span>

                  <div className="max-w-xl lg:w-[30rem]">
                    <p
                      className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold transition-all duration-700 ${
                        open ? "translate-y-0 opacity-100 delay-300" : "translate-y-6 opacity-0"
                      }`}
                    >
                      <span className="rounded-full border border-neon-500/40 bg-ink-950/60 px-3 py-1 uppercase tracking-wider text-neon-300 backdrop-blur-md">
                        {p.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-white/85">
                        <FiMapPin aria-hidden className="text-neon-400" /> {p.location}
                      </span>
                    </p>
                    <h3
                      className={`mt-4 text-2xl font-extrabold leading-tight text-white transition-all duration-700 sm:text-4xl ${
                        open ? "translate-y-0 opacity-100 delay-[400ms]" : "translate-y-6 opacity-0"
                      }`}
                    >
                      {p.title}
                    </h3>
                    <p
                      className={`mt-3 text-sm leading-relaxed text-white/75 transition-all duration-700 sm:text-base ${
                        open ? "translate-y-0 opacity-100 delay-500" : "translate-y-6 opacity-0"
                      }`}
                    >
                      {p.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
