"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { fundingStages } from "../lib/content";

// Qualifying form. There is no server route. Submitting passes the answers to
// the Cal.com embed above, which fills its own booking form with them.
export default function Contact({ onSubmit }) {
  const [done, setDone] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key) => String(data.get(key) || "").trim();
    const notes = [
      get("website") && `Website: ${get("website")}`,
      get("stage") && `Funding stage: ${get("stage")}`,
      get("competitors") && `Compared to: ${get("competitors")}`,
      get("extra") && `Notes: ${get("extra")}`,
    ]
      .filter(Boolean)
      .join("\n");
    onSubmit({ name: get("name"), email: get("email"), notes });
    setDone(true);
  }

  return (
    <section className="audit-section" id="audit">
      <div className="container audit-grid">
        <div>
          <span className="eyebrow">TELL US ABOUT YOUR PRODUCT</span>
          <h2>
            Send us your product
            <br />
            <em>and we'll go look.</em>
          </h2>
          <p>
            Fill this in and it carries over to the booking form above, so we
            can look at your category before the call. It takes a minute.
          </p>
        </div>
        <form onSubmit={handleSubmit}>
          <label htmlFor="q-name">Name</label>
          <input id="q-name" name="name" type="text" autoComplete="name" required />
          <label htmlFor="q-email">Work email</label>
          <input
            id="q-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@company.com"
          />
          <label htmlFor="q-website">Company website</label>
          <input
            id="q-website"
            name="website"
            type="url"
            autoComplete="url"
            required
            placeholder="https://"
          />
          <label htmlFor="q-stage">Funding stage</label>
          <select id="q-stage" name="stage" required defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            {fundingStages.map((stage) => (
              <option key={stage} value={stage}>
                {stage}
              </option>
            ))}
          </select>
          <label htmlFor="q-competitors">
            The two or three competitors you get compared to
          </label>
          <input id="q-competitors" name="competitors" type="text" />
          <label htmlFor="q-extra">Anything else</label>
          <textarea id="q-extra" name="extra" rows={3} />
          <button className="button button-primary" type="submit">
            Continue to booking <ArrowUpRight size={17} />
          </button>
          {done && (
            <p className="form-note" role="status">
              Done. Your answers are filled in on the booking form above.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
