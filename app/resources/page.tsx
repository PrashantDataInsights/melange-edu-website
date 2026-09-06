import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/src/components/ui/JsonLd";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { siteConfig } from "@/src/config/site";
import { resources } from "@/src/data/resources";
import { breadcrumbSchema } from "@/src/lib/schema";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Original MELANGE EDU guides for dissertation planning, data analysis and publication readiness.",
};

export default function ResourcesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.siteUrl },
          { name: "Resources", url: `${siteConfig.siteUrl}/resources` },
        ])}
      />
      <section className="page-hero">
        <div className="site-container narrow-container">
          <p className="eyebrow">Resources</p>
          <h1>Academic Guides For Research, Analysis And Publication</h1>
          <p>
            Practical, original articles that help students and researchers think more
            clearly before sharing a requirement.
          </p>
        </div>
      </section>
      <section className="section section-light">
        <div className="site-container">
          <SectionHeading
            eyebrow="Insights"
            title="Useful Reading Before You Begin"
            text="These resources support topical depth without repeating service pages."
          />
          <div className="resource-hub-grid resource-route-grid">
            <Link className="resource-hub-card" href="/samples">
              <span>Samples</span>
              <h2>Educational Sample Formats</h2>
              <p>Browse the sample categories prepared for future original MELANGE EDU examples.</p>
              <strong>
                View samples
                <ArrowRight aria-hidden="true" size={15} />
              </strong>
            </Link>
            <Link className="resource-hub-card" href="/blog">
              <span>Blog</span>
              <h2>Academic Support Notes</h2>
              <p>Read and plan future posts on academic writing, research, editing and analysis.</p>
              <strong>
                Open blog
                <ArrowRight aria-hidden="true" size={15} />
              </strong>
            </Link>
          </div>
          <div className="resource-grid">
            {resources.map((resource) => (
              <Link className="resource-card" href={`/resources/${resource.slug}`} key={resource.slug}>
                <span>{resource.category}</span>
                <h2>{resource.title}</h2>
                <p>{resource.description}</p>
                <small>
                  {resource.readTime}
                  <ArrowRight aria-hidden="true" size={15} />
                </small>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
