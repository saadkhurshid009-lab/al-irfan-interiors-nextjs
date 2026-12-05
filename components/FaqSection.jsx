import { ChevronDown } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

export default function FaqSection({
  eyebrow = "FREQUENTLY ASKED QUESTIONS",
  title = "Common questions,",
  accent = "clear answers.",
  copy,
  faqs = [],
}) {
  if (!faqs.length) return null;

  return (
    <section className="section wrap faq-section">
      <SectionHeading eyebrow={eyebrow} title={title} accent={accent} copy={copy} />
      <div className="faq-list">
        {faqs.map((faq) => (
          <details className="faq-item" key={faq.question}>
            <summary>
              <span>{faq.question}</span>
              <ChevronDown size={18} className="faq-icon" aria-hidden="true" />
            </summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
