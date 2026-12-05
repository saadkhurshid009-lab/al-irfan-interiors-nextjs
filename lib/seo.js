import { SITE_URL, businessInfo, services } from "@/data/site";

export function absoluteUrl(path = "/") {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return clean === "/" ? SITE_URL : `${SITE_URL}${clean}`;
}

export function buildPageMetadata({
  title,
  description,
  path = "/",
  keywords,
  image = businessInfo.defaultOgImage,
  type = "website",
}) {
  const url = absoluteUrl(path);
  const ogImage = image.startsWith("http") ? image : absoluteUrl(image);

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: businessInfo.name,
      locale: "en_PK",
      type,
      images: [
        {
          url: ogImage,
          alt: `${title} - ${businessInfo.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export function buildLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${SITE_URL}/#localbusiness`,
    name: businessInfo.name,
    url: SITE_URL,
    image: absoluteUrl(businessInfo.defaultOgImage),
    telephone: "+92-333-9118712",
    founder: {
      "@type": "Person",
      name: businessInfo.owner,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Near Tallal Chowk, G-13/2",
      addressLocality: "Islamabad",
      addressRegion: "Islamabad Capital Territory",
      addressCountry: "PK",
    },
    areaServed: [
      { "@type": "City", name: "Islamabad" },
      { "@type": "City", name: "Rawalpindi" },
    ],
    sameAs: [businessInfo.tiktok, businessInfo.whatsappBase],
    description:
      "Interior furnishing shop in G-13/2, Islamabad near Tallal Chowk offering wallpapers, wall paneling, wall pictures, window blinds, wooden flooring, and artificial grass across Islamabad and Rawalpindi.",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Interior Furnishing Solutions",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          url: absoluteUrl(`/services/${service.slug}`),
        },
      })),
    },
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: businessInfo.name,
    url: SITE_URL,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: businessInfo.name,
    url: SITE_URL,
    logo: absoluteUrl(businessInfo.defaultOgImage),
    founder: {
      "@type": "Person",
      name: businessInfo.owner,
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+92-333-9118712",
      contactType: "customer service",
      areaServed: "PK",
      availableLanguage: ["English", "Urdu"],
    },
    sameAs: [businessInfo.tiktok],
  };
}

export function buildBreadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildServiceSchema(service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.title} in Islamabad & Rawalpindi`,
    serviceType: service.title,
    description: service.seoDescription,
    url: absoluteUrl(`/services/${service.slug}`),
    image: absoluteUrl(service.image),
    provider: {
      "@type": "HomeAndConstructionBusiness",
      "@id": `${SITE_URL}/#localbusiness`,
      name: businessInfo.name,
    },
    areaServed: [
      { "@type": "City", name: "Islamabad" },
      { "@type": "City", name: "Rawalpindi" },
    ],
  };
}

export function buildFaqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildArticleSchema(post) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.seoDescription,
    image: absoluteUrl(post.image),
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    author: {
      "@type": "Organization",
      name: businessInfo.name,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: businessInfo.name,
    },
  };
}
