"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { HiArrowsRightLeft } from "react-icons/hi2";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import StorefrontScene from "@/components/StorefrontScene";
import { transformation as t } from "@/lib/data";

/** Real photos when both are set, otherwise the illustrated storefront. */
const usePhotos = Boolean(t.before && t.after);

const clamp = (v: number) => Math.min(100, Math.max(0, v));

/**
 * Before / after comparison. Drag (mouse or touch), click anywhere, or use the
 * arrow keys on the handle to move the divider. The "before" photo sits on top
 * and is clipped to the left of the divider.
 */
export default function BeforeAfterSection() {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [touched, setTouched] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const moveTo = useCallback((clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos(clamp(((clientX - rect.left) / rect.width) * 100));
  }, []);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    setTouched(true);
    moveTo(e.clientX);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => dragging && moveTo(e.clientX);
  const stopDrag = () => setDragging(false);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2;
    const next: Record<string, number> = {
      ArrowLeft: pos - step,
      ArrowRight: pos + step,
      Home: 0,
      End: 100,
    };
    if (e.key in next) {
      e.preventDefault();
      setTouched(true);
      setPos(clamp(next[e.key]));
    }
  };

  // A gentle one-time sweep when the slider first comes into view, hinting that it can be dragged.
  useEffect(() => {
    const node = frameRef.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timers: number[] = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timers = [
          window.setTimeout(() => setPos((p) => (p === 50 ? 35 : p)), 600),
          window.setTimeout(() => setPos((p) => (p === 35 ? 65 : p)), 1300),
          window.setTimeout(() => setPos((p) => (p === 65 ? 50 : p)), 2000),
        ];
      },
      { threshold: 0.5 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  // Animate the hint sweep and clicks, but follow the pointer instantly while dragging.
  const animate = !dragging && !touched ? "duration-700 ease-in-out" : !dragging ? "duration-200 ease-out" : "duration-0";

  return (
    <section id="transformation" className="relative overflow-hidden py-24 sm:py-32">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="The transformation"
          title="From Ordinary Signage to Extraordinary Visibility"
          description="Drag the slider to compare a traditional 2D board with a premium 3D illuminated upgrade."
        />

        <Reveal className="mt-14 sm:mt-16">
          <div
            ref={frameRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={stopDrag}
            onPointerCancel={stopDrag}
            className={`relative mx-auto max-w-6xl touch-pan-y select-none overflow-hidden rounded-card bg-ink-900 ring-1 ring-white/10 ${usePhotos ? "aspect-4/3 sm:aspect-video" : "aspect-video"} ${
              dragging ? "cursor-grabbing" : "cursor-ew-resize"
            }`}
          >
            {/* After: full frame underneath */}
            {usePhotos ? (
              <Image
                src={t.after!}
                alt={t.afterAlt}
                fill
                sizes="(min-width: 1152px) 1152px, 100vw"
                draggable={false}
                className="pointer-events-none object-cover"
              />
            ) : (
              <StorefrontScene lit label={t.afterAlt} />
            )}

            {/* Before: same frame on top, clipped to the left of the divider */}
            <div
              className={`absolute inset-0 transition-[clip-path] ${animate}`}
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            >
              {usePhotos ? (
                <Image
                  src={t.before!}
                  alt={t.beforeAlt}
                  fill
                  sizes="(min-width: 1152px) 1152px, 100vw"
                  draggable={false}
                  className="pointer-events-none object-cover"
                />
              ) : (
                <StorefrontScene lit={false} label={t.beforeAlt} />
              )}
            </div>

            {/* Labels */}
            <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-ink-950/70 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-white backdrop-blur sm:left-5 sm:top-5 sm:text-xs">
              {t.beforeLabel}
            </span>
            <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-ink-950/70 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-white backdrop-blur sm:right-5 sm:top-5 sm:text-xs">
              {t.afterLabel}
            </span>

            {/* Divider + handle */}
            <div
              className={`absolute inset-y-0 -ml-px w-0.5 bg-white transition-[left] ${animate}`}
              style={{ left: `${pos}%` }}
            >
              <div
                role="slider"
                tabIndex={0}
                aria-label="Compare before and after"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(pos)}
                aria-valuetext={`${Math.round(pos)}% before`}
                onKeyDown={onKeyDown}
                className={`absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-xl text-ink-950 shadow-[0_2px_12px_rgb(0_0_0/0.35)] outline-none transition-transform focus-visible:ring-4 focus-visible:ring-neon-400/60 ${
                  dragging ? "scale-110" : "hover:scale-105"
                }`}
              >
                <HiArrowsRightLeft aria-hidden />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
