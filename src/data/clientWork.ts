import type { ClientProject } from "./types";

/**
 * ─────────────────────────────────────────────────────────────
 *  FREELANCE & CLIENT WORK
 *  Shown in its own section, separate from the hand-coded projects in projects.ts.
 *  Set `aiAssisted: true` for anything built mainly with AI coding tools:
 *  the card then shows an "AI-assisted build" badge and the build note.
 * ─────────────────────────────────────────────────────────────
 */
export const clientWork: ClientProject[] = [
  {
    id: "olive-ember",
    title: "Olive & Ember — Restaurant Website",
    client: "Concept client · Wood-fire kitchen, Sindhu Bhavan Road, Ahmedabad",
    status: "Client demo",
    summary:
      "A multi-page restaurant website where guests reach the kitchen in one tap by phone or WhatsApp, with a private owner editor and an inventory system that works out stock, waste and tomorrow's order from dish sales.",
    deliverables: [
      "Fire-lit editorial design across five pages, mobile-first",
      "Menu explorer: filters, search, veg / egg / non-veg marks, sizes in ₹",
      "Tap-to-call and WhatsApp with a ready-written hello message",
      "Password-protected /admin: dishes, prices, photos, hours, contact",
      "Inventory: stock alerts, evening counts and variance in ₹",
      "7-day forecast with today's order by supplier; billing CSV / Excel import",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Upstash Redis", "Vitest", "Vercel"],
    aiAssisted: true,
    buildNote:
      "Built with AI-assisted development. I wrote the brief and the inventory rules, made the design and business decisions, set up hosting and tested it end to end; an AI coding assistant wrote most of the code. It's a concept project for showing clients, not a real restaurant.",
    live: "https://olive-ember-theta.vercel.app",
    github: "https://github.com/rudra1358/Olive-Ember",
    image: "/projects/olive-ember.webp",
    imageAlt: "Olive & Ember website hero: 'Cooked over open flame, served with heart' over a dim, warm dining room",
    gallery: [
      { src: "/projects/olive-ember-menu.webp", alt: "Olive & Ember menu: the wood-fired pizza section with size prices in rupees" },
      { src: "/projects/olive-ember-inventory.webp", alt: "Olive & Ember inventory: today's suggested order grouped by supplier" },
    ],
  },
  {
    id: "aurelia-cafe",
    title: "Aurelia — Café Website",
    client: "Concept client · Premium café, Sindhu Bhavan, Ahmedabad",
    status: "Client demo",
    summary:
      "A premium, fully responsive website for a café, with a real table-reservation system: requests are emailed to the guest and the owner and logged in the owner's Google Sheet.",
    deliverables: [
      "Brand look & editorial design: typography, palette, photography",
      "Menu in ₹ with bestseller labels, editable from one data file",
      "Reservation form with validation, opening hours and policies",
      "Automatic emails to guest and owner via Gmail SMTP",
      "Every booking saved to Google Sheets with a status dropdown",
      "Privacy Policy & Terms pages, SEO and mobile-first layout",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Nodemailer", "Google Sheets", "Vercel"],
    aiAssisted: true,
    buildNote:
      "Built with AI-assisted development. I wrote the brief, made the design and business decisions, set up Gmail, Google Sheets and Vercel, and tested everything end to end; an AI coding assistant wrote most of the code. It's a concept project for showing clients, not a real café.",
    live: "https://aurelia-cafe-theta.vercel.app",
    github: "https://github.com/rudra1358/aurelia-cafe",
    image: "/projects/aurelia-cafe.webp",
    imageAlt: "Aurelia café website hero: the AURELIA wordmark over a sunlit café interior",
    gallery: [
      { src: "/projects/aurelia-cafe-menu.webp", alt: "Aurelia drinks menu with rupee prices and bestseller labels" },
      { src: "/projects/aurelia-cafe-reservation.webp", alt: "Aurelia reservation form on a dark background" },
    ],
  },
];
