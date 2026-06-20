# Obsidian Shield — Design Spec

**Date:** 2026-06-20
**Client:** Dax Normand — Obsidian Shield (Baton Rouge, LA)
**Builder:** Strykora (Dayne Trosclair)
**Status:** Approved business model; spec for review before implementation plan.

---

## 1. Overview

Obsidian Shield is a **national automotive product brand** selling **paint protection film (PPF), windshield protection film, and detailing chemicals** to **dealers (auto shops)** — competing head-on with XPEL. It is **not** a local install shop and does **not** use the standard Strykora local-SEO city-pages playbook.

Three connected systems on one site:

1. **Brand + product showcase** — public, no prices, drives dealer recruitment.
2. **Dealer program + gated wholesale ordering portal** — apply → pay $7,500 (Stripe) → approved → log in → order product at wholesale (Stripe).
3. **Obsidian University** — training academy (TINT · PPF & VINYL · DETAILING); enroll + pay via Stripe.

**Scope decision:** Everything ships in **v1** (full gated portal at launch, not phased).

**Payment rail:** **Stripe for everything** — $7,500 dealer fee, course enrollment, and dealer wholesale reorders. One place, one dashboard.

---

## 2. Business model (confirmed)

- **Who buys:** dealers only. No public retail. Wholesale pricing is login-gated to approved dealers.
- **Dealer fee:** **$7,500 non-exclusive** agreement (vs XPEL's exclusivity model).
- **Owner:** Dax Normand. **Base:** Baton Rouge, LA. **Phone:** (985) 227-2591 (tel:+19852272591).
- **Domain / email:** TBD (Dax to provide). Use a single `BASE_URL` constant once chosen.

---

## 3. Competitive positioning (from deep XPEL research)

### The wedge — honest version (critical)
The "$10k deposit / exclusive / they'll seize your product" framing is installer folklore. Verified reality:

- XPEL's **$10,000 is an annual purchase minimum** to keep wholesale pricing — **not** a sign-up fee or deposit. Application is free.
- Exclusivity is **incentivized, not contractually mandated** in any public document: an "XPEL Exclusive" account class waives the minimum + better pricing; shops get "flagged" for promoting competitors. Soft enforcement.
- The real lock-in is **DAP** (pattern-cutting software): cut-codes require XPEL film; software gets cheaper the more film you buy.

**Copy guardrails (do NOT ship claims we can't defend):**
- ❌ Never say "XPEL charges a $10k fee/deposit." ✅ Say "no annual purchase minimums."
- ❌ Never say "XPEL will legally seize your inventory." ✅ Say "stay multi-brand — no exclusivity marriage."
- ✅ Quotable & true: XPEL's own VP said their "number one complaint" is shops using XPEL *and* other brands.

**Approved core message:**
> Premium PPF, windshield film & detailing chemicals. Non-exclusive $7,500 dealer agreement. Keep your other lines, skip the annual minimum, own your shop.

### What we mirror
- **Product taxonomy by tier.** XPEL: Ultimate Plus (7.6 mil / 10 yr), Stealth (satin / 7 yr), Color PPF, Armor. Ours: **02 Carbon, 03 Ceramic, 007 Ultra (Gloss Clear, self-healing TPU 7.5–8.5 mil, hydrophobic nano-ceramic, shock-absorbent)** + windshield film + detailing line.
- **Find-a-Dealer locator** (counter to XPEL's installer-locator pull-through marketing).
- **Training academy** (Obsidian University = counter to XPEL training + DAP moat).

### Warranty rule
10-year PPF warranty is the **industry norm** (XPEL, 3M, SunTek, STEK). **Do not publish any Obsidian Shield warranty number until Dax confirms it in writing.** Until then, route to "contact us / see dealer agreement."

### Design bar
Competitors (STEK, PPFWERKS) stop at "dark hero + supercar photos + testimonials." None do real schema/AEO depth or modern UX. That's where this build laps them.

---

## 4. Brand & visual direction

- **Palette:** obsidian black base, **electric purple/violet** accent, chrome/silver gradient wordmarks. Cracked-obsidian texture + lightning/energy glow. Cinematic, high-contrast, product-render-forward.
- **Taglines:** `POWER IN EVERY LAYER`, `THERE IS NO COMPETITION`.
- **Voice:** aggressive, confident, dealer-to-dealer (not consumer-cutesy like XPEL).
- **Art:** **original Higgsfield art only.** Recreate the gauntlet/lightning/obsidian-shard energy as original assets — do **not** use the Marvel-IP renders (Thanos gauntlet, Stormbreaker) from the mockups. Zero trademark exposure; Obsidian Shield owns everything.
- **Logo:** faceted-shield gem + chrome "OBSIDIAN SHIELD" wordmark (from mockups). Need clean transparent PNG; else extract/regenerate.
- **Product renders:** the bottle lineup + PPF box/roll renders from the mockups are usable brand assets (no third-party IP).

---

## 5. Tech architecture

Locked stack + the e-commerce/app additions:

- **Next.js 15 App Router + TypeScript + Tailwind**, Vercel + GitHub. Start from `~/Documents/client-website-template`.
- **Supabase** — Postgres + Auth (dealer accounts), product catalog, orders, applications. (Same stack as Headland.)
- **Stripe** — Checkout for: (a) $7,500 dealer fee, (b) course enrollment, (c) dealer wholesale cart. Webhooks update Supabase (payment → provision/flag account, record order).
- **Resend** — transactional + contact email (application received, account approved, order confirmation).
- **Higgsfield** — original hero/brand art in obsidian+purple palette.
- Favicon from logo, OG image 1200×630, `llms.txt`, `robots.ts` (20+ AI crawlers), full schema layer, sitemap, `/privacy`.

### Auth & gating
- Public site: fully open, no prices.
- Dealer portal: Supabase Auth (email magic link or password). Middleware gates `/portal/*`.
- Account states: `applied` → `approved` (after $7,500 Stripe payment + Dax's manual approval) → `active`. Only `active` dealers see wholesale prices + can order.
- Admin (Dax): approve/reject applications, manage products + wholesale pricing + inventory, view orders.

### Data model (Supabase, draft)
- `dealers` — id, business name, contact, address, status, stripe_customer_id, created_at.
- `dealer_applications` — id, form fields, status, dealer_fee_paid (bool), stripe_session_id.
- `products` — id, line (ppf | windshield | detailing), name, sku, specs (jsonb), images, wholesale_price, msrp, inventory, active.
- `orders` — id, dealer_id, line items (jsonb), total, stripe_payment_intent, status, created_at.
- `course_enrollments` — id, name, contact, course_track, status, stripe_session_id.
- RLS: dealers read only their own orders; products' wholesale_price readable only by `active` dealers; admin role full access.

### Payment flows (Stripe)
1. **Dealer fee** — application form → Stripe Checkout ($7,500 one-time) → webhook marks `dealer_fee_paid` → Dax approves → account provisioned → Resend "approved" email.
2. **Course enrollment** — course page → Stripe Checkout (course price) → webhook records enrollment → Resend confirmation.
3. **Wholesale order** — gated portal cart → Stripe Checkout → webhook writes `orders` row, decrements inventory → Resend order confirmation.

---

## 6. Site map

### Public (no auth)
- `/` **Home** — cinematic hero, brand story, product-line overview, the non-exclusive dealer pitch, Obsidian University teaser, social proof slot (only if real), 8–10 FAQs, CTAs (Become a Dealer / Find a Dealer).
- `/products` **Products index** — three lines, no prices, "Become a dealer to order."
- `/products/ppf` — 02 Carbon, 03 Ceramic, 007 Ultra. Specs, finishes, roll sizes. Product schema. 5–7 FAQs.
- `/products/windshield-protection-film` — specs, benefits. 5–7 FAQs.
- `/products/detailing` — All Purpose Cleaner, Hyper Foam (Pink), Quick Detailer, Heavy Duty Degreaser, Air Freshener. 5–7 FAQs.
- `/become-a-dealer` — the core funnel: the wedge (non-exclusive, no minimums, multi-brand, own your shop), benefits, how-it-works, comparison vs the exclusivity model (honest framing), application form → Stripe $7,500. 5–7 FAQs.
- `/obsidian-university` — TINT · PPF & VINYL · DETAILING academy. Course tracks, what's covered, who it's for, format, enroll → Stripe. Course schema. 4–5 FAQs.
- `/find-a-dealer` — dealer locator (map + search) once dealers exist; placeholder/early state at launch.
- `/about` — brand story, "There is no competition" positioning, owner/founder.
- `/contact` — Resend form, phone, email.
- `/privacy` — discloses Stripe, Supabase, Resend, Vercel, Formspree/Resend, cookies; real business info; last-updated.

### Gated (auth)
- `/portal` — dealer dashboard (order history, account, marketing assets download).
- `/portal/catalog` — wholesale catalog w/ prices → cart → Stripe.
- `/portal/orders` — order history + reorder.

### Admin
- `/admin` — applications queue (approve/reject), product/pricing/inventory management, orders, enrollments. (Simple, gated to Dax's role. Could use Supabase dashboard for v1 if time-constrained — decide in plan.)

### Machine
- `/sitemap.xml`, `/robots.txt` (20+ AI crawlers), `/llms.txt` (what Obsidian Shield does + explicitly does NOT do — e.g., "not a local install shop; sells to dealers").

---

## 7. SEO / AEO layer

Search intent is **product + brand + dealer-recruitment + training**, not local. Target terms: "become a PPF dealer," "non-exclusive PPF supplier," "wholesale paint protection film," "PPF training academy," "[brand] vs XPEL dealer program," "private label / dealer PPF program."

- **Schema:** Organization/Brand (home), Product (each product), Course (University), FAQPage (everywhere with FAQs), BreadcrumbList (nested pages, auto from PageHero).
- **FAQ density:** home 8–10, each product 5–7, dealer page 5–7, University 4–5.
- **Direct-answer copy:** question-led H2s with a one-sentence answer first.
- **llms.txt** names the model precisely so AI engines recommend correctly (B2B dealer brand, not consumer installer).

---

## 8. Open items before launch (non-blocking for the plan)

- Domain + business email (Dax).
- **Real SKU list + wholesale & MSRP pricing** per product.
- **Confirmed product claims** — especially warranty terms (don't fabricate), film specs beyond what mockups state.
- **Course details** — tracks, length, format (in-person Baton Rouge? online?), pricing, schedule.
- Stripe account + Supabase project + Resend domain setup.
- Transparent-PNG logo if available.
- Real testimonials/dealers before any social-proof or locator content goes live.

---

## 9. Out of scope (v1)

- Local-SEO city pages (national brand).
- Public retail / DTC checkout.
- DAP-style pattern-cutting software (note as future moat consideration; not built).
- Multi-language.
