import type { Metadata } from "next";
import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { GoogleMap } from "@/src/components/contact/GoogleMap";
import { EnquiryForm } from "@/src/components/forms/EnquiryForm";
import { JsonLd } from "@/src/components/ui/JsonLd";
import { fullAddress, googleMapsSearchUrl, siteConfig } from "@/src/config/site";
import { breadcrumbSchema, localBusinessSchema } from "@/src/lib/schema";
import { buildWhatsAppLink } from "@/src/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact MELANGE EDU in Jaipur for academic, research, editing, data-analysis and publication-support enquiries.",
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", url: siteConfig.siteUrl },
            { name: "Contact", url: `${siteConfig.siteUrl}/contact` },
          ]),
          localBusinessSchema(),
        ]}
      />
      <section className="page-hero">
        <div className="site-container narrow-container">
          <p className="eyebrow">Contact MELANGE EDU</p>
          <h1>Share Your Requirement With The Jaipur Team</h1>
          <p>
            WhatsApp is the primary enquiry route. You can also call or email directly to
            discuss academic, research, data-analysis, editing or publication-support needs.
          </p>
        </div>
      </section>
      <section className="section section-light">
        <div className="site-container contact-grid">
          <aside className="contact-card contact-card-polished">
            <p className="section-kicker">Contact MELANGE EDU</p>
            <h2>Contact MELANGE EDU</h2>
            <div className="contact-methods">
              <div className="contact-method">
                <span aria-hidden="true">
                  <Phone size={18} />
                </span>
                <div>
                  <strong>Call / WhatsApp</strong>
                  <a href={`tel:${siteConfig.phoneRaw}`}>{siteConfig.phoneDisplay}</a>
                </div>
              </div>
              <div className="contact-method">
                <span aria-hidden="true">
                  <Mail size={18} />
                </span>
                <div>
                  <strong>Email</strong>
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                </div>
              </div>
              <div className="contact-method">
                <span aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <div>
                  <strong>Location</strong>
                  <p>{fullAddress}</p>
                </div>
              </div>
            </div>
            <div className="contact-action-row">
              <a className="button button-whatsapp" href={buildWhatsAppLink()} target="_blank" rel="noreferrer">
                <MessageCircle aria-hidden="true" size={18} />
                Chat on WhatsApp
              </a>
              <a className="button button-outline" href={googleMapsSearchUrl} target="_blank" rel="noreferrer">
                View on Google Maps
                <ExternalLink aria-hidden="true" size={16} />
              </a>
            </div>
            <GoogleMap />
          </aside>
          <div className="form-panel">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
