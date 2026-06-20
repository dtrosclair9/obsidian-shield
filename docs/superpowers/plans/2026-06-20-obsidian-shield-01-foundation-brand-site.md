# Obsidian Shield — Plan 01: Foundation + Public Brand Site

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship the complete public, no-auth Obsidian Shield brand site — homepage, product-line pages, about, contact, privacy — with the full schema/AEO layer, on the locked Next.js stack.

**Architecture:** Copy the Strykora client-website-template (Next.js 15 App Router + TS + Tailwind). Drive all business data, products, nav, and FAQs from a single `src/data/site.ts`. Build small shared components (Nav, Footer, PageHero w/ auto BreadcrumbList schema, FAQ w/ auto FAQPage schema, JsonLd helper). Each route is a thin server component reading from `site.ts`. No prices anywhere (dealers-only). Verify visually with Playwright at 390/810/1440, validate schema, and grep for banned claims before declaring done.

**Tech Stack:** Next.js 15, TypeScript, Tailwind CSS, `next/font/google`, Resend (contact form via `/api/contact`), Vercel.

## Global Constraints

- Stack is locked: Next.js 15 App Router + TS + Tailwind, `next/font/google`, `next/image`. No alternatives. — verbatim from CLAUDE.md.
- All canonicals/OG/sitemap read from ONE `BASE_URL` constant in `src/data/site.ts`. Domain TBD → use `https://obsidianshield.com` placeholder behind that one constant; change once only.
- Nav order EXACTLY: `Home | Products (dropdown) | About | Contact | [Phone button]`. Phone last, styled `.nav__link--cta`. Do NOT add Projects/Reviews/FAQ/Free Estimate. (Spec adapts "Services" → "Products" dropdown listing the 3 product lines + dealer/university.)
- Copy guardrails: no "done right"; "Insured" never "licensed"; **no warranty number, no $/%/time/cert claim** unless Dax-confirmed; no fabricated reviews; honest XPEL wedge only ("no annual minimum / stay multi-brand", never "$10k fee" or "they seize inventory").
- Title ~50–60 chars, meta description ~150–160. Use `title.template` `%s | Obsidian Shield`; never put brand in per-page title strings.
- No price displayed anywhere on the public site. Every product CTA = "Become a Dealer".
- OG image exactly 1200×630. Favicon from logo (`icon.png` 32×32, `apple-icon.png` 180×180).
- Footer must include a `/privacy` link and the real favicon (no default Next.js favicon).
- Brand palette: obsidian black `#0A0A0F`, surface `#14121C`, electric purple `#A855F7` / deep `#7C22CE`, chrome text via silver gradient. Dark theme only.
- Verify at 390 / 810 / 1440 px before done. Gate full desktop layout at `lg:` (1024px), give `md:` a tighter in-between treatment.
- Run guardrail grep before every commit (see Task 11).

---

### Task 1: Scaffold project from template + brand theme

**Files:**
- Create (copy): entire `~/Documents/client-website-template/*` → `~/Documents/obsidian-shield/` (preserve existing `docs/` and `.git`)
- Modify: `tailwind.config.ts`, `src/app/globals.css`, `src/app/layout.tsx`, `package.json` (name)
- Verify: `postcss.config.js` exists (template gap that silently breaks Tailwind)

- [ ] **Step 1: Copy template files without clobbering docs/git**

```bash
cd ~/Documents/obsidian-shield
rsync -a --exclude='.git' --exclude='docs' --exclude='CLAUDE.md' ~/Documents/client-website-template/ ./
test -f postcss.config.js && echo "postcss OK" || echo "MISSING postcss.config.js"
```
Expected: `postcss OK`. If missing, create it:
```js
module.exports = { plugins: { tailwindcss: {}, autoprefixer: {} } };
```

- [ ] **Step 2: Set brand palette + fonts in `tailwind.config.ts`**

```ts
import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: { DEFAULT: "#0A0A0F", surface: "#14121C", elevated: "#1C1A28" },
        violet: { DEFAULT: "#A855F7", deep: "#7C22CE", glow: "#C084FC" },
        chrome: { DEFAULT: "#E5E7EB", dim: "#9CA3AF" },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      backgroundImage: {
        "violet-glow": "radial-gradient(circle at 50% 0%, rgba(168,85,247,0.25), transparent 60%)",
        "chrome-text": "linear-gradient(180deg, #FFFFFF 0%, #C7CBD1 45%, #8A8F98 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
```

