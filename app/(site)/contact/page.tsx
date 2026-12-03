import type { Metadata } from "next";

import ContactHero from "@/components/sections/contact/ContactHero";
import ConsultationProcess from "@/components/sections/contact/ConsultationProcess";
import ContactMethods from "@/components/sections/contact/ContactMethods";
import ProjectEnquiry from "@/components/sections/contact/ProjectEnquiry";
import ContactFAQ from "@/components/sections/contact/ContactFAQ";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Start Your Project",
  description:
    "Tell Visio Sonics about your project and begin a conversation about engineering an intelligent environment designed around your vision.",
  path: "/contact",
  socialTitle: "Start Your Project | Visio Sonics",
});

export default function ContactPage() {
  return (
    <>
      <ContactHero />

      <ConsultationProcess />

      <ContactMethods />

      <ProjectEnquiry />

      <ContactFAQ />
    </>
  );
}