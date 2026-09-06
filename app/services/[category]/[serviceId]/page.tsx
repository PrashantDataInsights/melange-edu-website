import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquiryForm } from "@/src/components/forms/EnquiryForm";
import { JsonLd } from "@/src/components/ui/JsonLd";
import { siteConfig } from "@/src/config/site";
import { allServices, findService, getServicePath } from "@/src/data/services";
import { breadcrumbSchema, serviceSchema } from "@/src/lib/schema";
import { buildServiceMessage, buildWhatsAppLink } from "@/src/lib/whatsapp";

type ServicePageProps = {
  params: Promise<{
    category: string;
    serviceId: string;
  }>;
};

export function generateStaticParams() {
  return allServices().map(({ category, slug }) => ({
    category: category.slug,
    serviceId: slug,
  }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { category, serviceId } = await params;
  const match = findService(category, serviceId);

  if (!match) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: match.service.title,
    description: match.service.summary,
    alternates: {
      canonical: getServicePath(match.category.slug, match.service.slug),
    },
    openGraph: {
      title: `${match.service.title} | MELANGE EDU`,
      description: match.service.summary,
      url: getServicePath(match.category.slug, match.service.slug),
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { category, serviceId } = await params;
  const match = findService(category, serviceId);

  if (!match) {
    notFound();
  }

  const related = match.category.services.filter((service) => service.slug !== match.service.slug).slice(0, 6);
  const whatsappHref = buildWhatsAppLink(buildServiceMessage(match.service.title));

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", url: siteConfig.siteUrl },
            { name: "Services", url: `${siteConfig.siteUrl}/services` },
            {
              name: match.service.title,
              url: `${siteConfig.siteUrl}${getServicePath(match.category.slug, match.service.slug)}`,
            },
          ]),
          serviceSchema(match.service.title, match.service.summary, match.category.title),
        ]}
      />
      <section className="page-hero service-detail-hero">
        <div className="site-container">
          <div className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/services">Services</Link>
            <span>/</span>
            <span>{match.service.title}</span>
          </div>
          <div className="detail-hero-grid">
            <div>
              <p className="eyebrow">{match.category.eyebrow}</p>
              <h1>{match.service.title}</h1>
              <p>{match.service.summary}</p>
              <div className="hero-actions">
                <a className="button button-primary" href={whatsappHref} target="_blank" rel="noreferrer">
                  <MessageCircle aria-hidden="true" size={18} />
                  {match.service.ctaLabel ?? "Discuss This Service"}
                </a>
                <Link className="button button-outline" href="/services">
                  View All Services
                </Link>
              </div>
            </div>
            <aside className="integrity-note">
              <strong>Academic integrity first</strong>
              <p>
                Support is provided as guidance, editing, feedback, reference material,
                technical assistance and learning support. Clients remain responsible for
                following institutional rules.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="site-container two-column-layout">
          <article className="content-panel">
            <p className="section-kicker">{match.category.title}</p>
            <h2>What This Support Can Include</h2>
            <p>{match.category.pageIntro}</p>
            <div className="focus-grid">
              {match.service.focus.map((item) => (
                <div key={item}>
                  <CheckCircle2 aria-hidden="true" size={20} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <h2>How MELANGE EDU Approaches {match.service.title}</h2>
            <p>
              The team begins by reviewing your academic level, brief, marking rubric,
              available sources, timeline and intended use. Guidance is then scoped around
              the parts that need the most attention, such as structure, research logic,
              analysis decisions, editing, referencing or presentation.
            </p>
            <p>
              The goal is to make the requirement clearer, more manageable and better
              aligned with academic expectations. MELANGE EDU does not promise grades,
              acceptance, reviewer decisions or institution-controlled outcomes.
            </p>
          </article>
          <aside className="sticky-panel">
            <h2>Send This Requirement</h2>
            <p>Use the form to prepare a WhatsApp message for this service.</p>
            <EnquiryForm compact defaultSupport={match.service.title} />
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="site-container">
          <div className="section-header-row">
            <div>
              <p className="section-kicker">Related services</p>
              <h2>Support Commonly Paired With This Request</h2>
            </div>
            <Link className="text-link" href="/services">
              Full service directory
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <div className="related-grid">
            {related.map((service) => (
              <Link href={getServicePath(match.category.slug, service.slug)} key={service.slug}>
                <span>{service.title}</span>
                <p>{service.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="site-container final-cta-inner">
          <div>
            <p className="section-kicker">Talk to MELANGE EDU</p>
            <h2>Share your brief, deadline and academic level.</h2>
          </div>
          <a className="button button-whatsapp" href={whatsappHref} target="_blank" rel="noreferrer">
            <MessageCircle aria-hidden="true" size={18} />
            Open WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
