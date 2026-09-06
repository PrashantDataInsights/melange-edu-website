import {
  ArrowRight,
  BarChart3,
  BookOpen,
  ClipboardList,
  FileCheck2,
  FileText,
  FileUp,
  GraduationCap,
  LockKeyhole,
  MapPin,
  MessageCircle,
  MessagesSquare,
  Newspaper,
  PenLine,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Target,
  UserRoundCheck,
} from "lucide-react";
import Link from "next/link";
import { AnalyticsVisualScene } from "@/src/components/home/AnalyticsVisualScene";
import { HeroVisualScene } from "@/src/components/home/HeroVisualScene";
import { UniversityMarquee } from "@/src/components/home/UniversityMarquee";
import { FaqAccordion } from "@/src/components/ui/FaqAccordion";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { siteConfig } from "@/src/config/site";
import { faqs } from "@/src/data/faqs";
import { academicLevels } from "@/src/data/levels";
import { internationalMarkets } from "@/src/data/markets";
import { resources } from "@/src/data/resources";
import { sampleCategories } from "@/src/data/samples";
import { getServicePath, popularServices } from "@/src/data/services";
import { subjects } from "@/src/data/subjects";
import { testimonials } from "@/src/data/testimonials";
import { australianUniversities } from "@/src/data/universities";
import { buildServiceMessage, buildWhatsAppLink } from "@/src/lib/whatsapp";

const heroTrustItems = [
  { icon: ShieldCheck, label: "100% Plagiarism-Free Support" },
  { icon: GraduationCap, label: "Experienced Subject Specialists" },
  { icon: LockKeyhole, label: "Confidential Support" },
  { icon: FileCheck2, label: "Deadline-Focused Assistance" },
  { icon: UserRoundCheck, label: "Personalized Guidance" },
];

const trustItems = [
  { icon: ShieldCheck, label: "100% Plagiarism-Free Support" },
  { icon: LockKeyhole, label: "Confidential Assistance" },
  { icon: GraduationCap, label: "Subject-Specific Guidance" },
  { icon: FileCheck2, label: "Deadline-Focused Support" },
  { icon: BarChart3, label: "Research & Data Expertise" },
  { icon: MessageCircle, label: "Direct WhatsApp Communication" },
];

const process = [
  {
    icon: FileUp,
    step: "01",
    title: "Share Your Requirement",
    text: "Send your brief, guidelines, research question, rubric or draft through the website or WhatsApp.",
  },
  {
    icon: SearchCheck,
    step: "02",
    title: "Requirement Review",
    text: "The scope, academic level, subject, deadline and available material are reviewed before support begins.",
  },
  {
    icon: UserRoundCheck,
    step: "03",
    title: "Receive Personalized Support",
    text: "Guidance is shaped around your topic, discipline, research method, document stage or technical need.",
  },
  {
    icon: MessagesSquare,
    step: "04",
    title: "Review & Follow-Up",
    text: "Clarifications, feedback and eligible revisions can be discussed directly with the MELANGE EDU team.",
  },
];

const researchStages = [
  "Topic and research-question refinement",
  "Proposal, synopsis and chapter planning",
  "Literature review and methodology support",
  "Data analysis, interpretation and final review",
];

const analysisGroups = [
  {
    label: "Tools",
    items: ["SPSS", "R", "Python", "Excel", "Power BI"],
  },
  {
    label: "Analysis",
    items: ["Regression", "ANOVA", "Statistical Testing", "Survey Analysis", "Biostatistics"],
  },
  {
    label: "Data & interpretation",
    items: ["Data Cleaning", "Data Visualization", "Qualitative Analysis", "Quantitative Analysis"],
  },
];

const originalityPoints = [
  {
    icon: ShieldCheck,
    title: "Originality-Focused Approach",
    text: "Support is developed around the supplied topic, brief and source material rather than recycled templates.",
  },
  {
    icon: BookOpen,
    title: "Appropriate Referencing",
    text: "Citation and reference-list guidance is aligned with the style required by the institution, journal or project.",
  },
  {
    icon: Target,
    title: "Requirement-Specific Support",
    text: "Each recommendation begins with the actual academic level, task type, rubric and deadline.",
  },
  {
    icon: FileCheck2,
    title: "Quality Review",
    text: "Documents can be reviewed for structure, clarity, formatting, source use and presentation readiness.",
  },
];

