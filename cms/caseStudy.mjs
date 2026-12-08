const caseStudy = {
  name: "caseStudy",
  title: "Case study",
  type: "document",
  fields: [
    { name: "title", type: "string", validation: (rule) => rule.required().max(100) },
    { name: "slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (rule) => rule.required() },
    { name: "category", type: "string", validation: (rule) => rule.required() },
    { name: "location", type: "string", validation: (rule) => rule.max(100) },
    { name: "year", type: "number", validation: (rule) => rule.min(2000).max(2100) },
    { name: "summary", type: "text", rows: 3, description: "Hero description and search snippet", validation: (rule) => rule.required().max(320) },
    { name: "heroImage", type: "image", options: { hotspot: true }, fields: [{ name: "alt", type: "string", title: "Alternative text", validation: (rule) => rule.required() }] },
    { name: "gallery", type: "array", of: [{ type: "image", options: { hotspot: true }, fields: [{ name: "alt", type: "string", title: "Alternative text", validation: (rule) => rule.required() }] }] },
    { name: "challenge", title: "Project overview", type: "text", validation: (rule) => rule.required() },
    { name: "solution", type: "text" },
    { name: "outcome", type: "text" },
    { name: "roomBreakdown", title: "Room-by-room story", type: "array", of: [{ type: "object", fields: [{ name: "room", type: "string", validation: (rule) => rule.required() }, { name: "narrative", type: "text", validation: (rule) => rule.required() }, { name: "image", type: "image", options: { hotspot: true } }, { name: "imageAlt", type: "string", title: "Image alternative text", description: "Describe the photograph for screen readers. Required when an image is set.", validation: (rule) => rule.custom((value, context) => (context.parent?.image && !value ? "Add alternative text for this image" : true)) }] }] },
    { name: "technologies", type: "array", of: [{ type: "string" }] },
    { name: "seoTitle", type: "string", validation: (rule) => rule.max(60) },
    { name: "seoDescription", type: "text", rows: 2, validation: (rule) => rule.max(160) },
    { name: "publishedAt", type: "datetime" },
  ],
  preview: { select: { title: "title", subtitle: "location", media: "heroImage" } },
};

export default caseStudy;
