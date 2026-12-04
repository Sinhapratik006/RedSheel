import { Plus, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { faqLabel, faqs } from "../lib/content";
import Eyebrow from "./Eyebrow";
import JsonLd from "./JsonLd";
import { faqSchema } from "../lib/schema";

// `teaser` shows the homepage questions and links to /faq.
// Every rendered question also goes into FAQPage JSON-LD.
// Each answer is a native <details>, so it opens on tap with no script, and the
// closed answers stay readable to crawlers and to find-in-page. The shared `name`
// keeps one answer open at a time, as the old accordion did.
export default function FAQ({ teaser = false, children }) {
  const items = teaser ? faqs.filter((item) => item.home) : faqs;
  return (
    <section className="section faq-section" id="faq">
      <JsonLd data={faqSchema(items)} />
      <div className="container faq-layout">
        <div>
          <Eyebrow number={teaser ? faqLabel.number : undefined}>{faqLabel.eyebrow}</Eyebrow>
          {children}
          {teaser && (
            <Link className="text-link" href="/faq">
              Read the rest <ArrowUpRight size={16} />
            </Link>
          )}
        </div>
        <div className="faq-list">
          {items.map(({ q, a }, index) => (
            <details key={q} name="faq" open={index === 0}>
              <summary>
                <h3>{q}</h3>
                <Plus size={20} aria-hidden="true" />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
