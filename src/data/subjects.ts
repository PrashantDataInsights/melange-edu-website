export type Subject = {
  slug: string;
  name: string;
  summary: string;
  support: string[];
};

export const subjects: Subject[] = [
  {
    slug: "business-management",
    name: "Business & Management",
    summary: "Case analysis, strategy, leadership, operations, and management research guidance.",
    support: ["Coursework planning", "Case-study frameworks", "Research methods"],
  },
  {
    slug: "finance",
    name: "Finance",
    summary: "Financial analysis, valuation concepts, modeling support, and dissertation guidance.",
    support: ["Financial modeling", "Data interpretation", "Report structure"],
  },
  {
    slug: "accounting",
    name: "Accounting",
    summary: "Accounting reports, standards-based discussion, ratio analysis, and project support.",
    support: ["Accounting reports", "Ratio analysis", "Formatting"],
  },
  {
    slug: "economics",
    name: "Economics",
    summary: "Microeconomics, macroeconomics, econometrics, policy review, and research projects.",
    support: ["Economic theory", "Data analysis", "Literature review"],
  },
  {
    slug: "marketing",
    name: "Marketing",
    summary: "Consumer behavior, digital marketing, branding, campaign analysis, and research support.",
    support: ["Campaign analysis", "Survey work", "Critical review"],
  },
  {
    slug: "human-resource-management",
    name: "Human Resource Management",
    summary: "HR strategy, employee relations, leadership, training, and organizational behavior.",
    support: ["HR reports", "Reflection", "Dissertation planning"],
  },
  {
    slug: "law",
    name: "Law",
    summary: "Legal research, case analysis, OSCOLA referencing, and policy-focused writing support.",
    support: ["Case analysis", "Legal structure", "OSCOLA review"],
  },
  {
    slug: "psychology",
    name: "Psychology",
    summary: "Research methods, literature review, survey analysis, ethics, and report guidance.",
    support: ["Research design", "SPSS guidance", "APA formatting"],
  },
  {
    slug: "nursing",
    name: "Nursing",
    summary: "Evidence-based practice, reflective writing, care reports, and healthcare research.",
    support: ["Reflection models", "Research appraisal", "Referencing"],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    summary: "Healthcare management, public-health topics, patient-safety reports, and research support.",
    support: ["Policy analysis", "Biostatistics", "Report editing"],
  },
  {
    slug: "engineering",
    name: "Engineering",
    summary: "Technical reports, design projects, simulations, research methods, and presentation support.",
    support: ["Technical writing", "Data visualization", "Project documentation"],
  },
  {
    slug: "computer-science",
    name: "Computer Science",
    summary: "Programming, algorithms, software projects, machine learning, and documentation.",
    support: ["Coding guidance", "Technical reports", "Debugging support"],
  },
  {
    slug: "information-technology",
    name: "Information Technology",
    summary: "Systems analysis, networking, databases, cloud topics, cybersecurity, and project reports.",
    support: ["System design", "Report structure", "Technical editing"],
  },
  {
    slug: "data-science",
    name: "Data Science",
    summary: "Data cleaning, modeling, visualization, Python/R support, and research interpretation.",
    support: ["Python/R", "Model evaluation", "Dashboard planning"],
  },
  {
    slug: "statistics",
    name: "Statistics",
    summary: "Statistical testing, regression, ANOVA, survey analysis, and results interpretation.",
    support: ["Test selection", "SPSS/R outputs", "Results writing"],
  },
  {
    slug: "mathematics",
    name: "Mathematics",
    summary: "Mathematical explanation, problem-solving guidance, modeling, and technical presentation.",
    support: ["Problem logic", "Proof structure", "Technical clarity"],
  },
  {
    slug: "education",
    name: "Education",
    summary: "Pedagogy, curriculum studies, classroom research, literature review, and methodology.",
    support: ["Research methods", "Literature review", "Editing"],
  },
  {
    slug: "social-sciences",
    name: "Social Sciences",
    summary: "Sociology, politics, policy, qualitative analysis, and research-project support.",
    support: ["Qualitative coding", "Theory framing", "Critical writing"],
  },
  {
    slug: "english-literature",
    name: "English & Literature",
    summary: "Literary analysis, essays, critical review, close reading, and dissertation guidance.",
    support: ["Critical analysis", "Essay structure", "Referencing"],
  },
  {
    slug: "project-management",
    name: "Project Management",
    summary: "Project planning, risk, quality, procurement, agile methods, and case-study analysis.",
    support: ["Frameworks", "Case application", "Presentation support"],
  },
  {
    slug: "construction-management",
    name: "Construction Management",
    summary: "Construction planning, contracts, risk, sustainability, and project documentation.",
    support: ["Technical reports", "Risk analysis", "Methodology"],
  },
  {
    slug: "architecture",
    name: "Architecture",
    summary: "Design research, urban studies, sustainability, reports, and presentation preparation.",
    support: ["Design narrative", "Research review", "Presentation editing"],
  },
  {
    slug: "supply-chain",
    name: "Supply Chain",
    summary: "Logistics, operations, procurement, analytics, and business research support.",
    support: ["Case analysis", "Data interpretation", "Report structure"],
  },
  {
    slug: "hospitality",
    name: "Hospitality",
    summary: "Hospitality management, service quality, tourism research, and reflective reports.",
    support: ["Service analysis", "Research methods", "Editing"],
  },
  {
    slug: "cookery",
    name: "Cookery",
    summary:
      "Culinary arts, kitchen operations, food safety, menu planning, commercial cookery, and cookery coursework support.",
    support: [
      "Culinary Arts",
      "Food Preparation",
      "Kitchen Operations",
      "Food Safety & Hygiene",
      "Menu Planning",
      "Hospitality Cookery",
      "Commercial Cookery",
      "Nutrition & Food Studies",
      "Recipe Development",
      "Cookery Coursework",
    ],
  },
  {
    slug: "public-health",
    name: "Public Health",
    summary: "Epidemiology, health policy, biostatistics, systematic review, and research guidance.",
    support: ["Biostatistics", "Policy review", "Methodology"],
  },
  {
    slug: "environmental-studies",
    name: "Environmental Studies",
    summary: "Sustainability, climate policy, environmental management, and research reports.",
    support: ["Literature review", "Data interpretation", "Policy analysis"],
  },
  {
    slug: "research-methods",
    name: "Research Methods",
    summary: "Qualitative, quantitative, mixed-methods, sampling, instruments, and ethics guidance.",
    support: ["Method selection", "Sampling logic", "Analysis alignment"],
  },
];

export function findSubject(slug: string) {
  return subjects.find((subject) => subject.slug === slug);
}
