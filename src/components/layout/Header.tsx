"use client";

import {
  BarChart3,
  BookOpen,
  ChevronDown,
  FileText,
  GraduationCap,
  Languages,
  Menu,
  MessageCircle,
  Newspaper,
  Phone,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { siteConfig } from "@/src/config/site";
import { serviceCategories, getServicePath } from "@/src/data/services";
import { buildWhatsAppLink } from "@/src/lib/whatsapp";

const iconMap = {
  BarChart3,
  BookOpen,
  FileText,
  GraduationCap,
  Languages,
  Newspaper,
};

function CategoryIcon({ icon }: { icon: string }) {
  const Icon = iconMap[icon as keyof typeof iconMap] ?? BookOpen;
  return <Icon aria-hidden="true" size={18} />;
}

const navItems = [
  { label: "Home", href: "/" },
  { label: "Subjects", href: "/subjects" },
  { label: "Resources", href: "/resources" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const whatsappHref = buildWhatsAppLink();

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 16);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "site-header-scrolled" : ""}`}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <nav className="main-nav" aria-label="Primary navigation">
        <div className="site-container nav-inner">
          <Link className="brand-link" href="/" aria-label="MELANGE EDU home">
            <Image
              src="/logo.jpeg"
              alt="MELANGE EDU official logo"
              width={58}
              height={58}
              priority
              className="brand-logo"
            />
            <span>
              <strong>{siteConfig.companyName}</strong>
              <small>{siteConfig.tagline}</small>
            </span>
          </Link>

          <button
            className="icon-button mobile-menu-toggle"
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-controls="mobile-menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <div className="desktop-nav">
            <Link href="/">Home</Link>
            <div
              className="mega-wrap"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button
                type="button"
                className="nav-menu-button"
                aria-haspopup="true"
                aria-expanded={megaOpen}
                onClick={() => setMegaOpen(true)}
              >
                Services
                <ChevronDown aria-hidden="true" size={15} />
              </button>
              <div className={`mega-panel ${megaOpen ? "mega-panel-open" : ""}`}>
                <div className="mega-grid" onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setMegaOpen(false);
                  }
                }}>
                  {serviceCategories.map((category) => (
                    <div className="mega-column" key={category.slug}>
                      <Link className="mega-heading" href={`/services#${category.slug}`}>
                        <CategoryIcon icon={category.icon} />
                        {category.title}
                      </Link>
                      <ul>
                        {category.services.map((service) => (
                          <li key={service.slug}>
                            <Link href={getServicePath(category.slug, service.slug)}>
                              {service.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {navItems.slice(1).map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>

          <div className="nav-cta">
            <a
  className="nav-phone"
  href={whatsappHref}
  target="_blank"
  rel="noreferrer"
  aria-label="Chat on WhatsApp"
>
  <MessageCircle aria-hidden="true" size={18} />
</a>
            <a className="button button-primary" href={whatsappHref} target="_blank" rel="noreferrer">
              <MessageCircle aria-hidden="true" size={17} />
              Hire Writer
            </a>
          </div>
        </div>

        <div id="mobile-menu" className={`mobile-drawer ${mobileOpen ? "mobile-drawer-open" : ""}`}>
          <div className="site-container mobile-drawer-inner">
            <Link onClick={() => setMobileOpen(false)} href="/">
              Home
            </Link>
            <details>
              <summary>Services</summary>
              {serviceCategories.map((category) => (
                <div className="mobile-service-group" key={category.slug}>
                  <Link onClick={() => setMobileOpen(false)} href={`/services#${category.slug}`}>
                    {category.title}
                  </Link>
                  {category.services.map((service) => (
                    <Link
                      key={service.slug}
                      onClick={() => setMobileOpen(false)}
                      href={getServicePath(category.slug, service.slug)}
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              ))}
            </details>
            {navItems.slice(1).map((item) => (
              <Link key={item.href} onClick={() => setMobileOpen(false)} href={item.href}>
                {item.label}
              </Link>
            ))}
            <div className="mobile-actions">
              <a href={`tel:${siteConfig.phoneRaw}`} className="button button-outline">
                <Phone aria-hidden="true" size={17} />
                Call
              </a>
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="button button-whatsapp">
                <MessageCircle aria-hidden="true" size={17} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
