"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FiArrowUpRight, FiMenu, FiPhone, FiX } from "react-icons/fi";
import Logo from "@/components/ui/Logo";
import { btnPrimary } from "@/components/ui/buttons";
import { navLinks, site } from "@/lib/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Switch from transparent to solid once the user scrolls past the top.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll and allow Escape to close while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Close the drawer automatically when resizing up to desktop.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const solid = scrolled || open;

  // Highlight the link for the current page: the matching page link, otherwise Home.
  const pathname = usePathname();
  const matched = navLinks.findIndex(
    (l) => l.href.startsWith("/") && !l.href.includes("#") && pathname.startsWith(l.href),
  );
  const activeIndex = matched === -1 ? 0 : matched;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? "border-b border-neon-400/30 bg-ink-950/90 py-3 shadow-[0_1px_10px_-2px_rgb(85_197_208/0.3)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent py-5"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <Logo />

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link, i) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className={`group relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  i === activeIndex ? "text-white" : "text-ink-300 hover:text-white"
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-4 -bottom-0.5 h-0.5 origin-left rounded-full bg-neon-500 transition-transform duration-300 ${
                    i === activeIndex ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${site.phone.replace(/\s/g, "")}`}
            className="hidden items-center gap-2 text-sm font-semibold text-white xl:flex"
          >
            <span className="grid size-9 place-items-center rounded-full border border-white/15 text-neon-400">
              <FiPhone aria-hidden />
            </span>
            {site.phone}
          </a>
          <Link href="/#quote" className={`${btnPrimary} max-sm:hidden! px-5! py-2.5!`}>
            Get a Quote <FiArrowUpRight aria-hidden />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid size-11 place-items-center rounded-full border border-white/15 text-xl text-white transition-colors hover:bg-white/10 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <FiX aria-hidden /> : <FiMenu aria-hidden />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-500 lg:hidden ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
        inert={!open}
      >
        <div className="min-h-0">
          <div className="mx-auto max-w-7xl px-5 pb-8 pt-4 sm:px-8">
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-4 font-display text-lg font-semibold text-white transition-colors hover:text-neon-400"
                  >
                    {link.label}
                    <FiArrowUpRight className="text-ink-400" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/#quote" onClick={() => setOpen(false)} className={`${btnPrimary} mt-6 w-full`}>
              Get a Free Quote <FiArrowUpRight aria-hidden />
            </Link>
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-ink-300"
            >
              <FiPhone className="text-neon-400" aria-hidden /> {site.phone}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
