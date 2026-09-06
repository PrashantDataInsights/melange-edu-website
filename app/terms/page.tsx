import type { Metadata } from "next";
import { JsonLd } from "@/src/components/ui/JsonLd";
import { siteConfig } from "@/src/config/site";
import { breadcrumbSchema } from "@/src/lib/schema";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "Starter terms for MELANGE EDU academic mentoring, research guidance, editing, technical and publication support.",
};

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.siteUrl },
          { name: "Terms", url: `${siteConfig.siteUrl}/terms` },
        ])}
      />
      <section className="page-hero">
        <div className="site-container narrow-container">
          <p className="eyebrow">Terms</p>
          <h1>Starter Terms For MELANGE EDU Services</h1>
          <p>
            These terms provide a professional starting point for a service website
            operating from India and should be reviewed by legal counsel before launch.
          </p>
        </div>
      </section>
      <section className="section section-light">
        <div className="site-container policy-content">
          <h2>Nature Of Support</h2>
          <p>
            MELANGE EDU provides academic mentoring, research guidance, editing,
            proofreading, technical support, reference material and publication-readiness
            assistance. Services do not guarantee grades, degrees, publication acceptance,
            indexing or reviewer outcomes.
          </p>
          <h2>Use Of Materials</h2>
          <p>
            Clients must use guidance, feedback, examples and edited materials responsibly
            and in line with their institution, publisher or employer policies.
          </p>
          <h2>Requirement Review</h2>
          <p>
            Timelines, scope, pricing and support type should be confirmed only after MELANGE
            EDU reviews the brief, subject, academic level, deadline and available materials.
          </p>
          <h2>Client Files</h2>
          <p>
            Clients should avoid sharing unnecessary personal or sensitive information. Files
            are reviewed only for the purpose of understanding and supporting the requirement.
          </p>
          <h2>Changes</h2>
          <p>
            These terms should be updated when payment processing, client accounts, backend
            uploads, subscriptions or additional service workflows are introduced.
          </p>
        </div>
      </section>
    </>
  );
}
