import type { SiteConfig } from './facts/facts';

export type { SiteConfig };

export const siteConfig: SiteConfig = {
  factsVersion: 1,
  language: "en",
  name: "Bench & Ridge Builders",
  tagline: "Fixed-price remodeling for Boise and the Treasure Valley.",
  description: "Bench & Ridge Builders is a Boise general contractor for kitchen and bathroom remodels, basement finishing, additions and decks. Every job has a fixed-price contract, a Friday schedule update and one project lead from start to finish.",
  url: "https://example.com",
  businessType: "general-contractor",
  look: "rustic",
  lookPalette: false,
  logo: { src: "", alt: "" },
  contact: {
    phone: "(208) 555-0147",
    email: "hello@example.com",
    address: {
      street: "",
      city: "Boise",
      state: "ID",
      zip: "83702",
      country: "US",
    },
  },
  social: {
  },
  hours: [
    { id: "weekdays", days: ["mo", "tu", "we", "th", "fr"], opens: "07:00", closes: "17:00", closed: false, label: "" },
    { id: "saturday", days: ["sa"], opens: "09:00", closes: "12:00", closed: false, label: "" },
    { id: "sunday", days: ["su"], opens: "", closes: "", closed: true, label: "" },
  ],
  serviceArea: {
    places: [
      { id: "boise", name: "Boise", kind: "city" },
      { id: "meridian", name: "Meridian", kind: "city" },
      { id: "eagle", name: "Eagle", kind: "city" },
      { id: "nampa", name: "Nampa", kind: "city" },
      { id: "kuna", name: "Kuna", kind: "city" },
      { id: "ada-county", name: "Ada County", kind: "county" },
    ],
  },
  services: [
    { id: "kitchen-remodels", name: "Kitchen remodels", description: "Layout changes, cabinets, counters, tile, lighting and plumbing moves, usually 8 to 12 weeks once work starts." },
    { id: "bathroom-remodels", name: "Bathroom remodels", description: "Tile showers, tub-to-shower conversions, new vanities and proper ventilation, usually 4 to 6 weeks for a hall bath." },
    { id: "basement-finishing", name: "Basement finishing", description: "Framing, insulation, egress windows, bedrooms, bathrooms and family rooms, permitted and inspected." },
    { id: "home-additions", name: "Home additions", description: "Bedroom, primary suite and family room additions tied into your existing roof, siding and systems." },
    { id: "decks-and-covered", name: "Decks and covered patios", description: "Composite and cedar decks, covered patios and pergolas built for hot Boise summers." },
    { id: "older-home-renovations", name: "Older home renovations", description: "Careful updates for older homes, with wiring and plumbing upgrades and original trim saved where possible." },
    { id: "aging-in-place", name: "Aging-in-place updates", description: "Curbless showers, grab bar blocking, wider doorways and main-floor bedrooms so you can stay in your home longer." },
    { id: "design-and-drawings", name: "Design and drawings", description: "Layout plans and permit drawings finished before we price the build, so the number is based on a real plan." },
  ],
  navigation: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  footerLinks: [{ id: "links", heading: "Quick links", links: [{ label: "Privacy policy", href: "/privacy" }] }],
  footer: { contactHeading: "Contact", hoursHeading: "Hours", legal: "" },
};

export const { navigation } = siteConfig;
export default siteConfig;
