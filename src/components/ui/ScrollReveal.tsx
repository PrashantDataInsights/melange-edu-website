"use client";

import { useEffect } from "react";

const revealSelectors = [
  ".page-hero",
  ".hero-copy",
  ".hero-world",
  ".quick-enquiry-section",
  ".trust-strip-inner > div",
  ".university-shell",
  ".university-tile",
  ".section-heading",
  ".service-card",
  ".research-pathway",
  ".research-pathway div",
  ".publication-panel",
  ".technical-visual",
  ".originality-grid article",
  ".timeline",
  ".timeline article",
  ".why-benefit-grid article",
  ".international-panel",
  ".country-chip-grid a",
  ".why-grid article",
  ".subject-chip-grid a",
  ".level-panel",
  ".resource-hub-card",
  ".sample-preview",
  ".sample-grid article",
  ".experience-card-grid article",
  ".testimonial-grid article",
  ".level-grid article",
  ".quality-flow",
  ".quality-flow div",
  ".reference-grid span",
  ".resource-card",
  ".faq-item",
  ".directory-section",
  ".subject-card",
  ".content-panel",
  ".sticky-panel",
  ".contact-card",
  ".form-panel",
  ".editorial-grid article",
  ".article-body > section",
  ".article-cta",
].join(",");

export function ScrollReveal() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const elements = Array.from(document.querySelectorAll<HTMLElement>(revealSelectors));

    if (reduceMotion) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("reveal-ready");
    elements.forEach((element, index) => {
      element.classList.add("fade-up");
      element.style.setProperty("--reveal-delay", `${Math.min(index % 6, 5) * 70}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("reveal-ready");
    };
  }, []);

  return null;
}
