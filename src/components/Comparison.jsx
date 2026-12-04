import { comparison, redditStats } from "../lib/content";
import Eyebrow from "./Eyebrow";
import { Parallax } from "./Motion";
import StatCards from "./StatCards";

// Block 5: the old way against ours. Reddit's own figures sit in a thin strip
// above the columns. The old way carries down arrows, ours carries up arrows.
function Column({ label, items, kind }) {
  return (
    <div className={`compare-col compare-${kind}`}>
      <span className="meta-row compare-label">{label}</span>
      <ul>
        {items.map((item) => (
          <li key={item}>
            <span
              className={`vote-arrows ${kind === "old" ? "down" : ""}`}
              aria-hidden="true"
            />
            <p>{item}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Comparison() {
  return (
    <section className="section comparison" id="comparison">
      <div className="container">
        <div className="section-heading">
          <Eyebrow number={comparison.number}>{comparison.eyebrow}</Eyebrow>
          <Parallax className="heading-depth" distance={30}>
            <h2>{comparison.title}</h2>
          </Parallax>
        </div>
        <StatCards stats={redditStats} strip />
        <div className="compare-grid">
          <Column label={comparison.oldLabel} items={comparison.oldWay} kind="old" />
          <Column label={comparison.newLabel} items={comparison.newWay} kind="new" />
        </div>
        <p className="compare-line">{comparison.closing}</p>
      </div>
    </section>
  );
}
