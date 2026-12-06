import Link from "next/link";
import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp, FaYoutube } from "react-icons/fa";
import { FiArrowUp, FiClock, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import Logo from "@/components/ui/Logo";
import { services } from "@/lib/data";
import { navLinks, site } from "@/lib/site";

const socials: { label: string; href: string; icon: IconType }[] = [
  { label: "Facebook", href: site.social.facebook, icon: FaFacebookF },
  { label: "Instagram", href: site.social.instagram, icon: FaInstagram },
  { label: "LinkedIn", href: site.social.linkedin, icon: FaLinkedinIn },
  { label: "YouTube", href: site.social.youtube, icon: FaYoutube },
  { label: "WhatsApp", href: site.social.whatsapp, icon: FaWhatsapp },
];

/** Cached so the year can be prerendered (required by Next.js cacheComponents). */
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

function FooterHeading({ children }: { children: string }) {
  return <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">{children}</h3>;
}

export default function Footer() {
  const contact = [
    { icon: FiMapPin, text: site.address, href: undefined },
    { icon: FiPhone, text: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    { icon: FiMail, text: site.email, href: `mailto:${site.email}` },
    { icon: FiClock, text: site.hours, href: undefined },
  ];

  return (
    <footer className="relative overflow-hidden bg-ink-950 text-ink-300">
      <div className="pointer-events-none absolute -left-40 bottom-0 size-[28rem] rounded-full bg-neon-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 pt-20 sm:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:gap-10">
          {/* Brand */}
          <div>
            <Logo />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed">{site.description}</p>
            <ul className="mt-8 flex gap-3">
              {socials.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    className="grid size-10 place-items-center rounded-full border border-white/10 text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-neon-500 hover:bg-neon-500 hover:text-ink-950"
                  >
                    <Icon aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer quick links">
            <FooterHeading>Quick Links</FooterHeading>
            <ul className="mt-6 space-y-3.5">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-[15px] transition-colors hover:text-neon-400">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Footer services">
            <FooterHeading>Our Services</FooterHeading>
            <ul className="mt-6 space-y-3.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services#${s.slug}`} className="text-[15px] transition-colors hover:text-neon-400">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <FooterHeading>Contact Us</FooterHeading>
            <ul className="mt-6 space-y-4">
              {contact.map(({ icon: Icon, text, href }) => (
                <li key={text} className="flex gap-3 text-[15px] leading-relaxed">
                  <Icon className="mt-1 shrink-0 text-neon-400" aria-hidden />
                  {href ? (
                    <a href={href} className="break-all transition-colors hover:text-white">
                      {text}
                    </a>
                  ) : (
                    <span>{text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 text-sm sm:flex-row">
          <p>
            © <CopyrightYear /> {site.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="transition-colors hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors hover:text-white">
              Terms of Service
            </a>
            <a
              href="#top"
              aria-label="Back to top"
              className="grid size-10 place-items-center rounded-full bg-neon-500 text-ink-950 transition-transform hover:-translate-y-1"
            >
              <FiArrowUp aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
