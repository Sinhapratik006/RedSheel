import { proofBand } from "../lib/content";
import StatCards from "./StatCards";

// Block 3: three numbers in one thin strip, with no heading. Each number links to
// /sources, where the claim and its source are listed.
export default function ProofBand() {
  return (
    <section className="proof-band" aria-label="Results at a glance">
      <div className="container">
        <StatCards stats={proofBand.stats} strip />
      </div>
    </section>
  );
}
