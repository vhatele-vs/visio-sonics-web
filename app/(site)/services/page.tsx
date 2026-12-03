import type { Metadata } from "next";

import ServicesHero from "@/components/sections/services/ServicesHero";
import ServicesOverview from "@/components/sections/services/ServicesOverview";
import ServiceCategories from "@/components/sections/services/ServiceCategories";
import IntegrationProcess from "@/components/sections/services/IntegrationProcess";
import WhyChooseUs from "@/components/sections/services/WhyChooseUs";
import ServicesCTA from "@/components/sections/services/ServicesCTA";
import CmsServiceLinks from "@/components/sections/services/CmsServiceLinks";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "Luxury Technology Integration Services",
  description:
    "Explore Visio Sonics integration services across home automation, audio visual, home cinema, networking, security, lighting, and intelligent environments.",
  path: "/services",
  socialTitle: "Luxury Technology Integration Services | Visio Sonics",
});

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesOverview />
      <ServiceCategories />
      <CmsServiceLinks />
      <IntegrationProcess />
      <WhyChooseUs />
      <ServicesCTA />
    </>
  );
}