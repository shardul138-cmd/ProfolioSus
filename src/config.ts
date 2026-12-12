/**
 * SusAim — the one file that holds the person behind the site.
 *
 * Change the words here; every screen reads from this file. Anything left
 * as an empty string is a real empty state in the UI (the site never
 * invents a handle, an email address or a social profile for you).
 */

export const brand = {
  name: "SusAim",
  /** Shown under the wordmark and in the masthead. */
  role: "Digital Experience Designer",
  /** Short label for the browser tab and social cards. */
  tagline: "Digital storefronts, interfaces and interactive experiences",
  intro:
    "I create premium digital experiences through thoughtful design, immersive interactions and meticulous attention to detail.",
  /** Kept short for the about column. */
  stance:
    "I design distinctive storefronts and interactive websites — work that is quiet where it should be, and impossible to ignore where it counts.",
  availability: "Open for select commissions",
  /** Shown in the footer. Leave empty to hide. */
  location: "",
  /** Used by the "write to me" link. Leave empty to hide that link. */
  email: "",
  discord: {
    /** e.g. "susaim" — leave empty and the site shows a setup state instead. */
    username: "susaim69",
    /** Optional full invite link, e.g. "https://discord.gg/xxxx". */
    inviteUrl: "https://discord.gg/susaimslots",
  },
  /** e.g. { label: "SellAuth", href: "https://sellauth.com/..." } */
  socials: [] as { label: string; href: string }[],
  seo: {
    title: "SusAim — Digital Experience Design",
    description:
      "SusAim designs premium storefronts, interfaces and interactive websites. Selected work, services and contact.",
  },
} as const;

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "Studio", href: "/#studio" },
  { label: "Services", href: "/#services" },
  { label: "Contact", href: "/#contact" },
] as const;

export const hero = {
  eyebrow: "SusAim — Digital Experience Design",
  /** Each entry is one masked display line. *asterisks* make a word italic. */
  lines: ["Designing", "digital experiences", "that leave a *mark*"],
  intro: brand.intro,
  primary: { label: "Explore the work", href: "#work" },
  secondary: { label: "Start a conversation", href: "#contact" },
  scroll: "Scroll to enter",
  /** The project teased at the bottom of the hero. */
  featuredSlug: "halcyon-atelier",
} as const;

export const about = {
  label: "Studio — 01",
  title: ["Not just design.", "An *experience*."],
  lead: brand.stance,
  philosophy: [
    {
      title: "Design with intention",
      copy: "Every screen starts from a decision about what the visitor should feel, then what they should do. Nothing is decorative by default.",
    },
    {
      title: "Detail is the work",
      copy: "Spacing, timing, the weight of a border, the exact moment an image arrives. The last five percent is the part people remember.",
    },
    {
      title: "Performance is design",
      copy: "A beautiful page that stutters is a broken page. Motion is budgeted, media is compressed and the first render is treated as a promise.",
    },
    {
      title: "Interaction with purpose",
      copy: "Hover, drag, scroll and touch are choreography, not gimmicks. If an effect does not help someone understand the work, it is removed.",
    },
    {
      title: "Beauty and usability coexist",
      copy: "Contrast, focus states, readable type and honest hierarchy are not constraints on the art. They are part of it.",
    },
  ],
  caption: "A working desk, somewhere between a sketch and a shipped screen.",
} as const;

export const work = {
  label: "Selected work — 02",
  title: "Work that *holds* attention",
  note: "Six pieces from the studio. Each one is a sample carried in the project data file — replace it with your own.",
  /** Label shown on every sample entry. */
  sampleLabel: "Sample project",
} as const;

export const experiments = {
  label: "Field notes",
  title: "Small studies",
  note: "Type, chrome and timing tests that never became a project — kept because the experiments are where the language gets built.",
} as const;

export const services = {
  label: "Services — 03",
  title: "What I *build*",
  note: "Engagements are scoped per project. No packages, no pricing tables.",
  items: [
    {
      name: "SellAuth themes",
      copy: "Custom storefront themes built for SellAuth — designed around your catalogue, your checkout and your customers, not a template with your logo dropped in.",
      tags: ["Theme design", "Storefront UX", "Custom CSS"],
    },
    {
      name: "Premium storefronts",
      copy: "End-to-end storefront design: merchandising, product pages, cart and the small transitions that make buying feel considered.",
      tags: ["E-commerce", "Art direction", "Conversion"],
    },
    {
      name: "Website design",
      copy: "Editorial, product and portfolio sites with their own visual identity — typography, layout and content working as one argument.",
      tags: ["Art direction", "Typography", "Webflow / Next.js"],
    },
    {
      name: "UI / UX design",
      copy: "Interfaces that clarify rather than decorate: flows, states, empty cases, error recovery and the design system underneath.",
      tags: ["Product design", "Design systems", "Prototyping"],
    },
    {
      name: "Motion design",
      copy: "Choreography for the web — reveals, transitions and micro-interactions timed to feel inevitable, and built to respect reduced motion.",
      tags: ["GSAP", "Scroll systems", "Micro-interaction"],
    },
    {
      name: "Interactive experiences",
      copy: "Three-dimensional and cursor-reactive pieces that give a brand a stage: sculptures, shaders and scenes that stay light on the device.",
      tags: ["Three.js", "WebGL", "Creative dev"],
    },
  ],
} as const;

export const contact = {
  label: "Contact — 04",
  lines: ["Have something", "extraordinary in *mind*?"],
  note: "Let's create something worth experiencing.",
  discordLabel: "Discord",
  fallbackNote:
    "Set your Discord handle in src/config.ts — this page will never invent one for you.",
  closing: "SusAim — Digital Experience Design",
} as const;
