import { faqs } from "@/src/data/faqs";
import { academicLevels } from "@/src/data/levels";
import { getServicePath, serviceCategories } from "@/src/data/services";

export const assistantQuickReplies = [
  "Assignment / Coursework",
  "Dissertation / Thesis",
  "Research Proposal",
  "Data Analysis",
  "SPSS / R / Python / Excel",
  "Presentation / PPT",
  "Publication Support",
  "Referencing / Formatting",
  "Other Requirement",
];

export const assistantLevelReplies = [
  "Undergraduate",
  "Postgraduate",
  "Master's",
  "MBA",
  "PhD",
  "DBA",
  "Other",
];

export const dissertationReplies = [
  "Topic selection",
  "Proposal",
  "Literature review",
  "Methodology",
  "Data analysis",
  "Editing / review",
  "Referencing",
  "Complete requirement discussion",
];

export const dataReplies = [
  "SPSS",
  "R",
  "Python",
  "Excel",
  "Power BI",
  "Regression",
  "ANOVA",
  "Survey Analysis",
  "Data Visualization",
];

export const courseworkReplies = [
  "Assignment guidance",
  "Essay support",
  "Case study",
  "Critical review",
  "Reflective report",
  "Presentation support",
  "Referencing",
];

export const serviceKnowledge = serviceCategories.flatMap((category) =>
  category.services.map((service) => ({
    category: category.title,
    title: service.title,
    summary: service.summary,
    focus: service.focus,
    href: getServicePath(category.slug, service.slug),
  }))
);

export const faqKnowledge = faqs;

export const levelNames = academicLevels.map((level) => level.title);
