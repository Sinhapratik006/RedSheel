import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Services from "../../components/Services";
import ClosingCTA from "../../components/ClosingCTA";
import PageIntro from "../../components/PageIntro";
import SiteCanvas from "../../components/SiteCanvas";
import JsonLd from "../../components/JsonLd";
import { fit } from "../../lib/content";
import { serviceSchemas } from "../../lib/schema";
import { pageMeta } from "../../lib/meta";

export const metadata = pageMeta({
  title: "What we do | Redsheel",
  description:
    "Reddit posts, comments and engagement, and your own subreddit, built and run.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <SiteCanvas>
      {serviceSchemas.map((schema) => (
        <JsonLd key={schema.name} data={schema} />
      ))}
      <PageIntro
        label="WHAT WE DO"
        panel="services"
        description="Three services. Most clients start with the first two."
      >
        What we actually
        <br />
        <em>do for you.</em>
      </PageIntro>
      <Services full />
      <section className="section fit-section">
        <div className="container fit-grid">
          <div>
            <span className="eyebrow">WE WORK WELL WITH</span>
            <ul>
              {fit.good.map((item) => (
                <li key={item}>
                  <span className="vote-arrows" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <span className="eyebrow">WE'RE PROBABLY NOT A FIT IF</span>
            <ul className="fit-bad">
              {fit.bad.map((item) => (
                <li key={item}>
                  <span className="vote-arrows down" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="container fit-cta">
          <Link className="button button-primary" href="/contact">
            Book a call <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <ClosingCTA />
    </SiteCanvas>
  );
}
