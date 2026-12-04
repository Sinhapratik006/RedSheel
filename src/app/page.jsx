import Hero from "../components/Hero";
import ProofBand from "../components/ProofBand";
import ProblemBlock from "../components/ProblemBlock";
import Comparison from "../components/Comparison";
import Services from "../components/Services";
import WhyUs from "../components/WhyUs";
import Engagement from "../components/Engagement";
import Founder from "../components/Founder";
import Testimonials from "../components/Testimonials";
import ClosingCTA from "../components/ClosingCTA";
import FAQ from "../components/FAQ";
import SiteCanvas from "../components/SiteCanvas";
import { pageMeta } from "../lib/meta";

export const metadata = pageMeta({
  title: "Redsheel — Organic Reddit marketing",
  description:
    "We write posts and join conversations in the subreddits where people compare products like yours.",
  path: "/",
});

// The twelve blocks, in the client's order. The navbar and the footer come from
// the layout, so the page itself holds blocks 2 to 11.
export default function Page() {
  return (
    <SiteCanvas>
      <Hero />
      <ProofBand />
      <ProblemBlock />
      <Comparison />
      <Services />
      <WhyUs />
      <Engagement />
      <Founder />
      <Testimonials />
      <ClosingCTA numbered />
      <FAQ teaser>
        <h2>
          The questions
          <br />
          <em>we get first.</em>
        </h2>
      </FAQ>
    </SiteCanvas>
  );
}
