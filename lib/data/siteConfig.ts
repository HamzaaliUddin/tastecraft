import type { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "TasteCraft",
  tagline: "Where Flavor Meets Craft",
  description:
    "An intimate kitchen plating seasonal ingredients with respect for tradition and a quiet sense of play.",
  address: "42 Hearthstone Lane, Old Town District",
  phone: "+1 (555) 014-2233",
  email: "hello@tastecraft.dine",
  hours: [
    { day: "Monday – Thursday", open: "5:00 PM – 10:00 PM" },
    { day: "Friday – Saturday", open: "5:00 PM – 11:30 PM" },
    { day: "Sunday Brunch", open: "10:00 AM – 3:00 PM" },
  ],
  social: [
    { label: "Instagram", href: "#" },
    { label: "Facebook", href: "#" },
    { label: "Twitter", href: "#" },
  ],
  nav: [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "About", href: "/about" },
    { label: "Reservation", href: "/reservation" },
    { label: "Contact", href: "/#contact" },
  ],
  mapEmbedSrc:
    "https://www.openstreetmap.org/export/embed.html?bbox=-0.1426%2C51.5007%2C-0.1226%2C51.5107&layer=mapnik",
};
