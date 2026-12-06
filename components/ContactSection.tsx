"use client";

import { useId, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiChevronDown, FiMail, FiMapPin, FiPhone, FiUploadCloud } from "react-icons/fi";
import Reveal from "@/components/ui/Reveal";
import { pricing } from "@/lib/data";
import { site } from "@/lib/site";

const signageOptions = [
  ...pricing.types.map((t) => t.label),
  "ACP Cladding",
  "Pylon / Totem Sign",
  "Not sure yet",
];
const budgetOptions = [
  "Under ₹10,000",
  "₹10,000 – ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1 lakh",
  "Above ₹1 lakh",
  "Not sure yet",
];

const digits = site.phone.replace(/\D/g, "");
const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name}, ${site.address}`)}`;

const contacts = [
  { icon: FiPhone, label: <>Speak to our experts · {site.phone}</>, href: `tel:+${digits}` },
  { icon: FaWhatsapp, label: "Connect on WhatsApp", href: `https://wa.me/${digits}`, external: true },
  { icon: FiMail, label: site.email, href: `mailto:${site.email}` },
  { icon: FiMapPin, label: site.address, href: mapsHref, external: true },
];

const labelCls = "mb-2 block text-sm font-semibold text-ink-800";
const fieldCls =
  "w-full rounded-xl border border-ink-900/15 bg-white px-4 py-3.5 text-base text-ink-950 outline-none transition-[border-color,box-shadow] placeholder:text-ink-400 focus:border-neon-600 focus:ring-4 focus:ring-neon-500/20";

