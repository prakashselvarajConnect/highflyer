"use client";

import { useEffect, useRef, useState } from "react";
import type { IconType } from "react-icons";
import { FiCamera, FiLayers, FiPenTool, FiShield, FiTool } from "react-icons/fi";
import { TbBuildingFactory2 } from "react-icons/tb";
import { processSteps } from "@/lib/data";

const stepIcons: IconType[] = [FiCamera, FiPenTool, FiLayers, TbBuildingFactory2, FiShield, FiTool];
const pad = (n: number) => String(n).padStart(2, "0");

/** Point of the viewport (fraction of its height) where a step "lights up". */
const TRIGGER = 0.55;

export default function WorkProcess() {
  const listRef = useRef<HTMLOListElement>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(-1);

  // Map scroll position to rail fill and the current step.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const list = listRef.current;
      if (!list) return;
      const line = window.innerHeight * TRIGGER;
      const r = list.getBoundingClientRect();
      setProgress(Math.min(1, Math.max(0, (line - r.top) / r.height)));
      let current = -1;
      stepRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < line) current = i;
      });
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const shown = Math.max(active, 0);

  return (
    <section id="process" className="relative bg-ink-900 bg-grid py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Pinned intro with live step counter */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-neon-400">
              <span className="neon-line w-8" />
              Precision at every step
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight neon-tube sm:text-4xl lg:text-5xl">
              From Concept to Installation
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-300 sm:text-lg">
              A complete signage journey under one roof.
            </p>

            <div className="mt-12 hidden lg:block" aria-hidden>
              <div className="flex items-end gap-5">
                <span
                  key={shown}
                  className="neon-outline animate-fade-up font-display text-[7.5rem] font-extrabold leading-[0.8]"
                >
                  {pad(shown + 1)}
                </span>
                <span className="pb-2 font-display text-lg font-bold text-ink-400">/ {pad(processSteps.length)}</span>
              </div>
              <p key={`t${shown}`} className="mt-5 animate-fade-up text-xl font-bold text-white">
                {processSteps[shown].title}
              </p>
              <div className="mt-6 flex gap-1.5">
                {processSteps.map((s, i) => (
                  <span
                    key={s.title}
                    className={`h-1 flex-1 rounded-full transition-colors duration-500 ${
                      i <= active ? "bg-neon-400 shadow-[0_0_8px_rgb(85_197_208/0.5)]" : "bg-white/10"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <ol ref={listRef} className="relative lg:col-span-7">
          {/* Rail: dim track with a neon fill that follows scroll */}
          <span aria-hidden className="absolute bottom-8 left-7 top-8 w-px bg-white/10 sm:left-8" />
          <span
            aria-hidden
            className="absolute left-7 top-8 w-px origin-top bg-linear-to-b from-neon-300 to-neon-500 shadow-[0_0_10px_rgb(85_197_208/0.7)] sm:left-8"
            style={{ height: `calc((100% - 4rem) * ${progress})` }}
          />

          {processSteps.map((step, i) => {
            const Icon = stepIcons[i];
            const lit = i <= active;
            return (
              <li
                key={step.title}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                className="relative flex gap-6 pb-14 last:pb-0 sm:gap-8 sm:pb-20"
              >
                <span
                  className={`relative z-10 grid size-14 shrink-0 place-items-center rounded-full border text-2xl transition-all duration-500 sm:size-16 ${
                    lit
                      ? "border-neon-400 bg-ink-950 text-neon-300 shadow-[0_0_0_6px_rgb(85_197_208/0.08),0_0_18px_rgb(85_197_208/0.45)]"
                      : "border-white/15 bg-ink-900 text-ink-400"
                  }`}
                >
                  <Icon aria-hidden />
                </span>

                <div
                  className={`relative flex-1 pt-2 transition-all duration-700 ${
                    lit ? "translate-x-0 opacity-100" : "translate-x-3 opacity-45"
                  }`}
                >
                  {/* Large ghost number behind the text */}
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute -top-6 right-0 font-display text-7xl font-extrabold leading-none transition-colors duration-700 sm:text-8xl ${
                      lit ? "text-neon-500/10" : "text-white/[0.03]"
                    }`}
                  >
                    {pad(i + 1)}
                  </span>
                  <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-neon-400">
                    Step {pad(i + 1)}
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">{step.title}</h3>
                  <p className="mt-2 max-w-md text-[15px] leading-relaxed text-ink-300 sm:text-base">
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
