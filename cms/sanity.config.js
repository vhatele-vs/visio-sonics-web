import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import caseStudy from "./caseStudy.mjs";
import servicePage from "./servicePage.mjs";

export default defineConfig({
  title: "Visio Sonics Studio",
  projectId: "bhdds6xi",
  dataset: "production",
  plugins: [
    structureTool({
      structure: (S) => S.list().title("Visio Sonics").items([
        S.documentTypeListItem("caseStudy").title("Case studies"),
        S.documentTypeListItem("servicePage").title("Service pages"),
      ]),
    }),
  ],
  schema: { types: [caseStudy, servicePage] },
});