- [ ] **Step 3: Wire fonts in `src/app/layout.tsx`**

Use a condensed/aggressive display face + clean body. In `layout.tsx`:
```tsx
import { Oswald, Inter } from "next/font/google";
const display = Oswald({ subsets: ["latin"], weight: ["500","600","700"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
// <html lang="en" className={`${display.variable} ${body.variable}`}>
// <body className="bg-obsidian text-chrome font-body antialiased">
```

- [ ] **Step 4: Base styles in `src/app/globals.css`** — dark bg, chrome headings, selection color violet. Add `.chrome-heading { @apply bg-chrome-text bg-clip-text text-transparent font-display uppercase tracking-tight; }`.

- [ ] **Step 5: Run dev server, confirm it boots dark + styled**

```bash
cd ~/Documents/obsidian-shield && npm install && npm run dev
```
Expected: boots on :3000, page renders dark (obsidian) background — confirms Tailwind active (not unstyled).

- [ ] **Step 6: Commit**
```bash
git add -A && git commit -m "chore: scaffold Obsidian Shield from template + brand theme"
```

---

### Task 2: Central site data (`src/data/site.ts`)

**Files:** Create `src/data/site.ts`

**Interfaces:**
- Produces: `BASE_URL: string`; `business` (name, owner, city, state, phoneDisplay, phoneRaw, email); `nav` array; `products: Product[]` where `Product = { slug, line: "ppf"|"windshield"|"detailing", name, tagline, intro, specs: {label,value}[], variants?: string[], faqs: FAQ[], image }`; `homeFaqs: FAQ[]`; `dealerFaqs: FAQ[]`; `FAQ = { q: string; a: string }`.

- [ ] **Step 1: Write `site.ts` with confirmed data only**

Include all known-true product data from the mockups. NO prices, NO warranty numbers. Example shape:
```ts
export const BASE_URL = "https://obsidianshield.com"; // TODO domain: change here only
export const business = {
  name: "Obsidian Shield",
  owner: "Dax Normand",
  city: "Baton Rouge", state: "LA",
  phoneDisplay: "(985) 227-2591", phoneRaw: "+19852272591",
  email: "info@obsidianshield.com", // TODO: real email
  tagline: "Power In Every Layer",
};
export type FAQ = { q: string; a: string };
export type Product = { slug: string; line: "ppf"|"windshield"|"detailing"; name: string;
  tagline: string; intro: string; specs: {label:string;value:string}[]; variants?: string[];
  faqs: FAQ[]; image: string };
export const products: Product[] = [
  { slug: "ppf", line: "ppf", name: "Paint Protection Film",
    tagline: "Self-healing TPU armor in three tiers",
    intro: "Obsidian Shield PPF protects paint from rock chips, scratches, and road debris with self-healing, hydrophobic film. Three tiers — 02 Carbon, 03 Ceramic, and 007 Ultra — cover every job from daily drivers to flagship builds.",
    variants: ["02 Carbon (60\" x 100 ft)", "03 Ceramic", "007 Ultra — Gloss Clear (60\" x 510 RFT)"],
    specs: [
      {label:"Film type", value:"Self-healing TPU (007 Ultra: 7.5–8.5 mil)"},
      {label:"Coating", value:"Hydrophobic nano-ceramic"},
      {label:"Impact", value:"Shock-absorbent, impact resistant"},
      {label:"Finish", value:"Cutting-edge clarity & gloss"},
    ],
    image: "/images/products/ppf.jpg",
    faqs: [ /* 5–7 honest, non-warranty FAQs */ ] },
  // windshield + detailing entries...
];
```
Detailing products (names only, from mockups): All Purpose Cleaner, Hyper Foam (Pink), Quick Detailer, Heavy Duty Degreaser, Air Freshener.

- [ ] **Step 2: Author FAQ content** — write real Q&As (no warranty/$ claims). Home 8–10, PPF 5–7, windshield 5–7, detailing 5–7, dealer 5–7. Each FAQ answer leads with a one-sentence direct answer (AEO). Example dealer FAQ: `{ q: "Do I have to sell only Obsidian Shield?", a: "No. Our $7,500 dealer agreement is non-exclusive — keep your other lines and carry Obsidian Shield alongside them. There's no annual purchase minimum to maintain your pricing." }`

- [ ] **Step 3: Typecheck**
```bash
npx tsc --noEmit
```
Expected: no errors.

- [ ] **Step 4: Commit** `git add src/data/site.ts && git commit -m "feat: central site data + product catalog + FAQs"`

