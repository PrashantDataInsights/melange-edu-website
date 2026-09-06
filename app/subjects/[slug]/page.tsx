import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquiryForm } from "@/src/components/forms/EnquiryForm";
import { JsonLd } from "@/src/components/ui/JsonLd";
import { siteConfig } from "@/src/config/site";
import { subjects, findSubject } from "@/src/data/subjects";
import { breadcrumbSchema } from "@/src/lib/schema";
import { buildWhatsAppLink } from "@/src/lib/whatsapp";

type SubjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return subjects.map((subject) => ({ slug: subject.slug }));
}

export async function generateMetadata({ params }: SubjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const subject = findSubject(slug);

  if (!subject) return { title: "Subject Not Found" };

  return {
    title: `${subject.name} Academic Support`,
    description: subject.summary,
    alternates: { canonical: `/subjects/${subject.slug}` },
  };
}

export default async function SubjectDetailPage({ params }: SubjectPageProps) {
  const { slug } = await params;
  const subject = findSubject(slug);

  if (!subject) {
    notFound();
  }

  const message = `Hello MELANGE EDU, I need support with ${subject.name}. My academic level is ___ and my deadline is ___.`;

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.siteUrl },
          { name: "Subjects", url: `${siteConfig.siteUrl}/subjects` },
          { name: subject.name, url: `${siteConfig.siteUrl}/subjects/${subject.slug}` },
        ])}
      />
      <section className="page-hero">
        <div className="site-container">
          <div className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/subjects">Subjects</Link>
            <span>/</span>
            <span>{subject.name}</span>
          </div>
          <div className="detail-hero-grid">
            <div>
              <p className="eyebrow">Subject support</p>
              <h1>{subject.name} Academic Support</h1>
              <p>{subject.summary}</p>
              <div className="hero-actions">
                <a
                  className="button button-primary"
                  href={buildWhatsAppLink(message)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle aria-hidden="true" size={18} />
                  Discuss This Subject
                </a>
                <Link className="button button-outline" href="/subjects">
                  Browse Subjects
                </Link>
              </div>
            </div>
            <aside className="integrity-note">
              <strong>Support depends on the brief</strong>
              <p>
                MELANGE EDU reviews your academic level, institution guidance and
                deadline before confirming what can be supported responsibly.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="site-container two-column-layout">
          <article className="content-panel">
            <p className="section-kicker">What we can help with</p>
            <h2>Support Areas For {subject.name}</h2>
            <p>
              The focus is on planning, academic structure, source use, research design,
              analysis decisions, editing, referencing and presentation depending on your
              requirement.
            </p>
            <div className="focus-grid">
              {subject.support.map((item) => (
                <div key={item}>
                  <CheckCircle2 aria-hidden="true" size={20} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <h2>Typical Requirement Review</h2>
            <p>
              Share your brief, rubric, reading list, research question or current draft.
              MELANGE EDU can then help identify where you need guidance: scope, methods,
              evidence, data analysis, writing flow, citations or final formatting.
            </p>
          </article>
          <aside className="sticky-panel">
            <h2>Ask About {subject.name}</h2>
            <p>Send a focused WhatsApp enquiry with your subject already included.</p>
            <EnquiryForm compact defaultSupport={`${subject.name} support`} />
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="site-container">
          <div className="section-header-row">
            <div>
              <p className="section-kicker">More disciplines</p>
              <h2>Explore Related Academic Areas</h2>
            </div>
            <Link className="text-link" href="/subjects">
              Subject directory
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <div className="subject-chip-grid">
            {subjects
              .filter((item) => item.slug !== subject.slug)
              .slice(0, 12)
              .map((item) => (
                <Link href={`/subjects/${item.slug}`} key={item.slug}>
                  {item.name}
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
