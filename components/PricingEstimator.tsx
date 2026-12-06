"use client";

import { useId, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiArrowRight, FiChevronDown } from "react-icons/fi";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { btnPrimary } from "@/components/ui/buttons";
import { pricing } from "@/lib/data";
import { site } from "@/lib/site";

type TypeId = (typeof pricing.types)[number]["id"];
type LightingId = (typeof pricing.lighting)[number]["id"];
type HeightId = (typeof pricing.heights)[number]["id"];

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const roundTo25 = (n: number) => Math.round(n / 25) * 25;
const fmtArea = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: 1 });

const field =
  "w-full rounded-xl border border-white/10 bg-ink-950/60 px-4 py-3.5 text-base text-white outline-none transition-colors placeholder:text-ink-400 focus:border-neon-500 focus:ring-2 focus:ring-neon-500/25";
const label = "mb-2 block text-sm font-semibold text-white";

function Select({
  id,
  value,
  onChange,
  options,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly { id: string; label: string }[];
}) {
  return (
    <div className="relative">
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={`${field} appearance-none pr-11`}>
        {options.map((o) => (
          <option key={o.id} value={o.id} className="bg-ink-900">
            {o.label}
          </option>
        ))}
      </select>
      <FiChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-300" />
    </div>
  );
}

/** Positive number from a text field, or null while it's empty / invalid. */
const parse = (v: string) => {
  const n = Number(v);
  return v.trim() !== "" && Number.isFinite(n) && n > 0 ? n : null;
};

