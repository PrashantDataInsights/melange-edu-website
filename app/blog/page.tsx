import type { Metadata } from "next";
import { ArrowRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/src/components/ui/JsonLd";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { siteConfig } from "@/src/config/site";
import { resources } from "@/src/data/resources";
import { breadcrumbSchema } from "@/src/lib/schema";
import { buildWhatsAppLink } from "@/src/lib/whatsapp";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "MELANGE EDU blog architecture for academic support, research planning, editing, data analysis and international student guidance.",
};

export default function BlogPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.siteUrl },
          { name: "Blog", url: `${siteConfig.siteUrl}/blog` },
        ])}
      />
      <section className="page-hero">
        <div className="site-container narrow-container">
          <p className="eyebrow">Blog</p>
          <h1>Academic Support Notes For Students And Researchers</h1>
          <p>
            A publishing space for MELANGE EDU articles on coursework, dissertations,
            data analysis, editing, publication support and international study contexts.
          </p>
        </div>
      </section>

      <section className="section section-light">
        <div className="site-container">
          <SectionHeading
            eyebrow="Current posts"
            title="Research Notes And Practical Guides"
            text="The blog currently surfaces the original resource library while dedicated posts are developed."
          />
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

      <section className="final-cta">
        <div className="site-container final-cta-inner">
          <div>
            <p className="section-kicker">Have a topic to discuss?</p>
            <h2>Ask MELANGE EDU which support path fits your academic task.</h2>
          </div>
          <a className="button button-whatsapp" href={buildWhatsAppLink()} target="_blank" rel="noreferrer">
            <MessageCircle aria-hidden="true" size={18} />
            Contact on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
