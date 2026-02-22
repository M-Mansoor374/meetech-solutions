/**
 * Global navigation configuration.
 * No page-specific logic — structure only.
 */

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/services#pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const CTA = {
  label: "Start Free Trial",
  href: "/contact",
} as const;
