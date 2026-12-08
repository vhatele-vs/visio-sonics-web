const servicePage = {
  name: "servicePage",
  title: "Service page",
  type: "document",
  fields: [
    { name: "title", type: "string", validation: (rule) => rule.required().max(100) },
    { name: "slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (rule) => rule.required() },
    { name: "eyebrow", type: "string", validation: (rule) => rule.max(80) },
    { name: "summary", type: "text", rows: 3, validation: (rule) => rule.required().max(320) },
    { name: "heroImage", type: "image", options: { hotspot: true }, fields: [{ name: "alt", type: "string", title: "Alternative text", validation: (rule) => rule.required() }] },
    { name: "intro", type: "array", of: [{ type: "block" }] },
    { name: "sections", title: "Editorial sections", type: "array", of: [{ type: "object", fields: [
      { name: "heading", type: "string", validation: (rule) => rule.required() },
      { name: "body", type: "array", of: [{ type: "block" }], validation: (rule) => rule.required() },
      { name: "image", type: "image", options: { hotspot: true } },
      { name: "imageAlt", type: "string", title: "Image alternative text", description: "Describe the photograph for screen readers. Required when an image is set.", validation: (rule) => rule.custom((value, context) => (context.parent?.image && !value ? "Add alternative text for this image" : true)) },
    ] }] },
    { name: "seoTitle", type: "string", validation: (rule) => rule.max(60) },
    { name: "seoDescription", type: "text", rows: 2, validation: (rule) => rule.max(160) },
    { name: "publishedAt", type: "datetime" },
  ],
  preview: { select: { title: "title", subtitle: "summary", media: "heroImage" } },
};

export default servicePage;
