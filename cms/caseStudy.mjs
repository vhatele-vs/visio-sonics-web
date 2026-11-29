const caseStudy = {
  name: "caseStudy",
  title: "Case study",
  type: "document",
  fields: [
    { name: "title", type: "string", validation: (rule) => rule.required() },
    { name: "slug", type: "slug", readOnly: true, validation: (rule) => rule.required() },
    { name: "category", type: "string", validation: (rule) => rule.required() },
    { name: "summary", type: "text", description: "Hero description and search snippet", validation: (rule) => rule.required() },
    { name: "challenge", title: "Project overview", type: "text", validation: (rule) => rule.required() },
  ],
};

export default caseStudy;
