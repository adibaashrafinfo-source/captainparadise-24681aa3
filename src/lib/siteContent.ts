// CMS content for header, logo/brand, footer and contact page.
// Defaults below equal the texts that were hard-coded before, so the site looks
// the same until the owner publishes changes from Admin > Site Content (CMS).

export interface NavLink {
  label: string;
  path: string;
  visible: boolean;
}

export interface BrandContent {
  name: string;
  tagline: string;
  logoUrl: string; // empty = bundled default logo
}

export interface HeaderContent {
  links: NavLink[];
}

export interface FooterLink {
  label: string;
  path: string;
}

export interface FooterContent {
  brandName: string;
  brandSubtitle: string;
  description: string;
  services: string[];
  quickLinks: FooterLink[];
  phones: string[];
  email: string;
  address: string;
  facebook: string;
  instagram: string;
  youtube: string;
  copyright: string;
}

export interface ContactContent {
  title: string;
  subtitle: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
}

export interface SiteContent {
  brand: BrandContent;
  header: HeaderContent;
  footer: FooterContent;
  contact: ContactContent;
}

export type SiteContentKey = keyof SiteContent;
export const SITE_CONTENT_KEYS: SiteContentKey[] = ["brand", "header", "footer", "contact"];

export const defaultSiteContent: SiteContent = {
  brand: {
    name: "Captain Group",
    tagline: "Multi-Business Ecosystem",
    logoUrl: "",
  },
  header: {
    links: [
      { label: "Home", path: "/", visible: true },
      { label: "Kingdom", path: "/kingdom", visible: true },
      { label: "Resort", path: "/resort", visible: true },
      { label: "Agro", path: "/agro", visible: true },
      { label: "Valley", path: "/captain-valley", visible: true },
      { label: "Property", path: "/property", visible: true },
      { label: "About", path: "/about", visible: true },
      { label: "Career", path: "/career", visible: true },
      { label: "Blog", path: "/blog", visible: true },
      { label: "Contact", path: "/contact", visible: true },
    ],
  },
  footer: {
    brandName: "Captain Paradise",
    brandSubtitle: "Captain Real Estate Ltd.",
    description:
      "Luxury living, nature escape & agro experience. Your one-stop destination for premium real estate, resort getaways, and farm-fresh livestock.",
    services: ["Luxury Apartments", "Resort & Nature Escape", "Agro Farm Products", "Corporate Retreats", "Event Venues"],
    quickLinks: [
      { label: "Home", path: "/" },
      { label: "About", path: "/about" },
      { label: "Property", path: "/property" },
      { label: "Captain Valley", path: "/captain-valley" },
      { label: "Resort", path: "/resort" },
      { label: "Agro Shop", path: "/agro" },
      { label: "Career", path: "/career" },
      { label: "Blog", path: "/blog" },
      { label: "Contact", path: "/contact" },
    ],
    phones: ["+880 1881-637074", "+880 1858-164954"],
    email: "info@captainparadise.com",
    address: "112, Flora Pass Road, South Khulshi, Chattogram",
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
    copyright: "© 2026 Captain Real Estate Ltd. All rights reserved.",
  },
  contact: {
    title: "Contact Us",
    subtitle: "Get in touch — we're here to help you with anything you need.",
    address: "South Khulshi, Chattogram, Bangladesh",
    phone: "+880 1XXX-XXXXXX",
    email: "info@captaingroup.com",
    hours: "9:00 AM - 6:00 PM (Sat-Thu)",
  },
};

/** Merge saved rows over the defaults. Missing keys keep the default. */
export const mergeSiteContent = (rows: Partial<Record<SiteContentKey, unknown>> | null | undefined): SiteContent => {
  const out = { ...defaultSiteContent };
  if (!rows) return out;
  for (const key of SITE_CONTENT_KEYS) {
    const value = rows[key];
    if (value && typeof value === "object") {
      out[key] = { ...defaultSiteContent[key], ...(value as object) } as never;
    }
  }
  return out;
};

export const telHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, "")}`;
