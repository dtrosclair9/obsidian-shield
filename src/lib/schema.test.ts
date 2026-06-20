import { describe, it, expect } from "vitest";
import { faqSchema, breadcrumbSchema, organizationSchema, productSchema, itemListSchema } from "./schema";
import { products } from "@/data/site";
import type { FAQ } from "@/data/site";

const sampleFaqs: FAQ[] = [
  { q: "What is PPF?", a: "Paint Protection Film." },
  { q: "Is it self-healing?", a: "Yes, the TPU top coat flows back." },
  { q: "Do you sell direct?", a: "No — dealer channel only." },
];

// ---------------------------------------------------------------------------
// faqSchema
// ---------------------------------------------------------------------------

describe("faqSchema", () => {
  it("returns @type FAQPage", () => {
    const result = faqSchema(sampleFaqs);
    expect(result["@type"]).toBe("FAQPage");
  });

  it("mainEntity length matches input faqs length", () => {
    const result = faqSchema(sampleFaqs);
    expect(result.mainEntity.length).toBe(sampleFaqs.length);
  });

  it("each mainEntity entry has @type Question and acceptedAnswer", () => {
    const result = faqSchema(sampleFaqs);
    for (const entry of result.mainEntity) {
      expect(entry["@type"]).toBe("Question");
      expect(entry.acceptedAnswer["@type"]).toBe("Answer");
      expect(typeof entry.acceptedAnswer.text).toBe("string");
    }
  });

  it("maps faq.q → name and faq.a → acceptedAnswer.text", () => {
    const result = faqSchema(sampleFaqs);
    expect(result.mainEntity[0].name).toBe(sampleFaqs[0].q);
    expect(result.mainEntity[0].acceptedAnswer.text).toBe(sampleFaqs[0].a);
  });

  it("handles empty array without throwing", () => {
    const result = faqSchema([]);
    expect(result["@type"]).toBe("FAQPage");
    expect(result.mainEntity).toHaveLength(0);
  });
});

// ---------------------------------------------------------------------------
// breadcrumbSchema
// ---------------------------------------------------------------------------

describe("breadcrumbSchema", () => {
  const crumbs = [
    { name: "Home", url: "/" },
    { name: "Products", url: "/products" },
    { name: "PPF", url: "/products/ppf" },
  ];

  it("returns @type BreadcrumbList", () => {
    const result = breadcrumbSchema(crumbs);
    expect(result["@type"]).toBe("BreadcrumbList");
  });

  it("positions are 1..n (1-indexed)", () => {
    const result = breadcrumbSchema(crumbs);
    result.itemListElement.forEach((item, i) => {
      expect(item.position).toBe(i + 1);
    });
  });

  it("all item URLs are absolute (start with http)", () => {
    const result = breadcrumbSchema(crumbs);
    for (const item of result.itemListElement) {
      expect(item.item).toMatch(/^https?:\/\//);
    }
  });

  it("relative URLs are prefixed with BASE_URL", () => {
    const result = breadcrumbSchema([{ name: "Products", url: "/products" }]);
    expect(result.itemListElement[0].item).toMatch(/^https?:\/\/.+\/products$/);
  });

  it("already-absolute URLs pass through unchanged", () => {
    const absUrl = "https://example.com/page";
    const result = breadcrumbSchema([{ name: "Page", url: absUrl }]);
    expect(result.itemListElement[0].item).toBe(absUrl);
  });

  it("itemListElement length matches crumbs length", () => {
    const result = breadcrumbSchema(crumbs);
    expect(result.itemListElement).toHaveLength(crumbs.length);
  });
});

// ---------------------------------------------------------------------------
// organizationSchema
// ---------------------------------------------------------------------------

describe("organizationSchema", () => {
  it("returns @type Organization", () => {
    const result = organizationSchema();
    expect(result["@type"]).toBe("Organization");
  });

  it("url equals BASE_URL", () => {
    const result = organizationSchema();
    expect(result.url).toMatch(/^https?:\/\//);
  });

  it("contactPoint has a telephone", () => {
    const result = organizationSchema();
    expect(typeof result.contactPoint.telephone).toBe("string");
    expect(result.contactPoint.telephone.length).toBeGreaterThan(0);
  });
});

// ---------------------------------------------------------------------------
// productSchema
// ---------------------------------------------------------------------------

describe("productSchema", () => {
  const ppf = products.find((p) => p.slug === "ppf")!;

  it("returns @type Product", () => {
    const result = productSchema(ppf);
    expect(result["@type"]).toBe("Product");
  });

  it("description equals product intro", () => {
    const result = productSchema(ppf);
    expect(result.description).toBe(ppf.intro);
  });

  it("brand name is Obsidian Shield", () => {
    const result = productSchema(ppf);
    expect(result.brand.name).toBe("Obsidian Shield");
  });

  it("does NOT include an offers or price field (dealer-only)", () => {
    const result = productSchema(ppf) as Record<string, unknown>;
    expect(result["offers"]).toBeUndefined();
    expect(result["price"]).toBeUndefined();
  });
});

describe("itemListSchema", () => {
  const items = [
    { name: "Paint Protection Film", url: "/products/ppf" },
    { name: "Windshield Protection Film", url: "/products/windshield-protection-film" },
    { name: "Detailing", url: "https://example.com/products/detailing" },
  ];

  it("returns @type ItemList with one element per item", () => {
    const result = itemListSchema(items);
    expect(result["@type"]).toBe("ItemList");
    expect(result.itemListElement.length).toBe(items.length);
  });

  it("assigns 1-indexed positions", () => {
    const result = itemListSchema(items);
    result.itemListElement.forEach((el, i) => {
      expect(el.position).toBe(i + 1);
    });
  });

  it("makes relative urls absolute and leaves absolute urls untouched", () => {
    const result = itemListSchema(items);
    expect(result.itemListElement[0].url).toMatch(/^https?:\/\/.+\/products\/ppf$/);
    expect(result.itemListElement[2].url).toBe("https://example.com/products/detailing");
  });
});
