import ContactFlow from "../../components/ContactFlow";
import PageIntro from "../../components/PageIntro";
import SiteCanvas from "../../components/SiteCanvas";
import { pageMeta } from "../../lib/meta";

export const metadata = pageMeta({
  title: "Book a call | Redsheel",
  description:
    "Tell us about your product and we'll show you what's already on Reddit about your category.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <SiteCanvas>
      {/* No picture panel here, so the calendar sits in the first screen. */}
      <PageIntro
        label="BOOK A CALL"
        compact
        description="Tell us about your product and we'll show you what's already on Reddit about your category."
      >
        Send us your product
        <br />
        <em>and we'll go look.</em>
      </PageIntro>
      <ContactFlow />
    </SiteCanvas>
  );
}
