"use client";

import { useState } from "react";

type Faq = {
  question: string;
  answer: string;
};

export function FaqAccordion({ items }: { items: Faq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="faq-list">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const triggerId = `faq-trigger-${index}`;

        return (
          <article className={`faq-item ${isOpen ? "faq-item-open" : ""}`} key={item.question}>
            <button
              aria-controls={panelId}
              aria-expanded={isOpen}
              className="faq-trigger"
              id={triggerId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              type="button"
            >
              <span>{item.question}</span>
              <span aria-hidden="true" className="faq-icon" />
            </button>
            <div
              aria-labelledby={triggerId}
              className="faq-panel"
              id={panelId}
              role="region"
            >
              <div>
                <p>{item.answer}</p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
