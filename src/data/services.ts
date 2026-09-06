export type ServiceItem = {
  slug: string;
  title: string;
  summary: string;
  focus: string[];
  ctaLabel?: string;
};

export type ServiceCategory = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  pageIntro: string;
  icon: string;
  services: ServiceItem[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    slug: "dissertation-thesis-support",
    title: "Dissertation & Thesis Support",
    eyebrow: "Dissertation guidance",
    icon: "BookOpen",
    description:
      "Structured mentoring for topic selection, proposal development, chapter planning, methodology, analysis, editing, and final review.",
    pageIntro:
      "Dissertation and thesis work becomes easier when each stage is scoped clearly. MELANGE EDU helps learners refine the research direction, understand expectations, improve chapter logic, and prepare stronger academic documents while keeping ownership with the student or researcher.",
    services: [
      {
        slug: "dissertation-topic-guidance",
        title: "Dissertation Topic Guidance",
        summary:
          "Clarify a researchable topic that fits your interests, academic level, available evidence, and timeline.",
        focus: ["Topic feasibility", "Research gap review", "Question refinement"],
      },
      {
        slug: "research-proposal-support",
        title: "Research Proposal Support",
        summary:
          "Develop a coherent proposal structure with objectives, rationale, literature direction, methodology, and scope.",
        focus: ["Aims and objectives", "Methodology alignment", "Proposal feedback"],
      },
      {
        slug: "dissertation-planning",
        title: "Dissertation Planning",
        summary:
          "Map the work into manageable milestones so the project has a practical route from brief to final review.",
        focus: ["Chapter roadmap", "Timeline planning", "Supervisor-feedback tracking"],
      },
      {
        slug: "literature-review-support",
        title: "Literature Review Support",
        summary:
          "Organize sources, themes, critical comparisons, and research gaps for a stronger review chapter.",
        focus: ["Thematic structure", "Source synthesis", "Gap positioning"],
      },
      {
        slug: "research-methodology",
        title: "Research Methodology",
        summary:
          "Receive guidance on research design, sampling logic, instruments, ethics notes, and analysis fit.",
        focus: ["Design selection", "Methods explanation", "Limitations and ethics"],
      },
      {
        slug: "dissertation-chapter-guidance",
        title: "Dissertation Chapter Guidance",
        summary:
          "Improve individual chapters through structure review, argument development, and focused academic feedback.",
        focus: ["Chapter outlines", "Argument flow", "Improvement notes"],
      },
      {
        slug: "dissertation-editing",
        title: "Dissertation Editing",
        summary:
          "Polish clarity, academic tone, consistency, citations, formatting, and presentation without replacing authorship.",
        focus: ["Language editing", "Formatting review", "Reference consistency"],
      },
      {
        slug: "dissertation-statistics-support",
        title: "Dissertation Statistics Support",
        summary:
          "Get help choosing, running, interpreting, and reporting appropriate statistical analysis for your study.",
        focus: ["Test selection", "SPSS/R/Python outputs", "Results interpretation"],
      },
      {
        slug: "poster-presentation",
        title: "Poster Presentation",
        summary:
          "Shape research findings into a concise, visually organized poster for academic presentation contexts.",
        focus: ["Poster structure", "Figure hierarchy", "Presentation clarity"],
      },
      {
        slug: "undergraduate-dissertation-support",
        title: "Undergraduate Dissertation Support",
        summary:
          "Level-appropriate support for final-year projects, research reports, methods, and chapter refinement.",
        focus: ["Project scope", "Research basics", "Editing and feedback"],
      },
      {
        slug: "masters-dissertation-support",
        title: "Master's Dissertation Support",
        summary:
          "Guidance for postgraduate dissertations that need stronger research design, literature synthesis, and analysis.",
        focus: ["Master's-level structure", "Critical review", "Submission preparation"],
      },
      {
        slug: "thesis-support",
        title: "Thesis Support",
        summary:
          "Flexible support for thesis planning, review, technical analysis, editing, and presentation readiness.",
        focus: ["Thesis review", "Document improvement", "Follow-up clarification"],
      },
    ],
  },
  {
    slug: "phd-dba-research-support",
    title: "PhD / DBA Research Support",
    eyebrow: "Doctoral mentoring",
    icon: "GraduationCap",
    description:
      "Doctoral-level guidance for research gaps, proposals, methodology, literature reviews, data analysis, thesis review, presentations, and viva preparation.",
    pageIntro:
      "Doctoral research demands a clear contribution, defensible methods, and disciplined writing. MELANGE EDU supports PhD and DBA scholars with structured feedback, planning, analytical guidance, and document refinement across research milestones.",
    services: [
      {
        slug: "phd-coursework-guidance",
        title: "PhD Coursework Guidance",
        summary:
          "Strengthen doctoral coursework responses through research-led structure, argument clarity, and source use.",
        focus: ["Critical writing", "Source alignment", "Feedback-led revision"],
      },
      {
        slug: "phd-topic-selection",
        title: "PhD Topic Selection",
        summary:
          "Assess possible doctoral topics for originality, scope, feasibility, literature depth, and contribution.",
        focus: ["Topic screening", "Contribution logic", "Scope refinement"],
      },
      {
        slug: "research-gap-identification",
        title: "Research Gap Identification",
        summary:
          "Review literature patterns and sharpen the gap your study can reasonably address.",
        focus: ["Literature mapping", "Gap statements", "Rationale development"],
      },
      {
        slug: "phd-proposal-support",
        title: "PhD Proposal Support",
        summary:
          "Prepare or refine doctoral proposal sections with clear aims, methods, relevance, and expected contribution.",
        focus: ["Proposal structure", "Methodology fit", "Contribution framing"],
      },
      {
        slug: "phd-research-planning",
        title: "PhD Research Planning",
        summary:
          "Create a realistic plan for reading, data collection, analysis, writing, reviews, and presentation milestones.",
        focus: ["Milestone planning", "Risk review", "Supervisor feedback tracking"],
      },
      {
        slug: "literature-review",
        title: "Literature Review",
        summary:
          "Build a doctoral-level review with themes, debates, theoretical framing, and evidence of contribution.",
        focus: ["Theoretical framing", "Critical synthesis", "Research-gap logic"],
      },
      {
        slug: "research-methodology",
        title: "Research Methodology",
        summary:
          "Clarify research philosophy, design, methods, sample logic, tools, limitations, and ethical considerations.",
        focus: ["Design justification", "Methods chapter support", "Analysis alignment"],
      },
      {
        slug: "data-analysis",
        title: "Data Analysis",
        summary:
          "Receive support with quantitative, qualitative, or mixed-method analysis planning, execution, and interpretation.",
        focus: ["Dataset preparation", "Model/test selection", "Findings explanation"],
      },
      {
        slug: "thesis-dissertation-review",
        title: "Thesis / Dissertation Review",
        summary:
          "Get structured review notes on coherence, argument, chapter flow, methodology, findings, and presentation.",
        focus: ["Chapter-level feedback", "Argument coherence", "Quality review"],
      },
      {
        slug: "phd-synopsis-support",
        title: "PhD Synopsis Support",
        summary:
          "Refine synopsis content so the research direction, methods, and contribution are easier to evaluate.",
        focus: ["Synopsis structure", "Concise writing", "Research contribution"],
      },
      {
        slug: "research-presentation",
        title: "Research Presentation",
        summary:
          "Turn research material into clear presentation slides, speaking structure, and audience-ready flow.",
        focus: ["Slide structure", "Visual hierarchy", "Question preparation"],
      },
      {
        slug: "viva-preparation",
        title: "Viva Preparation",
        summary:
          "Prepare for defense conversations with possible questions, topic framing, and confident explanation.",
        focus: ["Question mapping", "Contribution defense", "Methodology explanation"],
      },
      {
        slug: "reviewer-feedback-assistance",
        title: "Reviewer Feedback Assistance",
        summary:
          "Organize supervisor or reviewer comments into an action plan for revision and response.",
        focus: ["Comment mapping", "Revision planning", "Response clarity"],
      },
    ],
  },
  {
    slug: "coursework-academic-support",
    title: "Coursework & Academic Support",
    eyebrow: "Coursework guidance",
    icon: "FileText",
    description:
      "Learning-focused support for assignments, essays, case studies, critical reviews, reflective reports, exam notes, presentations, posters, and referencing.",
    pageIntro:
      "Coursework support at MELANGE EDU is designed as guided academic help: understanding the brief, organizing ideas, strengthening argument quality, improving research use, and preparing reference material where appropriate.",
    services: [
      {
        slug: "assignment-guidance",
        title: "Assignment Guidance",
        summary:
          "Understand assignment expectations, plan the structure, improve arguments, and refine submission-ready presentation.",
        focus: ["Brief interpretation", "Outline development", "Academic feedback"],
      },
      {
        slug: "essay-support",
        title: "Essay Support",
        summary:
          "Develop thesis statements, evidence structure, critical discussion, and academic tone for essay tasks.",
        focus: ["Argument planning", "Source integration", "Editing and clarity"],
      },
      {
        slug: "coursework-support",
        title: "Coursework Support",
        summary:
          "Receive subject-specific guidance across coursework briefs, reports, presentations, and learning materials.",
        focus: ["Task planning", "Quality review", "Referencing support"],
      },
      {
        slug: "quiz-preparation",
        title: "Quiz Preparation",
        summary:
          "Prepare revision notes, concept summaries, and practice-oriented explanations for upcoming assessments.",
        focus: ["Concept review", "Study notes", "Practice prompts"],
      },
      {
        slug: "case-study-support",
        title: "Case Study Support",
        summary:
          "Analyze case materials, connect theory with evidence, and prepare clear recommendation structures.",
        focus: ["Case facts", "Framework selection", "Recommendation logic"],
      },
      {
        slug: "reflective-report-guidance",
        title: "Reflective Report Guidance",
        summary:
          "Structure reflective writing with experience, theory, analysis, and personal learning outcomes.",
        focus: ["Reflection model", "Critical reflection", "Professional tone"],
      },
      {
        slug: "critical-review",
        title: "Critical Review",
        summary:
          "Evaluate articles, literature, reports, or arguments with balanced critique and scholarly evidence.",
        focus: ["Evaluation criteria", "Strengths and limits", "Academic synthesis"],
      },
      {
        slug: "exam-preparation-notes",
        title: "Exam Preparation Notes",
        summary:
          "Create concise topic notes, frameworks, and revision outlines from your syllabus or readings.",
        focus: ["Study outlines", "Key concepts", "Revision structure"],
      },
      {
        slug: "annotated-bibliography",
        title: "Annotated Bibliography",
        summary:
          "Develop source annotations that summarize, evaluate, and connect readings to your research question.",
        focus: ["Source selection", "Annotation writing", "Relevance notes"],
      },
      {
        slug: "research-methodology-support",
        title: "Research Methodology Support",
        summary:
          "Clarify methods, sampling, instruments, validity, reliability, and analysis choices for coursework projects.",
        focus: ["Method fit", "Sampling notes", "Reporting clarity"],
      },
      {
        slug: "literature-review",
        title: "Literature Review",
        summary:
          "Organize academic literature into themes, debates, and a coherent direction for your project.",
        focus: ["Theme mapping", "Source synthesis", "Critical flow"],
      },
      {
        slug: "presentation-support",
        title: "Presentation Support",
        summary:
          "Shape academic content into clear slides, speaking order, and concise presentation notes.",
        focus: ["Slide outline", "Visual hierarchy", "Speaker notes"],
      },
      {
        slug: "poster-support",
        title: "Poster Support",
        summary:
          "Create an academic poster structure that communicates purpose, methods, findings, and implications.",
        focus: ["Content hierarchy", "Design structure", "Research clarity"],
      },
      {
        slug: "referencing-support",
        title: "Referencing Support",
        summary:
          "Check citation consistency, reference-list formatting, and institution-specific style requirements.",
        focus: ["APA/Harvard/MLA", "In-text checks", "Reference-list review"],
      },
    ],
  },
  {
    slug: "publication-support",
    title: "Publication Support",
    eyebrow: "Research publication",
    icon: "Newspaper",
    description:
      "Ethical manuscript preparation, journal-selection guidance, formatting, citation review, conference paper support, and reviewer-response assistance.",
    pageIntro:
      "Publication support is about improving clarity, fit, presentation, and response strategy. MELANGE EDU can help researchers prepare stronger manuscripts and understand journal expectations without guaranteeing acceptance or indexing outcomes.",
    services: [
      {
        slug: "research-paper-development",
        title: "Research Paper Development",
        summary:
          "Shape research material into a manuscript structure with clear purpose, methods, findings, and contribution.",
        focus: ["Paper outline", "Argument flow", "Contribution clarity"],
      },
      {
        slug: "journal-selection-guidance",
        title: "Journal Selection Guidance",
        summary:
          "Identify journals whose aims, scope, article type, and audience may fit your manuscript.",
        focus: ["Scope matching", "Author guideline review", "Submission fit"],
      },
      {
        slug: "manuscript-preparation",
        title: "Manuscript Preparation",
        summary:
          "Prepare manuscript sections, figures, tables, references, and formatting around target requirements.",
        focus: ["IMRaD structure", "Tables and figures", "Guideline alignment"],
      },
      {
        slug: "manuscript-editing",
        title: "Manuscript Editing",
        summary:
          "Improve academic language, sentence flow, clarity, consistency, and readability before submission.",
        focus: ["Language editing", "Coherence review", "Journal tone"],
      },
      {
        slug: "conference-paper-support",
        title: "Conference Paper Support",
        summary:
          "Adapt research into conference-ready paper formats, abstracts, presentations, or posters.",
        focus: ["Conference fit", "Paper refinement", "Presentation material"],
      },
      {
        slug: "conference-abstract",
        title: "Conference Abstract",
        summary:
          "Condense research purpose, method, results, and value into a concise abstract for conference review.",
        focus: ["Abstract structure", "Key contribution", "Word-limit fit"],
      },
      {
        slug: "journal-formatting",
        title: "Journal Formatting",
        summary:
          "Align manuscript format, references, tables, figures, and declarations with author guidelines.",
        focus: ["Author instructions", "Reference style", "Document formatting"],
      },
      {
        slug: "reviewer-response-support",
        title: "Reviewer Response Support",
        summary:
          "Organize reviewer comments, revision notes, and response language in a clear professional manner.",
        focus: ["Response matrix", "Revision plan", "Tone and clarity"],
      },
      {
        slug: "scientific-editing",
        title: "Scientific Editing",
        summary:
          "Refine scientific writing for clarity, precision, terminology, data presentation, and logical flow.",
        focus: ["Scientific language", "Technical clarity", "Result presentation"],
      },
      {
        slug: "research-publication-consultation",
        title: "Research Publication Consultation",
        summary:
          "Discuss publication strategy, manuscript readiness, journal fit, and ethical next steps.",
        focus: ["Publication pathway", "Readiness review", "Submission planning"],
      },
      {
        slug: "research-paper-review",
        title: "Research Paper Review",
        summary:
          "Receive structured feedback on manuscript clarity, contribution, evidence, organization, and formatting.",
        focus: ["Paper audit", "Improvement priorities", "Reviewer-readiness"],
      },
      {
        slug: "reference-management",
        title: "Reference Management",
        summary:
          "Organize references, citation consistency, source lists, and style compliance for papers and theses.",
        focus: ["Citation cleanup", "Style compliance", "Bibliography review"],
      },
    ],
  },
  {
    slug: "data-coding-development",
    title: "Data, Coding & Development",
    eyebrow: "Analysis and technical support",
    icon: "BarChart3",
    description:
      "Support for SPSS, R, Python, Excel, Power BI, statistics, qualitative and quantitative analysis, programming, software, dashboards, and machine-learning guidance.",
    pageIntro:
      "Technical academic work needs methods that match the research question. MELANGE EDU supports dataset preparation, analysis decisions, programming guidance, interpretation, visualization, and project documentation.",
    services: [
      {
        slug: "spss-data-analysis",
        title: "SPSS Data Analysis",
        summary:
          "Prepare data, select tests, run SPSS analysis, and interpret outputs in an academic format.",
        focus: ["SPSS setup", "Test selection", "Output interpretation"],
      },
      {
        slug: "r-programming",
        title: "R Programming",
        summary:
          "Get guidance with R scripts, statistical packages, reproducible analysis, and visualization.",
        focus: ["R scripts", "Statistics packages", "Charts and reports"],
      },
      {
        slug: "python-data-analysis",
        title: "Python Data Analysis",
        summary:
          "Use Python for data cleaning, analysis, modeling, visualization, and research workflows.",
        focus: ["Pandas workflows", "Analysis notebooks", "Visualization"],
      },
      {
        slug: "excel-analysis",
        title: "Excel Analysis",
        summary:
          "Structure spreadsheets, formulas, pivot summaries, charts, and clear data interpretation.",
        focus: ["Data cleaning", "Formulas and pivots", "Charts"],
      },
      {
        slug: "power-bi",
        title: "Power BI",
        summary:
          "Plan dashboards, transform datasets, build visuals, and explain insights from business or research data.",
        focus: ["Dashboard planning", "DAX basics", "Visual storytelling"],
      },
      {
        slug: "statistical-analysis",
        title: "Statistical Analysis",
        summary:
          "Choose suitable statistical methods, interpret outputs, and present findings accurately.",
        focus: ["Descriptive analysis", "Inferential tests", "Results writing"],
      },
      {
        slug: "biostatistics",
        title: "Biostatistics",
        summary:
          "Support healthcare, public-health, and clinical research data with suitable statistical methods.",
        focus: ["Health datasets", "Clinical variables", "Method interpretation"],
      },
      {
        slug: "qualitative-data-analysis",
        title: "Qualitative Data Analysis",
        summary:
          "Organize interview, open-ended, or textual data into codes, themes, and defensible findings.",
        focus: ["Coding structure", "Theme development", "Findings narration"],
      },
      {
        slug: "quantitative-data-analysis",
        title: "Quantitative Data Analysis",
        summary:
          "Analyze survey or numeric datasets with tests aligned to research objectives and hypotheses.",
        focus: ["Survey analysis", "Hypothesis testing", "Tables and charts"],
      },
      {
        slug: "coding-algorithms",
        title: "Coding & Algorithms",
        summary:
          "Learn and improve programming logic, algorithm explanations, debugging, and project documentation.",
        focus: ["Algorithm design", "Debugging", "Code explanation"],
      },
      {
        slug: "computer-programming",
        title: "Computer Programming",
        summary:
          "Guidance for programming assignments, practical tasks, syntax issues, and documentation.",
        focus: ["Programming concepts", "Implementation guidance", "Documentation"],
      },
      {
        slug: "software-development",
        title: "Software Development",
        summary:
          "Plan and refine software projects, architecture, implementation, testing, and technical reports.",
        focus: ["Project planning", "Architecture support", "Testing notes"],
      },
      {
        slug: "web-development",
        title: "Web Development",
        summary:
          "Build understanding around frontend, backend, database, API, and documentation requirements.",
        focus: ["Web architecture", "Implementation support", "Project reports"],
      },
      {
        slug: "website-development",
        title: "Website Development",
        summary:
          "Plan, design, build, redesign, and maintain responsive business, portfolio, academic, research, landing-page, and e-commerce websites.",
        focus: [
          "Business Website Development",
          "Portfolio Websites",
          "Academic & Research Websites",
          "Landing Pages",
          "E-commerce Websites",
          "Responsive Web Development",
          "Website Redesign",
          "Front-End Development",
          "Custom Website Development",
          "Website Maintenance",
        ],
        ctaLabel: "Discuss Your Website Requirement",
      },
      {
        slug: "machine-learning-guidance",
        title: "Machine Learning Guidance",
        summary:
          "Clarify model choices, dataset preparation, evaluation metrics, and research presentation.",
        focus: ["Model selection", "Evaluation metrics", "Result explanation"],
      },
      {
        slug: "data-visualization",
        title: "Data Visualization",
        summary:
          "Turn findings into clear charts, dashboards, figures, and presentation-ready visuals.",
        focus: ["Chart selection", "Dashboard layout", "Insight narration"],
      },
      {
        slug: "research-dashboards",
        title: "Research Dashboards",
        summary:
          "Plan dashboards that summarize research or business data with useful filters and visual hierarchy.",
        focus: ["Dashboard structure", "KPI selection", "Interpretation notes"],
      },
    ],
  },
  {
    slug: "editing-language-services",
    title: "Editing & Language Services",
    eyebrow: "Editing and clarity",
    icon: "Languages",
    description:
      "Academic editing, proofreading, technical editing, citation compliance, formatting, paraphrasing guidance, grammar improvement, translation, and transcription support.",
    pageIntro:
      "Editing support at MELANGE EDU focuses on clarity, academic tone, consistency, and presentation. The goal is to help clients understand and strengthen their own documents, not to misrepresent authorship.",
    services: [
      {
        slug: "academic-editing",
        title: "Academic Editing",
        summary:
          "Improve academic tone, coherence, structure, clarity, transitions, and consistency across your document.",
        focus: ["Academic voice", "Structural clarity", "Consistency checks"],
      },
      {
        slug: "language-editing",
        title: "Language Editing",
        summary:
          "Refine grammar, sentence structure, flow, word choice, and readability for academic contexts.",
        focus: ["Grammar", "Sentence flow", "Academic vocabulary"],
      },
      {
        slug: "technical-editing",
        title: "Technical Editing",
        summary:
          "Review technical writing for clarity, terminology, consistency, figure references, and accuracy of expression.",
        focus: ["Terminology", "Technical flow", "Figure/table references"],
      },
      {
        slug: "scientific-editing",
        title: "Scientific Editing",
        summary:
          "Polish scientific documents with attention to precision, methods, results, limitations, and journal style.",
        focus: ["Scientific clarity", "Method/result language", "Journal fit"],
      },
      {
        slug: "proofreading",
        title: "Proofreading",
        summary:
          "Check final documents for typographical errors, punctuation, grammar, formatting, and obvious inconsistencies.",
        focus: ["Typos", "Punctuation", "Final review"],
      },
      {
        slug: "formatting",
        title: "Formatting",
        summary:
          "Align headings, spacing, captions, tables, references, and document layout with required guidelines.",
        focus: ["Document layout", "Caption checks", "Style compliance"],
      },
      {
        slug: "citation-compliance",
        title: "Citation Compliance",
        summary:
          "Review in-text citations and reference lists for style consistency and project requirements.",
        focus: ["In-text citation", "Reference list", "Style checks"],
      },
      {
        slug: "reference-checking",
        title: "Reference Checking",
        summary:
          "Check source lists for missing details, inconsistent formatting, duplicates, and citation mismatches.",
        focus: ["Missing details", "Duplicate sources", "Citation matching"],
      },
      {
        slug: "paraphrasing-guidance",
        title: "Paraphrasing Guidance",
        summary:
          "Learn how to restate ideas responsibly while keeping meaning, source credit, and academic integrity intact.",
        focus: ["Responsible paraphrasing", "Source attribution", "Clarity"],
      },
      {
        slug: "grammar-improvement",
        title: "Grammar Improvement",
        summary:
          "Receive targeted help with grammar patterns, sentence corrections, and clearer academic expression.",
        focus: ["Grammar patterns", "Sentence correction", "Writing confidence"],
      },
      {
        slug: "translation-support",
        title: "Translation Support",
        summary:
          "Support for translating or refining academic meaning while preserving context and terminology.",
        focus: ["Meaning accuracy", "Terminology", "Academic tone"],
      },
      {
        slug: "transcription-support",
        title: "Transcription Support",
        summary:
          "Prepare clean transcripts for interviews, research notes, qualitative analysis, or presentation material.",
        focus: ["Transcript cleanup", "Speaker clarity", "Research organization"],
      },
      {
        slug: "plagiarism-awareness-review",
        title: "Plagiarism-awareness Review",
        summary:
          "Identify citation, paraphrasing, and source-use issues so the document can be improved responsibly.",
        focus: ["Source use", "Citation risk", "Improvement notes"],
      },
      {
        slug: "presentation-editing",
        title: "Presentation Editing",
        summary:
          "Refine slide copy, academic flow, formatting, and visual clarity for presentations and defenses.",
        focus: ["Slide clarity", "Message hierarchy", "Presentation tone"],
      },
    ],
  },
];

export const popularServiceRefs = [
  ["dissertation-thesis-support", "thesis-support"],
  ["phd-dba-research-support", "phd-proposal-support"],
  ["coursework-academic-support", "assignment-guidance"],
  ["publication-support", "manuscript-preparation"],
  ["publication-support", "journal-selection-guidance"],
  ["data-coding-development", "spss-data-analysis"],
  ["data-coding-development", "python-data-analysis"],
  ["editing-language-services", "academic-editing"],
] as const;

export function getServicePath(categorySlug: string, serviceSlug: string) {
  return `/services/${categorySlug}/${serviceSlug}`;
}

export function allServices() {
  return serviceCategories.flatMap((category) =>
    category.services.map((service) => ({ ...service, category }))
  );
}

export function findService(categorySlug: string, serviceSlug: string) {
  const category = serviceCategories.find((item) => item.slug === categorySlug);
  const service = category?.services.find((item) => item.slug === serviceSlug);

  if (!category || !service) {
    return null;
  }

  return { category, service };
}

export function popularServices() {
  return popularServiceRefs
    .map(([categorySlug, serviceSlug]) => findService(categorySlug, serviceSlug))
    .filter(Boolean) as Array<{ category: ServiceCategory; service: ServiceItem }>;
}
