import type { Metadata } from "next";
import { JsonLd } from "@/src/components/ui/JsonLd";
import { siteConfig } from "@/src/config/site";
import { breadcrumbSchema } from "@/src/lib/schema";

export const metadata: Metadata = {
  title: "Academic Integrity Policy",
  description:
    "MELANGE EDU academic integrity policy for tutoring, mentoring, research guidance, editing, technical assistance and responsible support.",
};

export default function AcademicIntegrityPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.siteUrl },
          { name: "Academic Integrity", url: `${siteConfig.siteUrl}/academic-integrity` },
        ])}
      />
      <section className="page-hero">
        <div className="site-container narrow-container">
          <p className="eyebrow">Academic integrity</p>
          <h1>Responsible Support For Learning, Research And Document Improvement</h1>
          <p>
            MELANGE EDU services are intended to help clients learn, plan, revise,
            analyze, edit and present academic work responsibly.
          </p>
        </div>
      </section>
      <section className="section section-light">
        <div className="site-container policy-content">
          <h2>Permitted Support</h2>
          <p>
            Services may include learning support, mentoring, research guidance, editing,
            proofreading, technical guidance, feedback, reference material and model
            explanations where appropriate.
          </p>
          <h2>Client Responsibility</h2>
          <p>
            Clients remain responsible for understanding and following their school,
            university, publisher or employer policies. Any reference material should be
            used for learning, improvement and guidance.
          </p>
          <h2>No Contract Cheating</h2>
          <p>
            MELANGE EDU does not market contract cheating, grade promises, publication
            promises, indexing promises, fabricated data, false credentials or submission
            of third-party work as the client&apos;s own.
          </p>
          <h2>Publication Ethics</h2>
          <p>
            Publication support focuses on manuscript clarity, formatting, journal fit,
            reviewer response and responsible presentation. Acceptance decisions remain
            with journals, conferences and reviewers.
          </p>
        </div>
      </section>
    </>
  );
}
