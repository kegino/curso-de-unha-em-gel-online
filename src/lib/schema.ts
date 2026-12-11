import { SITE } from "@/data/site";

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.brand,
    url: SITE.url,
    logo: `${SITE.url}/favicon.svg`,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: SITE.contactEmail,
      availableLanguage: ["Portuguese"],
    },
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    inLanguage: "pt-BR",
    description: SITE.description,
  };
}

export function buildCourseSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `Curso de Unha em Gel Online — ${SITE.courseName}`,
    description: SITE.description,
    url: SITE.url,
    image: `${SITE.url}${SITE.heroImage}`,
    inLanguage: "pt-BR",
    educationalLevel: "Iniciante ao Avançado",
    provider: {
      "@type": "Organization",
      name: SITE.brand,
      sameAs: SITE.url,
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: "PT20H",
    },
    offers: {
      "@type": "Offer",
      price: SITE.price.toFixed(2),
      priceCurrency: SITE.currency,
      availability: "https://schema.org/InStock",
      url: SITE.affiliateUrl,
      category: "Curso Online de Alongamento de Unhas em Gel",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: SITE.ratingValue,
      reviewCount: SITE.reviewCount,
      bestRating: "5",
      worstRating: "1",
    },
  };
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildBlogPostingSchema(article: {
  slug: string;
  title: string;
  description: string;
  image: string;
  publishedAt: string;
  updatedAt: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    image: `${SITE.url}${article.image}`,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: "pt-BR",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE.url}/blog/${article.slug}`,
    },
    author: {
      "@type": "Organization",
      name: SITE.brand,
      url: SITE.url,
    },
    publisher: {
      "@type": "Organization",
      name: SITE.brand,
      logo: {
        "@type": "ImageObject",
        url: `${SITE.url}/favicon.svg`,
      },
    },
  };
}
