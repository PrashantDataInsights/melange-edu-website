import type { Metadata } from "next";
import { ArrowRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/src/components/ui/JsonLd";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { serviceCategories, getServicePath } from "@/src/data/services";
import { breadcrumbSchema, serviceSchema } from "@/src/lib/schema";
import { buildWhatsAppLink } from "@/src/lib/whatsapp";
import { siteConfig } from "@/src/config/site";

export const metadata: Metadata = {
  title: "Academic Services",
  description:
    "Explore MELANGE EDU services for dissertations, PhD research, coursework, publication support, data analysis, coding, editing and proofreading.",
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", url: siteConfig.siteUrl },
            { name: "Services", url: `${siteConfig.siteUrl}/services` },
          ]),
          ...serviceCategories.map((category) =>
            serviceSchema(category.title, category.description, category.title)
          ),
        ]}
      />
      <section className="page-hero">
        <div className="site-container narrow-container">
          <p className="eyebrow">Academic service directory</p>
          <h1>Find The Right Support For Your Academic Stage</h1>
          <p>
            MELANGE EDU organizes services by research stage, academic level and
            technical need so clients can quickly discuss the right kind of guidance.
          </p>
        </div>
      </section>

      <section className="section section-light">
        <div className="site-container">
          <SectionHeading
            eyebrow="Service hierarchy"
            title="Dissertation, Publication, Data, Editing And Coursework Support"
            text="Every service page explains the support as mentoring, review, editing, technical help or reference guidance."
          />
          <div className="service-directory">
            {serviceCategories.map((category) => (
              <article className="directory-section" id={category.slug} key={category.slug}>
                <div>
                  <p className="section-kicker">{category.eyebrow}</p>
                  <h2>{category.title}</h2>
                  <p>{category.description}</p>
                </div>
                <div className="directory-links">
                  {category.services.map((service) => (
                    <Link href={getServicePath(category.slug, service.slug)} key={service.slug}>
                      <span>{service.title}</span>
                      <ArrowRight aria-hidden="true" size={15} />
                    </Link>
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
            <p className="section-kicker">Need help choosing?</p>
            <h2>Share the brief and let MELANGE EDU review the requirement.</h2>
            <p>WhatsApp is the fastest path for discussing scope, discipline, deadline and files.</p>
          </div>
          <a className="button button-whatsapp" href={buildWhatsAppLink()} target="_blank" rel="noreferrer">
            <MessageCircle aria-hidden="true" size={18} />
            Talk on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
