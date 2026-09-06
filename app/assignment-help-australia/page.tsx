import type { Metadata } from "next";
import { BarChart3, BookOpen, FileCheck2, GraduationCap, MessageCircle, PenLine, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { EnquiryForm } from "@/src/components/forms/EnquiryForm";
import { UniversityMarquee } from "@/src/components/home/UniversityMarquee";
import { JsonLd } from "@/src/components/ui/JsonLd";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { siteConfig } from "@/src/config/site";
import { australianUniversities } from "@/src/data/universities";
import { breadcrumbSchema } from "@/src/lib/schema";
import { buildServiceMessage, buildWhatsAppLink } from "@/src/lib/whatsapp";

export const metadata: Metadata = {
  title: "Assignment Help Australia",
  description:
    "Academic support for students in Australia, including coursework guidance, dissertation support, research assistance, data analysis, editing and publication-focused services.",
};

const supportAreas = [
  {
    icon: BookOpen,
    title: "Coursework Guidance",
    text: "Understand the brief, plan structure, strengthen argument flow and organize supporting sources.",
  },
  {
    icon: GraduationCap,
    title: "Dissertation Support",
    text: "Clarify topics, methodology, literature review, chapter planning, analysis and final review needs.",
  },
  {
    icon: BarChart3,
    title: "SPSS And Data Analysis",
    text: "Discuss datasets, statistical tests, coding, charts, interpretation and results presentation.",
  },
  {
    icon: PenLine,
    title: "Editing And Referencing",
    text: "Improve academic tone, formatting, citation consistency and presentation against supplied guidelines.",
  },
  {
    icon: FileCheck2,
    title: "Deadline-Aware Support",
    text: "Scope is reviewed around the timeline and available material before the next step is recommended.",
  },
  {
    icon: ShieldCheck,
    title: "Originality-Focused Process",
    text: "Support is based on the actual topic and requirements, with careful attention to responsible source use.",
  },
];

export default function AssignmentHelpAustraliaPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.siteUrl },
          { name: "Assignment Help Australia", url: `${siteConfig.siteUrl}/assignment-help-australia` },
        ])}
      />
      <section className="page-hero australia-hero">
        <div className="site-container detail-hero-grid">
          <div>
            <div className="breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>Australia</span>
            </div>
            <p className="eyebrow">Australia academic support</p>
            <h1>Academic & Assignment Help For Students In Australia</h1>
            <p>
              MELANGE EDU supports Australian and international students with coursework
              guidance, dissertation support, research assistance, data analysis, editing
              and publication-focused services.
            </p>
            <div className="hero-actions">
              <a
                className="button button-primary"
                href={buildWhatsAppLink(buildServiceMessage("academic support for Australia"))}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle aria-hidden="true" size={18} />
                Discuss on WhatsApp
              </a>
              <Link className="button button-outline" href="/services">
                Browse Services
              </Link>
            </div>
          </div>
          <aside className="integrity-note">
            <strong>No university affiliation implied</strong>
            <p>
              University names help students describe their academic context only.
              MELANGE EDU is independent and does not claim institutional endorsement.
            </p>
          </aside>
        </div>
      </section>

      <section className="section university-section">
        <div className="site-container university-shell">
          <SectionHeading
            eyebrow="Australian higher education"
            title="Supporting Students Across Leading Australian Universities"
            text="The support process is designed around academic formats, disciplines and study levels commonly encountered by students across Australia."
          />
          <UniversityMarquee universities={australianUniversities} />
        </div>
      </section>

      <section className="section section-light">
        <div className="site-container">
          <SectionHeading
            eyebrow="Support areas"
            title="Coursework, Research, Editing And Data Support"
            text="Each enquiry is reviewed around the supplied brief, academic level, deadline and required output."
          />
          <div className="why-benefit-grid australia-support-grid">
            {supportAreas.map((area) => {
              const Icon = area.icon;
              return (
                <article key={area.title}>
                  <Icon aria-hidden="true" size={22} />
                  <h2>{area.title}</h2>
                  <p>{area.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="site-container enquiry-grid">
          <div className="enquiry-intro">
            <p className="section-kicker">Quick enquiry</p>
            <h2>Share Your Australian Academic Requirement</h2>
            <p>
              Add your country, university or institution, academic level, subject,
              deadline and brief. The form prepares a WhatsApp message so the team can
              review the scope.
            </p>
          </div>
          <div className="form-panel">
            <EnquiryForm compact />
          </div>
        </div>
      </section>
    </>
  );
}