const whyBenefits = [
  {
    icon: ShieldCheck,
    title: "Originality-Focused Academic Support",
    text: "Guidance starts from the client brief and source material so the work remains specific to the requirement.",
  },
  {
    icon: GraduationCap,
    title: "Subject-Specific Assistance",
    text: "Requests are reviewed by discipline, academic level and task type before support is recommended.",
  },
  {
    icon: LockKeyhole,
    title: "Confidential Communication",
    text: "WhatsApp-first enquiries keep discussion practical while limiting unnecessary account setup.",
  },
  {
    icon: ClipboardList,
    title: "Clear Requirement Review",
    text: "Briefs, rubrics, research questions, datasets and deadlines are checked before the next step is confirmed.",
  },
  {
    icon: PenLine,
    title: "Referencing, Editing And Formatting",
    text: "Support can cover citation consistency, academic tone, document structure and final presentation.",
  },
  {
    icon: BarChart3,
    title: "Research Methodology And Data Support",
    text: "SPSS, R, Python, Excel, qualitative analysis and methodology questions can be discussed in one place.",
  },
];

const clientExperienceCards = [
  {
    number: "01",
    title: "Detailed Requirement Review",
    text: "Briefs, marking criteria, research questions and deadlines are reviewed before support begins.",
  },
  {
    number: "02",
    title: "Subject-Specific Assistance",
    text: "Requirements are matched with support relevant to the academic discipline, level and type of work involved.",
  },
  {
    number: "03",
    title: "Ongoing Communication",
    text: "Clients can discuss requirements, clarification and follow-up directly with the MELANGE EDU team through WhatsApp.",
  },
];

const resourceHubItems = [
  {
    href: "/resources",
    eyebrow: "Guides",
    title: "Research And Academic Guides",
    text: "Original articles for dissertation planning, data analysis and publication readiness.",
  },
  {
    href: "/samples",
    eyebrow: "Samples",
    title: "Educational Sample Architecture",
    text: "Example formats and planning structures MELANGE EDU can publish without presenting fake submissions.",
  },
  {
    href: "/blog",
    eyebrow: "Blog",
    title: "Academic Support Notes",
    text: "A home for future posts on coursework, research, editing, analysis and international study support.",
  },
];

function studentSupportHeading() {
  const studentsSupported: number | null = siteConfig.siteStats.studentsSupported;

  if (!studentsSupported) {
    return "Supporting Students & Researchers Worldwide";
  }

  return `Trusted by ${new Intl.NumberFormat("en-IN").format(studentsSupported)}+ Students & Researchers Worldwide`;
}

