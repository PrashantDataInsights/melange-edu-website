import {
  assistantLevelReplies,
  assistantQuickReplies,
  courseworkReplies,
  dataReplies,
  dissertationReplies,
  faqKnowledge,
  serviceKnowledge,
} from "./knowledge";

export type ChatRole = "assistant" | "user";

export type ChatTranscriptMessage = {
  role: ChatRole;
  text: string;
};

export type ChatLead = {
  academicLevel?: string;
  subject?: string;
  supportNeeded?: string;
  deadline?: string;
  requirement?: string;
};

export type ChatStage = "need" | "level" | "subject" | "support" | "deadline" | "handoff";

export type AssistantState = {
  lead: ChatLead;
  stage: ChatStage;
};

export type AssistantReply = {
  text: string;
  quickReplies?: string[];
  lead: ChatLead;
  nextStage: ChatStage;
  showSummary?: boolean;
};

export const welcomeMessage =
  "Hi, welcome to MELANGE EDU. I can help you understand our academic, research, data-analysis and publication support services. What do you need help with?";

export const initialQuickReplies = assistantQuickReplies;

function clean(value: string) {
  return value.trim().replace(/\s+/g, " ");
}

function appendRequirement(existing: string | undefined, addition: string) {
  const normalized = clean(addition);
  if (!normalized) return existing;
  if (!existing) return normalized;
  if (existing.toLowerCase().includes(normalized.toLowerCase())) return existing;
  return `${existing}; ${normalized}`;
}

function inferSupport(input: string) {
  const lower = input.toLowerCase();

  if (/(spss|python|excel|power\s*bi|\br\b|anova|regression|statistics|statistical|survey|data)/.test(lower)) {
    return "Data Analysis";
  }

  if (/(dissertation|thesis|literature review|methodology|chapter)/.test(lower)) {
    return "Dissertation / Thesis";
  }

  if (/(proposal|research question|research gap|synopsis)/.test(lower)) {
    return "Research Proposal";
  }

  if (/(publication|journal|manuscript|reviewer|conference|paper)/.test(lower)) {
    return "Publication Support";
  }

  if (/(assignment|coursework|essay|case study|reflective|quiz|exam)/.test(lower)) {
    return "Assignment / Coursework";
  }

  if (/(presentation|ppt|slide|poster|viva)/.test(lower)) {
    return "Presentation / PPT";
  }

  if (/(referenc|format|citation|apa|harvard|mla|oscola|vancouver|ieee)/.test(lower)) {
    return "Referencing / Formatting";
  }

  if (/other requirement/i.test(input)) {
    return "Other Requirement";
  }

  return "";
}

function nextSupportReplies(supportNeeded = "") {
  const lower = supportNeeded.toLowerCase();

  if (/(data|spss|python|excel|statistics|power)/.test(lower)) return dataReplies;
  if (/(dissertation|thesis|proposal|research)/.test(lower)) return dissertationReplies;
  if (/(assignment|coursework|essay|case|critical|reflective)/.test(lower)) return courseworkReplies;

  return [
    "Planning",
    "Writing structure",
    "Editing / review",
    "Data analysis",
    "Presentation",
    "Referencing",
    "Complete requirement discussion",
  ];
}

function findFaqAnswer(lower: string) {
  const keywordMap = [
    { terms: ["guarantee", "grade", "marks", "publication acceptance", "journal acceptance"], index: 6 },
    { terms: ["confidential", "privacy", "secure"], index: 11 },
    { terms: ["deadline", "urgent", "timeline"], index: 10 },
    { terms: ["file", "upload", "brief", "guidelines"], index: 2 },
    { terms: ["whatsapp", "contact", "call"], index: 1 },
    { terms: ["reference", "citation", "apa", "harvard", "mla", "oscola", "vancouver", "ieee"], index: 12 },
    { terms: ["spss", "python", "excel", "power bi", "statistical"], index: 4 },
    { terms: ["publication", "journal", "manuscript"], index: 6 },
    { terms: ["discipline", "subject"], index: 8 },
    { terms: ["price", "cost", "fee", "quotation", "quote"], index: 14 },
  ];

  const match = keywordMap.find((item) => item.terms.some((term) => lower.includes(term)));
  return typeof match?.index === "number" ? faqKnowledge[match.index]?.answer : "";
}

