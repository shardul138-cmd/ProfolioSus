# SusAim — Digital Experience Design

A cinematic portfolio for a digital designer, storefront designer and SellAuth theme designer. Deep obsidian surfaces, one crimson accent, Bodoni display type, a WebGL metallic sculpture in the hero, and scroll choreography that gets out of the way.

The site is a complete, deployable Next.js App Router project. Every section is built: intro, hero, studio, selected work, field notes, services, contact and footer, plus a case-study route for every project and a styled 404.

---

## Stack

| Piece | Version |
| --- | --- |
| Next.js (App Router) | 16.2 |
| React | 19.2 |
| TypeScript | 5 |
| Tailwind CSS | 4 (imported; the design system is custom CSS) |
| GSAP + ScrollTrigger | 3.15 |
| Three.js | 0.185 |
| Lenis | 1.3 |
| Lucide icons | latest |
| Fonts | Bodoni Moda + Inter, self-hosted from npm (`@fontsource-variable`) |

No API keys, database or environment variables are required.

---

## Run it

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint       # eslint
```

---

## The one file you edit first — `src/config.ts`

Everything a visitor reads about you lives in this file:

- `brand.name`, `brand.role`, `brand.tagline`
- `brand.intro` and `brand.stance` (hero and studio copy)
- `brand.discord.username` — your handle, e.g. `"yourname"`
- `brand.discord.inviteUrl` — optional full invite link
- `brand.email`, `brand.location`, `brand.socials`
- `brand.seo` — browser tab title and description
- `nav`, `hero`, `about`, `work`, `services`, `contact` copy

**Contact is intentionally empty until you fill it in.** The site never invents a Discord handle, email address or social profile. With no handle set, the contact card shows an honest setup state and the copy button is disabled; add `brand.discord.username` and it becomes a live copy-to-clipboard action. The copy panel also appears for screen readers through an `aria-live` status.

---

## Add a project — `src/data/projects.ts`

Add an object to the `projects` array; no component has to change. The card, the case-study route, the next-project link and metadata are all generated from this file.

```ts
{
  slug: "new-project",              // URL: /work/new-project
  title: "New Project",
  category: "SellAuth theme",
  year: "2026",
  summary: "One or two sentences for the work card.",
  intro: "The line that opens the case study.",
  cover: "/generated/my-cover.jpg",
  coverAlt: "Describe the image for screen readers",
  credit: "Photograph: … ",          // optional, shown on the cover
  role: "Art direction, design",
  deliverables: ["Theme", "Templates"],
  tech: ["SellAuth", "CSS", "GSAP"],
  external: { label: "Visit the store", href: "https://…" }, // optional
  video: { src: "/media/preview.mp4", poster: "/media/poster.jpg" }, // optional
  gif: { src: "/media/preview.gif", alt: "…" },                      // optional
  story: { challenge: "…", approach: "…", outcome: "…" },
  decisions: [{ title: "…", copy: "…" }],
  gallery: [
    { kind: "mock", variant: "storefront", caption: "…" },
    { kind: "image", src: "/media/shot.jpg", alt: "…", caption: "…" },
  ],
  sample: false,
}
```

Notes:

- **Media goes in `/public`.** Use web-optimised JPEG/WebP for stills, an MP4/WebM plus a poster image for video, and keep GIFs small.
- **Gallery mocks** (`variant: "storefront" | "pdp" | "landing" | "type"`) are coded interface compositions, not screenshots. They stay crisp at any size and need no files.
- **Sample entries** ship with the site so nothing looks half-built. They are labelled "Sample project" in the UI and on their case studies; set `sample: false` (or replace them) once the work is yours.
- The six current projects, their copy and the studio photograph are placeholder content — replace them with your real work. No clients, awards, testimonials or statistics are claimed anywhere.

---

## Design system

Tokens live at the top of `src/app/globals.css`:

- **Colour:** `--bg #0A0A0B`, `--surface`, `--text #F5F3F1`, `--muted`, `--accent #E2374A`, `--accent-strong #B3122A` for solid actions (so white 12 px labels clear 4.5:1).
- **Type:** Bodoni Moda for display and italic emphasis, Inter for text and labels, a six-step scale from `--step--1` to `--step-5`.
- **Space:** a 4 px scale (`--s1`–`--s10`), a fluid gutter and section rhythm.
- **Shape:** 2 px and 8 px radii only; two shadow levels; a fixed film-grain plate.
- **Motion:** 240–420 ms, transform and opacity only, one signature moment per section, full `prefers-reduced-motion` fallback.

---

## Interaction and performance

- Lenis eases wheel scrolling only; touch scrolling stays native, and reduced-motion visitors get the plain document.
- The hero sculpture is a Three.js torus knot with an environment built in code (no HDRI download). It renders only while visible, pauses on a hidden tab, lowers pixel ratio and particle count on small screens, and falls back to a static gradient orb when WebGL is unavailable.
- Images are lazy-loaded below the fold, case-study covers are prioritised, and the gallery mocks are DOM/CSS rather than image files.
- Custom cursor, magnetic buttons and card tilt are desktop-only and disabled under reduced motion.
- Keyboard: skip link, visible focus rings, Escape closes the loading sequence and the mobile menu, `inert` keeps the closed menu out of the tab order.
- Dynamic content: loading (intro sequence), empty (contact not configured) and not-found states are designed; there is no fake backend.

---

## Deploy

### 1. Put it on GitHub (from a phone)

Easiest on Android: install **Termux** from F-Droid, then:

```bash
pkg install git nodejs-lts
git clone https://github.com/<you>/<repo>.git
cd <repo>
# copy the project files in, or work directly in the repo
git add .
git commit -m "SusAim portfolio"
git push
```

No Termux? Use the GitHub website: create an empty repository, then **Add file → Upload files** and drag the project folder in (leave `node_modules` and `.next` out — they are git-ignored).

### 2. Deploy on Vercel

1. Open [vercel.com/new](https://vercel.com/new) and import the repository.
2. Framework preset: **Next.js**. Build command `npm run build`, output `.next`. No environment variables.
3. Deploy. Every later push to `main` redeploys automatically.

The project is a standard Next.js app, so Netlify or Cloudflare Pages work the same way.

### Optional: custom domain

Add the domain under **Vercel → Project → Settings → Domains**, then point the DNS record Vercel shows you. If you set one, use it in `brand.seo` for canonical links.

---

## Assets and credit

- Project covers and the studio photograph were generated for this build and live in `public/generated/`.
- `public/stock/cover-ritual.jpg` is a free stock photograph; credit is in `public/stock/CREDITS.md` and shown on the Ritual Coffee case study.
- The 3D sculpture, textures, grain, mocks and icons are code or open-source libraries (Three.js, Lucide).

## Licence

The design and code are yours to adapt for your own portfolio. Fonts are licensed under the SIL Open Font License via their Fontsource packages, and Lucide icons under ISC.
