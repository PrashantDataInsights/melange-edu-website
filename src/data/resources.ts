export type ResourceArticle = {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  sections: Array<{ heading: string; body: string }>;
};

export const resources: ResourceArticle[] = [
  {
    slug: "plan-a-dissertation-without-losing-the-research-thread",
    title: "Plan a Dissertation Without Losing the Research Thread",
    description:
      "A practical guide to moving from a broad topic to a manageable dissertation structure.",
    category: "Dissertation",
    readTime: "5 min read",
    sections: [
      {
        heading: "Start With The Question",
        body:
          "A dissertation becomes easier to manage when the question is narrow enough to answer and meaningful enough to justify. Before collecting sources, define the population, context, problem, and outcome you want to examine.",
      },
      {
        heading: "Turn Chapters Into Decisions",
        body:
          "Each chapter should answer a clear decision: why the topic matters, what research already says, how evidence will be gathered, what the evidence shows, and what the findings mean. This keeps writing from becoming a loose collection of notes.",
      },
      {
        heading: "Use Feedback As A Roadmap",
        body:
          "Supervisor comments are easier to act on when they are grouped by theme. Separate comments about scope, theory, methods, data, formatting, and language before revising.",
      },
    ],
  },
  {
    slug: "choose-statistical-methods-for-research-data",
    title: "Choose Statistical Methods For Research Data",
    description:
      "How to connect research questions, variables, and data type before running analysis.",
    category: "Data Analysis",
    readTime: "6 min read",
    sections: [
      {
        heading: "Match The Test To The Question",
        body:
          "Statistical analysis should begin with the research question, not the software. Compare groups, examine relationships, predict outcomes, or test differences only after the variables and assumptions are clear.",
      },
      {
        heading: "Clean Before You Calculate",
        body:
          "Missing values, inconsistent coding, outliers, and unclear labels can weaken interpretation. A careful data-cleaning note also helps readers understand what decisions were made before analysis.",
      },
      {
        heading: "Interpret, Do Not Just Report",
        body:
          "Strong results sections explain what the output means in relation to hypotheses and research objectives. Tables and charts should support the explanation rather than replace it.",
      },
    ],
  },
  {
    slug: "prepare-a-manuscript-for-journal-review",
    title: "Prepare A Manuscript For Journal Review",
    description:
      "A responsible publication-readiness checklist for researchers preparing a journal submission.",
    category: "Publication",
    readTime: "7 min read",
    sections: [
      {
        heading: "Check Scope Before Formatting",
        body:
          "A manuscript may be well written and still not fit a target journal. Review aims, scope, article type, audience, word limits, and recent published work before final formatting.",
      },
      {
        heading: "Make The Contribution Visible",
        body:
          "Reviewers need to understand what is new, why it matters, and how the method supports the claim. The introduction and discussion should make this value clear without overstating findings.",
      },
      {
        heading: "Respond To Feedback Systematically",
        body:
          "When reviewer comments arrive, build a response table, answer each point respectfully, and show where the manuscript changed. A calm response process improves clarity even when the final decision remains outside anyone's control.",
      },
    ],
  },
];

export function findResource(slug: string) {
  return resources.find((resource) => resource.slug === slug);
}
