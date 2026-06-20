// =============================================================================
// Obsidian Shield — Central Site Data
// Every page reads from this module. To change a piece of global data, change
// it here and nowhere else.
// =============================================================================

// ---------------------------------------------------------------------------
// Base URL & Business
// ---------------------------------------------------------------------------

export const BASE_URL = "https://obsidianshield.com"; // TODO domain: change here only

export const business = {
  name: "Obsidian Shield",
  owner: "Dax Normand",
  city: "Baton Rouge",
  state: "LA",
  phoneDisplay: "(985) 227-2591",
  phoneRaw: "+19852272591",
  email: "info@obsidianshield.com", // TODO: real email
  tagline: "Power In Every Layer",
  taglineAlt: "There Is No Competition",
} as const;

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------

export const nav = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  {
    label: "PPF",
    href: "/products/ppf",
    parent: "Products",
  },
  {
    label: "Windshield Film",
    href: "/products/windshield-protection-film",
    parent: "Products",
  },
  {
    label: "Detailing",
    href: "/products/detailing",
    parent: "Products",
  },
  { label: "Dealer Program", href: "/become-a-dealer" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

// Flat top-level nav for the header (dropdowns handled separately)
export const topNav = [
  { label: "Products", href: "/products" },
  { label: "Dealer Program", href: "/become-a-dealer" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

// Products sub-nav for the "Products" dropdown
export const productsNav = [
  { label: "Paint Protection Film", href: "/products/ppf" },
  { label: "Windshield Film", href: "/products/windshield-protection-film" },
  { label: "Detailing Chemicals", href: "/products/detailing" },
] as const;

// ---------------------------------------------------------------------------
// FAQ type
// ---------------------------------------------------------------------------

export type FAQ = { q: string; a: string };

// ---------------------------------------------------------------------------
// Product type
// ---------------------------------------------------------------------------

export type Product = {
  slug: string;
  line: "ppf" | "windshield" | "detailing";
  name: string;
  tagline: string;
  intro: string;
  specs: { label: string; value: string }[];
  variants?: string[];
  faqs: FAQ[];
  image: string;
};

// ---------------------------------------------------------------------------
// Products
// ---------------------------------------------------------------------------

export const products: Product[] = [
  // ------------------------------------------------------------------
  // Paint Protection Film
  // ------------------------------------------------------------------
  {
    slug: "ppf",
    line: "ppf",
    name: "Paint Protection Film",
    tagline: "Self-healing TPU armor in three tiers",
    intro:
      "Obsidian Shield PPF protects paint from rock chips, scratches, and road debris with self-healing, hydrophobic film. Three tiers — 02 Carbon, 03 Ceramic, and 007 Ultra — cover every job from daily drivers to flagship builds. Your dealers can offer a complete PPF solution under one stocking relationship.",
    variants: [
      '02 Carbon (60" x 100 ft)',
      "03 Ceramic",
      '007 Ultra — Gloss Clear (60" x 510 RFT)',
    ],
    specs: [
      { label: "Film type", value: "Self-healing TPU" },
      { label: "Thickness (007 Ultra)", value: "7.5–8.5 mil" },
      { label: "Coating", value: "Hydrophobic nano-ceramic coating" },
      { label: "Impact protection", value: "Shock-absorbent, impact resistant" },
      { label: "Optical quality", value: "Cutting-edge clarity & gloss" },
      { label: "Roll size — 007 Ultra", value: '60" x 510 RFT' },
      { label: "Roll size — 02 Carbon", value: '60" x 100 ft' },
    ],
    image: "/images/products/ppf.jpg",
    faqs: [
      {
        q: "What are the three PPF tiers and how do they differ?",
        a: "Obsidian Shield offers three tiers to cover the full market: 02 Carbon for everyday drivers, 03 Ceramic for clients who want added ceramic properties, and 007 Ultra for flagship and premium builds. The 007 Ultra is our top-tier film — a self-healing TPU at 7.5–8.5 mil with a factory-applied hydrophobic nano-ceramic coating, shock-absorbent construction, and the clearest, glossiest finish in the lineup. Carrying all three lets your shop up-sell to the job at hand.",
      },
      {
        q: "What is self-healing film and how does it work?",
        a: "Self-healing PPF uses a TPU (thermoplastic urethane) top coat that flows back into place when light swirl marks or fine scratches occur, typically accelerated by heat — sunlight or warm water. The result is that minor surface abrasions disappear without buffing or reapplication, keeping the paint underneath protected longer and reducing callback labor for your installers.",
      },
      {
        q: "Does Obsidian Shield PPF require any special tools or training to install?",
        a: "Obsidian Shield PPF installs with standard professional PPF equipment — slip solution, squeegees, a heat gun, and a plotter for pre-cut patterns. If your team already installs any major brand of PPF, they can install ours with the same process. We are available to answer installation questions for dealer accounts.",
      },
      {
        q: "How is the 007 Ultra roll size (60\" x 510 RFT) different from the 02 Carbon (60\" x 100 ft)?",
        a: "The 007 Ultra comes on a 510 RFT (rolled footage) spool, making it suited for high-volume shops that want to minimize roll changes on larger jobs. The 02 Carbon comes in 100 ft rolls, which is a practical quantity for shops doing smaller or more varied coverage areas. Both are 60 inches wide — the standard width for full-panel PPF coverage.",
      },
      {
        q: "Can I carry Obsidian Shield PPF alongside other PPF brands?",
        a: "Yes. Our dealer agreement is non-exclusive — you are never required to drop your existing PPF lines to carry ours. Obsidian Shield is designed to fit into your current product mix, not replace it. There is no annual purchase minimum attached to your dealer pricing.",
      },
      {
        q: "Is PPF a growing category for auto dealers and detailers?",
        a: "Yes. PPF has moved from a niche add-on into a standard offering at production detail shops and new-car dealerships alike, driven by consumers who want long-term paint protection on higher-value vehicles. Stocking a tiered PPF line lets your business capture the full range — from budget installations to high-margin flagship builds.",
      },
      {
        q: "Does the hydrophobic coating on the 007 Ultra eliminate the need for separate ceramic coating?",
        a: "The factory nano-ceramic coating on the 007 Ultra provides hydrophobic protection as part of the film itself, which simplifies the job for clients who want that finish without a separate coating step. Some installers still apply a ceramic coating over PPF for an added layer of gloss and protection — it is compatible, and the choice is yours.",
      },
    ],
  },

  // ------------------------------------------------------------------
  // Windshield Protection Film
  // ------------------------------------------------------------------
  {
    slug: "windshield-protection-film",
    line: "windshield",
    name: "Windshield Protection Film",
    tagline: "Optical clarity that stops rock chips before they spread",
    intro:
      "Obsidian Shield Windshield Film is a clear, optically transparent film engineered to absorb rock chip impacts before they spider into costly cracks. It maintains UV protection and full optical clarity so driver sightlines are never compromised. For dealers, it is a high-margin add-on that pairs naturally with every PPF or detailing sale.",
    specs: [
      {
        label: "Primary protection",
        value: "Impact & rock chip absorption",
      },
      { label: "Optical quality", value: "Crystal optical clarity" },
      { label: "UV protection", value: "UV-blocking" },
      { label: "Visibility", value: "No distortion to driver sightlines" },
    ],
    image: "/images/products/windshield.jpg",
    faqs: [
      {
        q: "What does windshield protection film actually protect against?",
        a: "Windshield film is engineered primarily to absorb rock chip impacts — the kind of debris that pits or cracks a windshield on the highway. When a chip does occur, the film helps contain it and reduces the chance it spreads into a full crack. It also blocks UV rays, which degrade interior surfaces over time.",
      },
      {
        q: "Will windshield film affect my customers' ability to see clearly?",
        a: "No. Obsidian Shield Windshield Film is optically clear by design — there is no visible tint, haze, or distortion. Driver sightlines remain fully unobstructed, and the film does not interfere with HUDs (heads-up displays) or ADAS camera systems in most installations.",
      },
      {
        q: "Is windshield film legal to install in all states?",
        a: "Windshield protection film that is optically clear and does not reduce visible light transmission is generally permissible under most state tinting laws, but regulations vary. We recommend that your installation team verify applicable state law in your market before offering windshield film services.",
      },
      {
        q: "Does windshield film eliminate the need for windshield replacement?",
        a: "Windshield film significantly reduces the likelihood that a rock chip will spread into a replacement-triggering crack, but it cannot prevent all damage in every scenario. Large debris or a severe impact can still damage both the film and the glass. The value proposition for your customers is protection that reduces replacement risk — not a guarantee of zero replacement.",
      },
      {
        q: "How does windshield film pair with PPF sales?",
        a: "Windshield film is a natural cross-sell alongside any PPF job — a customer who is already protecting their paint is receptive to protecting their glass. Offering both products creates a complete exterior protection package and increases the per-vehicle revenue your shop earns on each installation.",
      },
      {
        q: "Does Obsidian Shield offer windshield film in custom sizes?",
        a: "Contact us through your dealer account to discuss sizing options. As a dealer, you will have direct access to our team for product questions and ordering.",
      },
    ],
  },

  // ------------------------------------------------------------------
  // Detailing Chemicals
  // ------------------------------------------------------------------
  {
    slug: "detailing",
    line: "detailing",
    name: "Detailing Chemicals",
    tagline: "Professional-grade chemistry built for the shop floor",
    intro:
      "Obsidian Shield Detailing Chemicals are formulated for the production environment — efficient, effective, and branded for the shelf. The line covers everyday shop needs: cleaning, degreasing, foam washing, quick detailing, and interior freshening. Carrying the Obsidian Shield chemical line gives your shop a branded consumable that drives repeat orders from dealers.",
    variants: [
      "All Purpose Cleaner",
      "Hyper Foam (Pink)",
      "Quick Detailer",
      "Heavy Duty Degreaser",
      "Air Freshener",
    ],
    specs: [
      { label: "Line coverage", value: "5 products covering core shop needs" },
      {
        label: "All Purpose Cleaner",
        value: "Versatile surface cleaner for interior and exterior use",
      },
      {
        label: "Hyper Foam (Pink)",
        value: "High-foam pre-wash / contact wash soap",
      },
      {
        label: "Quick Detailer",
        value: "Between-wash surface refresh and light decontamination",
      },
      {
        label: "Heavy Duty Degreaser",
        value: "Engine bay, wheel wells, and heavy contamination removal",
      },
      {
        label: "Air Freshener",
        value: "Interior odor treatment and customer-experience finish",
      },
    ],
    image: "/images/products/detailing.jpg",
    faqs: [
      {
        q: "What products are in the Obsidian Shield detailing line?",
        a: "The line currently includes five products: All Purpose Cleaner, Hyper Foam (Pink), Quick Detailer, Heavy Duty Degreaser, and Air Freshener. Together they cover the core steps in a professional detail process — pre-wash, contact wash, decontamination, degreasing, and interior finishing.",
      },
      {
        q: "Are these products safe to use on PPF and ceramic-coated surfaces?",
        a: "Obsidian Shield detailing chemicals are formulated to be compatible with protected surfaces. For specific surface compatibility questions — particularly around Hyper Foam or the Heavy Duty Degreaser on coated vehicles — contact your dealer rep before first use on a customer's car.",
      },
      {
        q: "Is the Heavy Duty Degreaser safe for aluminum and painted surfaces?",
        a: "The Heavy Duty Degreaser is designed for heavy contamination scenarios like engine bays and wheel wells. As with any concentrated degreaser, dilution ratios and contact times matter — do not apply full-strength to painted or coated surfaces without testing. Your dealer account includes access to product data for safe use.",
      },
      {
        q: "Can I resell Obsidian Shield detailing chemicals retail, or are they shop-use only?",
        a: "As a dealer, how you use and sell the products is your call — whether that is shop-use consumption, retail shelf sales, or bundling with services. Reach out to discuss packaging and quantities that suit your sales model.",
      },
      {
        q: "Is there a minimum order quantity for detailing chemicals?",
        a: "There is no standing purchase minimum tied to your dealer agreement. Order quantities and reorder cadence are entirely up to your shop's needs. Contact your dealer rep to discuss bulk pricing for high-volume orders.",
      },
      {
        q: "Does the Hyper Foam require a foam cannon?",
        a: "Hyper Foam is optimized for foam cannon application, which maximizes its dwell time and cleaning action. It can also be used in a bucket wash, but the high-foam performance is best realized through a cannon or foam gun attachment.",
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Home FAQs (8–10)
// ---------------------------------------------------------------------------

export const homeFaqs: FAQ[] = [
  {
    q: "What is Obsidian Shield?",
    a: "Obsidian Shield is a B2B automotive protection brand that manufactures and distributes PPF, windshield film, and professional detailing chemicals exclusively to qualified dealers. We do not sell direct to consumers — our products reach the market through installer shops, auto dealerships, and detail centers that carry our line.",
  },
  {
    q: "Who can become an Obsidian Shield dealer?",
    a: "Any professional installer, auto dealership, or detail shop with an established business can apply for a dealer account. We are looking for operations that are already active in the protective film or detailing space and want to add or upgrade a product line.",
  },
  {
    q: "What does the dealer agreement require?",
    a: "The Obsidian Shield dealer agreement is a $7,500 non-exclusive agreement. There is no annual purchase minimum to maintain your dealer pricing, and you are never required to give up your other product lines. The agreement is designed to give you access to our full catalog and direct dealer support.",
  },
  {
    q: "Do I have to stop carrying my current PPF or chemical brands?",
    a: "No. Our dealer agreement is non-exclusive — you can carry Obsidian Shield alongside any other brands you currently stock. We do not push single-brand exclusivity or require you to drop existing supplier relationships.",
  },
  {
    q: "What products does Obsidian Shield offer?",
    a: "Obsidian Shield currently offers three product lines: Paint Protection Film (in three tiers — 02 Carbon, 03 Ceramic, and 007 Ultra), Windshield Protection Film, and a five-product Detailing Chemical line that covers foam washing, all-purpose cleaning, degreasing, quick detailing, and interior freshening.",
  },
  {
    q: "Where is Obsidian Shield based?",
    a: "Obsidian Shield is based in Baton Rouge, Louisiana. Our dealer network spans the region, and we are actively expanding into new markets.",
  },
  {
    q: "How do I place an order once I have a dealer account?",
    a: "Once your dealer account is set up, you will have a direct contact for ordering. Reach us by phone at (985) 227-2591 or by email, and your rep will handle order details, lead times, and any product questions.",
  },
  {
    q: "Is Obsidian Shield PPF self-healing?",
    a: "Yes. Obsidian Shield PPF uses a TPU construction that allows the top coat to flow back into place after light scuffs and swirl marks — typically activated by heat from the sun or warm water. Our 007 Ultra tier additionally features a factory-applied hydrophobic nano-ceramic coating.",
  },
  {
    q: "What makes Obsidian Shield different from other PPF brands?",
    a: "We are built for the dealer, not around the end consumer. Our non-exclusive, no-minimum agreement means you stay in control of your business. We offer a tiered PPF line — from daily-driver film to the 007 Ultra — alongside windshield film and detailing chemicals, so a single dealer relationship covers a broad range of your shop's needs.",
  },
  {
    q: "How do I get started?",
    a: "Contact us through the dealer program page or call (985) 227-2591. We will walk you through the dealer agreement and answer any questions about the product line before you commit to anything.",
  },
];

// ---------------------------------------------------------------------------
// Dealer FAQs (5–7)
// ---------------------------------------------------------------------------

export const dealerFaqs: FAQ[] = [
  {
    q: "Do I have to sell only Obsidian Shield?",
    a: "No. Our $7,500 dealer agreement is non-exclusive — keep your other lines and carry Obsidian Shield alongside them. There is no annual purchase minimum to maintain your pricing, and no exclusivity requirement attached to the agreement.",
  },
  {
    q: "What is included in the $7,500 dealer agreement?",
    a: "The $7,500 agreement establishes your dealer account and unlocks dealer pricing across our full product catalog — PPF, windshield film, and detailing chemicals. There is no annual purchase minimum attached to it. Contact us to discuss the full terms of your specific agreement.",
  },
  {
    q: "Is there a minimum order I have to place each month or quarter?",
    a: "No. There is no annual or periodic purchase minimum tied to your Obsidian Shield dealer account. You order when your shop needs product — not on a schedule set by us.",
  },
  {
    q: "Do you offer any support for dealers who are new to PPF?",
    a: "Yes. Dealer accounts have direct access to our team for product and installation questions. If you are setting up a PPF service for the first time, we can walk you through the product specifications and point you to resources that help your installers get up to speed.",
  },
  {
    q: "Can I become a dealer if I am a new shop?",
    a: "Reach out and let us know about your operation. We evaluate each application individually — the key factor is that you are an active, legitimate business in the automotive installation or detailing space. New shops are welcome to apply.",
  },
  {
    q: "How long does it take to get my first order after becoming a dealer?",
    a: "Contact us once your agreement is in place and we will discuss current lead times and available inventory. Availability depends on what you need and your location — our team will give you honest lead-time expectations before you commit to an order.",
  },
  {
    q: "Does being a dealer lock me into a contract term?",
    a: "Contact us directly to discuss agreement terms. We are straightforward about what the dealer agreement covers — including any term, renewal, or exit provisions — before you sign anything.",
  },
];