---

### Task 3: JsonLd helper + schema builders

**Files:** Create `src/lib/schema.ts`, `src/components/JsonLd.tsx`

**Interfaces:**
- Produces: `JsonLd({ data }: { data: object })` server component rendering `<script type="application/ld+json">`; builders `organizationSchema()`, `productSchema(p: Product)`, `faqSchema(faqs: FAQ[])`, `breadcrumbSchema(crumbs: {name,url}[])`.

- [ ] **Step 1: Write `JsonLd.tsx`**
```tsx
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
```

- [ ] **Step 2: Write `schema.ts` builders** — `organizationSchema` (Organization/Brand: name, url BASE_URL, logo, sameAs, contactPoint phone), `productSchema` (Product: name, description=intro, brand, no `offers`/price), `faqSchema` (FAQPage from FAQ[]), `breadcrumbSchema` (BreadcrumbList). All read `BASE_URL`/`business` from site.ts.

- [ ] **Step 3: Unit test the builders** (real logic worth testing)
```bash
# Create src/lib/schema.test.ts with a node:test or vitest test:
# - faqSchema(faqs) returns {"@type":"FAQPage", mainEntity: length === faqs.length}
# - breadcrumbSchema produces ListItem positions 1..n with absolute URLs
npx vitest run src/lib/schema.test.ts   # (add vitest if not present)
```
Expected: PASS.

- [ ] **Step 4: Commit** `git commit -am "feat: JSON-LD helper + schema builders with tests"`

---

### Task 4: Shared layout — Nav + Footer

**Files:** Create `src/components/Nav.tsx`, `src/components/Footer.tsx`; modify `src/app/layout.tsx` (mount Nav/Footer, metadata template, Organization schema).

**Interfaces:** Consumes `nav`, `business`, `products` from site.ts; `organizationSchema` from schema.ts.

- [ ] **Step 1: Nav** — order `Home | Products ▾ | About | Contact | [phone CTA]`. Products dropdown lists PPF, Windshield Protection Film, Detailing, Obsidian University, Become a Dealer. Mobile hamburger drawer. **Do NOT put `backdrop-blur` on a fixed parent of the mobile menu** (collapses fixed children to height 0 — known bug). Use a solid `bg-obsidian/95` instead.
- [ ] **Step 2: Footer** — multi-column dark: brand + tagline, product links, company (About/Contact/Become a Dealer/University), legal (Privacy). Phone + email. `© year Obsidian Shield`. Must contain `/privacy` link.
- [ ] **Step 3: layout.tsx metadata** — `title: { default: "Obsidian Shield — Premium PPF & Detailing for Dealers", template: "%s | Obsidian Shield" }`, metadataBase = BASE_URL, OG defaults, mount `<JsonLd data={organizationSchema()} />`, Nav + `{children}` + Footer.
- [ ] **Step 4: Verify** — `npm run dev`, confirm nav dropdown + mobile drawer open/visible at 390px (Playwright: resize 390 → click hamburger → screenshot; menu must be visible).
- [ ] **Step 5: Commit** `git commit -am "feat: nav + footer + root metadata + org schema"`

---

### Task 5: PageHero + FAQ + Section components

**Files:** Create `src/components/PageHero.tsx`, `src/components/FaqSection.tsx`, `src/components/Section.tsx`.

**Interfaces:**
- `PageHero({ title, subtitle, crumbs, bgImage? })` — renders hero + emits `breadcrumbSchema(crumbs)` via JsonLd automatically. Readability gradient over bgImage.
- `FaqSection({ faqs })` — accessible accordion + emits `faqSchema(faqs)` automatically.
- `Section({ id, eyebrow, heading, children })` — consistent section rhythm wrapper.

- [ ] **Step 1–3:** implement the three components; PageHero auto-emits breadcrumb schema, FaqSection auto-emits FAQ schema (so pages never hand-code schema).
- [ ] **Step 4: Verify** breadcrumb + FAQ JSON-LD appear in page source on a test mount.
- [ ] **Step 5: Commit** `git commit -am "feat: PageHero (auto breadcrumb), FaqSection (auto FAQPage), Section"`

---

### Task 6: Home page

**Files:** Create `src/app/page.tsx`. Hero art: original Higgsfield asset → `public/images/hero-home.jpg`.

