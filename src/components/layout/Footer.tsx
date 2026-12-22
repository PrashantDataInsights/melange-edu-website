import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { MobileActionBar } from "@/src/components/layout/MobileActionBar";
import { fullAddress, siteConfig } from "@/src/config/site";
import { serviceCategories, getServicePath } from "@/src/data/services";
import { buildWhatsAppLink } from "@/src/lib/whatsapp";

export function Footer() {
  const footerServices = serviceCategories.flatMap((category) =>
    category.services.slice(0, 2).map((service) => ({
      label: service.title,
      href: getServicePath(category.slug, service.slug),
    }))
  );

  return (
    <footer className="site-footer">
      <div className="site-container footer-grid">
        <div className="footer-brand">
          <Image
            src="/logo.jpeg"
            alt="MELANGE EDU official logo"
            width={64}
            height={64}
            className="footer-logo"
          />
          <h2>{siteConfig.companyName}</h2>
          <p className="footer-tagline">{siteConfig.tagline}</p>
          <p>
            Academic mentoring, research guidance, analytical support, editing and
            publication assistance for learners, researchers and professionals.
          </p>
          <a className="button button-primary" href={buildWhatsAppLink()} target="_blank" rel="noreferrer">
            <MessageCircle aria-hidden="true" size={17} />
            Discuss Your Requirement
          </a>
        </div>

        <div className="footer-col">
          <h3>Explore</h3>
          <Link href="/services">Services</Link>
          <Link href="/subjects">Subjects</Link>
          <Link href="/resources">Resources</Link>
          <Link href="/samples">Samples</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/assignment-help-australia">Australia</Link>
          <Link href="/about-us">About Us</Link>
          <Link href="/faqs">FAQs</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <div className="footer-col">
          <h3>Popular Support</h3>
          {footerServices.slice(0, 8).map((service) => (
            <Link key={service.href} href={service.href}>
              {service.label}
            </Link>
          ))}
        </div>

                <div className="footer-col footer-contact">
          <h3>Contact</h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "0.5rem 1.25rem",
              marginBottom: "0.5rem",
            }}
          >
            {siteConfig.phones.map((phone) => (
              <a
                key={phone.raw}
                href={`tel:${phone.raw}`}
                style={{ display: "flex", alignItems: "center", gap: "0.4rem", whiteSpace: "nowrap" }}
              >
                <Phone aria-hidden="true" size={16} />
                {phone.display}
              </a>
            ))}
          </div>
          <a href={buildWhatsAppLink()} target="_blank" rel="noreferrer">
            <MessageCircle aria-hidden="true" size={16} />
            WhatsApp MELANGE EDU
          </a>
          <a href={`mailto:${siteConfig.email}`}>
            <Mail aria-hidden="true" size={16} />
            {siteConfig.email}
          </a>
          <p>
            <MapPin aria-hidden="true" size={16} />
            {fullAddress}
          </p>
        </div>
      </div>
      <div className="site-container footer-bottom">
        <span>© {new Date().getFullYear()} {siteConfig.companyName}. All rights reserved.</span>
        <span>
          <Link href="/academic-integrity">Academic Integrity</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms">Terms</Link>
        </span>
      </div>
      <MobileActionBar />
    </footer>
  );
}
