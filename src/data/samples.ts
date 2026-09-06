export type SampleCategory = {
  slug: string;
  title: string;
  description: string;
  examples: string[];
};

export const sampleCategories: SampleCategory[] = [
  {
    slug: "dissertation",
    title: "Dissertation",
    description:
      "Educational structures for topic planning, chapter sequencing, methodology notes and final-review checklists.",
    examples: ["Chapter outline", "Methodology framework", "Supervisor-feedback tracker"],
  },
  {
    slug: "research-proposal",
    title: "Research Proposal",
    description:
      "Sample planning formats for aims, objectives, rationale, literature direction and method selection.",
    examples: ["Proposal map", "Research-gap worksheet", "Ethics note structure"],
  },
  {
    slug: "literature-review",
    title: "Literature Review",
    description:
      "Theme-mapping and synthesis examples that show how sources can be compared responsibly.",
    examples: ["Thematic matrix", "Critical synthesis plan", "Source evaluation notes"],
  },
  {
    slug: "presentation",
    title: "Presentation",
    description:
      "Slide-flow and speaking-note examples for coursework, dissertation and research presentation contexts.",
    examples: ["Slide outline", "Poster hierarchy", "Defense question map"],
  },
  {
    slug: "case-study",
    title: "Case Study",
    description:
      "Educational examples for reading case material, applying frameworks and shaping practical recommendations.",
    examples: ["Case issue map", "Framework comparison", "Recommendation table"],
  },
  {
    slug: "data-analysis",
    title: "Data Analysis",
    description:
      "Readable examples for data cleaning, SPSS output interpretation, charts and results narration.",
    examples: ["SPSS output notes", "Regression interpretation", "Survey-analysis table"],
  },
  {
    slug: "business-finance",
    title: "Business & Finance",
    description:
      "Planning examples for strategy, finance, accounting, marketing and management research tasks.",
    examples: ["Ratio-analysis plan", "Strategy report outline", "Market research map"],
  },
  {
    slug: "engineering-computer-science",
    title: "Engineering & Computer Science",
    description:
      "Technical report, coding documentation, software-project and research-presentation structures.",
    examples: ["Technical report outline", "Code explanation plan", "Project documentation checklist"],
  },
];