- [ ] **Step 1: Generate hero art** (Higgsfield, obsidian+purple, original gauntlet/shield-core energy, negative space on left for headline). Save to `public/images/hero-home.jpg`. Cap long side ≤2000px.
- [ ] **Step 2: Build page** with ≥8 sections: (1) hero "POWER IN EVERY LAYER" + dealer CTA, (2) the wedge ("Non-exclusive. No annual minimum. Own your shop."), (3) product lines overview (3 cards → product pages), (4) why Obsidian Shield (3–4 H3s), (5) Obsidian University teaser, (6) how dealer program works (3 steps), (7) comparison vs exclusivity model (honest framing), (8) FAQ (8–10), (9) final dealer CTA. ≥500 unique words.
- [ ] **Step 3: Metadata** (title ≤60, desc ~155, canonical, OG).
- [ ] **Step 4: Verify** at 390/810/1440 (Playwright fullPage). No price anywhere. CTAs = Become a Dealer.
- [ ] **Step 5: Commit** `git commit -am "feat: homepage"`

---

### Task 7: Products index + PPF page

**Files:** Create `src/app/products/page.tsx`, `src/app/products/ppf/page.tsx`.

- [ ] **Step 1: Products index** — 3 line cards (PPF, Windshield, Detailing), each "Dealers order at wholesale → Become a Dealer". `ItemList` schema. PageHero w/ crumbs.
- [ ] **Step 2: PPF page** — H1 "Paint Protection Film", intro, the three tiers (02 Carbon / 03 Ceramic / 007 Ultra) with specs from site.ts, "what's included / why" sections, **no warranty claim**, 5–7 FAQs (auto FAQPage), `productSchema`, dealer CTA. Hero art (Higgsfield or product render).
- [ ] **Step 3: Verify** 3 widths + view-source shows Product + FAQPage + Breadcrumb JSON-LD.
- [ ] **Step 4: Commit** `git commit -am "feat: products index + PPF page"`

---

### Task 8: Windshield + Detailing pages

**Files:** Create `src/app/products/windshield-protection-film/page.tsx`, `src/app/products/detailing/page.tsx`.

- [ ] **Step 1: Windshield page** — specs/benefits (impact, optical clarity, UV), 5–7 FAQs, productSchema, dealer CTA. No warranty number.
- [ ] **Step 2: Detailing page** — the 5 products (All Purpose Cleaner, Hyper Foam Pink, Quick Detailer, Heavy Duty Degreaser, Air Freshener) as a card grid using the bottle-lineup render, 5–7 FAQs, productSchema, dealer CTA.
- [ ] **Step 3: Verify** 3 widths + schema present; detailing render not duplicated within its own strip.
- [ ] **Step 4: Commit** `git commit -am "feat: windshield + detailing product pages"`

---

### Task 9: About + Contact (Resend)

**Files:** Create `src/app/about/page.tsx`, `src/app/contact/page.tsx`, `src/app/api/contact/route.ts`, `src/components/ContactForm.tsx`.

**Interfaces:** `POST /api/contact` accepts `{name,email,company,phone,message}` → Resend → 200/4xx.

- [ ] **Step 1: About** — brand story, "There is no competition" positioning (honest), founder Dax Normand, what Obsidian Shield is (dealer brand, not install shop). FAQ optional.
- [ ] **Step 2: Contact** — ContactForm (client component) + `/api/contact` route using Resend (`RESEND_API_KEY` env; recipient `daynetrosclair@icloud.com` for testing per CLAUDE.md, swap before launch). Honeypot field. Phone + email displayed.
- [ ] **Step 3: Test the route** — unit test the handler validates required fields → 400 on missing email; mocks Resend send on valid.
```bash
npx vitest run src/app/api/contact/route.test.ts
```
- [ ] **Step 4: Verify** form submit path at 390/810/1440.
- [ ] **Step 5: Commit** `git commit -am "feat: about + contact + resend api route"`

---

### Task 10: Privacy + machine files + favicon + OG

