import { ArrowUpRight } from "lucide-react";
import { FOUNDER, FOUNDER_PHOTO, FOUNDER_X } from "../config";
import { founder } from "../lib/content";
import Eyebrow from "./Eyebrow";

// First person, in the founder's voice. The karma claim lives in the copy and
// nowhere else in this block, and the site doesn't link the founder's Reddit
// profile anywhere. The photo slot stays hidden until FOUNDER_PHOTO in
// config.js points at a file, and the layout works with or without it.
export default function Founder() {
  return (
    <section className="section founder" id="founder">
      <div className={`container founder-layout ${FOUNDER_PHOTO ? "has-photo" : ""}`}>
        {FOUNDER_PHOTO && (
          <img className="founder-photo" src={FOUNDER_PHOTO} alt={`${FOUNDER}, founder of Redsheel`} width="320" height="400" loading="lazy" />
        )}
        <div className="founder-head">
          <Eyebrow number={founder.number}>{founder.eyebrow}</Eyebrow>
          <h2>{founder.title}</h2>
        </div>
        <div className="founder-copy">
          {founder.body.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
        <div className="founder-links">
          <a className="text-link" href={FOUNDER_X} target="_blank" rel="noopener noreferrer">
            Find me on X <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
