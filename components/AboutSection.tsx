import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiMapPin, FiPenTool, FiTool } from "react-icons/fi";
import { TbBuildingFactory2 } from "react-icons/tb";
import Reveal from "@/components/ui/Reveal";
import { btnPrimary } from "@/components/ui/buttons";

const pillars = [
  {
    icon: TbBuildingFactory2,
    title: "In-house manufacturing",
    text: "CNC routing, laser cutting, fabrication and LED assembly.",
  },
  {
    icon: FiPenTool,
    title: "Experienced design team",
    text: "Realistic mock-ups before anything is built.",
  },
  {
    icon: FiTool,
    title: "Professional installation",
    text: "Trained crew, safe electrical work, on-time handover.",
  },
];

/** Circular "since 2011" stamp with text running around the edge; slowly rotates. */
function SinceStamp() {
  return (
    <div className="relative grid size-32 place-items-center rounded-full bg-ink-950 ring-1 ring-neon-500/40 sm:size-36">
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-[spin_24s_linear_infinite]" aria-hidden>
        <defs>
          <path id="stamp-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-ink-300 font-display text-[8.4px] font-semibold uppercase tracking-[0.22em]">
          <textPath href="#stamp-circle">Bringing Bangalore to light • Bringing Bangalore to light •</textPath>
        </text>
      </svg>
      <div className="text-center leading-none">
        <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-neon-400">Since</span>
        <span className="mt-1 block font-display text-3xl font-extrabold text-white">2011</span>
      </div>
    </div>
  );
}

export default function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Editorial header: big title left, intro right */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <Reveal className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-neon-400">
              <span className="neon-line w-8" />
              Built in Bangalore
            </p>
            <h2 className="mt-5 text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
              Your trusted signage company in <span className="text-neon-400">Bangalore</span>
            </h2>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-5">
            <p className="text-base leading-relaxed text-ink-300 sm:text-lg">
              Highflyer Signage &amp; Display Systems has been bringing Bangalore businesses to light since 2011.
              From a single shop sign board to complete building branding, our team handles design, fabrication and
              installation under one roof.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          {/* Photo with an asymmetric shape, stamp and caption */}
          <Reveal className="relative lg:col-span-7">
            <div className="relative aspect-square overflow-hidden rounded-[1.5rem] rounded-tr-[6rem] sm:aspect-[5/4] sm:rounded-tr-[9rem]">
              <Image
                src="/images/highflyer-building.jpg"
                alt="The Highflyer building at night, lit with LED sign boards reading HIGHFLYER and LED SIGN BOARD MANUFACTURER"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-ink-950/80 via-transparent to-transparent" />

              <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-white/10 bg-ink-950/60 px-5 py-4 backdrop-blur-md sm:inset-x-6 sm:bottom-6">
                <FiMapPin aria-hidden className="shrink-0 text-lg text-neon-400" />
                <p className="text-sm text-ink-300">
                  <span className="font-semibold text-white">Our facility</span> · Konanakunte, Bangalore
                </p>
                <p className="text-sm font-semibold text-white sm:ml-auto">Design · Fabrication · Installation</p>
              </div>
            </div>

            <div className="absolute -top-8 right-4 sm:-right-6 lg:-right-10">
              <SinceStamp />
            </div>
          </Reveal>

          {/* Three pillars on a connected rail, then CTA */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <ol className="relative space-y-10 before:absolute before:bottom-6 before:left-6 before:top-6 before:w-px before:bg-linear-to-b before:from-neon-500/60 before:via-neon-500/20 before:to-transparent">
              {pillars.map(({ icon: Icon, title, text }, i) => (
                <li key={title}>
                  <Reveal delay={i * 120} className="relative flex gap-5">
                    <span className="relative z-10 grid size-12 shrink-0 place-items-center rounded-full border border-neon-500/40 bg-ink-900 text-xl text-neon-400">
                      <Icon aria-hidden />
                    </span>
                    <div className="pt-1">
                      <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-ink-400">
                        {String(i + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-1 text-xl font-bold text-white">{title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-ink-300">{text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>

            <Reveal delay={400} className="mt-12">
              <Link href="/#process" className={btnPrimary}>
                See How We Work <FiArrowRight aria-hidden />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
