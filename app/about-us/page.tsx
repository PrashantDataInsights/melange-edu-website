import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { JsonLd } from "@/src/components/ui/JsonLd";
import { siteConfig } from "@/src/config/site";
import { breadcrumbSchema } from "@/src/lib/schema";
import { buildWhatsAppLink } from "@/src/lib/whatsapp";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about MELANGE EDU's academic mentoring, research guidance, editing, technical and publication-support approach.",
};

const sections = [
  {
    title: "Who We Are",
    text: "MELANGE EDU is an academic and research-support organization based in Jaipur, helping students, researchers and professionals clarify complex requirements and improve the quality of their academic work.",
  },
  {
    title: "What We Support",
    text: "Support spans coursework guidance, dissertations, thesis work, research methodology, literature review, data analysis, programming, editing, proofreading, formatting, references and ethical publication readiness.",
  },
  {
    title: "Our Approach",
    text: "Every requirement is reviewed around scope, academic level, subject, deadline, available material and the rules of the client's institution or target publication.",
  },
  {
    title: "Academic Integrity",
    text: "MELANGE EDU frames work as tutoring, mentoring, feedback, editing, technical assistance and reference support. Clients remain responsible for using support in line with their institution's policies.",
  },
  {
    title: "Quality Philosophy",
    text: "Quality means clear research logic, readable structure, accurate methods, careful referencing, consistent formatting and communication that helps the client understand the work.",
  },
  {
    title: "Research & Technical Expertise",
    text: "The service range includes analytical tools such as SPSS, R, Python, Excel and Power BI, along with research design, publication preparation and document review.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.siteUrl },
          { name: "About Us", url: `${siteConfig.siteUrl}/about-us` },
        ])}
      />
      <section className="page-hero">
        <div className="site-container narrow-container">
          <p className="eyebrow">About MELANGE EDU</p>
          <h1>Academic Support Built Around Research, Clarity And Responsible Guidance</h1>
          <p>
            MELANGE EDU supports academic writing, research methodology, analytical work,
            technical projects and publication preparation without inventing trust claims.
          </p>
        </div>
      </section>
      <section className="section section-light">
        <div className="site-container editorial-grid">
          {sections.map((section) => (
            <article key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="final-cta">
        <div className="site-container final-cta-inner">
          <div>
            <p className="section-kicker">Contact MELANGE EDU</p>
            <h2>Discuss personalized support for your next academic requirement.</h2>
          </div>
          <a className="button button-whatsapp" href={buildWhatsAppLink()} target="_blank" rel="noreferrer">
            <MessageCircle aria-hidden="true" size={18} />
            Start WhatsApp Chat
          </a>
        </div>
      </section>
    </>
  );
}
