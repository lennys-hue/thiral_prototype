"use client";

import { useState } from "react";
import { CONFIGURATOR_URL, CONTACT_URL, faq } from "@/content/landing-copy";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section-block faq-section" id="faq" aria-labelledby="faq-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="wrap">
        <div className="faq-layout">
          <div className="faq-intro reveal">
            <p className="eyebrow">{faq.eyebrow}</p>
            <h2 className="display" id="faq-heading">
              {faq.title}
            </h2>
            <p className="lead">{faq.lead}</p>
          </div>

          <div className="faq-list reveal">
            {faq.items.map((item, index) => {
              const isOpen = openIndex === index;
              const answerId = `faq-answer-${index + 1}`;
              const triggerId = `faq-trigger-${index + 1}`;

              return (
                <div className={`faq-item${isOpen ? " open" : ""}`} key={item.question}>
                  <h3>
                    <button
                      className="faq-trigger"
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                    >
                      <span className="faq-number" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="faq-question">{item.question}</span>
                      <span className="faq-icon" aria-hidden="true" />
                    </button>
                  </h3>

                  <div
                    className="faq-answer-wrap"
                    id={answerId}
                    role="region"
                    aria-labelledby={triggerId}
                    aria-hidden={!isOpen}
                  >
                    <div className="faq-answer-inner">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="faq-cta reveal">
          <div>
            <p className="faq-cta-title">{faq.cta.title}</p>
            <p className="faq-cta-copy">{faq.cta.copy}</p>
          </div>
          <div className="faq-cta-actions">
            <a
              className="btn btn-primary"
              href={CONFIGURATOR_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${faq.cta.primary} (ανοίγει σε νέα καρτέλα)`}
            >
              {faq.cta.primary} <span aria-hidden="true">→</span>
            </a>
            <a className="btn btn-ghost" href={CONTACT_URL}>
              {faq.cta.secondary}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
