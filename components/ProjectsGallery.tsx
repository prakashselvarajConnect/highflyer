"use client";

import Image from "next/image";
import { useState } from "react";
import { FiMapPin } from "react-icons/fi";
import { projectCategories, projects } from "@/lib/data";

type Filter = (typeof projectCategories)[number];

// Repeating mix of photo shapes gives the masonry its staggered rhythm.
const shapes = ["aspect-4/5", "aspect-4/3", "aspect-square", "aspect-3/4", "aspect-4/3", "aspect-4/5"];
const pad = (n: number) => String(n).padStart(2, "0");

/** Filterable masonry gallery of every project, used on /projects. */
export default function ProjectsGallery() {
  const [active, setActive] = useState<Filter>("All");
  const visible = active === "All" ? projects : projects.filter((p) => p.category === active);
  const count = (c: Filter) => (c === "All" ? projects.length : projects.filter((p) => p.category === c).length);

  return (
    <>
      <div className="flex flex-wrap gap-2 sm:gap-3" role="group" aria-label="Filter projects by category">
        {projectCategories.map((cat) => {
          const isActive = active === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                isActive
                  ? "bg-neon-500 text-ink-950 shadow-[0_0_12px_rgb(85_197_208/0.25)]"
                  : "border border-white/10 text-ink-300 hover:border-white/30 hover:text-white"
              }`}
            >
              {cat}
              <span className={`text-xs ${isActive ? "text-ink-950/70" : "text-ink-400"}`}>{count(cat)}</span>
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-sm text-ink-400" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
        {active !== "All" && ` in ${active}`}
      </p>

      {/* Masonry: CSS columns so photos of different heights interlock */}
      <div key={active} className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3 lg:gap-6">
        {visible.map((p, i) => {
          const n = projects.indexOf(p);
          return (
            <figure
              key={p.title}
              className="group relative mb-5 animate-fade-up break-inside-avoid overflow-hidden rounded-[1.25rem] lg:mb-6"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className={`relative ${shapes[n % shapes.length]}`}>
                <Image
                  src={p.image}
                  alt={`${p.title}, ${p.location}: ${p.description}`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-ink-950 via-ink-950/30 to-transparent transition-opacity duration-500 lg:opacity-80 lg:group-hover:opacity-100" />

              {/* Neon frame that draws in on hover */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-[1.25rem] ring-1 ring-white/10 transition-all duration-500 group-hover:ring-neon-400/60 group-hover:shadow-[inset_0_0_30px_-12px_rgb(85_197_208/0.6)]"
              />

              <span
                aria-hidden
                className="neon-outline absolute right-5 top-4 font-display text-5xl font-extrabold leading-none opacity-70 transition-all duration-500 group-hover:-translate-y-1 group-hover:opacity-100"
              >
                {pad(n + 1)}
              </span>

              <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold">
                  <span className="rounded-full border border-neon-500/40 bg-ink-950/60 px-3 py-1 uppercase tracking-wider text-neon-300 backdrop-blur-md">
                    {p.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-white/85">
                    <FiMapPin aria-hidden className="text-neon-400" /> {p.location}
                  </span>
                </p>
                <h2 className="mt-3 text-xl font-bold text-white sm:text-2xl">{p.title}</h2>
                {/* Always visible on touch screens; slides open on hover on large screens */}
                <div className="grid transition-[grid-template-rows,opacity] duration-500 lg:grid-rows-[0fr] lg:opacity-0 lg:group-hover:grid-rows-[1fr] lg:group-hover:opacity-100">
                  <p className="overflow-hidden pt-2 text-sm leading-relaxed text-white/75">{p.description}</p>
                </div>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </>
  );
}
