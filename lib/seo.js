import { siteConfig } from './data/tools';

// Generate WebApplication Schema
export function generateWebAppSchema(tool) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": tool.title,
    "url": `${siteConfig.siteUrl}/${tool.slug}`,
    "description": tool.description,
    "applicationCategory": "UtilityApplication",
    "operatingSystem": "Web",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "creator": {
      "@type": "Organization",
      "name": siteConfig.siteName,
      "url": siteConfig.siteUrl
    }
  };
}

// Generate FAQPage Schema
export function generateFAQSchema(faqItems) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };
}

// Generate BreadcrumbList Schema
export function generateBreadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };
}

// Combine multiple schemas
export function combineSchemas(...schemas) {
  return {
    "@context": "https://schema.org",
    "@graph": schemas
  };
}

// Generate complete page schema for tool pages
export function generateToolPageSchema(tool) {
  const webAppSchema = generateWebAppSchema(tool);
  const faqSchema = generateFAQSchema(tool.faq);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: siteConfig.siteUrl },
    { name: tool.title, url: `${siteConfig.siteUrl}/${tool.slug}` }
  ]);

  return combineSchemas(webAppSchema, faqSchema, breadcrumbSchema);
}
