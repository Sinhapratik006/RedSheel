import { TESTIMONIALS } from "../config";
import { testimonials } from "../lib/content";

// Block 9, second half: real client reactions, as screenshots from Slack,
// WhatsApp or email, under the founder. The founder makes the claim and the
// clients back it up. Add files to public/testimonials and list them in
// TESTIMONIALS in config.js. With none listed, the section doesn't render.
export default function Testimonials() {
  if (!TESTIMONIALS.length) return null;
  return (
    <section className="section testimonials" id="testimonials">
      <div className="container">
        <span className="eyebrow">{testimonials.eyebrow}</span>
        <ul className="tm-row">
          {TESTIMONIALS.map(({ src, alt }) => (
            <li key={src}>
              <figure className="tm-frame">
                <img src={src} alt={alt} loading="lazy" />
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
