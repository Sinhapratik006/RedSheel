import { whyUs } from "../lib/content";
import Eyebrow from "./Eyebrow";
import { Parallax } from "./Motion";

// Block 4. Each claim is a heading on the left with its paragraphs beside it, so
// the longer copy reads as an argument and not as a list of bullets.
export default function WhyUs() {
  return (
    <section className="section why-us" id="why-us">
      <div className="container">
        <div className="section-heading">
          <Eyebrow number={whyUs.number}>{whyUs.eyebrow}</Eyebrow>
          <Parallax className="heading-depth" distance={30}>
            <h2>{whyUs.title}</h2>
          </Parallax>
        </div>
        <p className="why-callout">{whyUs.callout}</p>
        <ul className="why-rows">
          {whyUs.items.map(({ heading, body }) => (
            <li key={heading}>
              <h3>
                <span className="vote-arrows" aria-hidden="true" />
                {heading}
              </h3>
              <div className="why-copy">
                {body.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
