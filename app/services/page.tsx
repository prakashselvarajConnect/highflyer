import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiCheck, FiChevronRight } from "react-icons/fi";
import CTASection from "@/components/CTASection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import WorkProcess from "@/components/WorkProcess";
import NeonDivider from "@/components/ui/NeonDivider";
import Reveal from "@/components/ui/Reveal";
import { btnOutlineNeon, btnPrimary } from "@/components/ui/buttons";
import { services } from "@/lib/data";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Signage Services in Bangalore | ${site.name}`,
  description:
    "LED sign boards, 3D acrylic letters, neon signage, ACP signage, glow sign boards and digital displays: designed, fabricated and installed by our own team.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Page banner */}
        <section className="relative isolate overflow-hidden bg-ink-950 pb-20 pt-40 sm:pb-24 sm:pt-48">
          <Image
            src={services[2].image}
            alt=""
            fill
            preload
            sizes="100vw"
            className="-z-20 object-cover opacity-40"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink-950 via-ink-950/85 to-ink-950/50" />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink-950 to-transparent" />
          <div className="bg-grid absolute inset-0 -z-10 opacity-50 mask-[linear-gradient(to_right,black,transparent_70%)]" />

          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <nav aria-label="Breadcrumb" className="animate-fade-up">
              <ol className="flex items-center gap-2 text-sm font-semibold text-ink-300">
                <li>
                  <Link href="/" className="transition-colors hover:text-neon-400">
                    Home
                  </Link>
                </li>
                <li aria-hidden>
                  <FiChevronRight />
                </li>
                <li aria-current="page" className="text-neon-400">
                  Services
                </li>
              </ol>
            </nav>
            <h1 className="mt-6 max-w-3xl animate-fade-up text-4xl font-extrabold leading-tight neon-tube [animation-delay:120ms] sm:text-5xl lg:text-6xl">
              Our Signage <span className="text-neon-400 text-glow">Services</span>
            </h1>
            <p className="mt-6 max-w-2xl animate-fade-up text-base leading-relaxed text-ink-300 [animation-delay:240ms] sm:text-lg">
              From storefront signs to complete commercial building branding — every board is designed, fabricated
              and installed by our own team in Bangalore.
            </p>

            {/* Jump links to each service */}
            <ul className="mt-10 flex animate-fade-up flex-wrap gap-3 [animation-delay:360ms]">
              {services.map((s) => (
                <li key={s.slug}>
                  <a
                    href={`#${s.slug}`}
                    className="inline-block rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-ink-300 backdrop-blur transition-all hover:border-neon-400 hover:text-white hover:shadow-[0_0_10px_-2px_rgb(85_197_208/0.35)]"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <NeonDivider />

        {/* One row per service, photo side alternating */}
        <section aria-label="Service details" className="py-24 sm:py-32">
          <div className="mx-auto max-w-7xl space-y-24 px-5 sm:space-y-32 sm:px-8">
            {services.map((s, i) => {
              const flip = i % 2 === 1;
              return (
                <article
                  key={s.slug}
                  id={s.slug}
                  className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-16"
                >
                  <Reveal className={flip ? "lg:order-2" : ""}>
                    <div className="group neon-edge relative aspect-[4/3] overflow-hidden rounded-card">
                      <Image
                        src={s.image}
                        alt={s.title}
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-ink-950/70 to-transparent" />
                      <span className="absolute bottom-5 right-6 font-display text-6xl font-extrabold leading-none neon-outline">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </Reveal>

                  <Reveal delay={120}>
                    <span className="rounded-full border border-neon-500/50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-neon-300">
                      {s.tag}
                    </span>
                    <h2 className="mt-5 text-3xl font-bold neon-tube sm:text-4xl">{s.title}</h2>
                    <p className="mt-5 text-base leading-relaxed text-ink-300 sm:text-lg">{s.description}</p>
                    <ul className="mt-7 space-y-3">
                      {s.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-3 text-[15px] font-medium text-white">
                          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-neon-500/15 text-neon-400">
                            <FiCheck aria-hidden className="text-sm" />
                          </span>
                          {h}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                      <a href="#quote" className={btnPrimary}>
                        Get a Quote <FiArrowUpRight aria-hidden />
                      </a>
                      <Link href="/projects" className={btnOutlineNeon}>
                        See Our Work
                      </Link>
                    </div>
                  </Reveal>
                </article>
              );
            })}
          </div>
        </section>

        <NeonDivider />
        <WorkProcess />
        <NeonDivider />
        <CTASection />
        <ContactSection />
      </main>
      <NeonDivider />
      <Footer />
    </>
  );
}