export default function PricingEstimator() {
  const uid = useId();
  const [typeId, setTypeId] = useState<TypeId>(pricing.types[0].id);
  const [width, setWidth] = useState("10");
  const [height, setHeight] = useState("3");
  const [lightingId, setLightingId] = useState<LightingId>("front");
  const [qty, setQty] = useState("1");
  const [heightId, setHeightId] = useState<HeightId>("ground");

  const type = pricing.types.find((t) => t.id === typeId)!;
  const lighting = pricing.lighting.find((l) => l.id === lightingId)!;
  const install = pricing.heights.find((h) => h.id === heightId)!;

  const w = parse(width);
  const h = parse(height);
  const q = parse(qty);
  const area = w && h ? w * h : null;
  const count = q ? Math.max(1, Math.round(q)) : null;

  let low: number | null = null;
  let high: number | null = null;
  if (area && count) {
    const base = area * type.rate * (type.lit ? lighting.factor : 1) * install.factor * count;
    low = Math.max(pricing.minimumCharge, roundTo25(base * (1 - pricing.rangeLow)));
    high = Math.max(low, roundTo25(base * (1 + pricing.rangeHigh)));
  }

  const summary = [
    `Hi ${site.shortName}, I'd like a quote for:`,
    `• ${type.label}`,
    `• Size: ${width || "?"} ft × ${height || "?"} ft${area ? ` (${fmtArea(area)} sq. ft.)` : ""}`,
    type.lit ? `• Lighting: ${lighting.label}` : null,
    `• Quantity: ${count ?? "?"}`,
    `• Installation: ${install.label}`,
    low && high ? `• Website estimate: ${inr(low)} – ${inr(high)}` : null,
  ]
    .filter(Boolean)
    .join("\n");
  const whatsappHref = `https://wa.me/${site.phone.replace(/\D/g, "")}?text=${encodeURIComponent(summary)}`;

  return (
    <section id="pricing" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="absolute -left-40 top-1/3 size-112 rounded-full bg-neon-500/6 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          align="left"
          eyebrow="Sign board pricing guide"
          title="Estimate Your Signage Budget"
          description="Get a quick idea of board size and budget. Final pricing is confirmed after a free site survey."
        />

        <div className="mt-14 grid gap-6 lg:mt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
          {/* Inputs */}
          <Reveal>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="grid gap-6 rounded-card border border-white/10 bg-ink-900/70 p-6 sm:grid-cols-2 sm:p-8"
            >
              <div className="sm:col-span-2">
                <label htmlFor={`${uid}-type`} className={label}>
                  Signage type
                </label>
                <Select id={`${uid}-type`} value={typeId} onChange={(v) => setTypeId(v as TypeId)} options={pricing.types} />
              </div>

              <div>
                <label htmlFor={`${uid}-w`} className={label}>
                  Width (feet)
                </label>
                <input
                  id={`${uid}-w`}
                  type="number"
                  inputMode="decimal"
                  min={0.5}
                  step={0.5}
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                  className={field}
                  placeholder="e.g. 10"
                />
              </div>
              <div>
                <label htmlFor={`${uid}-h`} className={label}>
                  Height (feet)
                </label>
                <input
                  id={`${uid}-h`}
                  type="number"
                  inputMode="decimal"
                  min={0.5}
                  step={0.5}
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className={field}
                  placeholder="e.g. 3"
                />
              </div>

              <fieldset className="sm:col-span-2" disabled={!type.lit}>
                <legend className={label}>
                  Lighting
                  {!type.lit && <span className="ml-2 font-normal text-ink-400">(not applicable to digital displays)</span>}
                </legend>
                <div className={`flex flex-wrap gap-3 ${type.lit ? "" : "opacity-40"}`}>
                  {pricing.lighting.map((l) => (
                    <label key={l.id} className="cursor-pointer">
                      <input
                        type="radio"
                        name={`${uid}-lighting`}
                        value={l.id}
                        checked={lightingId === l.id}
                        onChange={() => setLightingId(l.id)}
                        className="peer sr-only"
                      />
                      <span className="inline-block rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-ink-300 transition-colors hover:border-white/40 hover:text-white peer-checked:border-neon-400 peer-checked:bg-neon-500/10 peer-checked:text-neon-300 peer-focus-visible:ring-2 peer-focus-visible:ring-neon-400">
                        {l.label}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div>
                <label htmlFor={`${uid}-q`} className={label}>
                  Quantity
                </label>
                <input
                  id={`${uid}-q`}
                  type="number"
                  inputMode="numeric"
                  min={1}
                  step={1}
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                  className={field}
                />
              </div>
              <div>
                <label htmlFor={`${uid}-ht`} className={label}>
                  Installation height
                </label>
                <Select
                  id={`${uid}-ht`}
                  value={heightId}
                  onChange={(v) => setHeightId(v as HeightId)}
                  options={pricing.heights}
                />
              </div>
            </form>
          </Reveal>

          {/* Result */}
          <Reveal delay={120}>
            <div className="relative flex h-full flex-col justify-center overflow-hidden rounded-card border border-neon-500/25 bg-linear-to-br from-ink-700 via-ink-800 to-ink-900 p-6 sm:p-10">
              <div aria-hidden className="absolute -right-24 -top-24 size-72 rounded-full bg-neon-500/12 blur-3xl" />

              <div aria-live="polite" className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-neon-400">Estimated board area</p>
                <p className="mt-2 font-display text-5xl font-extrabold text-white sm:text-6xl">
                  {area ? `${fmtArea(area)} sq. ft.` : "—"}
                </p>
                {area && count && count > 1 && (
                  <p className="mt-1 text-sm text-ink-300">
                    × {count} boards = {fmtArea(area * count)} sq. ft. in total
                  </p>
                )}

                <p className="mt-8 text-xs font-bold uppercase tracking-[0.25em] text-neon-400">Indicative budget</p>
                <p className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
                  {low && high ? (
                    <>
                      {inr(low)} <span className="text-ink-400">–</span> {inr(high)}
                    </>
                  ) : (
                    <span className="text-ink-400">Enter size and quantity</span>
                  )}
                </p>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-ink-300">
                  Indicative range including fabrication and standard installation. GST, structure and electrical work
                  extra if required.
                </p>
              </div>

              <div className="relative mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#quote" className={btnPrimary}>
                  Send for Exact Quote <FiArrowRight aria-hidden />
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25d366] px-7 py-3.5 text-sm font-bold tracking-wide text-ink-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3ee07a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25d366]"
                >
                  <FaWhatsapp aria-hidden className="text-lg" /> WhatsApp this
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
