/**
 * SusAim — project data.
 *
 * Add a project by adding an object here and dropping its media in
 * /public. No component needs to change. Fields:
 *
 *  cover        hero image for the card and case study
 *  gallery      image or coded mock screens shown in the case study
 *  video        optional { src, poster } — mp4/webm plus a poster image
 *  gif          optional { src, alt }
 *  external     optional { label, href } — live project link
 *  sample       true for the placeholder entries shipped with the site.
 *               The UI labels them as samples; remove the label once the
 *               content is yours.
 */

export type GalleryItem =
  | { kind: "image"; src: string; alt: string; caption?: string }
  | {
      kind: "mock";
      variant: "storefront" | "pdp" | "landing" | "type";
      caption: string;
    };

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  intro: string;
  cover: string;
  coverAlt: string;
  credit?: string;
  role: string;
  deliverables: string[];
  tech: string[];
  external?: { label: string; href: string };
  video?: { src: string; poster: string };
  gif?: { src: string; alt: string };
  story: { challenge: string; approach: string; outcome: string };
  decisions: { title: string; copy: string }[];
  gallery: GalleryItem[];
  sample: boolean;
};

export const projects: Project[] = [
  {
    slug: "halcyon-atelier",
    title: "Halcyon Atelier",
    category: "SellAuth theme",
    year: "2025",
    summary:
      "A resale storefront for archive fashion, rebuilt around slow looking: a single product per view, film-grade imagery and a checkout that never breaks the mood.",
    intro:
      "A premium SellAuth theme for a fashion resale house — built to make one rare piece at a time feel like an event.",
    cover: "/generated/cover-halcyon.jpg",
    coverAlt:
      "Polished crimson chrome ribbon sculpture on an obsidian background",
    role: "Art direction, storefront design, theme build",
    deliverables: ["SellAuth theme", "Product templates", "Checkout styling"],
    tech: ["SellAuth", "CSS", "GSAP", "Responsive images"],
    story: {
      challenge:
        "Archive resale lives or dies on trust and inspection. The previous storefront stacked products into a grid, buried condition notes and pushed buyers toward a checkout that looked nothing like the gallery they had just been admiring.",
      approach:
        "Every listing became its own editorial page: full-height imagery, condition treated as a design feature rather than a disclaimer, and one persistent action. The grid still exists, but it behaves like a contact sheet — a way into the pieces, not the pieces themselves.",
      outcome:
        "A theme that can carry a single hero piece or ninety listings without changing its character. The storefront now reads as a gallery with commerce attached, which is exactly how its customers already shopped.",
    },
    decisions: [
      {
        title: "One accent, used sparingly",
        copy: "Crimson appears only on price, state and the buy action — so the eye never has to guess what is interactive.",
      },
      {
        title: "Condition as content",
        copy: "Flaws are photographed like details, in the same light as the hero. Honesty became part of the luxury rather than a footnote.",
      },
      {
        title: "Checkout, restyled",
        copy: "The SellAuth checkout inherits the same type, spacing and button language, so the last step stops feeling like a different shop.",
      },
    ],
    gallery: [
      {
        kind: "mock",
        variant: "storefront",
        caption: "Catalogue view — contact-sheet grid with a persistent filter rail.",
      },
      {
        kind: "mock",
        variant: "pdp",
        caption: "Product view — full-height imagery and condition notes beside the buy action.",
      },
    ],
    sample: true,
  },
  {
    slug: "vanta-supply",
    title: "Vanta Supply",
    category: "Custom storefront",
    year: "2025",
    summary:
      "A drop-based streetwear storefront where the interface gets out of the way: countdown, size, pay. Built to survive a launch crowd without losing its composure.",
    intro:
      "A custom storefront for a limited-run streetwear label, designed around the ninety seconds that decide a drop.",
    cover: "/generated/cover-vanta.jpg",
    coverAlt:
      "Black high-top sneaker on a charcoal plinth under crimson edge light",
    role: "Storefront design, interface design, front-end direction",
    deliverables: ["Storefront", "Drop system", "Motion kit"],
    tech: ["Next.js", "Tailwind CSS", "GSAP", "Commerce API"],
    story: {
      challenge:
        "Drops are hostile to design: thousands of people arrive at once, every second costs a sale, and the page still has to feel like the brand. The old shop buckled under load and fell back to a template confirmation screen.",
      approach:
        "The drop page was rebuilt as a single decision — one product, one size selector, one action, with availability checked on the server and the buy button never leaving the thumb's reach on mobile. Everything else became a quiet caption.",
      outcome:
        "A storefront that keeps its art direction under pressure: the same layout serves a launch, a restock and a sold-out archive, and the confirmation returns people to the next drop instead of a dead end.",
    },
    decisions: [
      {
        title: "The buy button never moves",
        copy: "On phone the action sits in a fixed sheet; on desktop it anchors the product column. No hunting at the decisive moment.",
      },
      {
        title: "Load-aware motion",
        copy: "The reveal sequence shortens itself when the network is slow, so atmosphere never becomes a delay.",
      },
      {
        title: "Sold-out as a page",
        copy: "The sold-out state is designed with the same care as the launch — it keeps the piece visible and routes people to the next drop.",
      },
    ],
    gallery: [
      {
        kind: "mock",
        variant: "landing",
        caption: "Drop landing — countdown, product and a fixed buy action.",
      },
      {
        kind: "mock",
        variant: "pdp",
        caption: "Product sheet — size run, fabric notes and the launch timeline.",
      },
    ],
    sample: true,
  },
  {
    slug: "nocturne-vault",
    title: "Nocturne Vault",
    category: "SellAuth theme",
    year: "2024",
    summary:
      "A digital goods marketplace theme with a collector's mindset — category navigation that feels like shelves, instant delivery states and no dead-end screens.",
    intro:
      "A SellAuth theme for a digital goods marketplace, where browsing is the product.",
    cover: "/generated/cover-nocturne.jpg",
    coverAlt:
      "Layered translucent dark-red glass sheets glowing against black space",
    role: "Theme design, UX architecture",
    deliverables: ["SellAuth theme", "Category system", "Empty & error states"],
    tech: ["SellAuth", "CSS", "Accessible components"],
    story: {
      challenge:
        "Digital goods shops collapse into a wall of thumbnails. Buyers could not tell categories apart, and delivery — the actual promise — was reduced to a line of grey text after payment.",
      approach:
        "The theme treats categories as shelves with their own typographic identity, and treats delivery as a designed moment: what you get, how it arrives, and where to find it again. Filters are ordinary select controls, not bespoke widgets pretending to be.",
      outcome:
        "Navigation that stays legible at two hundred products, and a post-purchase screen people screenshot instead of closing.",
    },
    decisions: [
      {
        title: "Shelves, not grids",
        copy: "Categories get their own headline, accent rule and rhythm so the catalogue can be scanned by eye.",
      },
      {
        title: "Delivery designed",
        copy: "The receipt page states the promise plainly, with the download and its expiry in one panel.",
      },
      {
        title: "Honest empty states",
        copy: "No results suggests adjacent shelves and a search reset, never a shrug.",
      },
    ],
    gallery: [
      {
        kind: "mock",
        variant: "storefront",
        caption: "Shelf view — category-led browsing above a dense product list.",
      },
      {
        kind: "mock",
        variant: "type",
        caption: "Type specimen — the marketplace's display and utility faces in use.",
      },
    ],
    sample: true,
  },
  {
    slug: "sable-and-ash",
    title: "Sable & Ash",
    category: "Brand website",
    year: "2024",
    summary:
      "A house of fragrance with a site built like a scent: one idea per screen, enormous type, and photographs that hold their shadow.",
    intro:
      "An editorial brand site for an independent perfumery — restrained, nocturnal and quietly expensive.",
    cover: "/generated/cover-sable.jpg",
    coverAlt:
      "Faceted obsidian perfume bottle with a crimson light streak on black stone",
    role: "Creative direction, website design, motion",
    deliverables: ["Brand site", "Product narrative", "Launch motion"],
    tech: ["Next.js", "GSAP", "ScrollTrigger", "WebGL accents"],
    story: {
      challenge:
        "Fragrance cannot be shown. Most perfume sites answer that problem with more product shots; this one was drifting into a catalogue that said nothing about how the house thinks.",
      approach:
        "The site is written as a sequence of notes: material, memory, wear. Type carries the argument at display scale, photography interrupts it, and the collection only appears once the visitor understands what it is looking at.",
      outcome:
        "A brand world that survives without a campaign — new scents slot into the same rhythm without redesigning the site.",
    },
    decisions: [
      {
        title: "The note sequence",
        copy: "Each scent is told in three movements with their own pacing, so the structure does the selling.",
      },
      {
        title: "Shadow as material",
        copy: "Photography is graded for depth on OLED screens, not lifted into grey for safety.",
      },
      {
        title: "One sculptural moment",
        copy: "A single WebGL vessel rotates with the page and then defers to the product. One gesture, not a theme park.",
      },
    ],
    gallery: [
      {
        kind: "mock",
        variant: "landing",
        caption: "House page — masthead, note sequence and collection entry.",
      },
      {
        kind: "mock",
        variant: "type",
        caption: "Typography — the display serif and its utility companion.",
      },
    ],
    sample: true,
  },
  {
    slug: "kinetic-index",
    title: "Kinetic Index",
    category: "UI/UX experiment",
    year: "2023",
    summary:
      "A motion study for a digital index: type that reacts to speed, a reading rhythm that survives fast scrolling, and a reduced-motion version that is just as good.",
    intro:
      "An experiment in making a long index feel alive without making it tiring.",
    cover: "/generated/cover-kinetic.jpg",
    coverAlt:
      "Fine crimson laser lines forming a kinetic grid in black space",
    role: "Concept, interaction design, front-end",
    deliverables: ["Motion study", "Prototype", "Motion tokens"],
    tech: ["GSAP", "ScrollTrigger", "CSS variables", "Variable type"],
    story: {
      challenge:
        "Index pages are lists, and lists are boring — until motion is added badly and reading becomes work. The study had to find the narrow band between alive and exhausting.",
      approach:
        "Motion became a function of scroll speed: at rest the page is almost still, and when the visitor moves quickly the type compresses and trails for a moment, then settles. Every effect is capped, and the reading column never moves.",
      outcome:
        "A reusable motion vocabulary — three speeds, two easings, one rule about text. It now sits underneath several studio projects as a motion kit.",
    },
    decisions: [
      {
        title: "Speed, not decoration",
        copy: "The only input is how fast the page is moving; nothing animates on its own.",
      },
      {
        title: "Text stays put",
        copy: "Sections around the text may drift; the reading column is fixed so the eye is never re-acquired.",
      },
      {
        title: "A real reduced-motion version",
        copy: "Not a switch that disables everything — a quieter version that keeps hierarchy intact.",
      },
    ],
    gallery: [
      {
        kind: "mock",
        variant: "type",
        caption: "Motion specimen — compressed and trailing states at three scroll speeds.",
      },
      {
        kind: "mock",
        variant: "landing",
        caption: "Index layout — the reading column that never moves.",
      },
    ],
    sample: true,
  },
  {
    slug: "ritual-coffee",
    title: "Ritual Coffee",
    category: "Landing page",
    year: "2023",
    summary:
      "A single-page launch for a small-batch roaster: origin story, three products, one honest order path — shot in the same dark room the beans are roasted in.",
    intro:
      "A one-page launch for a roaster who needed a site, not a platform.",
    cover: "/stock/cover-ritual.jpg",
    coverAlt: "A dark espresso cup photographed against a black background",
    credit: "Photograph: AlamaCreative / Pixabay",
    role: "Design, copy direction, build",
    deliverables: ["Landing page", "Product cards", "Order flow"],
    tech: ["Next.js", "Tailwind CSS", "Responsive media"],
    story: {
      challenge:
        "The roaster sold through a form and a direct message. Everything about the brand — the late nights, the small batches — disappeared the moment someone clicked order.",
      approach:
        "A single page that follows the roast: origin, process, the three bags, then a short order block with quantity and grind. Product cards stay factual and let the photography carry the atmosphere.",
      outcome:
        "A launch page that can be updated by changing three products in a data file, with an order path short enough to complete on a phone in a café.",
    },
    decisions: [
      {
        title: "One page, no detours",
        copy: "Every scroll answers the next question a buyer has; nothing links away from the order block.",
      },
      {
        title: "Photographed once",
        copy: "All imagery comes from one lighting setup, so the page reads as a single room.",
      },
      {
        title: "Data-driven products",
        copy: "Names, notes and prices live in one file — the roaster edits stock without touching layout.",
      },
    ],
    gallery: [
      {
        kind: "mock",
        variant: "landing",
        caption: "Launch page — origin, process and the three-bag shelf.",
      },
      {
        kind: "mock",
        variant: "storefront",
        caption: "Order block — quantity, grind and a single action.",
      },
    ],
    sample: true,
  },
];

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug);

export const nextProject = (slug: string) => {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
};
