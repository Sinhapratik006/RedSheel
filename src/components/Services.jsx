import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services, servicesLabel } from "../lib/content";
import { Parallax, SectionTitle } from "./Motion";
import VoteColumn from "./VoteColumn";

// Each service is a post card with a vote column. The homepage shows the one
// line. The services page (full) shows the longer copy.
export default function Services({ full = false }) {
  return (
    <section id="services" className={`section services-section ${full ? "services-full" : ""}`}>
      <div className="container">
        {!full && (
          <SectionTitle number={servicesLabel.number} label={servicesLabel.eyebrow}>
            Three things.
          </SectionTitle>
        )}
        <div className="service-posts">
          {services.map((service, index) => (
            <Parallax
              key={service.title}
              className="service-depth"
              distance={14}
            >
              <article className="service-post" id={service.id}>
                <VoteColumn value={`0${index + 1}`} />
                <div className="service-post-main">
                  <h3>{service.title}</h3>
                  {full ? (
                    service.body.map((paragraph) => (
                      <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                    ))
                  ) : (
                    <p>{service.home}</p>
                  )}
                </div>
              </article>
            </Parallax>
          ))}
        </div>
        {!full && (
          <Link className="text-link services-more" href="/services">
            See all three in detail <ArrowUpRight size={16} />
          </Link>
        )}
      </div>
    </section>
  );
}
