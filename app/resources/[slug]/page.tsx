import type { Metadata } from "next";
import { ArrowRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/src/components/ui/JsonLd";
import { siteConfig } from "@/src/config/site";
import { findResource, resources } from "@/src/data/resources";
import { breadcrumbSchema, organizationSchema } from "@/src/lib/schema";
import { buildWhatsAppLink } from "@/src/lib/whatsapp";

type ResourcePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return resources.map((resource) => ({ slug: resource.slug }));
}

export async function generateMetadata({ params }: ResourcePageProps): Promise<Metadata> {
  const { slug } = await params;
  const resource = findResource(slug);

  if (!resource) return { title: "Resource Not Found" };

  return {
    title: resource.title,
    description: resource.description,
    alternates: { canonical: `/resources/${resource.slug}` },
    openGraph: {
      title: `${resource.title} | MELANGE EDU`,
      description: resource.description,
      url: `/resources/${resource.slug}`,
      type: "article",
    },
  };
}

export default async function ResourceDetailPage({ params }: ResourcePageProps) {
  const { slug } = await params;
  const resource = findResource(slug);

  if (!resource) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: resource.title,
    description: resource.description,
    author: organizationSchema(),
    publisher: organizationSchema(),
    mainEntityOfPage: `${siteConfig.siteUrl}/resources/${resource.slug}`,
  };

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", url: siteConfig.siteUrl },
            { name: "Resources", url: `${siteConfig.siteUrl}/resources` },
            { name: resource.title, url: `${siteConfig.siteUrl}/resources/${resource.slug}` },
          ]),
          articleSchema,
        ]}
      />
      <article className="article-page">
        <section className="page-hero">
          <div className="site-container narrow-container">
            <div className="breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <Link href="/resources">Resources</Link>
              <span>/</span>
              <span>{resource.category}</span>
            </div>
            <p className="eyebrow">{resource.category}</p>
            <h1>{resource.title}</h1>
            <p>{resource.description}</p>
            <small>{resource.readTime}</small>
          </div>
        </section>
        <section className="section section-light">
          <div className="site-container article-body">
            {resource.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                <p>{section.body}</p>
              </section>
            ))}
            <div className="article-cta">
              <div>
                <h2>Need personalized guidance?</h2>
                <p>Share your brief, topic and deadline with MELANGE EDU on WhatsApp.</p>
              </div>
              <a className="button button-whatsapp" href={buildWhatsAppLink()} target="_blank" rel="noreferrer">
                <MessageCircle aria-hidden="true" size={18} />
                Discuss Requirement
              </a>
            </div>
            <Link className="text-link" href="/resources">
              Back to resources
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </section>
      </article>
    </>
  );
}
