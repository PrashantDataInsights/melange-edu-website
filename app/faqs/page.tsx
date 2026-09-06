import type { Metadata } from "next";
import { FaqAccordion } from "@/src/components/ui/FaqAccordion";
import { JsonLd } from "@/src/components/ui/JsonLd";
import { siteConfig } from "@/src/config/site";
import { faqs } from "@/src/data/faqs";
import { breadcrumbSchema } from "@/src/lib/schema";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers to common MELANGE EDU questions about WhatsApp enquiries, dissertations, PhD research, publication support, editing, data analysis and confidentiality.",
};

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", url: siteConfig.siteUrl },
            { name: "FAQs", url: `${siteConfig.siteUrl}/faqs` },
          ]),
          faqSchema,
        ]}
      />
      <section className="page-hero">
        <div className="site-container narrow-container">
          <p className="eyebrow">FAQs</p>
          <h1>Questions About MELANGE EDU Support</h1>
          <p>
            Clear answers about services, WhatsApp enquiries, research support, data
            analysis, editing, privacy and responsible use.
          </p>
        </div>
      </section>
      <section className="section section-light">
        <div className="site-container narrow-container">
          <FaqAccordion items={faqs} />
        </div>
      </section>
    </>
  );
}