function findServiceAnswer(lower: string) {
  let bestMatch = "";
  let bestScore = 0;

  for (const service of serviceKnowledge) {
    const terms = [service.title, ...service.focus]
      .join(" ")
      .toLowerCase()
      .split(/[^a-z0-9+#]+/)
      .filter((term) => term.length > 2);
    const score = terms.reduce((total, term) => total + (lower.includes(term) ? 1 : 0), 0);

    if (score > bestScore) {
      bestScore = score;
      bestMatch = `${service.title}: ${service.summary}`;
    }
  }

  return bestScore >= 2 ? bestMatch : "";
}

function safeBusinessAnswer(lower: string) {
  if (/guarantee(?:d)?.*(grade|marks|publication|acceptance|result)|fake|plagiarism|write.*for me/.test(lower)) {
    return "MELANGE EDU frames support as mentoring, editing, feedback, reference material and technical guidance. It does not promise grades, publication, journal acceptance or outcomes controlled by institutions or reviewers.";
  }

  if (/(price|cost|fee|fees|quotation|quote)/.test(lower)) {
    return "I do not have a fixed price list here. The team reviews the subject, academic level, files, deadline and scope before confirming the next step.";
  }

  return "";
}

function askLevel(lead: ChatLead): AssistantReply {
  return {
    text: "Sure. What academic level is this for?",
    quickReplies: assistantLevelReplies,
    lead,
    nextStage: "level",
  };
}

function askSubject(lead: ChatLead): AssistantReply {
  return {
    text: "Got it. What is your subject or discipline?",
    lead,
    nextStage: "subject",
  };
}

function askSupportDetail(lead: ChatLead): AssistantReply {
  return {
    text: "Thanks. What part of this requirement do you need support with?",
    quickReplies: nextSupportReplies(lead.supportNeeded),
    lead,
    nextStage: "support",
  };
}

function askDeadline(lead: ChatLead): AssistantReply {
  return {
    text: "Understood. When is your deadline?",
    quickReplies: ["Today", "Tomorrow", "This week", "Next week", "No fixed deadline yet"],
    lead,
    nextStage: "deadline",
  };
}

function showSummary(lead: ChatLead): AssistantReply {
  return {
    text: "Here's what I understood. You can edit it or continue on WhatsApp so the MELANGE EDU team can review the requirement.",
    lead,
    nextStage: "handoff",
    showSummary: true,
  };
}

export function getAssistantReply(inputValue: string, state: AssistantState): AssistantReply {
  const input = clean(inputValue);
  const lower = input.toLowerCase();
  const lead: ChatLead = { ...state.lead };
  const businessAnswer = safeBusinessAnswer(lower);

  if (!input) {
    return {
      text: "Please type a short requirement or choose one of the options.",
      quickReplies: initialQuickReplies,
      lead,
      nextStage: state.stage,
    };
  }

  if (businessAnswer) {
    return {
      text: `${businessAnswer}\n\nI can still help you prepare a clear requirement for the MELANGE EDU team. What do you need help with?`,
      quickReplies: state.stage === "need" ? initialQuickReplies : undefined,
      lead: { ...lead, requirement: appendRequirement(lead.requirement, input) },
      nextStage: state.stage,
    };
  }

  if (state.stage === "need") {
    const supportNeeded = inferSupport(input);
    const faqAnswer = findFaqAnswer(lower);
    const serviceAnswer = findServiceAnswer(lower);

    if (supportNeeded) {
      lead.supportNeeded = supportNeeded;
      lead.requirement = appendRequirement(lead.requirement, input);
      return askLevel(lead);
    }

    if (faqAnswer || serviceAnswer) {
      return {
        text: `${faqAnswer || serviceAnswer}\n\nIf you want to discuss your own requirement, choose the closest option below.`,
        quickReplies: initialQuickReplies,
        lead: { ...lead, requirement: appendRequirement(lead.requirement, input) },
        nextStage: "need",
      };
    }

    lead.supportNeeded = "Other Requirement";
    lead.requirement = appendRequirement(lead.requirement, input);
    return askLevel(lead);
  }

  if (state.stage === "level") {
    lead.academicLevel = input;
    return askSubject(lead);
  }

  if (state.stage === "subject") {
    lead.subject = input;
    return askSupportDetail(lead);
  }

  if (state.stage === "support") {
    const inferred = inferSupport(input);
    lead.supportNeeded = inferred && lead.supportNeeded === "Other Requirement"
      ? inferred
      : appendRequirement(lead.supportNeeded, input);
    lead.requirement = appendRequirement(lead.requirement, input);
    return askDeadline(lead);
  }

  if (state.stage === "deadline") {
    lead.deadline = input;
    return showSummary(lead);
  }

  lead.requirement = appendRequirement(lead.requirement, input);
  return showSummary(lead);
}

export function buildAssistantWhatsAppMessage(lead: ChatLead, transcript: ChatTranscriptMessage[]) {
  const userNotes = transcript
    .filter((message) => message.role === "user")
    .map((message) => message.text)
    .slice(-5)
    .join("; ");

  return [
    "Hello MELANGE EDU,",
    "",
    "I discussed my requirement with the website assistant.",
    "",
    `Academic Level: ${lead.academicLevel || "Not specified"}`,
    `Subject: ${lead.subject || "Not specified"}`,
    `Support Needed: ${lead.supportNeeded || "Not specified"}`,
    `Deadline: ${lead.deadline || "Not specified"}`,
    "",
    `Requirement: ${lead.requirement || userNotes || "Not specified"}`,
    "",
    "Please help me with the next steps.",
  ].join("\n");
}
