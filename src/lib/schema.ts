import { fullAddress, siteConfig } from "@/src/config/site";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.companyName,
    url: siteConfig.siteUrl,
    logo: `${siteConfig.siteUrl}/logo.jpeg`,
    slogan: siteConfig.tagline,
    telephone: siteConfig.phoneRaw,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.region,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.phoneRaw,
      contactType: "customer support",
      areaServed: ["Australia", "India", "United Kingdom", "Canada", "New Zealand", "Singapore", "UAE", "Worldwide"],
      availableLanguage: ["English", "Hindi"],
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.companyName,
    url: siteConfig.siteUrl,
    description:
      "Academic mentoring, research guidance, editing, data-analysis, and publication support.",
    potentialAction: {
      "@type": "CommunicateAction",
      target: `https://wa.me/${siteConfig.whatsappNumber}`,
      name: "Discuss a requirement on WhatsApp",
    },
  };
}

export function breadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function serviceSchema(name: string, description: string, serviceType: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType,
    areaServed: ["Australia", "India", "International"],
    provider: organizationSchema(),
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: siteConfig.siteUrl,
      servicePhone: siteConfig.phoneRaw,
    },
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.companyName,
    image: `${siteConfig.siteUrl}/logo.jpeg`,
    url: siteConfig.siteUrl,
    telephone: siteConfig.phoneRaw,
    email: siteConfig.email,
    slogan: siteConfig.tagline,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.region,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    description: `Academic and research-support consultations from ${fullAddress}.`,
  };
}
