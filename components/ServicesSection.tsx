"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { btnOutlineNeon } from "@/components/ui/buttons";
import { services } from "@/lib/data";

/**
 * Interactive services showcase.
 * Left: a panel listing every service. Hovering (or focusing / tapping) a row
 * highlights it, opens its description and swaps the photo on the right.
 * Right: stacked photos, as tall as the list. The active one wipes in from the
 * bottom over the previous one.
 */
export default function ServicesSection() {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <section id="services" className="relative overflow-hidden bg-ink-900 py-24 sm:py-32">
      <div aria-hidden className="absolute -right-40 top-1/4 size-144 rounded-full bg-neon-500/6 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header: title left, intro + CTA right */}
        <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <SectionHeading
            align="left"
            eyebrow="Explore our expertise"
            title={
              <>
                Custom Signage Solutions in <span className="text-neon-400">Bangalore</span>
              </>
            }
          />
          <Reveal delay={120}>
            <p className="text-base leading-relaxed text-ink-300 sm:text-lg">
              From storefront signs to complete commercial building branding — every board is designed, fabricated
              and installed by our own team.
            </p>
            <Link href="/services" className={`${btnOutlineNeon} mt-6`}>
              Explore all services <FiArrowRight aria-hidden />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 lg:mt-16 lg:grid-cols-[1fr_1.1fr] lg:gap-10">
          {/* Service list */}
          <Reveal className="lg:order-1">
            <ul
              className="divide-y divide-white/8 rounded-card border border-white/10 bg-ink-950/40 p-2 sm:p-3"
              aria-label="Our signage services"
            >
              {services.map((s, i) => {
                const isActive = i === active;
                const panelId = `service-panel-${s.slug}`;
                return (
                  <li key={s.slug} className="py-1 first:pt-0 last:pb-0">
                    <div
                      onMouseEnter={() => setActive(i)}
                      className={`rounded-xl transition-colors duration-300 ${
                        isActive ? "bg-white/5 ring-1 ring-neon-500/25" : "hover:bg-white/3"
                      }`}
                    >
                      <button
                        type="button"
                        onFocus={() => setActive(i)}
                        onClick={() => setActive(i)}
                        aria-expanded={isActive}
                        aria-controls={panelId}
                        className="group flex w-full items-center gap-4 px-4 py-4 text-left sm:gap-5 sm:px-5"
                      >
                        <span
                          className={`grid size-9 shrink-0 place-items-center rounded-lg font-display text-xs font-bold transition-colors duration-300 ${
                            isActive ? "bg-neon-500/15 text-neon-300" : "bg-white/5 text-ink-400"
                          }`}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`flex-1 font-display text-lg font-semibold transition-colors duration-300 sm:text-xl ${
                            isActive ? "text-white" : "text-ink-300 group-hover:text-white"
                          }`}
                        >
                          {s.title}
                        </span>
                        <FiArrowRight
                          aria-hidden
                          className={`shrink-0 text-lg transition-all duration-300 ${
                            isActive ? "translate-x-0 text-neon-400" : "-translate-x-1 text-ink-400 opacity-0 group-hover:opacity-100"
                          }`}
                        />
                      </button>

                      {/* Description: opens smoothly for the active row */}
                      <div
                        id={panelId}
                        className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                          isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="min-h-0 overflow-hidden">
                          <p className="pb-5 pl-[4.25rem] pr-5 text-[15px] leading-relaxed text-ink-300 sm:pl-[4.75rem]">
                            {s.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          {/* Photo stage: first on mobile, matches the list height on desktop */}
          <Reveal delay={120} className="-order-1 lg:order-2">
            <div className="relative aspect-4/3 overflow-hidden rounded-card bg-ink-950 ring-1 ring-white/10 lg:aspect-auto lg:h-full lg:min-h-112">
              {services.map((s, i) => {
                const isActive = i === active;
                return (
                  <div
                    key={s.slug}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-[clip-path] duration-700 ease-[cubic-bezier(0.77,0,0.18,1)] ${
                      isActive ? "z-10 [clip-path:inset(0_0_0_0)]" : "z-0 [clip-path:inset(100%_0_0_0)] delay-700"
                    }`}
                  >
                    <Image
                      src={s.image}
                      alt={s.title}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className={`object-cover transition-transform duration-1400 ease-out ${
                        isActive ? "scale-100" : "scale-115"
                      }`}
                    />
                  </div>
                );
              })}

              <div className="absolute inset-0 z-20 bg-linear-to-t from-ink-950/95 via-ink-950/30 to-transparent" />

              <span
                key={`n-${current.slug}`}
                className="absolute right-6 top-5 z-30 animate-fade-up font-display text-5xl font-extrabold leading-none neon-outline sm:right-8 sm:top-7"
              >
                {String(active + 1).padStart(2, "0")}
              </span>

              <div key={current.slug} className="absolute inset-x-0 bottom-0 z-30 animate-fade-up p-6 sm:p-8">
                <span className="rounded-full border border-white/15 bg-ink-950/60 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-neon-300 backdrop-blur">
                  {current.tag}
                </span>
                <p className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">{current.title}</p>
                <Link
                  href={`/services#${current.slug}`}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-neon-300 transition-colors hover:text-white"
                >
                  Learn more <FiArrowUpRight aria-hidden />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
