import { Parallax } from "./Motion";
import IntroPanel from "./IntroPanel";

// `panel` picks the post-card picture beside the intro ("services" or
// "contact"). Pages without one (FAQ, sources) render the intro at full width.
// `compact` cuts the intro down to a short band, for /contact, where the booking
// calendar has to show without scrolling.
export default function PageIntro({ label, children, description, panel, compact = false }) {
  return (
    <section className={`page-intro page-intro-${panel || "plain"} ${compact ? "page-intro-compact" : ""}`}>
      <div className="container page-intro-layout">
        <div className="page-intro-copy">
          <span className="eyebrow">
            <i className="status-dot" />
            {label}
          </span>
          <h1>{children}</h1>
          <p>{description}</p>
        </div>
        {panel && (
          <Parallax className="intro-panel" distance={34} horizontal={20}>
            <IntroPanel kind={panel} />
            <span className="intro-label">REDSHEEL / {label}</span>
          </Parallax>
        )}
      </div>
    </section>
  );
}
