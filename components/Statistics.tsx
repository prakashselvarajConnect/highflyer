"use client";

import { useEffect, useRef, useState } from "react";
import { stats, type Stat } from "@/lib/data";

/** Counts from 0 to the target value once the element becomes visible. */
function Counter({ value, suffix }: Pick<Stat, "value" | "suffix">) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        if (reduceMotion) {
          setDisplay(value);
          return;
        }

        const duration = 1800;
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
          setDisplay(Math.round(eased * value));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString("en-IN")}
      <span className="text-neon-400 text-glow">{suffix}</span>
    </span>
  );
}

export default function Statistics() {
  return (
    <section id="stats" aria-label="Company statistics" className="relative z-10 -mt-16 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-card neon-edge bg-ink-900/95 backdrop-blur">
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`relative flex flex-col px-6 py-8 text-center sm:px-8 sm:py-10 lg:text-left ${
                i % 2 === 0 ? "border-r border-white/10" : ""
              } ${i < 2 ? "border-b border-white/10 lg:border-b-0" : ""} ${
                i === 1 ? "lg:border-r" : ""
              }`}
            >
              <dt className="order-2 mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink-400 sm:text-sm sm:tracking-[0.12em]">
                {stat.label}
              </dt>
              <dd className="order-1 font-display text-3xl font-extrabold neon-tube sm:text-4xl lg:text-5xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
