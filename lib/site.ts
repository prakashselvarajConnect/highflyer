/**
 * Company-wide details. Social links other than WhatsApp are still placeholders.
 */
export const site = {
  name: "Highflyer Signage & Display Systems",
  shortName: "Highflyer",
  tagline: "Signage & Display Systems",
  description:
    "Highflyer designs, manufactures and installs premium LED, neon, 3D acrylic, ACP and digital signage that helps Bangalore businesses get noticed, day and night.",
  phone: "+91 88841 94966",
  email: "contact@highflyersigns.com",
  address: "Konanakunte, Bangalore, Karnataka",
  hours: "Mon – Sat: 9:00 AM – 7:00 PM",
  social: {
    facebook: "#",
    instagram: "#",
    linkedin: "#",
    youtube: "#",
    whatsapp: "https://wa.me/918884194966",
  },
} as const;

/**
 * Links point at homepage sections with a leading "/" so they also
 * work from other pages such as /services.
 */
export const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Blog", href: "#" },
  { label: "Contact", href: "/#contact" },
] as const;
