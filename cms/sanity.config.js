import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import caseStudy from "./caseStudy.mjs";

export default defineConfig({
  title: "Visio Sonics Studio",
  projectId: "bhdds6xi",
  dataset: "production",
  plugins: [
    structureTool({
      structure: (S) => S.list().title("Case studies").items([
        S.documentListItem()
          .id("caseStudy-luxury-residence")
          .schemaType("caseStudy")
          .title("Luxury Residence"),
      ]),
    }),
  ],
  schema: { types: [caseStudy] },
});
