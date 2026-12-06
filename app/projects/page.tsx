import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FiChevronRight } from "react-icons/fi";
import CTASection from "@/components/CTASection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProjectsGallery from "@/components/ProjectsGallery";
import NeonDivider from "@/components/ui/NeonDivider";
import { projects } from "@/lib/data";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Signage Projects in Bangalore | ${site.name}`,
  description:
    "Recently completed neon, 3D, LED, corporate, ACP cladding and pylon signage projects across Bangalore by Highflyer.",
};

const areas = new Set(projects.map((p) => p.location)).size;

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Page banner */}
        <section className="relative isolate overflow-hidden bg-ink-950 pb-20 pt-40 sm:pb-24 sm:pt-48">
          <Image
            src={projects[0].image}
            alt=""
            fill
            preload
            sizes="100vw"
            className="-z-20 object-cover opacity-35"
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
                  Projects
                </li>
              </ol>
            </nav>
            <h1 className="mt-6 max-w-3xl animate-fade-up text-4xl font-extrabold leading-tight neon-tube [animation-delay:120ms] sm:text-5xl lg:text-6xl">
              Our Signage <span className="text-neon-400 text-glow">Projects</span>
            </h1>
            <p className="mt-6 max-w-2xl animate-fade-up text-base leading-relaxed text-ink-300 [animation-delay:240ms] sm:text-lg">
              Real installations for retail, corporate, hospitality and commercial clients across Bangalore, designed,
              fabricated and installed by our own team.
            </p>

            <dl className="mt-10 flex animate-fade-up gap-10 [animation-delay:360ms]">
              {[
                [projects.length, "Featured projects"],
                [areas, "Bangalore areas"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="text-sm text-ink-400">{label}</dt>
                  <dd className="font-display text-4xl font-extrabold text-white">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <NeonDivider />

        <section aria-label="All projects" className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <ProjectsGallery />
          </div>
        </section>

        <NeonDivider />
        <CTASection />
        <ContactSection />
      </main>
      <NeonDivider />
      <Footer />
    </>
  );
}