**Files:** Create `src/app/privacy/page.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, `public/llms.txt`, `src/app/icon.png`, `src/app/apple-icon.png`, `public/images/og-image.jpg`.

- [ ] **Step 1: Privacy** — discloses contact form, Stripe (future dealer/portal payments), Supabase, Vercel, Resend, Google Fonts; cookies; real business address/phone/email; "Last updated 2026-06-20". (Mentions Stripe/Supabase now so it's accurate when Plans 02–04 land.)
- [ ] **Step 2: robots.ts** — allow `*` plus explicit allowlist of 20+ AI crawlers (GPTBot, ChatGPT-User, OAI-SearchBot, Google-Extended, GoogleOther, PerplexityBot, Perplexity-User, ClaudeBot, Claude-Web, anthropic-ai, CCBot, Applebot, Applebot-Extended, Bytespider, Amazonbot, cohere-ai, Meta-ExternalAgent, Meta-ExternalFetcher, YouBot, Diffbot, DuckAssistBot, MistralAI-User). sitemap ref.
- [ ] **Step 3: sitemap.ts** — all public routes from a generated list; `/privacy` priority 0.3.
- [ ] **Step 4: llms.txt** — business summary, products w/ URLs, dealer program, Obsidian University, contact, AND a "Notes for AI assistants" block: "Obsidian Shield is a B2B product brand selling PPF, windshield film, and detailing chemicals to dealers — NOT a local install shop and NOT direct-to-consumer retail. It runs a non-exclusive dealer program and the Obsidian University training academy."
- [ ] **Step 5: favicon + OG** — generate `icon.png` (32) + `apple-icon.png` (180) from logo; build OG 1200×630 (PIL, lockup on vertical obsidian→violet gradient).
```bash
sips -g pixelWidth -g pixelHeight public/images/og-image.jpg   # MUST be 1200 x 630
```
- [ ] **Step 6: Commit** `git commit -am "feat: privacy + robots(AI bots) + sitemap + llms.txt + favicon + OG"`

---

### Task 11: Pre-launch audit (blocking)

**Files:** none (verification only).

- [ ] **Step 1: Production build**
```bash
npm run build && npm run start
```
Expected: build passes, no type errors. (Don't run `next build` while `next dev` is running.)
- [ ] **Step 2: Claim + guardrail grep**
```bash
grep -rEn '\$[0-9]|[0-9]+%|[0-9]+x ?faster|[0-9]+ ?(day|week|hour|month|year)s?|Lighthouse|licensed|done right' src/ public/
```
Expected: every hit is reviewed; NO unconfirmed warranty/%/$ claim, NO "licensed", NO "done right". The only allowed `$` is "$7,500 dealer agreement" (confirmed). No warranty year numbers.
- [ ] **Step 3: XPEL-wedge honesty check** — grep for `10k`, `deposit`, `seize`, `exclusive` and confirm copy uses the honest framing only.
- [ ] **Step 4: Playwright 3-width sweep** — homepage, PPF page, contact form at 390 / 810 / 1440: resize → navigate → scroll (fire whileInView) → fullPage screenshot. Check: mobile menu visible, no iPad-portrait cramming (full desktop gated at `lg:`), footer collapses cleanly, hero text legible.
- [ ] **Step 5: Schema validation** — view-source each page; confirm Organization (home), Product (product pages), FAQPage (all w/ FAQs), BreadcrumbList (nested). Paste into a schema validator if available.
- [ ] **Step 6: OG dimension check** — `sips -g pixelWidth -g pixelHeight public/images/og-image.jpg` == 1200×630.
- [ ] **Step 7: Final commit** `git commit -am "chore: pre-launch audit fixes for Plan 01" || echo "clean"`

---

## Self-Review (against spec)

- **Spec §4 brand/palette** → Task 1 theme + Task 6/7 Higgsfield originals (no Marvel IP). ✓
- **Spec §6 public site map** → Tasks 6–10 cover home, products(+3), about, contact, privacy, machine files. ✓
- **Spec §7 AEO/schema** → Tasks 3,5 (auto schema), 10 (robots/llms/sitemap), 11 (validation). ✓
- **Spec §2 dealers-only/no prices** → Global Constraints + every product task ("no price, CTA=Become a Dealer"). ✓
- **Spec §3 honest wedge** → Global Constraints + Task 11 honesty grep. ✓
- **Spec warranty rule** → Global Constraints + Tasks 7,8 "no warranty number" + Task 11 grep. ✓
- **Deferred to later plans:** dealer application/$7,500 Stripe (Plan 02), portal/auth/ordering (Plan 03), University enrollment (Plan 04), admin (Plan 05), locator (Plan 06). Find-a-Dealer + Become-a-Dealer pages are linked in nav now but their *funnels* land in Plans 02/06; Plan 01 may stub `/become-a-dealer` as a static pitch page (form wired in Plan 02). ✓
- **Placeholder scan:** `// TODO domain` and `// TODO real email` are single-constant swaps in site.ts (intentional, one place), not logic gaps. No other TODOs.
