import Image from "next/image";
import { FiArrowUpRight, FiMail, FiPhoneCall } from "react-icons/fi";
import { btnOutlineLight, btnPrimary } from "@/components/ui/buttons";
import Reveal from "@/components/ui/Reveal";
import { images } from "@/lib/data";
import { site } from "@/lib/site";

export default function CTASection() {
  return (
    <section className="px-5 pb-24 sm:px-8 sm:pb-32">
      <Reveal className="mx-auto max-w-7xl">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-ink-950 px-6 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-24">
          <Image
            src={images.cta}
            alt=""
            fill
            sizes="(min-width: 1280px) 1280px, 100vw"
            className="-z-20 object-cover opacity-40"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink-950 via-ink-950/90 to-ink-950/40" />
          <div className="absolute -right-24 -top-24 -z-10 size-96 rounded-full bg-neon-500/25 blur-[100px]" />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-neon-400">Let&apos;s build your sign</p>
              <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                Looking for Professional <span className="text-neon-400 text-glow">Signage Solutions?</span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-300 sm:text-lg">
                Share your requirements and site photos. Our team will recommend the right signage,
                prepare a design concept and send a detailed quotation within 24 hours.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a href="#quote" className={btnPrimary}>
                  Get a Free Quote <FiArrowUpRight aria-hidden />
                </a>
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className={btnOutlineLight}>
                  <FiPhoneCall aria-hidden /> Call Us Now
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={`tel:${site.phone.replace(/\s/g, "")}`}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md transition-colors hover:border-neon-500/50"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-neon-500 text-xl text-ink-950">
                  <FiPhoneCall aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-ink-400">Call us</span>
                  <span className="block truncate font-display text-lg font-bold text-white">{site.phone}</span>
                </span>
              </a>
              <a
                href={`mailto:${site.email}`}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md transition-colors hover:border-neon-500/50"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white text-xl text-ink-950">
                  <FiMail aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-ink-400">Email us</span>
                  <span className="block truncate font-display text-lg font-bold text-white">{site.email}</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
