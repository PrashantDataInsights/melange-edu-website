import type { Metadata } from "next";
import { ArrowRight, FileText, MessageCircle } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/src/components/ui/JsonLd";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { siteConfig } from "@/src/config/site";
import { sampleCategories } from "@/src/data/samples";
import { breadcrumbSchema } from "@/src/lib/schema";
import { buildWhatsAppLink } from "@/src/lib/whatsapp";

export const metadata: Metadata = {
  title: "Academic Samples",
  description:
    "MELANGE EDU sample architecture for educational dissertation, proposal, literature review, presentation, case-study and data-analysis examples.",
};

export default function SamplesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.siteUrl },
          { name: "Samples", url: `${siteConfig.siteUrl}/samples` },
        ])}
      />
      <section className="page-hero">
        <div className="site-container narrow-container">
          <p className="eyebrow">Samples</p>
          <h1>Educational Sample Formats MELANGE EDU Can Publish Responsibly</h1>
          <p>
            This section is prepared for original examples, planning structures and
            learning materials. It does not present fake student submissions or invented
            university work.
          </p>
        </div>
      </section>

      <section className="section section-light">
        <div className="site-container">
          <SectionHeading
            eyebrow="Sample categories"
            title="Useful Examples Without Misleading Claims"
            text="Each future sample can be built as an educational model, checklist or structure that helps visitors understand academic expectations."
          />
          <div className="sample-grid">
            {sampleCategories.map((category) => (
              <article key={category.slug}>
                <FileText aria-hidden="true" size={22} />
                <h2>{category.title}</h2>
                <p>{category.description}</p>
                <div>
                  {category.examples.map((example) => (
                    <span key={example}>{example}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="site-container final-cta-inner">
          <div>
            <p className="section-kicker">Need a structure for your requirement?</p>
            <h2>Share the brief and ask what kind of sample format would help.</h2>
          </div>
          <a className="button button-whatsapp" href={buildWhatsAppLink()} target="_blank" rel="noreferrer">
            <MessageCircle aria-hidden="true" size={18} />
            Ask on WhatsApp
          </a>
        </div>
      </section>

      <div className="site-container route-link-row">
        <Link className="text-link" href="/resources">
          Explore guides
          <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </div>
    </>
  );
}
