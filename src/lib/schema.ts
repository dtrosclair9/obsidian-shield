// =============================================================================
// Obsidian Shield — JSON-LD Schema Builders
// All builders read BASE_URL and business from site.ts.
// =============================================================================

import { BASE_URL, business, type FAQ, type Product } from "@/data/site";

// ---------------------------------------------------------------------------
// organizationSchema
// ---------------------------------------------------------------------------

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: business.name,
    url: BASE_URL,
    logo: `${BASE_URL}/images/logo.png`,
    sameAs: [] as string[],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: business.phoneDisplay,
      contactType: "sales",
      areaServed: "US",
      availableLanguage: "English",
    },
  };
}

// ---------------------------------------------------------------------------
// productSchema — no offers/price (dealer-only channel)
// ---------------------------------------------------------------------------

export function productSchema(p: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.intro,
    brand: {
      "@type": "Brand",
      name: "Obsidian Shield",
    },
    url: `${BASE_URL}/products/${p.slug}`,
  };
}

// ---------------------------------------------------------------------------
// faqSchema
// ---------------------------------------------------------------------------

export function faqSchema(faqs: FAQ[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}

// ---------------------------------------------------------------------------
// itemListSchema — for product/service index pages
// ---------------------------------------------------------------------------

export function itemListSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: item.url.startsWith("http") ? item.url : `${BASE_URL}${item.url}`,
    })),
  };
}

// ---------------------------------------------------------------------------
// breadcrumbSchema
// ---------------------------------------------------------------------------

export function breadcrumbSchema(crumbs: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: crumb.url.startsWith("http") ? crumb.url : `${BASE_URL}${crumb.url}`,
    })),
  };
}
