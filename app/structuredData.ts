import { siteConfig, siteUrl } from "@/lib/config/site";
import { socialProfiles as socialProfileLinks } from "@/lib/config/social";

const socialProfiles = socialProfileLinks.map((profile) => profile.href);

export const organizationSchema = {
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: siteConfig.name,
  url: siteUrl,
  logo: `${siteUrl}/images/brand/visio-sonics-logo.svg`,
  description:
    "Engineering intelligent environments where technology becomes invisible and architecture remains the focus.",
  email: siteConfig.email,
  telephone: siteConfig.phone,
  address: {
    "@type": "PostalAddress",
    addressCountry: "ZA",
  },
  sameAs: socialProfiles,
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: siteUrl,
  name: siteConfig.name,
  publisher: { "@id": `${siteUrl}/#organization` },
  inLanguage: siteConfig.locale,
};

export const localBusinessSchema = {
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/#localbusiness`,
  name: siteConfig.name,
  url: siteUrl,
  parentOrganization: { "@id": `${siteUrl}/#organization` },
  mainEntityOfPage: { "@id": `${siteUrl}/#website` },
  image: `${siteUrl}/images/og/visio-sonics-og.webp`,
  description: siteConfig.description,
  slogan: siteConfig.slogan,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  priceRange: "$$$",
  address: { "@type": "PostalAddress", addressCountry: "ZA" },
  areaServed: { "@type": "Country", name: "South Africa" },
  serviceType: [
    "Luxury Technology Integration",
    "Home Automation",
    "Audio Visual Integration",
    "Home Cinema",
    "Multi-Room Audio",
    "Intelligent Lighting",
    "Networking",
    "Security Integration",
    "Building Automation",
  ],
  sameAs: socialProfiles,
};

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [organizationSchema, websiteSchema, localBusinessSchema],
};
