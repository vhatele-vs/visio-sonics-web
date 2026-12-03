import type { Metadata } from "next";

import SolutionHero from "@/components/solutions/SolutionHero";
import SolutionGrid from "@/components/solutions/SolutionGrid";
import WhyApproach from "@/components/solutions/WhyApproach";
import ConsultationCTA from "@/components/solutions/ConsultationCTA";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Intelligent Technology Solutions",
  description:
    "Explore intelligent technology solutions engineered by Visio Sonics for luxury residences, commercial environments, entertainment spaces, and extraordinary architecture.",
  path: "/solutions",
  socialTitle: "Intelligent Technology Solutions | Visio Sonics",
});

export default function SolutionsPage() {
  return (
    <>
      <SolutionHero />

      <div className="bg-background">
        <SolutionGrid />

        <WhyApproach />

        <ConsultationCTA />
      </div>
    </>
  );
}