export default function ContactSection() {
  const uid = useId();
  const [fileName, setFileName] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = (e: { preventDefault(): void; currentTarget: HTMLFormElement }) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const lines = [
      `Hi ${site.shortName}, I'd like a custom quote.`,
      "",
      `Name: ${v("name")}`,
      `Phone: ${v("phone")}`,
      v("company") && `Company: ${v("company")}`,
      `Installation location: ${v("location")}`,
      v("type") && `Signage type: ${v("type")}`,
      v("size") && `Approx. dimensions: ${v("size")}`,
      v("budget") && `Estimated budget: ${v("budget")}`,
      v("email") && `Email: ${v("email")}`,
      v("details") && `\nRequirement: ${v("details")}`,
      fileName && `\n(I'll attach my logo / site photo "${fileName}" in this chat.)`,
    ].filter(Boolean);
    window.open(`https://wa.me/${digits}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
    setSent(true);
  };

  const id = (k: string) => `${uid}-${k}`;

  return (
    <section id="contact" className="scroll-mt-20 px-5 py-24 sm:px-8 sm:py-32">
      <Reveal className="mx-auto max-w-7xl">
        <div className="grid overflow-hidden rounded-4xl shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)] lg:grid-cols-[1fr_1.15fr]">
          {/* Left: pitch + direct contact */}
          <div className="relative isolate overflow-hidden bg-ink-800 px-6 py-12 sm:px-12 sm:py-16">
            <div aria-hidden className="absolute -left-24 -top-24 -z-10 size-80 rounded-full bg-neon-500/15 blur-[90px]" />
            <div aria-hidden className="bg-grid absolute inset-0 -z-10 opacity-60 mask-[linear-gradient(to_bottom,black,transparent_80%)]" />
            {/* Faint outlined word as a backdrop graphic */}
            <span
              aria-hidden
              className="neon-outline pointer-events-none absolute -bottom-6 -right-4 -z-10 font-display text-[7rem] font-extrabold leading-none opacity-20 sm:text-[9rem]"
            >
              Light
            </span>

            <p className="text-xs font-bold uppercase tracking-[0.25em] text-neon-400">Get in touch</p>
            <h2 className="mt-4 text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl">
              Let&apos;s Bring Your Brand to <span className="text-neon-300 text-glow">Light.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink-300 sm:text-lg">
              Tell us about your signage requirement. Our team will call you back within working hours with the right
              solution for your business.
            </p>

            <ul className="mt-10 space-y-3">
              {contacts.map(({ icon: Icon, label, href, external }) => (
                <li key={href}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4 rounded-2xl bg-ink-950/45 px-5 py-4 font-display font-bold text-white transition-all duration-300 hover:translate-x-1 hover:bg-ink-950/70 hover:shadow-[inset_3px_0_0_var(--color-neon-400)]"
                  >
                    <Icon aria-hidden className="shrink-0 text-lg text-neon-300 transition-transform group-hover:scale-110" />
                    <span className="min-w-0 wrap-break-word">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: quote form */}
          <div className="bg-paper px-6 py-12 sm:px-12 sm:py-14">
            <h3 id="quote" className="scroll-mt-28 text-2xl font-extrabold text-ink-950 sm:text-3xl">
              Get a Custom Quote
            </h3>

            <form onSubmit={onSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor={id("name")} className={labelCls}>
                  Your name <span className="text-red-600">*</span>
                </label>
                <input id={id("name")} name="name" required autoComplete="name" className={fieldCls} />
              </div>
              <div>
                <label htmlFor={id("phone")} className={labelCls}>
                  Phone number <span className="text-red-600">*</span>
                </label>
                <input
                  id={id("phone")}
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  pattern="[+0-9 ()\-]{10,}"
                  title="Enter a valid phone number"
                  className={fieldCls}
                />
              </div>
              <div>
                <label htmlFor={id("company")} className={labelCls}>
                  Company name
                </label>
                <input id={id("company")} name="company" autoComplete="organization" className={fieldCls} />
              </div>
              <div>
                <label htmlFor={id("location")} className={labelCls}>
                  Installation location <span className="text-red-600">*</span>
                </label>
                <input id={id("location")} name="location" required placeholder="e.g. Jayanagar" className={fieldCls} />
              </div>
              <div>
                <label htmlFor={id("type")} className={labelCls}>
                  Signage type
                </label>
                <div className="relative">
                  <select id={id("type")} name="type" defaultValue="" className={`${fieldCls} appearance-none pr-11`}>
                    <option value="">Select signage type</option>
                    {signageOptions.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                  <FiChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-600" />
                </div>
              </div>
              <div>
                <label htmlFor={id("size")} className={labelCls}>
                  Approx. dimensions
                </label>
                <input id={id("size")} name="size" placeholder="e.g. 12 × 3 ft" className={fieldCls} />
              </div>
              <div>
                <label htmlFor={id("budget")} className={labelCls}>
                  Estimated budget
                </label>
                <div className="relative">
                  <select id={id("budget")} name="budget" defaultValue="" className={`${fieldCls} appearance-none pr-11`}>
                    <option value="">Select</option>
                    {budgetOptions.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                  <FiChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-600" />
                </div>
              </div>
              <div>
                <label htmlFor={id("email")} className={labelCls}>
                  Email
                </label>
                <input id={id("email")} name="email" type="email" autoComplete="email" className={fieldCls} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor={id("details")} className={labelCls}>
                  Describe your requirement
                </label>
                <textarea id={id("details")} name="details" rows={4} className={`${fieldCls} resize-y`} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor={id("file")} className={labelCls}>
                  Upload logo / site photo (optional)
                </label>
                <label
                  htmlFor={id("file")}
                  className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-ink-900/25 bg-white px-4 py-4 text-ink-600 transition-colors hover:border-neon-600 hover:bg-neon-500/5 has-focus-visible:ring-4 has-focus-visible:ring-neon-500/20"
                >
                  <FiUploadCloud aria-hidden className="shrink-0 text-xl text-neon-600" />
                  <span className="min-w-0 truncate">
                    {fileName || (
                      <>
                        <span className="font-semibold text-ink-950">Choose a file</span> (image or PDF)
                      </>
                    )}
                  </span>
                  <input
                    id={id("file")}
                    name="file"
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
                    className="sr-only"
                  />
                </label>
                <p className="mt-2 text-xs text-ink-600">
                  WhatsApp can&apos;t receive files from a website. Attach it in the chat that opens.
                </p>
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex items-center justify-center gap-2.5 rounded-full bg-ink-800 px-7 py-4 font-display text-base font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink-700 hover:shadow-[0_12px_30px_-12px_rgb(18_54_64/0.8)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink-800 sm:col-span-2"
              >
                Request My Quote on WhatsApp <FaWhatsapp aria-hidden className="text-xl" />
              </button>
              {sent && (
                <p role="status" className="text-center text-sm text-ink-600 sm:col-span-2">
                  WhatsApp opened with your details. Just press send. Nothing happened?{" "}
                  <a href={`tel:+${digits}`} className="font-semibold text-ink-950 underline">
                    Call {site.phone}
                  </a>
                </p>
              )}
            </form>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
