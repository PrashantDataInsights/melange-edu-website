import type { Metadata } from "next";
import { SubjectBrowser } from "@/src/components/subjects/SubjectBrowser";
import { JsonLd } from "@/src/components/ui/JsonLd";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { siteConfig } from "@/src/config/site";
import { breadcrumbSchema } from "@/src/lib/schema";

export const metadata: Metadata = {
  title: "Subjects",
  description:
    "Browse academic support by discipline, including management, finance, law, psychology, nursing, engineering, computer science, statistics and research methods.",
};

export default function SubjectsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.siteUrl },
          { name: "Subjects", url: `${siteConfig.siteUrl}/subjects` },
        ])}
      />
      <section className="page-hero">
        <div className="site-container narrow-container">
          <p className="eyebrow">Subjects and disciplines</p>
          <h1>Browse Academic Support By Discipline</h1>
          <p>
            Search for your subject area and explore how MELANGE EDU can support
            coursework, dissertations, research, editing, analysis and publication readiness.
          </p>
        </div>
      </section>
      <section className="section section-light">
        <div className="site-container">
          <SectionHeading
            eyebrow="Find your discipline"
            title="Searchable Subject Directory"
            text="Each page avoids fabricated expert counts and focuses on the type of support available."
          />
          <SubjectBrowser />
        </div>
      </section>
    </>
  );
}
