import FAQ from "../../components/FAQ";
import ClosingCTA from "../../components/ClosingCTA";
import SiteCanvas from "../../components/SiteCanvas";
import { pageMeta } from "../../lib/meta";

export const metadata = pageMeta({
  title: "Reddit marketing FAQ | Redsheel",
  description: "Bans, timelines, guarantees, accounts, ownership and cost.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <SiteCanvas>
      <div className="faq-page-top" />
      <FAQ>
        <h1 className="faq-h1">
          The questions
          <br />
          <em>founders actually ask.</em>
        </h1>
      </FAQ>
      <ClosingCTA />
    </SiteCanvas>
  );
}