export default function Home() {
  const popular = popularServices();
  const ctaHref = buildWhatsAppLink(siteConfig.whatsappDefaultMessage);
  const verifiedTestimonials = testimonials.filter((testimonial) => testimonial.verified);

  return (
    <>
      <section className="hero-section">
        <div className="hero-bg" aria-hidden="true" />
        <div className="site-container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Academic - Research - Publication Support</p>
            <h1>
              <span>Academic & Research</span>
              <span>Support Designed</span>
              <span>Around Your Goals.</span>
            </h1>
            <p className="hero-lede">
              MELANGE EDU provides personalized academic mentoring, research guidance,
              analytical support, editing and publication assistance for students,
              researchers and professionals across disciplines.
            </p>
            <ul className="hero-trust">
              {heroTrustItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label}>
                    <Icon aria-hidden="true" size={16} />
                    {item.label}
                  </li>
                );
              })}
            </ul>
            <div className="hero-actions">
              <a className="button button-primary" href={ctaHref} target="_blank" rel="noreferrer">
                <MessageCircle aria-hidden="true" size={18} />
                Get Expert Support
              </a>
              <Link className="button button-outline" href="/services">
                Explore Services
                <ArrowRight aria-hidden="true" size={18} />
              </Link>
            </div>
          </div>
          <HeroVisualScene />
        </div>
      </section>

      <section className="trust-strip trust-strip-premium" aria-label="MELANGE EDU trust indicators">
        <div className="site-container trust-strip-inner">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label}>
                <Icon aria-hidden="true" size={20} />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section university-section">
        <div className="site-container university-shell">
          <div className="university-intro">
            <p className="section-kicker">{studentSupportHeading()}</p>
            <h2>Supporting Students Across Leading Australian Universities</h2>
            <p>
              MELANGE EDU provides academic, research and technical support for students
              studying across Australia, with assistance tailored to subject, academic
              level and individual requirements.
            </p>
          </div>
          <UniversityMarquee universities={australianUniversities} />
        </div>
      </section>

      <section className="section section-light" id="services">
        <div className="site-container">
          <SectionHeading
            eyebrow="Popular academic support"
            title="Start With The Service That Matches Your Requirement"
            text="The service taxonomy is broad enough for coursework, dissertations, publication work, technical analysis and editing, while every enquiry is still scoped around the actual brief."
          />
          <div className="popular-services-grid">
            {popular.map(({ category, service }, index) => (
              <Link
                className={`service-card ${index === 0 || index === 3 ? "service-card-featured" : ""}`}
                href={getServicePath(category.slug, service.slug)}
                key={`${category.slug}-${service.slug}`}
              >
                <span className="service-card-index">{String(index + 1).padStart(2, "0")}</span>
                <p>{category.eyebrow}</p>
                <h3>{service.title}</h3>
                <span>{service.summary}</span>
                <strong>
                  Learn More
                  <ArrowRight aria-hidden="true" size={16} />
                </strong>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section research-section">
        <div className="site-container split-grid">
          <div className="research-copy">
            <p className="section-kicker">Dissertation & research support</p>
            <h2>From Research Question To Final Review</h2>
            <p>
              Dissertation and thesis work becomes stronger when the logic is clear:
              what the study asks, why it matters, how evidence is handled and how
              findings are presented. MELANGE EDU helps students and scholars improve
              that structure at the right stage.
            </p>
            <div className="inline-actions">
              <Link className="button button-primary" href="/services/dissertation-thesis-support/thesis-support">
                Explore Dissertation Support
              </Link>
              <a
                className="button button-outline"
                href={buildWhatsAppLink(buildServiceMessage("dissertation or research support"))}
                target="_blank"
                rel="noreferrer"
              >
                Discuss Research Scope
              </a>
            </div>
          </div>
          <div className="research-pathway">
            {researchStages.map((stage, index) => (
              <div key={stage}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{stage}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark feature-split" id="publication-support">
        <div className="site-container split-grid">
          <div>
            <p className="section-kicker">Featured publication support</p>
            <h2>Take Your Research From Manuscript To Publication Readiness</h2>
            <p>
              MELANGE EDU helps researchers prepare clearer manuscripts, review target
              journal requirements, organize references, refine methods sections and
              respond to reviewer comments with a professional structure.
            </p>
            <div className="feature-tags">
              {[
                "Manuscript preparation",
                "Journal-selection strategy",
                "Reviewer-comment response",
                "Citation and referencing",
                "Conference paper preparation",
              ].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <div className="inline-actions">
              <Link className="button button-primary" href="/services/publication-support/manuscript-preparation">
                Explore Publication Support
              </Link>
              <a
                className="button button-outline"
                href={buildWhatsAppLink(buildServiceMessage("research publication support"))}
                target="_blank"
                rel="noreferrer"
              >
                Talk to a Research Consultant
              </a>
            </div>
          </div>
          <div className="publication-panel">
            <div className="paper-stack">
              <span>Abstract</span>
              <span>Methods</span>
              <span>Findings</span>
              <span>References</span>
            </div>
            <div className="review-note">
              <Newspaper aria-hidden="true" size={24} />
              <strong>No publication-outcome promises.</strong>
              <p>Ethical guidance for clarity, fit and readiness.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section data-section" id="technical-support">
        <div className="site-container split-grid">
          <AnalyticsVisualScene />
          <div className="technical-copy">
            <p className="section-kicker">SPSS / data / technical support</p>
            <h2>Technical Support for Analysis, Interpretation & Presentation</h2>
            <p>
              Receive structured support with selecting analytical methods, preparing
              datasets, interpreting statistical outputs and presenting findings clearly
              in reports, dissertations and research projects.
            </p>
            <div className="analysis-chip-groups">
              {analysisGroups.map((group) => (
                <div className="analysis-chip-group" key={group.label}>
                  <strong>{group.label}</strong>
                  <div className="pill-grid">
                    {group.items.map((item) => (
                      <span key={item}>
                        <BarChart3 aria-hidden="true" size={14} />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="inline-actions">
              <a
                className="button button-primary"
                href={buildWhatsAppLink(
                  "Hello MELANGE EDU, I need support with data/statistical analysis. I would like to discuss my requirement."
                )}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle aria-hidden="true" size={18} />
                Discuss Your Data Requirement
              </a>
              <Link className="button button-outline" href="/services/data-coding-development/spss-data-analysis">
                Explore Data Analysis Support
                <ArrowRight aria-hidden="true" size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section originality-section">
        <div className="site-container split-grid">
          <div>
            <p className="section-kicker">Originality & quality process</p>
            <h2>Originality Matters at Every Stage</h2>
            <p>
              Academic work should be developed around the actual topic, requirements
              and source material rather than recycled templates. MELANGE EDU places
              originality, appropriate referencing and requirement-specific guidance at
              the centre of its support process.
            </p>
          </div>
          <div className="originality-grid">
            {originalityPoints.map((point) => {
              const Icon = point.icon;
              return (
                <article key={point.title}>
                  <Icon aria-hidden="true" size={22} />
                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-light process-section">
        <div className="site-container">
          <SectionHeading
            eyebrow="How MELANGE EDU works"
            title="A Clear Process From Brief To Follow-Up"
            text="Each engagement begins with the actual requirement rather than a generic package."
          />
          <div className="timeline">
            {process.map((item) => {
              const Icon = item.icon;
              return (
                <article className="process-card" key={item.step}>
                  <div className="timeline-icon">
                    <Icon aria-hidden="true" size={22} />
                  </div>
                  <span>{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section subject-level-section">
        <div className="site-container">
          <div className="section-header-row">
            <SectionHeading
              align="left"
              eyebrow="Subjects and academic levels"
              title="Browse Support By Discipline And Study Stage"
              text="Subject pages and academic-level guidance help visitors describe the requirement before speaking with the team."
            />
            <Link className="text-link" href="/subjects">
              View all subjects
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <div className="subject-level-layout">
            <div className="subject-chip-grid">
              {subjects.slice(0, 18).map((subject) => (
                <Link href={`/subjects/${subject.slug}`} key={subject.slug}>
                  {subject.name}
                </Link>
              ))}
            </div>
            <aside className="level-panel">
              <p className="section-kicker">Academic levels</p>
              <h3>Support For Students, Researchers And Professionals</h3>
              <div className="level-list">
                {academicLevels.slice(0, 6).map((level) => (
                  <div key={level.title}>
                    <Sparkles aria-hidden="true" size={17} />
                    <span>{level.title}</span>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section why-section">
        <div className="site-container why-split">
          <div className="why-copy">
            <p className="section-kicker">Why choose MELANGE EDU</p>
            <h2>Academic Support With a Clear Quality Process</h2>
            <p>
              Strong academic support is not only about writing polish. Visitors need to
              know how their requirement will be reviewed, whether the method fits the
              topic, how sources are handled and how communication will work before a
              deadline.
            </p>
            <a className="button button-outline" href={buildWhatsAppLink()} target="_blank" rel="noreferrer">
              <MessageCircle aria-hidden="true" size={18} />
              Ask About Your Requirement
            </a>
          </div>
          <div className="why-benefit-grid">
            {whyBenefits.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title}>
                  <Icon aria-hidden="true" size={22} />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section international-section">
        <div className="site-container international-panel">
          <div>
            <p className="section-kicker">Australia & international support</p>
            <h2>Supporting Students Across Australia & Beyond</h2>
            <p>
              MELANGE EDU supports students and researchers across Australia and other
              international study destinations with coursework guidance, dissertation
              support, research assistance, data analysis, editing and publication-focused
              services.
            </p>
          </div>
          <div className="country-chip-grid">
            {internationalMarkets.map((market) => (
              <Link
                className={market.label === "Australia" ? "country-chip-featured" : ""}
                href={market.href}
                key={market.label}
              >
                <MapPin aria-hidden="true" size={16} />
                {market.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section testimonial-section experience-section">
        <div className="site-container">
          <SectionHeading
            eyebrow="Client experience"
            title="Support Built Around Real Academic Requirements"
            text="Students and researchers approach MELANGE EDU with different subjects, academic levels, deadlines and research challenges. The support process begins with understanding the actual requirement before recommending the appropriate academic, analytical or research assistance."
          />
          {verifiedTestimonials.length > 0 ? (
            <div className="testimonial-grid">
              {verifiedTestimonials.map((testimonial) => (
                <article key={`${testimonial.name}-${testimonial.service}`}>
                  <p>{testimonial.quote}</p>
                  <div>
                    <strong>{testimonial.name}</strong>
                    <span>
                      {testimonial.course}, {testimonial.university}, {testimonial.country}
                    </span>
                    <small>{testimonial.service}</small>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <>
              <div className="experience-card-grid">
                {clientExperienceCards.map((card) => (
                  <article key={card.title}>
                    <span>{card.number}</span>
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                  </article>
                ))}
              </div>
              <p className="experience-note">
                Verified client testimonials will be published here as they are collected.
              </p>
            </>
          )}
        </div>
      </section>

      <section className="section section-light resource-hub-section">
        <div className="site-container">
          <div className="section-header-row">
            <SectionHeading
              align="left"
              eyebrow="Resources, samples and blog"
              title="Useful Academic Content Without Doorway Pages"
              text="MELANGE EDU can expand educational resources over time while keeping every page meaningful and original."
            />
            <Link className="text-link" href="/resources">
              View resources
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <div className="resource-hub-grid">
            {resourceHubItems.map((item) => (
              <Link className="resource-hub-card" href={item.href} key={item.href}>
                <span>{item.eyebrow}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <strong>
                  Open
                  <ArrowRight aria-hidden="true" size={15} />
                </strong>
              </Link>
            ))}
          </div>
          <div className="sample-preview">
            <p className="section-kicker">Sample categories</p>
            <div>
              {sampleCategories.slice(0, 8).map((category) => (
                <span key={category.slug}>
                  <FileText aria-hidden="true" size={15} />
                  {category.title}
                </span>
              ))}
            </div>
          </div>
          <div className="resource-grid">
            {resources.map((resource) => (
              <Link className="resource-card" href={`/resources/${resource.slug}`} key={resource.slug}>
                <span>{resource.category}</span>
                <h3>{resource.title}</h3>
                <p>{resource.description}</p>
                <small>{resource.readTime}</small>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section faq-section">
        <div className="site-container narrow-container">
          <SectionHeading
            eyebrow="FAQs"
            title="Questions Before You Share A Requirement"
            text="These FAQs are visible on the page and are also used for FAQ schema."
          />
          <FaqAccordion items={faqs.slice(0, 8)} />
          <div className="center-action">
            <Link className="button button-outline-dark" href="/faqs">
              View all FAQs
            </Link>
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="site-container final-cta-inner">
          <div>
            <p className="section-kicker">Ready to discuss your requirement?</p>
            <h2>Share Your Brief With MELANGE EDU On WhatsApp.</h2>
            <p>
              Send your topic, guidelines, academic level, deadline and any questions.
              The team will review the scope before confirming the next step.
            </p>
          </div>
          <a className="button button-whatsapp" href={ctaHref} target="_blank" rel="noreferrer">
            <MessageCircle aria-hidden="true" size={18} />
            Start WhatsApp Chat
          </a>
        </div>
      </section>
    </>
  );
}
