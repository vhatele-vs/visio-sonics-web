import type { Metadata } from "next";

import AboutHero from "@/components/sections/about/AboutHero";
import AboutStory from "@/components/sections/about/AboutStory";
import AboutPrinciples from "@/components/sections/about/AboutPrinciples";
import AboutMission from "@/components/sections/about/AboutMission";
import AboutPhilosophy from "@/components/sections/about/AboutPhilosophy";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Discover the philosophy, engineering methodology, and vision behind Visio Sonics, a luxury technology integration house engineering extraordinary environments.",
  path: "/about",
  socialTitle: "About Visio Sonics | Engineering Extraordinary Environments",
});

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutStory />
      <AboutPrinciples />
      <AboutMission />
      <AboutPhilosophy />
    </>
  );
}
